(function () {
  const { escHtml, formatDuration } = window.VCBData;

  let appData = null;

  function toast(msg, isError = false) {
    const wrap = document.getElementById("toastContainer");
    if (!wrap) return;
    const el = document.createElement("div");
    el.className = "toast" + (isError ? " error" : "");
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 3200);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const icon = document.getElementById("themeIcon");
    if (icon) icon.textContent = theme === "dark" ? "☀️" : "🌙";
  }

  function updateMistakeBadge() {
    const badge = document.getElementById("navMistakeCount");
    if (!badge) return;
    const count = window.VCBStorage.getActiveMistakeIds().length;
    badge.textContent = count;
    badge.classList.toggle("hidden", count === 0);
  }

  function renderDashboard(container, data) {
    const totalQs = data.questions.length;
    const totalLessons = window.VCBTheory.getTotalLessonsCount(data);
    const learnedLessons = window.VCBStorage.getLearnedCount();
    const totalVocab = window.VCBFlashcards.getTotalCount(data);
    const knownVocab = window.VCBStorage.getKnownVocabCount();
    const history = window.VCBStorage.getExamHistory();
    const activeMistakes = window.VCBStorage.getActiveMistakeIds().length;
    const avgScore = history.length
      ? (history.reduce((acc, r) => acc + r.score10, 0) / history.length).toFixed(2)
      : "—";

    const subjectCounts = {};
    data.questions.forEach((q) => {
      subjectCounts[q.subject] = (subjectCounts[q.subject] || 0) + 1;
    });

    const aiQuestionCount = data.questions.filter((q) => q.is_ai_generated_question).length;
    const pdfQuestionCount = totalQs - aiQuestionCount;

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Tổng Quan Ôn Thi Vietcombank</h1>
          <p class="page-subtitle">Hệ thống học tập &amp; thi thử offline bám sát 100% tài liệu đầu vào (${data.manifest.exams.length} bộ đề • ${totalQs} câu hỏi • 13 văn bản pháp luật)</p>
        </div>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
          <a href="#theory" class="btn btn-secondary">📚 Học lý thuyết</a>
          <a href="#exams" class="btn btn-primary">📝 Vào phòng thi thử</a>
        </div>
      </div>

      <div class="grid-4" style="margin-bottom:1.25rem;">
        <div class="card stat-card">
          <div class="stat-label">Ngân hàng câu hỏi</div>
          <div class="stat-value">${totalQs} câu</div>
          <div class="stat-foot">${pdfQuestionCount} câu PDF gốc + ${aiQuestionCount} câu pháp luật &amp; quy định</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">Tiến độ lý thuyết</div>
          <div class="stat-value">${learnedLessons} / ${totalLessons}</div>
          <div class="progress-bar"><div class="progress-fill" style="width:${totalLessons ? Math.round((learnedLessons / totalLessons) * 100) : 0}%"></div></div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">Từ vựng Flashcard</div>
          <div class="stat-value">${knownVocab} / ${totalVocab}</div>
          <div class="progress-bar"><div class="progress-fill" style="width:${totalVocab ? Math.round((knownVocab / totalVocab) * 100) : 0}%"></div></div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">Lượt thi &amp; Điểm TB</div>
          <div class="stat-value">${history.length} lượt</div>
          <div class="stat-foot">Điểm TB: <strong>${avgScore}</strong> • Sổ lỗi sai: <strong style="color:var(--danger);">${activeMistakes}</strong></div>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:1.25rem;">
        <div class="card">
          <h3 style="margin-top:0;color:var(--vcb-primary);">Cơ cấu ngân hàng câu hỏi theo môn</h3>
          <div style="display:flex;flex-direction:column;gap:0.65rem;">
            ${Object.entries(subjectCounts).map(([subj, cnt]) => {
              const pct = Math.round((cnt / totalQs) * 100);
              return `
                <div>
                  <div style="display:flex;justify-content:space-between;font-size:0.88rem;font-weight:700;margin-bottom:3px;">
                    <span>${escHtml(subj)}</span>
                    <span>${cnt} câu (${pct}%)</span>
                  </div>
                  <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <div class="card">
          <h3 style="margin-top:0;color:var(--vcb-primary);">Lối tắt luyện tập nhanh</h3>
          <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0.6rem;">
            <button class="btn btn-secondary" data-quick-exam="exam-luat-tctd-2024">🏦 Luật TCTD 2024</button>
            <button class="btn btn-secondary" data-quick-exam="exam-tt39-2016">💳 TT 39/2016 &amp; Cho vay</button>
            <button class="btn btn-secondary" data-quick-exam="exam-luat-dn-2020">🏢 Luật DN 59/2020</button>
            <button class="btn btn-secondary" data-quick-exam="exam-nd168-2025">📜 NĐ 168/2025 ĐKDN</button>
            <button class="btn btn-secondary" data-quick-exam="exam-eng-de1">🇬🇧 Tiếng Anh Đề 1</button>
            <button class="btn btn-secondary" data-quick-exam="exam-excel-100">📊 100 câu Excel</button>
            <a href="#flashcards" class="btn btn-secondary">🎴 Flashcard Từ vựng</a>
            <a href="#practice" class="btn btn-primary">🎲 Tạo đề ngẫu nhiên</a>
          </div>
        </div>
      </div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem;">
          <h3 style="margin:0;">Lịch sử làm bài gần đây</h3>
          <a href="#history" class="btn btn-sm btn-secondary">Xem tất cả &amp; Sao lưu</a>
        </div>
        ${history.length === 0 ? `
          <p style="color:var(--text-muted);margin:0;">Bạn chưa hoàn thành bài thi nào. Hãy chọn một đề trong mục <strong>Thi thử</strong> hoặc <strong>Luyện chủ đề</strong>!</p>
        ` : `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Bài thi</th><th>Ngày giờ</th><th>Kết quả</th><th>Điểm</th><th>Thời gian</th><th></th></tr></thead>
              <tbody>
                ${history.slice(0, 5).map((rec) => `
                  <tr>
                    <td><strong>${escHtml(rec.title)}</strong></td>
                    <td>${new Date(rec.date).toLocaleString("vi-VN")}</td>
                    <td>${rec.correctCount}/${rec.total}</td>
                    <td><strong>${rec.score10}/10</strong></td>
                    <td>${formatDuration(rec.elapsedSec)}</td>
                    <td><button class="btn btn-sm btn-secondary" data-view-record="${escHtml(rec.id)}">Xem lại</button></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;

    container.querySelectorAll("[data-quick-exam]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.VCBExam.startExamById(btn.getAttribute("data-quick-exam"));
      });
    });

    container.querySelectorAll("[data-view-record]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-view-record");
        const rec = history.find((r) => r.id === id);
        if (rec) window.VCBExam.renderResult(container, data, rec);
      });
    });
  }

  function renderHistoryAndBackup(container, data) {
    const history = window.VCBStorage.getExamHistory();

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Lịch Sử Thi &amp; Sao Lưu Dữ Liệu</h1>
          <p class="page-subtitle">Toàn bộ tiến độ học lý thuyết, flashcard, lịch sử thi và sổ lỗi sai được lưu trên trình duyệt của bạn</p>
        </div>
      </div>

      <div class="card" style="margin-bottom:1.25rem;">
        <h3 style="margin-top:0;color:var(--vcb-primary);">Xuất / Nhập dữ liệu cá nhân (JSON)</h3>
        <p style="color:var(--text-muted);font-size:0.9rem;margin-top:0;">
          Dùng để sao lưu tiến độ học tập hoặc chuyển dữ liệu sang trình duyệt/máy tính khác.
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:0.65rem;align-items:center;">
          <button class="btn btn-primary" id="btnExportData">⬇ Xuất dữ liệu (JSON)</button>
          <label class="btn btn-secondary" style="cursor:pointer;">
            ⬆ Nhập dữ liệu (JSON)
            <input type="file" id="inpImportData" accept=".json,application/json" style="display:none;" />
          </label>
          <button class="btn btn-danger" id="btnResetAllData" style="margin-left:auto;">🗑 Xóa toàn bộ dữ liệu</button>
        </div>
      </div>

      <div class="card">
        <h3 style="margin-top:0;">Toàn bộ lịch sử thi (${history.length} lượt)</h3>
        ${history.length === 0 ? `
          <p style="color:var(--text-muted);">Chưa có bài thi nào được ghi nhận.</p>
        ` : `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Bài thi</th><th>Loại</th><th>Thời điểm</th><th>Đúng/Tổng</th><th>Điểm</th><th>Thời gian</th><th>Chi tiết</th></tr></thead>
              <tbody>
                ${history.map((rec) => `
                  <tr>
                    <td><strong>${escHtml(rec.title)}</strong></td>
                    <td><span class="badge badge-gray">${rec.mode === "mock_exam" ? "Thi thử" : rec.mode === "mistake_retry" ? "Ôn lỗi sai" : "Luyện tập"}</span></td>
                    <td>${new Date(rec.date).toLocaleString("vi-VN")}</td>
                    <td>${rec.correctCount}/${rec.total}</td>
                    <td><strong>${rec.score10}/10</strong></td>
                    <td>${formatDuration(rec.elapsedSec)}</td>
                    <td><button class="btn btn-sm btn-secondary" data-h-view="${escHtml(rec.id)}">Xem lại</button></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;

    document.getElementById("btnExportData").addEventListener("click", () => {
      const jsonStr = window.VCBStorage.exportJSON();
      const blob = new Blob([jsonStr], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, "");
      a.href = url;
      a.download = `vcb-prep-backup-${dateStr}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      toast("Đã xuất file sao lưu JSON!");
    });

    document.getElementById("inpImportData").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          window.VCBStorage.importJSON(String(reader.result));
          applyTheme(window.VCBStorage.getTheme());
          updateMistakeBadge();
          toast("Đã khôi phục dữ liệu thành công!");
          renderHistoryAndBackup(container, data);
        } catch (err) {
          toast("Lỗi nhập file JSON: " + err.message, true);
        }
      };
      reader.readAsText(file, "utf-8");
    });

    document.getElementById("btnResetAllData").addEventListener("click", () => {
      if (confirm("Bạn có chắc muốn xóa toàn bộ tiến độ bài học, flashcard, lịch sử thi và sổ lỗi sai? Thao tác này không thể hoàn tác.")) {
        window.VCBStorage.resetAll();
        applyTheme(window.VCBStorage.getTheme());
        updateMistakeBadge();
        toast("Đã đặt lại toàn bộ dữ liệu.");
        renderHistoryAndBackup(container, data);
      }
    });

    container.querySelectorAll("[data-h-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-h-view");
        const rec = history.find((r) => r.id === id);
        if (rec) window.VCBExam.renderResult(container, data, rec);
      });
    });
  }

  function getRouteFromHash() {
    const raw = (window.location.hash || "#dashboard").replace(/^#/, "");
    const valid = new Set(["dashboard", "theory", "flashcards", "exams", "practice", "mistakes", "history"]);
    return valid.has(raw) ? raw : "dashboard";
  }

  function renderCurrentRoute() {
    if (!appData) return;
    if (window.VCBExam.hasActiveSession()) {
      window.VCBExam.stopTimer();
    }
    const route = getRouteFromHash();
    const container = document.getElementById("appMain");

    document.querySelectorAll(".nav-link").forEach((el) => {
      el.classList.toggle("active", el.getAttribute("data-nav") === route);
    });
    const nav = document.getElementById("mainNav");
    if (nav) nav.classList.remove("open");

    if (route === "dashboard") renderDashboard(container, appData);
    else if (route === "theory") window.VCBTheory.render(container, appData);
    else if (route === "flashcards") window.VCBFlashcards.render(container, appData);
    else if (route === "exams") window.VCBExam.renderCatalog(container, appData);
    else if (route === "practice") window.VCBExam.renderPracticeBuilder(container, appData);
    else if (route === "mistakes") window.VCBMistakes.render(container, appData);
    else if (route === "history") renderHistoryAndBackup(container, appData);
  }

  function navigate(route) {
    if (window.location.hash === "#" + route) {
      renderCurrentRoute();
    } else {
      window.location.hash = "#" + route;
    }
  }

  async function init() {
    applyTheme(window.VCBStorage.getTheme());
    updateMistakeBadge();

    const themeBtn = document.getElementById("btnThemeToggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const next = window.VCBStorage.getTheme() === "dark" ? "light" : "dark";
        window.VCBStorage.setTheme(next);
        applyTheme(next);
      });
    }

    const menuBtn = document.getElementById("btnMenuToggle");
    const nav = document.getElementById("mainNav");
    if (menuBtn && nav) {
      menuBtn.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
    }

    window.addEventListener("hashchange", renderCurrentRoute);

    try {
      appData = await window.VCBData.loadAllData();
      renderCurrentRoute();
    } catch (err) {
      const container = document.getElementById("appMain");
      container.innerHTML = `
        <div class="card" style="border-left:4px solid var(--danger);">
          <h2 style="margin-top:0;color:var(--danger);">Lỗi khởi tạo dữ liệu</h2>
          <p>${escHtml(err.message)}</p>
        </div>
      `;
    }
  }

  window.VCBApp = {
    toast,
    navigate,
    updateMistakeBadge,
    getData() {
      return appData;
    }
  };

  document.addEventListener("DOMContentLoaded", init);
})();
