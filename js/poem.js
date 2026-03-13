(() => {
  const v = window.Valentine;
  if (!v) return;
  if (!v.requireUnlocked()) return;

  const { key, meta, title: titleOverride, text: textOverride } = v.getPoemSelection();
  const entry = v.poemLibrary[key] ?? v.poemLibrary.memory;

  const title = v.$("#poem-title");
  const metaEl = v.$("#poem-meta");
  const text = v.$("#poem-text");
  const audio = v.$("#poem-audio");
  const shareBtn = v.$("#poem-share");

  if (title) title.textContent = titleOverride && titleOverride.length > 0 ? titleOverride : entry.title;
  if (metaEl) metaEl.textContent = meta && meta.length > 0 ? meta : entry.meta;
  if (text) text.textContent = textOverride && textOverride.length > 0 ? textOverride : entry.text;

  if (audio) {
    audio.pause();
    audio.currentTime = 0;
    const source = audio.querySelector("source");
    if (source) {
      // If the key starts with "quiz-", try that exact file (e.g. quiz-0-1-2.mp3).
      // If it fails to load (user didn't record every combo), you could have a fallback,
      // but for now we just try the exact match.
      source.src = `./assets/audio/${key}.mp3`;
      
      // Handle fallback if specific quiz file is missing
      source.onerror = () => {
        if (key.startsWith("quiz-")) {
            console.log("Specific quiz audio missing, falling back to generic quiz.mp3");
            // Remove the error handler to avoid infinite loop if quiz.mp3 is also missing
            source.onerror = null;
            source.src = "./assets/audio/quiz.mp3";
            audio.load();
        }
      };

      audio.load();
    }
  }

  if (shareBtn && metaEl) {
    shareBtn.addEventListener("click", async () => {
      const url = location.href;
      try {
        await navigator.clipboard.writeText(url);
        metaEl.textContent = "Link copied.";
        setTimeout(() => {
          metaEl.textContent = meta && meta.length > 0 ? meta : entry.meta;
        }, 1200);
      } catch {
        metaEl.textContent = "Copy failed. You can copy the URL manually.";
      }
    });
  }
})();
