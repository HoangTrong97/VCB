(function () {
  const { escHtml } = window.VCBData;

  let allCards = [];
  let filteredCards = [];
  let currentFilter = "all";
  let currentIndex = 0;
  let isFlipped = false;
  let keyBound = false;

  function buildCards(theory) {
    const vocabData = theory.eng_vocab;
    const cards = [];

    vocabData.synonym_groups.forEach((grp) => {
      grp.items.forEach((item) => {
        cards.push({
          id: item.id,
          groupKey: grp.id,
          groupTitle: grp.title,
          kind: "Đồng nghĩa",
          term: item.term,
          relatedLabel: "Từ đồng nghĩa (Synonyms)",
          relatedValue: item.synonyms,
          meaning_vi: item.meaning_vi,
          example: item.example || ""
        });
      });
    });

    vocabData.antonym_pairs.forEach((pair) => {
      cards.push({
        id: pair.id,
        groupKey: "antonyms",
        groupTitle: "Bảng Từ trái nghĩa hay bẫy",
        kind: "Trái nghĩa",
        term: pair.term,
        relatedLabel: "Từ trái nghĩa (Antonyms)",
        relatedValue: pair.antonyms,
        meaning_vi: pair.meaning_vi,
        example: ""
      });
    });

    return cards;
  }

  function applyFilter(filterKey) {
    currentFilter = filterKey;
    if (filterKey === "all") {
      filteredCards = [...allCards];
    } else if (filterKey === "unknown") {
      filteredCards = allCards.filter((c) => !window.VCBStorage.isVocabKnown(c.id));
    } else {
      filteredCards = allCards.filter((c) => c.groupKey === filterKey);
    }
    currentIndex = 0;
    isFlipped = false;
  }

  function shuffleCurrent() {
    for (let i = filteredCards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [filteredCards[i], filteredCards[j]] = [filteredCards[j], filteredCards[i]];
    }
    currentIndex = 0;
    isFlipped = false;
  }

  function render(container, data) {
    if (!allCards.length) {
      allCards = buildCards(data.theory);
      applyFilter(currentFilter);
    }

    const totalAll = allCards.length;
    const knownCount = allCards.filter((c) => window.VCBStorage.isVocabKnown(c.id)).length;
    const pct = totalAll ? Math.round((knownCount / totalAll) * 100) : 0;

    const filterButtons = [
      { key: "all", label: `Tất cả (${totalAll})` },
      { key: "eng-syn-1", label: "1.1 Tín dụng & Rủi ro (17)" },
      { key: "eng-syn-2", label: "1.2 TCDN & Kế toán (15)" },
      { key: "eng-syn-3", label: "1.3 Vĩ mô & Tiền tệ (15)" },
      { key: "eng-syn-4", label: "1.4 Thanh toán & Pháp lý (21)" },
      { key: "antonyms", label: "Từ trái nghĩa (20)" },
      { key: "unknown", label: `Chưa thuộc (${totalAll - knownCount})` }
    ];

    const card = filteredCards[currentIndex];
    const isKnown = card ? window.VCBStorage.isVocabKnown(card.id) : false;

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Flashcard Từ Vựng Tiếng Anh Chuyên Ngành</h1>
          <p class="page-subtitle">68 thuật ngữ đồng nghĩa + 20 cặp từ trái nghĩa hay bẫy • Bấm vào thẻ hoặc nhấn <code>Space</code> để lật</p>
        </div>
        <div style="min-width:220px;">
          <div style="display:flex;justify-content:space-between;font-size:0.85rem;font-weight:700;margin-bottom:4px;">
            <span>Đã thuộc</span>
            <span>${knownCount}/${totalAll} (${pct}%)</span>
          </div>
          <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
      </div>

      <div class="filter-bar">
        ${filterButtons.map((b) => `
          <button class="pill ${currentFilter === b.key ? "active" : ""}" data-fc-filter="${b.key}">${escHtml(b.label)}</button>
        `).join("")}
      </div>

      ${!card ? `
        <div class="card" style="text-align:center;padding:2.5rem 1rem;">
          <h3>Tuyệt vời! Bạn đã thuộc hết các thẻ trong bộ lọc này.</h3>
          <p style="color:var(--text-muted);">Chọn "Tất cả" để ôn lại hoặc chuyển sang làm đề thi Tiếng Anh.</p>
          <button class="btn btn-primary" id="btnFcShowAll">Xem tất cả thẻ</button>
        </div>
      ` : `
        <div class="flashcard-stage">
          <div class="flashcard ${isFlipped ? "flipped" : ""}" id="flashcardBox" role="button" tabindex="0" aria-label="Lật thẻ từ vựng">
            <div class="flashcard-face flashcard-front">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
                <span class="badge badge-green">${escHtml(card.kind)} • ${escHtml(card.groupTitle)}</span>
                <span class="badge ${isKnown ? "badge-blue" : "badge-gray"}">${isKnown ? "✓ Đã thuộc" : "Chưa thuộc"}</span>
              </div>
              <div class="flashcard-term">${escHtml(card.term)}</div>
              <div style="text-align:center;color:var(--text-muted);font-size:0.85rem;">
                Thẻ ${currentIndex + 1} / ${filteredCards.length} • Nhấn để xem nghĩa &amp; đồng/trái nghĩa
              </div>
            </div>
            <div class="flashcard-face flashcard-back">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="badge badge-green">${escHtml(card.term)}</span>
                <span style="font-size:0.8rem;color:var(--text-muted);">Thẻ ${currentIndex + 1} / ${filteredCards.length}</span>
              </div>
              <div style="margin:0.75rem 0;">
                <div class="flashcard-meaning">${escHtml(card.meaning_vi)}</div>
                <div style="margin-top:0.75rem;padding:0.65rem 0.9rem;background:var(--bg-card);border-radius:8px;border:1px solid var(--border-color);">
                  <div style="font-size:0.78rem;font-weight:700;color:var(--text-muted);text-transform:uppercase;">${escHtml(card.relatedLabel)}</div>
                  <div style="font-weight:700;color:var(--vcb-primary);margin-top:2px;">${escHtml(card.relatedValue)}</div>
                </div>
                ${card.example ? `
                  <div style="margin-top:0.6rem;font-size:0.88rem;color:var(--text-muted);font-style:italic;text-align:center;">
                    "${escHtml(card.example)}"
                  </div>
                ` : ""}
              </div>
              <div style="text-align:center;font-size:0.8rem;color:var(--text-muted);">Nhấn lại để quay về mặt trước</div>
            </div>
          </div>
        </div>

        <div class="flashcard-controls">
          <div style="display:flex;gap:0.5rem;">
            <button class="btn btn-secondary" id="btnFcPrev">← Trước</button>
            <button class="btn btn-secondary" id="btnFcNext">Tiếp →</button>
            <button class="btn btn-secondary" id="btnFcShuffle">🔀 Tráo thẻ</button>
          </div>
          <div style="display:flex;gap:0.5rem;">
            <button class="btn ${!isKnown ? "btn-primary" : "btn-secondary"}" id="btnFcNeedReview">Cần ôn lại</button>
            <button class="btn ${isKnown ? "btn-primary" : "btn-accent"}" id="btnFcKnown">✓ Đánh dấu đã thuộc</button>
          </div>
        </div>
      `}
    `;

    // Bind events
    container.querySelectorAll("[data-fc-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyFilter(btn.getAttribute("data-fc-filter"));
        render(container, data);
      });
    });

    const btnShowAll = document.getElementById("btnFcShowAll");
    if (btnShowAll) {
      btnShowAll.addEventListener("click", () => {
        applyFilter("all");
        render(container, data);
      });
    }

    const box = document.getElementById("flashcardBox");
    if (box) {
      box.addEventListener("click", () => {
        isFlipped = !isFlipped;
        box.classList.toggle("flipped", isFlipped);
      });
    }

    const prevBtn = document.getElementById("btnFcPrev");
    const nextBtn = document.getElementById("btnFcNext");
    const shufBtn = document.getElementById("btnFcShuffle");
    const knownBtn = document.getElementById("btnFcKnown");
    const reviewBtn = document.getElementById("btnFcNeedReview");

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        currentIndex = (currentIndex - 1 + filteredCards.length) % filteredCards.length;
        isFlipped = false;
        render(container, data);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % filteredCards.length;
        isFlipped = false;
        render(container, data);
      });
    }
    if (shufBtn) {
      shufBtn.addEventListener("click", () => {
        shuffleCurrent();
        render(container, data);
        window.VCBApp.toast("Đã tráo ngẫu nhiên thứ tự thẻ!");
      });
    }
    if (knownBtn && card) {
      knownBtn.addEventListener("click", () => {
        window.VCBStorage.setVocabKnown(card.id, true);
        if (currentFilter === "unknown") {
          applyFilter("unknown");
        } else if (filteredCards.length > 1) {
          currentIndex = (currentIndex + 1) % filteredCards.length;
        }
        isFlipped = false;
        render(container, data);
      });
    }
    if (reviewBtn && card) {
      reviewBtn.addEventListener("click", () => {
        window.VCBStorage.setVocabKnown(card.id, false);
        if (filteredCards.length > 1) {
          currentIndex = (currentIndex + 1) % filteredCards.length;
        }
        isFlipped = false;
        render(container, data);
      });
    }

    if (!keyBound) {
      keyBound = true;
      document.addEventListener("keydown", (e) => {
        if (window.location.hash !== "#flashcards") return;
        const tag = (e.target && e.target.tagName) || "";
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
        if (!filteredCards.length) return;

        if (e.code === "Space") {
          e.preventDefault();
          const b = document.getElementById("flashcardBox");
          if (b) {
            isFlipped = !isFlipped;
            b.classList.toggle("flipped", isFlipped);
          }
        } else if (e.code === "ArrowRight") {
          currentIndex = (currentIndex + 1) % filteredCards.length;
          isFlipped = false;
          render(document.getElementById("appMain"), window.VCBApp.getData());
        } else if (e.code === "ArrowLeft") {
          currentIndex = (currentIndex - 1 + filteredCards.length) % filteredCards.length;
          isFlipped = false;
          render(document.getElementById("appMain"), window.VCBApp.getData());
        }
      });
    }
  }

  window.VCBFlashcards = {
    render,
    getTotalCount(data) {
      if (!allCards.length && data && data.theory) {
        allCards = buildCards(data.theory);
        applyFilter(currentFilter);
      }
      return allCards.length || 88;
    }
  };
})();
