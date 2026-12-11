(function () {
  const { escHtml, formatQuestionHtml } = window.VCBData;

  let filterSubject = "all";
  let filterStatus = "active"; // active | mastered | all

  function render(container, data) {
    const mistakesMap = window.VCBStorage.getMistakesMap();
    const allIds = Object.keys(mistakesMap);

    const items = allIds
      .map((qid) => {
        const q = data.byId[qid];
        if (!q) return null;
        return { q, meta: mistakesMap[qid] };
      })
      .filter(Boolean);

    const activeCount = items.filter((it) => !it.meta.mastered).length;
    const masteredCount = items.filter((it) => it.meta.mastered).length;

    const filtered = items.filter((it) => {
      if (filterSubject !== "all" && it.q.subject !== filterSubject) return false;
      if (filterStatus === "active" && it.meta.mastered) return false;
      if (filterStatus === "mastered" && !it.meta.mastered) return false;
      return true;
    });

    const subjects = ["all", "Tiếng Anh chuyên ngành", "Excel", "Nghiệp vụ", "Kiến thức chung"];

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Sổ Lỗi Sai</h1>
          <p class="page-subtitle">Tự động lưu các câu bạn làm sai khi thi thử &amp; luyện tập để ôn lại đến khi nắm vững</p>
        </div>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
          <button class="btn btn-primary" id="btnRetryMistakes" ${filtered.length === 0 ? "disabled" : ""}>
            🔁 Luyện lại ${filtered.length} câu đang lọc
          </button>
        </div>
      </div>

      <div class="grid-3" style="margin-bottom:1rem;">
        <div class="card stat-card">
          <div class="stat-label">Tổng câu từng sai</div>
          <div class="stat-value">${items.length}</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">Cần ôn lại</div>
          <div class="stat-value" style="color:var(--danger);">${activeCount}</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">Đã khắc phục</div>
          <div class="stat-value" style="color:var(--success);">${masteredCount}</div>
        </div>
      </div>

      <div class="filter-bar">
        ${subjects.map((s) => `
          <button class="pill ${filterSubject === s ? "active" : ""}" data-m-subj="${escHtml(s)}">
            ${s === "all" ? "Tất cả môn" : escHtml(s)}
          </button>
        `).join("")}
      </div>

      <div class="filter-bar">
        <button class="pill ${filterStatus === "active" ? "active" : ""}" data-m-status="active">Cần ôn lại (${activeCount})</button>
        <button class="pill ${filterStatus === "mastered" ? "active" : ""}" data-m-status="mastered">Đã khắc phục (${masteredCount})</button>
        <button class="pill ${filterStatus === "all" ? "active" : ""}" data-m-status="all">Tất cả (${items.length})</button>
      </div>

      ${!filtered.length ? `
        <div class="card" style="text-align:center;padding:2.5rem 1rem;">
          <h3>${items.length === 0 ? "Sổ lỗi sai đang trống!" : "Không có câu nào trong bộ lọc này."}</h3>
          <p style="color:var(--text-muted);">
            ${items.length === 0
              ? "Khi bạn làm bài thi thử hoặc luyện chủ đề, mọi câu trả lời sai sẽ tự động được gom vào đây."
              : "Thử đổi bộ lọc trạng thái hoặc môn học."}
          </p>
          <a href="#exams" class="btn btn-primary">Đi tới phòng Thi thử</a>
        </div>
      ` : `
        <div style="display:flex;flex-direction:column;gap:0.85rem;">
          ${filtered.map(({ q, meta }) => `
            <div class="card">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.5rem;margin-bottom:0.55rem;">
                <div style="display:flex;flex-wrap:wrap;gap:0.4rem;align-items:center;">
                  <span class="badge badge-green">${escHtml(q.subject)}</span>
                  <span class="badge badge-gray">${escHtml(q.topic)}</span>
                  <span class="badge badge-red">Sai ${meta.wrongCount || 1} lần</span>
                  ${meta.mastered ? `<span class="badge badge-blue">✓ Đã khắc phục</span>` : ""}
                </div>
                <div style="display:flex;gap:0.4rem;">
                  <button class="btn btn-sm btn-secondary" data-m-toggle="${escHtml(q.id)}">
                    ${meta.mastered ? "Đưa lại vào cần ôn" : "✓ Đánh dấu đã thuộc"}
                  </button>
                  <button class="btn btn-sm btn-secondary" data-m-del="${escHtml(q.id)}" title="Xóa khỏi sổ lỗi sai">✕</button>
                </div>
              </div>
              <div class="question-text" style="margin-bottom:0.6rem;">${formatQuestionHtml(q.question)}</div>
              <div style="font-weight:700;color:var(--success);margin-bottom:0.45rem;">
                Đáp án đúng: ${escHtml(q.answer)}. ${escHtml(q.options[q.answer])}
              </div>
              <div class="explanation-box">
                <div style="white-space:pre-line;">${escHtml(q.explanation)}</div>
                ${q.formula_or_steps ? `<div class="formula-box">${escHtml(q.formula_or_steps)}</div>` : ""}
                <div class="source-meta">
                  <span class="badge ${q.explanation_origin === "tai_lieu" ? "badge-green" : "badge-blue"}">
                    ${q.explanation_origin === "tai_lieu" ? "Giải thích từ tài liệu" : "Giải thích do AI bổ sung"}
                  </span>
                  <span>Nguồn: ${escHtml(q.source.file)} • Trang ${q.source.page} • Câu ${q.source.original_no}</span>
                </div>
              </div>
            </div>
          `).join("")}
        </div>
      `}
    `;

    container.querySelectorAll("[data-m-subj]").forEach((btn) => {
      btn.addEventListener("click", () => {
        filterSubject = btn.getAttribute("data-m-subj");
        render(container, data);
      });
    });

    container.querySelectorAll("[data-m-status]").forEach((btn) => {
      btn.addEventListener("click", () => {
        filterStatus = btn.getAttribute("data-m-status");
        render(container, data);
      });
    });

    container.querySelectorAll("[data-m-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.getAttribute("data-m-toggle");
        const cur = mistakesMap[qid];
        window.VCBStorage.markMistakeMastered(qid, !(cur && cur.mastered));
        window.VCBApp.updateMistakeBadge();
        render(container, data);
      });
    });

    container.querySelectorAll("[data-m-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.getAttribute("data-m-del");
        window.VCBStorage.removeMistake(qid);
        window.VCBApp.updateMistakeBadge();
        render(container, data);
      });
    });

    const retryBtn = document.getElementById("btnRetryMistakes");
    if (retryBtn) {
      retryBtn.addEventListener("click", () => {
        const qs = filtered.map((it) => it.q);
        window.VCBExam.startCustomSession({
          title: `Ôn lại Sổ lỗi sai (${qs.length} câu)`,
          mode: "mistake_retry",
          questions: qs,
          durationMinutes: 0,
          instantFeedback: true
        });
      });
    }
  }

  window.VCBMistakes = { render };
})();
