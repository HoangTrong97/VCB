(function () {
  let cache = null;

  async function fetchJson(path) {
    const res = await fetch(path);
    if (!res.ok) throw new Error("HTTP " + res.status + " khi tải " + path);
    return res.json();
  }

  async function loadAllData() {
    if (cache) return cache;

    let rawData = null;

    // Ưu tiên fetch trực tiếp JSON khi chạy qua HTTP server local
    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      try {
        const manifest = await fetchJson("data/manifest.json");
        const qPromises = manifest.question_files.map((p) => fetchJson(p));
        const tKeys = Object.keys(manifest.theory_files);
        const tPromises = tKeys.map((k) => fetchJson(manifest.theory_files[k]));

        const [qArrays, tArrays] = await Promise.all([
          Promise.all(qPromises),
          Promise.all(tPromises)
        ]);

        const questions = qArrays.flat();
        const theory = {};
        tKeys.forEach((k, idx) => {
          theory[k] = tArrays[idx];
        });

        rawData = { manifest, questions, theory };
      } catch (err) {
        console.warn("Fetch JSON thất bại, chuyển sang bundle.js:", err);
      }
    }

    // Fallback sang window.VCB_DATA khi mở trực tiếp file://
    if (!rawData && window.VCB_DATA) {
      rawData = window.VCB_DATA;
    }

    if (!rawData) {
      throw new Error("Không thể tải dữ liệu ôn tập. Vui lòng kiểm tra data/bundle.js hoặc chạy qua server local.");
    }

    const byId = {};
    const subjectsMap = {};
    const examsMap = {};

    rawData.questions.forEach((q) => {
      byId[q.id] = q;
      if (!subjectsMap[q.subject]) subjectsMap[q.subject] = new Set();
      subjectsMap[q.subject].add(q.topic);
      if (!examsMap[q.exam]) examsMap[q.exam] = [];
      examsMap[q.exam].push(q);
    });

    cache = {
      manifest: rawData.manifest,
      questions: rawData.questions,
      theory: rawData.theory,
      byId,
      subjectsMap,
      examsMap
    };

    return cache;
  }

  function escHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatQuestionHtml(text) {
    const escaped = escHtml(text);
    return escaped.replace(/&lt;u&gt;(.*?)&lt;\/u&gt;/g, "<u>$1</u>");
  }

  function formatDuration(seconds) {
    const s = Math.max(0, Math.floor(seconds));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return String(m).padStart(2, "0") + ":" + String(rem).padStart(2, "0");
  }

  window.VCBData = {
    loadAllData,
    escHtml,
    formatQuestionHtml,
    formatDuration
  };
})();
