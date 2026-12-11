(function () {
  const { escHtml, formatQuestionHtml, formatDuration } = window.VCBData;

  let activeSession = null;
  let timerInterval = null;
  let examFilterSubject = "all";
  let reviewFilter = "all"; // all | wrong | correct | flagged

  // Practice builder state
  let pSubject = "all";
  let pSelectedTopics = new Set();
  let pCount = 20;
  let pMinutes = 20;
  let pInstantFeedback = false;

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function renderExplanationBlock(q) {
    const originBadge =
      q.explanation_origin === "tai_lieu"
        ? `<span class="badge badge-green">Giải thích từ tài liệu</span>`
        : `<span class="badge badge-blue">Giải thích do AI bổ sung</span>`;
    const reviewBadge = q.needs_review
      ? `<span class="badge badge-amber">⚠ Cần kiểm tra lại</span>`
      : "";
    const aiQBadge = q.is_ai_generated_question
      ? `<span class="badge badge-gray">Câu hỏi ôn tập văn bản pháp luật</span>`
      : "";

    const vocabHtml =
      Array.isArray(q.vocab) && q.vocab.length
        ? `<div style="margin-top:0.55rem;display:flex;flex-wrap:wrap;gap:0.4rem;">
            ${q.vocab.map((v) => `<span class="badge badge-gray"><strong>${escHtml(v.term)}</strong>: ${escHtml(v.meaning_vi)}</span>`).join("")}
          </div>`
        : "";

    return `
      <div class="explanation-box">
        <div style="font-weight:700;margin-bottom:0.3rem;color:var(--vcb-primary);">
          Đáp án đúng: ${escHtml(q.answer)}. ${escHtml(q.options[q.answer])}
        </div>
        <div style="white-space:pre-line;">${escHtml(q.explanation)}</div>
        ${q.formula_or_steps ? `<div class="formula-box"><strong>Công thức / Các bước:</strong>\n${escHtml(q.formula_or_steps)}</div>` : ""}
        ${vocabHtml}
        <div class="source-meta">
          ${originBadge}
          ${reviewBadge}
          ${aiQBadge}
          <span>Nguồn: ${escHtml(q.source.file)} • Trang ${escHtml(q.source.page)} • Câu ${escHtml(q.source.original_no)}</span>
        </div>
      </div>
    `;
  }

  function renderCatalog(container, data) {
    stopTimer();
    activeSession = null;

    const exams = data.manifest.exams;
    const history = window.VCBStorage.getExamHistory();
    const subjects = ["all", "Tiếng Anh chuyên ngành", "Excel", "Nghiệp vụ", "Kiến thức chung"];
    const visible = exams.filter((e) => examFilterSubject === "all" || e.subject === examFilterSubject);

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Thi Thử Nguyên Đề</h1>
          <p class="page-subtitle">Tái hiện đầy đủ ${exams.length} bộ đề chuẩn từ tài liệu Vietcombank với đồng hồ đếm ngược &amp; chấm điểm tự động</p>
        </div>
      </div>

      <div class="filter-bar">
        ${subjects.map((s) => `
          <button class="pill ${examFilterSubject === s ? "active" : ""}" data-ex-subj="${escHtml(s)}">
            ${s === "all" ? `Tất cả (${exams.length})` : escHtml(s)}
          </button>
        `).join("")}
      </div>

      <div class="grid-2">
        ${visible.map((ex) => {
          const qs = data.examsMap[ex.examName] || [];
          const attempts = history.filter((h) => h.examId === ex.id);
          const best = attempts.length ? Math.max(...attempts.map((a) => a.score10)) : null;
          return `
            <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:0.75rem;">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.4rem;">
                  <span class="badge badge-green">${escHtml(ex.subject)}</span>
                  <span class="badge badge-gray">${qs.length} câu • ${ex.durationMinutes} phút</span>
                </div>
                <h3 style="margin:0.2rem 0 0.35rem;font-size:1.06rem;">${escHtml(ex.title)}</h3>
                <p style="margin:0;color:var(--text-muted);font-size:0.86rem;">${escHtml(ex.description)}</p>
              </div>
              <div>
                <div style="font-size:0.78rem;color:var(--text-muted);margin-bottom:0.6rem;">
                  Nguồn: ${escHtml(ex.sourceFile)}
                  ${attempts.length ? ` • Đã làm ${attempts.length} lần (Cao nhất: <strong>${best}/10</strong>)` : ""}
                </div>
                <button class="btn btn-primary" data-start-exam="${escHtml(ex.id)}" style="width:100%;">
                  ▶ Bắt đầu làm đề
                </button>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;

    container.querySelectorAll("[data-ex-subj]").forEach((btn) => {
      btn.addEventListener("click", () => {
        examFilterSubject = btn.getAttribute("data-ex-subj");
        renderCatalog(container, data);
      });
    });

    container.querySelectorAll("[data-start-exam]").forEach((btn) => {
      btn.addEventListener("click", () => {
        startExamById(btn.getAttribute("data-start-exam"));
      });
    });
  }

  function getAvailableTopics(data, subject) {
    const set = new Set();
    data.questions.forEach((q) => {
      if (subject === "all" || q.subject === subject) {
        set.add(q.topic);
      }
    });
    return Array.from(set);
  }

  function renderPracticeBuilder(container, data) {
    stopTimer();
    activeSession = null;

    const subjects = ["all", "Tiếng Anh chuyên ngành", "Excel", "Nghiệp vụ", "Kiến thức chung"];
    const topics = getAvailableTopics(data, pSubject);

    const matchingQuestions = data.questions.filter((q) => {
      if (pSubject !== "all" && q.subject !== pSubject) return false;
      if (pSelectedTopics.size > 0 && !pSelectedTopics.has(q.topic)) return false;
      return true;
    });

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Luyện Theo Chủ Đề &amp; Tạo Đề Ngẫu Nhiên</h1>
          <p class="page-subtitle">Tùy chỉnh môn học, chủ đề con, số lượng câu hỏi và thời gian từ ngân hàng ${data.questions.length} câu</p>
        </div>
      </div>

      <div class="card">
        <h3 style="margin-top:0;">1. Chọn Môn học</h3>
        <div class="filter-bar">
          ${subjects.map((s) => `
            <button class="pill ${pSubject === s ? "active" : ""}" data-p-subj="${escHtml(s)}">
              ${s === "all" ? "Tất cả môn" : escHtml(s)}
            </button>
          `).join("")}
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-top:1rem;">
          <h3 style="margin:0;">2. Lọc Chủ đề con <small style="font-weight:400;color:var(--text-muted);">(Không chọn = lấy tất cả chủ đề của môn)</small></h3>
          <div style="display:flex;gap:0.4rem;">
            <button class="btn btn-sm btn-secondary" id="btnSelectAllTopics">Chọn tất cả</button>
            <button class="btn btn-sm btn-secondary" id="btnClearTopics">Bỏ chọn</button>
          </div>
        </div>
        <div class="filter-bar" style="margin-top:0.6rem;">
          ${topics.map((t) => `
            <button class="pill ${pSelectedTopics.has(t) ? "active" : ""}" data-p-topic="${escHtml(t)}">
              ${escHtml(t)}
            </button>
          `).join("")}
        </div>

        <div class="grid-3" style="margin-top:1rem;">
          <div>
            <label style="display:block;font-weight:700;font-size:0.88rem;margin-bottom:0.35rem;">3. Số lượng câu hỏi</label>
            <select class="select" id="selPracticeCount" style="width:100%;">
              ${[5, 10, 15, 20, 30, 50, 100].map((n) => `
                <option value="${n}" ${pCount === n ? "selected" : ""}>${n} câu</option>
              `).join("")}
              <option value="9999" ${pCount === 9999 ? "selected" : ""}>Tất cả (${matchingQuestions.length} câu)</option>
            </select>
          </div>
          <div>
            <label style="display:block;font-weight:700;font-size:0.88rem;margin-bottom:0.35rem;">4. Thời gian làm bài</label>
            <select class="select" id="selPracticeMinutes" style="width:100%;">
              <option value="0" ${pMinutes === 0 ? "selected" : ""}>Không giới hạn thời gian</option>
              ${[10, 15, 20, 30, 45, 60].map((m) => `
                <option value="${m}" ${pMinutes === m ? "selected" : ""}>${m} phút</option>
              `).join("")}
            </select>
          </div>
          <div>
            <label style="display:block;font-weight:700;font-size:0.88rem;margin-bottom:0.35rem;">5. Chế độ phản hồi</label>
            <label style="display:flex;align-items:center;gap:0.5rem;padding:0.5rem 0.75rem;border:1px solid var(--border-color);border-radius:var(--radius-sm);cursor:pointer;background:var(--bg-elevated);">
              <input type="checkbox" id="chkInstantFeedback" ${pInstantFeedback ? "checked" : ""} />
              <span style="font-size:0.88rem;">Xem đáp án &amp; giải thích ngay sau khi chọn</span>
            </label>
          </div>
        </div>

        <div style="margin-top:1.25rem;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.75rem;padding-top:1rem;border-top:1px solid var(--border-color);">
          <div style="font-size:0.92rem;">
            Có <strong style="color:var(--vcb-primary);">${matchingQuestions.length}</strong> câu hỏi phù hợp •
            Đề tạo ra sẽ có <strong>${Math.min(pCount, matchingQuestions.length)}</strong> câu ngẫu nhiên
          </div>
          <button class="btn btn-primary" id="btnStartPractice" ${matchingQuestions.length === 0 ? "disabled" : ""}>
            🚀 Tạo đề &amp; Bắt đầu luyện tập
          </button>
        </div>
      </div>
    `;

    container.querySelectorAll("[data-p-subj]").forEach((btn) => {
      btn.addEventListener("click", () => {
        pSubject = btn.getAttribute("data-p-subj");
        pSelectedTopics.clear();
        renderPracticeBuilder(container, data);
      });
    });

    container.querySelectorAll("[data-p-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const t = btn.getAttribute("data-p-topic");
        if (pSelectedTopics.has(t)) pSelectedTopics.delete(t);
        else pSelectedTopics.add(t);
        renderPracticeBuilder(container, data);
      });
    });

    document.getElementById("btnSelectAllTopics").addEventListener("click", () => {
      topics.forEach((t) => pSelectedTopics.add(t));
      renderPracticeBuilder(container, data);
    });

    document.getElementById("btnClearTopics").addEventListener("click", () => {
      pSelectedTopics.clear();
      renderPracticeBuilder(container, data);
    });

    document.getElementById("selPracticeCount").addEventListener("change", (e) => {
      pCount = Number(e.target.value);
      renderPracticeBuilder(container, data);
    });

    document.getElementById("selPracticeMinutes").addEventListener("change", (e) => {
      pMinutes = Number(e.target.value);
    });

    document.getElementById("chkInstantFeedback").addEventListener("change", (e) => {
      pInstantFeedback = e.target.checked;
    });

    document.getElementById("btnStartPractice").addEventListener("click", () => {
      const pool = [...matchingQuestions];
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      const chosen = pool.slice(0, Math.min(pCount, pool.length));
      const labelSubj = pSubject === "all" ? "Tổng hợp" : pSubject;
      startCustomSession({
        title: `Luyện tập ${labelSubj} (${chosen.length} câu)`,
        mode: "practice",
        examId: null,
        questions: chosen,
        durationMinutes: pMinutes,
        instantFeedback: pInstantFeedback
      });
    });
  }

  function startExamById(examId) {
    const data = window.VCBApp.getData();
    const meta = data.manifest.exams.find((e) => e.id === examId);
    if (!meta) {
      window.VCBApp.toast("Không tìm thấy đề thi!", true);
      return;
    }
    const questions = data.examsMap[meta.examName] || [];
    startCustomSession({
      title: meta.title,
      mode: "mock_exam",
      examId: meta.id,
      questions: [...questions],
      durationMinutes: meta.durationMinutes,
      instantFeedback: false
    });
  }

  function startCustomSession(cfg) {
    stopTimer();
    const totalSec = cfg.durationMinutes > 0 ? cfg.durationMinutes * 60 : 0;
    activeSession = {
      title: cfg.title,
      mode: cfg.mode || "practice",
      examId: cfg.examId || null,
      questions: cfg.questions,
      answers: {},
      flagged: {},
      currentIndex: 0,
      instantFeedback: Boolean(cfg.instantFeedback),
      totalSec,
      remainingSec: totalSec,
      startedAtMs: Date.now()
    };

    if (totalSec > 0) {
      timerInterval = setInterval(() => {
        if (!activeSession) return;
        activeSession.remainingSec -= 1;
        const timerEl = document.getElementById("examTimerValue");
        if (timerEl) {
          timerEl.textContent = formatDuration(activeSession.remainingSec);
          const box = timerEl.closest(".timer-box");
          if (box && activeSession.remainingSec <= 60) {
            box.classList.add("urgent");
          }
        }
        if (activeSession.remainingSec <= 0) {
          stopTimer();
          window.VCBApp.toast("Hết giờ làm bài! Hệ thống đã tự động nộp bài.");
          submitActiveSession();
        }
      }, 1000);
    }

    renderRunner();
  }

  function renderRunner() {
    if (!activeSession) return;
    const container = document.getElementById("appMain");
    const s = activeSession;
    const q = s.questions[s.currentIndex];
    const selected = s.answers[q.id] || null;
    const isFlagged = Boolean(s.flagged[q.id]);
    const answeredCount = Object.keys(s.answers).length;
    const showInstant = s.instantFeedback && Boolean(selected);

    container.innerHTML = `
      <div class="page-header">
        <div>
          <span class="badge badge-green">${s.mode === "mock_exam" ? "Thi thử nguyên đề" : s.mode === "mistake_retry" ? "Luyện lại Sổ lỗi sai" : "Luyện tập theo chủ đề"}</span>
          <h1 class="page-title" style="margin-top:0.3rem;">${escHtml(s.title)}</h1>
        </div>
        <div style="display:flex;gap:0.5rem;">
          <button class="btn btn-secondary btn-sm" id="btnCancelExam">Thoát</button>
          <button class="btn btn-primary" id="btnSubmitExamTop">Nộp bài (${answeredCount}/${s.questions.length})</button>
        </div>
      </div>

      <div class="exam-layout">
        <div class="card question-box">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;align-items:center;">
              <strong style="font-size:1rem;color:var(--vcb-primary);">Câu ${s.currentIndex + 1} / ${s.questions.length}</strong>
              <span class="badge badge-gray">${escHtml(q.subject)}</span>
              <span class="badge badge-gray">${escHtml(q.topic)}</span>
            </div>
            <button class="btn btn-sm ${isFlagged ? "btn-accent" : "btn-secondary"}" id="btnToggleFlag">
              ${isFlagged ? "★ Đã đánh dấu xem lại" : "☆ Đánh dấu xem lại"}
            </button>
          </div>

          <div class="question-text">${formatQuestionHtml(q.question)}</div>

          <div class="options-list">
            ${["A", "B", "C", "D"].map((key) => {
              let cls = "option-btn";
              if (showInstant) {
                if (key === q.answer) cls += " is-correct";
                else if (key === selected && key !== q.answer) cls += " is-wrong";
              } else if (selected === key) {
                cls += " selected";
              }
              return `
                <button class="${cls}" data-pick-opt="${key}" ${showInstant ? "disabled" : ""}>
                  <span class="option-key">${key}</span>
                  <span>${escHtml(q.options[key])}</span>
                </button>
              `;
            }).join("")}
          </div>

          ${showInstant ? renderExplanationBlock(q) : ""}

          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;padding-top:0.5rem;border-top:1px solid var(--border-color);">
            <button class="btn btn-secondary" id="btnPrevQ" ${s.currentIndex === 0 ? "disabled" : ""}>← Câu trước</button>
            <div style="font-size:0.84rem;color:var(--text-muted);">
              Nguồn gốc: ${escHtml(q.source.file)} • Tr.${escHtml(q.source.page)} • Câu ${escHtml(q.source.original_no)}
            </div>
            ${s.currentIndex < s.questions.length - 1
              ? `<button class="btn btn-primary" id="btnNextQ">Câu tiếp →</button>`
              : `<button class="btn btn-primary" id="btnFinishQ">Hoàn tất &amp; Nộp bài ✓</button>`}
          </div>
        </div>

        <aside class="card exam-sidebar">
          ${s.totalSec > 0 ? `
            <div class="timer-box ${s.remainingSec <= 60 ? "urgent" : ""}">
              ⏱ <span id="examTimerValue">${formatDuration(s.remainingSec)}</span>
            </div>
          ` : `
            <div class="timer-box" style="font-size:1rem;">
              ♾ Chế độ tự do (không giới hạn giờ)
            </div>
          `}
          <div style="display:flex;justify-content:space-between;font-size:0.82rem;margin-bottom:0.5rem;color:var(--text-muted);">
            <span>Đã trả lời: <strong>${answeredCount}/${s.questions.length}</strong></span>
            <span>Cần xem lại: <strong>${Object.keys(s.flagged).length}</strong></span>
          </div>
          <div class="q-nav-grid">
            ${s.questions.map((item, i) => {
              let cls = "q-nav-btn";
              if (i === s.currentIndex) cls += " current";
              const ans = s.answers[item.id];
              if (ans) {
                if (s.instantFeedback) {
                  cls += ans === item.answer ? " correct" : " wrong";
                } else {
                  cls += " answered";
                }
              }
              if (s.flagged[item.id]) cls += " flagged";
              return `<button class="${cls}" data-jump-q="${i}">${i + 1}</button>`;
            }).join("")}
          </div>
          <button class="btn btn-primary" id="btnSubmitExamSide" style="width:100%;margin-top:0.9rem;">
            Nộp bài &amp; Chấm điểm
          </button>
        </aside>
      </div>
    `;

    container.querySelectorAll("[data-pick-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const opt = btn.getAttribute("data-pick-opt");
        s.answers[q.id] = opt;
        if (s.mode === "mistake_retry" && opt === q.answer) {
          window.VCBStorage.markMistakeMastered(q.id, true);
          window.VCBApp.updateMistakeBadge();
        }
        renderRunner();
      });
    });

    document.getElementById("btnToggleFlag").addEventListener("click", () => {
      if (s.flagged[q.id]) delete s.flagged[q.id];
      else s.flagged[q.id] = true;
      renderRunner();
    });

    const prevBtn = document.getElementById("btnPrevQ");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (s.currentIndex > 0) {
          s.currentIndex -= 1;
          renderRunner();
        }
      });
    }

    const nextBtn = document.getElementById("btnNextQ");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (s.currentIndex < s.questions.length - 1) {
          s.currentIndex += 1;
          renderRunner();
        }
      });
    }

    const finishBtn = document.getElementById("btnFinishQ");
    if (finishBtn) {
      finishBtn.addEventListener("click", confirmAndSubmit);
    }

    container.querySelectorAll("[data-jump-q]").forEach((btn) => {
      btn.addEventListener("click", () => {
        s.currentIndex = Number(btn.getAttribute("data-jump-q"));
        renderRunner();
      });
    });

    document.getElementById("btnSubmitExamTop").addEventListener("click", confirmAndSubmit);
    document.getElementById("btnSubmitExamSide").addEventListener("click", confirmAndSubmit);
    document.getElementById("btnCancelExam").addEventListener("click", () => {
      if (confirm("Bạn muốn thoát bài làm hiện tại? Kết quả chưa nộp sẽ không được lưu.")) {
        stopTimer();
        activeSession = null;
        window.VCBApp.navigate(s.mode === "mock_exam" ? "exams" : "practice");
      }
    });
  }

  function confirmAndSubmit() {
    if (!activeSession) return;
    const unanswered = activeSession.questions.length - Object.keys(activeSession.answers).length;
    if (unanswered > 0) {
      if (!confirm(`Bạn còn ${unanswered} câu chưa trả lời. Bạn vẫn muốn nộp bài chứ?`)) {
        return;
      }
    }
    submitActiveSession();
  }

  function submitActiveSession() {
    if (!activeSession) return;
    stopTimer();
    const s = activeSession;
    const elapsedSec = Math.max(1, Math.round((Date.now() - s.startedAtMs) / 1000));

    let correctCount = 0;
    let wrongCount = 0;
    let skippedCount = 0;
    const topicStats = {};
    const wrongIds = [];

    s.questions.forEach((q) => {
      const userAns = s.answers[q.id] || null;
      if (!topicStats[q.topic]) topicStats[q.topic] = { total: 0, correct: 0 };
      topicStats[q.topic].total += 1;

      if (!userAns) {
        skippedCount += 1;
        wrongIds.push(q.id);
      } else if (userAns === q.answer) {
        correctCount += 1;
        topicStats[q.topic].correct += 1;
        if (s.mode === "mistake_retry") {
          window.VCBStorage.markMistakeMastered(q.id, true);
        }
      } else {
        wrongCount += 1;
        wrongIds.push(q.id);
      }
    });

    const total = s.questions.length;
    const score10 = total ? Number(((correctCount / total) * 10).toFixed(2)) : 0;

    if (s.mode !== "mistake_retry" && wrongIds.length > 0) {
      window.VCBStorage.recordWrongQuestions(wrongIds);
    }

    const record = {
      id: "rec-" + Date.now(),
      examId: s.examId,
      title: s.title,
      mode: s.mode,
      date: new Date().toISOString(),
      elapsedSec,
      correctCount,
      wrongCount,
      skippedCount,
      total,
      score10,
      topicStats,
      answers: { ...s.answers },
      flagged: { ...s.flagged },
      questionIds: s.questions.map((q) => q.id)
    };

    window.VCBStorage.addExamRecord(record);
    window.VCBApp.updateMistakeBadge();
    activeSession = null;
    reviewFilter = "all";
    renderResult(document.getElementById("appMain"), window.VCBApp.getData(), record);
  }

  function renderResult(container, data, record) {
    const questions = record.questionIds.map((id) => data.byId[id]).filter(Boolean);
    const pct = record.total ? Math.round((record.correctCount / record.total) * 100) : 0;

    const filteredQs = questions.filter((q) => {
      const u = record.answers[q.id] || null;
      const isCorrect = u === q.answer;
      if (reviewFilter === "wrong") return !isCorrect;
      if (reviewFilter === "correct") return isCorrect;
      if (reviewFilter === "flagged") return Boolean(record.flagged && record.flagged[q.id]);
      return true;
    });

    container.innerHTML = `
      <div class="page-header">
        <div>
          <span class="badge badge-green">Kết quả bài làm</span>
          <h1 class="page-title" style="margin-top:0.25rem;">${escHtml(record.title)}</h1>
          <p class="page-subtitle">Hoàn thành lúc ${new Date(record.date).toLocaleString("vi-VN")}</p>
        </div>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
          ${record.examId ? `<button class="btn btn-secondary" id="btnRetakeSameExam">↺ Làm lại đề này</button>` : ""}
          <a href="#exams" class="btn btn-primary">Danh sách đề thi</a>
        </div>
      </div>

      <div class="grid-4" style="margin-bottom:1.25rem;">
        <div class="card stat-card">
          <div class="stat-label">Điểm số (thang 10)</div>
          <div class="stat-value">${record.score10} / 10</div>
          <div class="stat-foot">Tỷ lệ chính xác: ${pct}%</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">Số câu đúng</div>
          <div class="stat-value" style="color:var(--success);">${record.correctCount} / ${record.total}</div>
          <div class="stat-foot">Sai: ${record.wrongCount} • Bỏ trống: ${record.skippedCount}</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">Thời gian làm bài</div>
          <div class="stat-value" style="color:var(--text-main);">${formatDuration(record.elapsedSec)}</div>
          <div class="stat-foot">Trung bình ${Math.round(record.elapsedSec / Math.max(1, record.total))} giây/câu</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">Ôn tập lỗi sai</div>
          <div class="stat-value" style="color:var(--danger);">${record.wrongCount + record.skippedCount}</div>
          <div class="stat-foot">${record.wrongCount + record.skippedCount > 0 ? "Đã tự động lưu vào Sổ lỗi sai" : "Xuất sắc, không sai câu nào!"}</div>
        </div>
      </div>

      <div class="card" style="margin-bottom:1.25rem;">
        <h3 style="margin-top:0;">Thống kê đúng / sai theo chủ đề</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Chủ đề</th><th>Đúng</th><th>Sai / Trống</th><th>Tổng</th><th>Tỷ lệ đúng</th></tr></thead>
            <tbody>
              ${Object.entries(record.topicStats).map(([topic, st]) => {
                const tPct = st.total ? Math.round((st.correct / st.total) * 100) : 0;
                return `
                  <tr>
                    <td><strong>${escHtml(topic)}</strong></td>
                    <td style="color:var(--success);font-weight:700;">${st.correct}</td>
                    <td style="color:var(--danger);">${st.total - st.correct}</td>
                    <td>${st.total}</td>
                    <td style="min-width:140px;">
                      <div style="display:flex;align-items:center;gap:0.5rem;">
                        <div class="progress-bar" style="flex:1;"><div class="progress-fill" style="width:${tPct}%"></div></div>
                        <span style="font-weight:700;font-size:0.82rem;">${tPct}%</span>
                      </div>
                    </td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="page-header" style="margin-bottom:0.75rem;">
        <h2 style="margin:0;font-size:1.2rem;">Xem lại chi tiết từng câu</h2>
        <div class="filter-bar" style="margin:0;">
          <button class="pill ${reviewFilter === "all" ? "active" : ""}" data-rev-filter="all">Tất cả (${questions.length})</button>
          <button class="pill ${reviewFilter === "wrong" ? "active" : ""}" data-rev-filter="wrong">Sai / Chưa làm (${record.wrongCount + record.skippedCount})</button>
          <button class="pill ${reviewFilter === "correct" ? "active" : ""}" data-rev-filter="correct">Đúng (${record.correctCount})</button>
          <button class="pill ${reviewFilter === "flagged" ? "active" : ""}" data-rev-filter="flagged">Đã đánh dấu (${Object.keys(record.flagged || {}).length})</button>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:0.9rem;">
        ${filteredQs.map((q) => {
          const origIdx = questions.indexOf(q) + 1;
          const userAns = record.answers[q.id] || null;
          const isOk = userAns === q.answer;
          return `
            <div class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.55rem;">
                <div style="display:flex;gap:0.4rem;flex-wrap:wrap;align-items:center;">
                  <strong>Câu ${origIdx}</strong>
                  <span class="badge ${isOk ? "badge-green" : "badge-red"}">
                    ${isOk ? "✓ Đúng" : userAns ? `✕ Sai (Bạn chọn ${userAns})` : "○ Chưa trả lời"}
                  </span>
                  <span class="badge badge-gray">${escHtml(q.topic)}</span>
                </div>
              </div>
              <div class="question-text" style="margin-bottom:0.65rem;">${formatQuestionHtml(q.question)}</div>
              <div class="options-list" style="margin-bottom:0.75rem;">
                ${["A", "B", "C", "D"].map((key) => {
                  let cls = "option-btn";
                  if (key === q.answer) cls += " is-correct";
                  else if (key === userAns && key !== q.answer) cls += " is-wrong";
                  return `
                    <div class="${cls}" style="cursor:default;">
                      <span class="option-key">${key}</span>
                      <span>${escHtml(q.options[key])}</span>
                    </div>
                  `;
                }).join("")}
              </div>
              ${renderExplanationBlock(q)}
            </div>
          `;
        }).join("")}
      </div>
    `;

    container.querySelectorAll("[data-rev-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        reviewFilter = btn.getAttribute("data-rev-filter");
        renderResult(container, data, record);
      });
    });

    const retakeBtn = document.getElementById("btnRetakeSameExam");
    if (retakeBtn) {
      retakeBtn.addEventListener("click", () => startExamById(record.examId));
    }
  }

  window.VCBExam = {
    renderCatalog,
    renderPracticeBuilder,
    startExamById,
    startCustomSession,
    renderResult,
    hasActiveSession() {
      return Boolean(activeSession);
    },
    stopTimer
  };
})();
