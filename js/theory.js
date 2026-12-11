(function () {
  const { escHtml } = window.VCBData;

  let activeSubject = "all";
  let searchQuery = "";

  function highlightText(rawText, query) {
    const safe = escHtml(rawText);
    if (!query || query.trim().length < 2) return safe;
    const q = query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`(${q})`, "gi");
    return safe.replace(re, "<mark>$1</mark>");
  }

  function matchesSearch(obj, query) {
    if (!query || !query.trim()) return true;
    const q = query.trim().toLowerCase();
    return JSON.stringify(obj).toLowerCase().includes(q);
  }

  function buildLessonRegistry(theory) {
    const lessons = [];
    // Tiếng Anh chuyên ngành
    theory.eng_vocab.synonym_groups.forEach((g) => {
      lessons.push({ id: g.id, subject: "Tiếng Anh chuyên ngành", title: g.title });
    });
    lessons.push({ id: "eng-antonyms", subject: "Tiếng Anh chuyên ngành", title: "Phần 2. Bảng Từ trái nghĩa hay bẫy (20 cặp)" });
    lessons.push({ id: "eng-core-20", subject: "Tiếng Anh chuyên ngành", title: "Danh sách 20 Từ vựng trọng tâm (Tài liệu VCB)" });

    // Excel
    lessons.push({ id: theory.excel_handbook.rules.id, subject: "Excel", title: theory.excel_handbook.rules.title });
    theory.excel_handbook.function_groups.forEach((g) => {
      lessons.push({ id: g.id, subject: "Excel", title: g.title });
    });
    lessons.push({ id: theory.excel_handbook.errors_section.id, subject: "Excel", title: theory.excel_handbook.errors_section.title });

    // VCB General (Kiến thức chung & Nghiệp vụ)
    theory.vcb_general.sections.forEach((sec) => {
      lessons.push({ id: sec.id, subject: sec.subject, title: sec.title });
    });

    // Nghị định 68/2026/NĐ-CP
    lessons.push({ id: "nd68-summary", subject: "Kiến thức chung", title: "Nghị định 68/2026/NĐ-CP: Bảng tóm tắt mốc số liệu" });
    theory.nd68_2026.chapters.forEach((ch) => {
      lessons.push({ id: ch.id, subject: "Kiến thức chung", title: "NĐ 68/2026 — " + ch.title });
    });

    return lessons;
  }

  function lessonHeader(id, title, subject, sourceInfo) {
    const learned = window.VCBStorage.isLessonLearned(id);
    return `
      <div class="lesson-head">
        <div>
          <span class="badge badge-green" style="margin-bottom:4px;">${escHtml(subject)}</span>
          <h3>${highlightText(title, searchQuery)}</h3>
          ${sourceInfo ? `<div style="font-size:0.78rem;color:var(--text-muted);margin-top:2px;">Nguồn: ${escHtml(sourceInfo)}</div>` : ""}
        </div>
        <button class="btn btn-sm ${learned ? "btn-primary" : "btn-secondary"}" data-toggle-lesson="${escHtml(id)}">
          ${learned ? "✓ Đã học" : "Đánh dấu đã học"}
        </button>
      </div>
    `;
  }

  function renderEnglishLessons(theory, blocks) {
    const ev = theory.eng_vocab;
    ev.synonym_groups.forEach((g) => {
      if (!matchesSearch(g, searchQuery)) return;
      blocks.push(`
        <section class="card lesson-card" id="lesson-${escHtml(g.id)}">
          ${lessonHeader(g.id, g.title, "Tiếng Anh chuyên ngành", `${g.source.file} • Trang ${g.source.page}`)}
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>Từ vựng (Term)</th><th>Từ đồng nghĩa (Synonyms)</th><th>Nghĩa tiếng Việt &amp; Ngữ cảnh</th></tr>
              </thead>
              <tbody>
                ${g.items.map((it) => `
                  <tr>
                    <td><strong>${highlightText(it.term, searchQuery)}</strong></td>
                    <td>${highlightText(it.synonyms, searchQuery)}</td>
                    <td>${highlightText(it.meaning_vi, searchQuery)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
          <div style="margin-top:0.5rem;">
            <a href="#flashcards" class="btn btn-sm btn-secondary">🎴 Luyện Flashcard nhóm này</a>
          </div>
        </section>
      `);
    });

    if (matchesSearch(ev.antonym_pairs, searchQuery)) {
      blocks.push(`
        <section class="card lesson-card" id="lesson-eng-antonyms">
          ${lessonHeader("eng-antonyms", "Phần 2. Bảng Từ trái nghĩa hay bẫy (20 cặp)", "Tiếng Anh chuyên ngành", "Tiếng_Anh_Chuyên_Ngành_Ngân_Hàng_Ôn_Thi_Vietcombank.pdf • Trang 4–5")}
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>Từ gốc</th><th>Từ trái nghĩa (Antonyms)</th><th>Giải nghĩa cặp đối lập</th></tr>
              </thead>
              <tbody>
                ${ev.antonym_pairs.map((p) => `
                  <tr>
                    <td><strong>${highlightText(p.term, searchQuery)}</strong></td>
                    <td>${highlightText(p.antonyms, searchQuery)}</td>
                    <td>${highlightText(p.meaning_vi, searchQuery)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>
      `);
    }

    if (matchesSearch(ev.core_vocab_tailieu, searchQuery)) {
      blocks.push(`
        <section class="card lesson-card" id="lesson-eng-core-20">
          ${lessonHeader("eng-core-20", "Danh sách 20 Từ vựng Chuyên ngành Trọng tâm (Tài liệu VCB)", "Tiếng Anh chuyên ngành", "Tài_Liệu_Ôn_Thi_Tuyển_Dụng_Vietcombank.pdf • Trang 8–9")}
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>Từ vựng (Term)</th><th>Từ đồng nghĩa hay gặp</th><th>Nghĩa tiếng Việt &amp; Ngữ cảnh Ngân hàng</th></tr>
              </thead>
              <tbody>
                ${ev.core_vocab_tailieu.map((c) => `
                  <tr>
                    <td><strong>${highlightText(c.term, searchQuery)}</strong></td>
                    <td>${highlightText(c.synonyms, searchQuery)}</td>
                    <td>${highlightText(c.meaning_vi, searchQuery)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>
      `);
    }
  }

  function renderExcelLessons(theory, blocks) {
    const ex = theory.excel_handbook;
    if (matchesSearch(ex.rules, searchQuery) || matchesSearch(ex.exam_tip, searchQuery)) {
      blocks.push(`
        <section class="card lesson-card" id="lesson-${escHtml(ex.rules.id)}">
          ${lessonHeader(ex.rules.id, ex.rules.title, "Excel", `${ex.source_file} • Trang ${ex.rules.source_page}`)}
          <div class="callout-tip"><strong>Mẹo học nhanh:</strong> ${highlightText(ex.exam_tip, searchQuery)}</div>
          <ul class="bullet-list">
            ${ex.rules.items.map((it) => `
              <li><strong>${highlightText(it.title, searchQuery)}:</strong> ${highlightText(it.detail, searchQuery)}</li>
            `).join("")}
          </ul>
        </section>
      `);
    }

    ex.function_groups.forEach((g) => {
      if (!matchesSearch(g, searchQuery)) return;
      blocks.push(`
        <section class="card lesson-card" id="lesson-${escHtml(g.id)}">
          ${lessonHeader(g.id, g.title, "Excel", `${ex.source_file} • Trang ${g.source_page}`)}
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>Tên hàm &amp; Cú pháp</th><th>Công dụng chính</th><th>Ví dụ minh họa &amp; Kết quả</th></tr>
              </thead>
              <tbody>
                ${g.functions.map((fn) => `
                  <tr>
                    <td><code>${highlightText(fn.syntax, searchQuery)}</code></td>
                    <td>${highlightText(fn.purpose, searchQuery)}</td>
                    <td><strong>${highlightText(fn.example, searchQuery)}</strong></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>
      `);
    });

    if (matchesSearch(ex.errors_section, searchQuery)) {
      blocks.push(`
        <section class="card lesson-card" id="lesson-${escHtml(ex.errors_section.id)}">
          ${lessonHeader(ex.errors_section.id, ex.errors_section.title, "Excel", `${ex.source_file} • Trang ${ex.errors_section.source_page}`)}
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>Mã lỗi</th><th>Nguyên nhân gây ra lỗi</th><th>Ví dụ dễ nhớ</th></tr>
              </thead>
              <tbody>
                ${ex.errors_section.errors.map((er) => `
                  <tr>
                    <td><span class="badge badge-red">${highlightText(er.code, searchQuery)}</span></td>
                    <td>${highlightText(er.cause, searchQuery)}</td>
                    <td><code>${highlightText(er.example, searchQuery)}</code></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>
      `);
    }
  }

  function renderTableHtml(tbl) {
    if (!tbl) return "";
    return `
      ${tbl.subtitle ? `<h4 style="margin:0.85rem 0 0.4rem;">${highlightText(tbl.subtitle, searchQuery)}</h4>` : ""}
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr>${tbl.headers.map((h) => `<th>${escHtml(h)}</th>`).join("")}</tr></thead>
          <tbody>
            ${tbl.rows.map((row) => `
              <tr>${row.map((cell, i) => `<td>${i === 0 ? `<strong>${highlightText(cell, searchQuery)}</strong>` : highlightText(cell, searchQuery)}</td>`).join("")}</tr>
            `).join("")}
          </tbody>
        </table>
      </div>
      ${tbl.note ? `<p style="font-size:0.86rem;color:var(--text-muted);font-style:italic;margin:0.4rem 0 0;">${highlightText(tbl.note, searchQuery)}</p>` : ""}
    `;
  }

  function renderVcbGeneral(theory, blocks, targetSubject) {
    const gen = theory.vcb_general;
    gen.sections.forEach((sec) => {
      if (targetSubject !== "all" && sec.subject !== targetSubject) return;
      if (!matchesSearch(sec, searchQuery)) return;

      let inner = "";
      if (sec.enterprise_table) inner += renderTableHtml(sec.enterprise_table);

      if (sec.subsections) {
        sec.subsections.forEach((sub) => {
          inner += `<h4 style="margin:0.9rem 0 0.4rem;color:var(--text-main);">${highlightText(sub.subtitle, searchQuery)}</h4>`;
          inner += `<ul class="bullet-list">${sub.bullets.map((b) => `
            <li><strong>${highlightText(b.label, searchQuery)}:</strong> ${highlightText(b.text, searchQuery)}</li>
          `).join("")}</ul>`;
        });
      }

      if (sec.debt_classification_table) inner += renderTableHtml(sec.debt_classification_table);
      if (sec.finance_indicators_table) inner += renderTableHtml(sec.finance_indicators_table);
      if (sec.products_table) inner += renderTableHtml(sec.products_table);

      if (sec.qa_items) {
        inner += `<div class="callout-tip">${highlightText(sec.note, searchQuery)}</div>`;
        inner += sec.qa_items.map((qa, idx) => `
          <div class="accordion-item">
            <button class="accordion-trigger" data-acc-btn="${escHtml(qa.id)}">
              <span>${idx + 1}. ${highlightText(qa.original_ref + ": " + qa.question, searchQuery)}</span>
              <span class="badge ${qa.explanation_origin === "tai_lieu" ? "badge-green" : "badge-blue"}">Xem đáp án</span>
            </button>
            <div class="accordion-body hidden" id="acc-${escHtml(qa.id)}">
              <div style="font-weight:700;color:var(--success);margin-bottom:0.4rem;">Đáp án: ${highlightText(qa.answer, searchQuery)}</div>
              <div>${highlightText(qa.explanation, searchQuery)}</div>
              <div class="source-meta">
                <span class="badge ${qa.explanation_origin === "tai_lieu" ? "badge-green" : "badge-blue"}">
                  ${qa.explanation_origin === "tai_lieu" ? "Giải thích từ tài liệu" : "Giải thích do AI bổ sung"}
                </span>
                <span>Nguồn: ${escHtml(gen.source_file)} • Trang ${qa.page}</span>
              </div>
            </div>
          </div>
        `).join("");
      }

      blocks.push(`
        <section class="card lesson-card" id="lesson-${escHtml(sec.id)}">
          ${lessonHeader(sec.id, sec.title, sec.subject, `${gen.source_file} • Trang ${sec.source_page}`)}
          ${inner}
        </section>
      `);
    });
  }

  function renderNd68(theory, blocks) {
    const nd = theory.nd68_2026;
    if (matchesSearch(nd.key_thresholds, searchQuery) || matchesSearch(nd.metadata, searchQuery)) {
      blocks.push(`
        <section class="card lesson-card" id="lesson-nd68-summary">
          ${lessonHeader("nd68-summary", "Nghị định 68/2026/NĐ-CP: Tóm tắt các mốc số liệu & thời hạn trọng tâm", "Kiến thức chung", `${nd.source_file} • 19 trang scan`)}
          <div class="callout-tip">
            <strong>${escHtml(nd.metadata.document_no)}</strong> (${escHtml(nd.metadata.date)}) — ${escHtml(nd.metadata.issuer)}.
            <div style="margin-top:0.5rem;">
              <button class="btn btn-sm btn-primary" id="btnStartNd68Quiz">📝 Làm ngay 25 câu trắc nghiệm NĐ 68/2026/NĐ-CP</button>
            </div>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Mốc / Ngưỡng trọng tâm</th><th>Nội dung quy định cốt lõi</th><th>Căn cứ</th></tr></thead>
              <tbody>
                ${nd.key_thresholds.map((t) => `
                  <tr>
                    <td><strong>${highlightText(t.milestone, searchQuery)}</strong></td>
                    <td>${highlightText(t.rule, searchQuery)}</td>
                    <td><span class="badge badge-gray">${escHtml(t.ref)}</span></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>
      `);
    }

    nd.chapters.forEach((ch) => {
      if (!matchesSearch(ch, searchQuery)) return;
      blocks.push(`
        <section class="card lesson-card" id="lesson-${escHtml(ch.id)}">
          ${lessonHeader(ch.id, "NĐ 68/2026 — " + ch.title, "Kiến thức chung", `${nd.source_file} • Trang ${ch.source_page}`)}
          ${ch.articles.map((art, aIdx) => {
            const accId = `${ch.id}-a${aIdx}`;
            const openByDefault = Boolean(searchQuery.trim().length >= 2);
            return `
              <div class="accordion-item">
                <button class="accordion-trigger" data-acc-btn="${escHtml(accId)}">
                  <span>${highlightText(art.article, searchQuery)}</span>
                  <span class="badge badge-gray">Trang ${escHtml(art.page)}</span>
                </button>
                <div class="accordion-body ${openByDefault ? "" : "hidden"}" id="acc-${escHtml(accId)}">
                  <ul class="bullet-list" style="margin:0;">
                    ${art.clauses.map((cl) => `<li>${highlightText(cl, searchQuery)}</li>`).join("")}
                  </ul>
                </div>
              </div>
            `;
          }).join("")}
        </section>
      `);
    });
  }

  function render(container, data) {
    const theory = data.theory;
    const allLessons = buildLessonRegistry(theory);
    const totalLessons = allLessons.length;
    const learnedLessons = allLessons.filter((l) => window.VCBStorage.isLessonLearned(l.id)).length;
    const pct = totalLessons ? Math.round((learnedLessons / totalLessons) * 100) : 0;

    const subjects = ["all", "Tiếng Anh chuyên ngành", "Excel", "Nghiệp vụ", "Kiến thức chung"];
    const visibleToc = allLessons.filter((l) => activeSubject === "all" || l.subject === activeSubject);

    const blocks = [];
    if (activeSubject === "all" || activeSubject === "Tiếng Anh chuyên ngành") {
      renderEnglishLessons(theory, blocks);
    }
    if (activeSubject === "all" || activeSubject === "Excel") {
      renderExcelLessons(theory, blocks);
    }
    if (activeSubject === "all" || activeSubject === "Nghiệp vụ" || activeSubject === "Kiến thức chung") {
      renderVcbGeneral(theory, blocks, activeSubject);
    }
    if (activeSubject === "all" || activeSubject === "Kiến thức chung") {
      renderNd68(theory, blocks);
    }

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Học Lý Thuyết &amp; Tài Liệu Trọng Tâm</h1>
          <p class="page-subtitle">Bao phủ 100% nội dung lý thuyết từ 4 tài liệu gốc (gồm toàn bộ 5 Chương / 19 Điều Nghị định 68/2026/NĐ-CP)</p>
        </div>
        <div style="min-width:220px;">
          <div style="display:flex;justify-content:space-between;font-size:0.85rem;font-weight:700;margin-bottom:4px;">
            <span>Tiến độ lý thuyết</span>
            <span>${learnedLessons}/${totalLessons} bài (${pct}%)</span>
          </div>
          <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
      </div>

      <div class="filter-bar" style="justify-content:space-between;">
        <div style="display:flex;flex-wrap:wrap;gap:0.45rem;">
          ${subjects.map((s) => `
            <button class="pill ${activeSubject === s ? "active" : ""}" data-theory-subj="${escHtml(s)}">
              ${s === "all" ? "Tất cả môn" : escHtml(s)}
            </button>
          `).join("")}
        </div>
        <input type="search" class="input search-input" id="theorySearchInput" placeholder="🔍 Tìm kiếm công thức, luật, từ vựng, điều khoản..." value="${escHtml(searchQuery)}" />
      </div>

      <div class="theory-layout">
        <aside class="card toc-sidebar">
          <div style="font-weight:800;font-size:0.95rem;color:var(--vcb-primary);">Mục lục bài học (${visibleToc.length})</div>
          <ul class="toc-list">
            ${visibleToc.map((l) => {
              const ok = window.VCBStorage.isLessonLearned(l.id);
              return `
                <li>
                  <button class="toc-item ${ok ? "learned" : ""}" data-scroll-to="lesson-${escHtml(l.id)}">
                    <span>${escHtml(l.title)}</span>
                    <span>${ok ? "✅" : ""}</span>
                  </button>
                </li>
              `;
            }).join("")}
          </ul>
        </aside>

        <div>
          ${blocks.length ? blocks.join("") : `
            <div class="card" style="text-align:center;padding:2.5rem 1rem;">
              <h3>Không tìm thấy nội dung phù hợp với "${escHtml(searchQuery)}"</h3>
              <button class="btn btn-secondary" id="btnClearTheorySearch">Xóa bộ lọc tìm kiếm</button>
            </div>
          `}
        </div>
      </div>
    `;

    container.querySelectorAll("[data-theory-subj]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSubject = btn.getAttribute("data-theory-subj");
        render(container, data);
      });
    });

    const searchEl = document.getElementById("theorySearchInput");
    if (searchEl) {
      searchEl.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        const pos = e.target.selectionStart;
        render(container, data);
        const reFocus = document.getElementById("theorySearchInput");
        if (reFocus) {
          reFocus.focus();
          reFocus.setSelectionRange(pos, pos);
        }
      });
    }

    const clearBtn = document.getElementById("btnClearTheorySearch");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        searchQuery = "";
        render(container, data);
      });
    }

    container.querySelectorAll("[data-scroll-to]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.getAttribute("data-scroll-to"));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    container.querySelectorAll("[data-toggle-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-toggle-lesson");
        const nowLearned = window.VCBStorage.toggleLessonLearned(id);
        render(container, data);
        window.VCBApp.toast(nowLearned ? "Đã đánh dấu hoàn thành bài học!" : "Đã bỏ đánh dấu bài học.");
      });
    });

    container.querySelectorAll("[data-acc-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const body = document.getElementById("acc-" + btn.getAttribute("data-acc-btn"));
        if (body) body.classList.toggle("hidden");
      });
    });

    const nd68QuizBtn = document.getElementById("btnStartNd68Quiz");
    if (nd68QuizBtn) {
      nd68QuizBtn.addEventListener("click", () => {
        window.VCBExam.startExamById("exam-nd68-2026");
      });
    }
  }

  window.VCBTheory = {
    render,
    getTotalLessonsCount(data) {
      return data && data.theory ? buildLessonRegistry(data.theory).length : 0;
    }
  };
})();
