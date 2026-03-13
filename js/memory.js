(() => {
  const v = window.Valentine;
  if (!v) return;
  if (!v.requireUnlocked()) return;

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  const icons = ["🌹", "🍓", "🎀", "✨", "🍫", "💌"];
  let state = null;

  function renderCard(cardId) {
    const card = state.deck.find((c) => c.id === cardId);
    const btn = v.$(`.card-btn[data-id="${cardId}"]`);
    if (!card || !btn) return;
    btn.textContent = card.flipped || card.matched ? card.icon : "❔";
    btn.classList.toggle("is-flipped", card.flipped && !card.matched);
    btn.classList.toggle("is-matched", card.matched);
    btn.setAttribute("aria-disabled", card.matched ? "true" : "false");
  }

  function flip(cardId) {
    if (!state || state.busy) return;
    const card = state.deck.find((c) => c.id === cardId);
    if (!card || card.matched || card.flipped) return;

    card.flipped = true;
    renderCard(cardId);

    if (state.first == null) {
      state.first = cardId;
      return;
    }

    state.second = cardId;
    state.moves += 1;
    v.$("#memory-moves").textContent = `Moves: ${state.moves}`;

    const first = state.deck.find((c) => c.id === state.first);
    const second = state.deck.find((c) => c.id === state.second);
    if (!first || !second) return;

    if (first.icon === second.icon) {
      first.matched = true;
      second.matched = true;
      first.flipped = false;
      second.flipped = false;
      state.pairs += 1;
      v.$("#memory-found").textContent = `Pairs: ${state.pairs}/6`;
      renderCard(first.id);
      renderCard(second.id);
      state.first = null;
      state.second = null;
      if (state.pairs === 6) {
        v.setPoemSelection("memory");
        setTimeout(() => location.replace("./poem.html"), 350);
      }
      return;
    }

    state.busy = true;
    setTimeout(() => {
      first.flipped = false;
      second.flipped = false;
      renderCard(first.id);
      renderCard(second.id);
      state.first = null;
      state.second = null;
      state.busy = false;
    }, 650);
  }

  function reset() {
    const deck = shuffle([...icons, ...icons]).map((icon, idx) => ({
      id: idx,
      icon,
      flipped: false,
      matched: false,
    }));

    state = {
      deck,
      first: null,
      second: null,
      moves: 0,
      pairs: 0,
      busy: false,
    };

    v.$("#memory-moves").textContent = "Moves: 0";
    v.$("#memory-found").textContent = "Pairs: 0/6";

    const board = v.$("#memory-board");
    board.innerHTML = "";
    deck.forEach((card) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "card-btn";
      btn.dataset.id = String(card.id);
      btn.setAttribute("role", "gridcell");
      btn.setAttribute("aria-label", "Card");
      btn.textContent = "❔";
      btn.addEventListener("click", () => flip(card.id));
      board.appendChild(btn);
    });
  }

  const resetBtn = v.$("#memory-reset");
  if (resetBtn) resetBtn.addEventListener("click", reset);
  reset();
})();
