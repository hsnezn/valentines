(() => {
  const v = window.Valentine;
  if (!v) return;
  if (!v.requireUnlocked()) return;

  const lockBtn = v.$("#lock-again");
  if (lockBtn) {
    lockBtn.addEventListener("click", () => {
      v.setUnlocked(false);
      location.replace("./index.html");
    });
  }
})();
