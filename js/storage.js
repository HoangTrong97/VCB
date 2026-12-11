(function () {
  const STORAGE_KEY = "vcb_prep_v1";

  const DEFAULT_STATE = {
    theme: "light",
    learnedLessons: {},
    knownVocab: {},
    examHistory: [],
    mistakes: {}
  };

  function cloneDefault() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefault();
      const parsed = JSON.parse(raw);
      return {
        theme: parsed.theme === "dark" ? "dark" : "light",
        learnedLessons: parsed.learnedLessons && typeof parsed.learnedLessons === "object" ? parsed.learnedLessons : {},
        knownVocab: parsed.knownVocab && typeof parsed.knownVocab === "object" ? parsed.knownVocab : {},
        examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
        mistakes: parsed.mistakes && typeof parsed.mistakes === "object" ? parsed.mistakes : {}
      };
    } catch (e) {
      console.warn("Lỗi đọc localStorage, dùng trạng thái mặc định:", e);
      return cloneDefault();
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error("Không thể lưu localStorage:", e);
    }
  }

  let state = loadState();

  window.VCBStorage = {
    getState() {
      return state;
    },
    getTheme() {
      return state.theme;
    },
    setTheme(theme) {
      state.theme = theme === "dark" ? "dark" : "light";
      saveState(state);
    },
    isLessonLearned(lessonId) {
      return Boolean(state.learnedLessons[lessonId]);
    },
    toggleLessonLearned(lessonId) {
      if (state.learnedLessons[lessonId]) {
        delete state.learnedLessons[lessonId];
      } else {
        state.learnedLessons[lessonId] = true;
      }
      saveState(state);
      return Boolean(state.learnedLessons[lessonId]);
    },
    getLearnedCount() {
      return Object.keys(state.learnedLessons).length;
    },
    isVocabKnown(vocabId) {
      return Boolean(state.knownVocab[vocabId]);
    },
    setVocabKnown(vocabId, known) {
      if (known) {
        state.knownVocab[vocabId] = true;
      } else {
        delete state.knownVocab[vocabId];
      }
      saveState(state);
    },
    getKnownVocabCount() {
      return Object.keys(state.knownVocab).length;
    },
    addExamRecord(record) {
      state.examHistory.unshift(record);
      if (state.examHistory.length > 200) {
        state.examHistory = state.examHistory.slice(0, 200);
      }
      saveState(state);
    },
    getExamHistory() {
      return state.examHistory;
    },
    recordWrongQuestions(questionIds) {
      const now = new Date().toISOString();
      questionIds.forEach((qid) => {
        const prev = state.mistakes[qid];
        state.mistakes[qid] = {
          wrongCount: prev ? (prev.wrongCount || 1) + 1 : 1,
          lastWrongAt: now,
          mastered: false
        };
      });
      saveState(state);
    },
    markMistakeMastered(qid, mastered = true) {
      if (!state.mistakes[qid]) return;
      state.mistakes[qid].mastered = Boolean(mastered);
      saveState(state);
    },
    removeMistake(qid) {
      delete state.mistakes[qid];
      saveState(state);
    },
    getMistakesMap() {
      return state.mistakes;
    },
    getActiveMistakeIds() {
      return Object.keys(state.mistakes).filter((qid) => !state.mistakes[qid].mastered);
    },
    exportJSON() {
      const payload = {
        app: "vcb-exam-prep",
        version: 1,
        exportedAt: new Date().toISOString(),
        data: state
      };
      return JSON.stringify(payload, null, 2);
    },
    importJSON(rawText) {
      const parsed = JSON.parse(rawText);
      const data = parsed && parsed.data ? parsed.data : parsed;
      if (!data || typeof data !== "object") {
        throw new Error("Tệp JSON không hợp lệ.");
      }
      state = {
        theme: data.theme === "dark" ? "dark" : "light",
        learnedLessons: data.learnedLessons && typeof data.learnedLessons === "object" ? data.learnedLessons : {},
        knownVocab: data.knownVocab && typeof data.knownVocab === "object" ? data.knownVocab : {},
        examHistory: Array.isArray(data.examHistory) ? data.examHistory : [],
        mistakes: data.mistakes && typeof data.mistakes === "object" ? data.mistakes : {}
      };
      saveState(state);
      return state;
    },
    resetAll() {
      state = cloneDefault();
      saveState(state);
    }
  };
})();
