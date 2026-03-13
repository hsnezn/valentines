(() => {
  const v = window.Valentine;
  if (!v) return;
  if (!v.isUnlocked()) return;

  const STORE_BGM_ON = "bgmOn";
  const STORE_BGM_VOL = "bgmVol";
  const STORE_BGM_TIME = "bgmTime";

  function getSavedTime() {
    const raw = localStorage.getItem(STORE_BGM_TIME);
    const n = Number(raw);
    return Number.isFinite(n) ? n : 0;
  }

  function saveTime(time) {
    localStorage.setItem(STORE_BGM_TIME, String(time));
  }

  function isOn() {
    return localStorage.getItem(STORE_BGM_ON) === "1";
  }

  function setOn(value) {
    if (value) localStorage.setItem(STORE_BGM_ON, "1");
    else localStorage.removeItem(STORE_BGM_ON);
  }

  function getVol() {
    const raw = localStorage.getItem(STORE_BGM_VOL);
    const n = raw == null ? 0.35 : Number(raw);
    if (!Number.isFinite(n)) return 0.35;
    return Math.max(0, Math.min(1, n));
  }

  function setVol(value) {
    const n = Number(value);
    if (!Number.isFinite(n)) return;
    localStorage.setItem(STORE_BGM_VOL, String(Math.max(0, Math.min(1, n))));
  }

  const audio = document.createElement("audio");
  audio.src = "./assets/audio/bgm.mp3";
  audio.loop = true;
  audio.preload = "auto";
  audio.volume = getVol();
  audio.currentTime = getSavedTime();
  audio.playsInline = true;

  // Save time periodically
  setInterval(() => {
    if (!audio.paused) {
      saveTime(audio.currentTime);
    }
  }, 1000);

  // Save on page unload
  window.addEventListener("beforeunload", () => {
     if (!audio.paused) saveTime(audio.currentTime);
  });

  const wrap = document.createElement("div");
  wrap.className = "bgm";
  wrap.setAttribute("role", "region");
  wrap.setAttribute("aria-label", "Background music");

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "bgm__btn";

  const slider = document.createElement("input");
  slider.type = "range";
  slider.className = "bgm__vol";
  slider.min = "0";
  slider.max = "1";
  slider.step = "0.05";
  slider.value = String(audio.volume);
  slider.setAttribute("aria-label", "Music volume");

  const hint = document.createElement("div");
  hint.className = "bgm__hint";
  hint.textContent = "Tap to play";

  function setHintVisible(visible) {
    hint.style.display = visible ? "block" : "none";
  }

  function render() {
    const playing = !audio.paused;
    btn.textContent = playing ? "Music: On" : "Music: Off";
    btn.setAttribute("aria-pressed", playing ? "true" : "false");
  }

  async function tryPlay() {
    try {
      await audio.play();
      setOn(true);
      setHintVisible(false);
    } catch {
      setOn(false);
      setHintVisible(true);
    } finally {
      render();
    }
  }

  function pause() {
    audio.pause();
    setOn(false);
    render();
    setHintVisible(false);
  }

  btn.addEventListener("click", async () => {
    if (!v.isUnlocked()) return;
    if (audio.paused) await tryPlay();
    else pause();
  });

  slider.addEventListener("input", () => {
    const vol = Number(slider.value);
    audio.volume = vol;
    setVol(vol);
  });

  audio.addEventListener("play", render);
  audio.addEventListener("pause", render);

  wrap.appendChild(btn);
  wrap.appendChild(slider);
  wrap.appendChild(hint);
  document.body.appendChild(wrap);

  render();
  if (isOn()) {
    tryPlay();
  } else {
    setHintVisible(false);
  }
})();
