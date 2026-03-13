(() => {
  const v = window.Valentine;
  if (!v) return;
  if (!v.requireUnlocked()) return;

  let timer = null;
  let timeLeft = 15;
  let score = 0;

  function placeHeart() {
    const area = v.$("#tap-area");
    const heart = v.$("#tap-heart");
    if (!area || !heart) return;
    const padding = 10;
    const maxX = area.clientWidth - heart.offsetWidth - padding;
    const maxY = area.clientHeight - heart.offsetHeight - padding;
    const x = padding + Math.max(0, Math.floor(Math.random() * Math.max(1, maxX)));
    const y = padding + Math.max(0, Math.floor(Math.random() * Math.max(1, maxY)));
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;
  }

  function reset() {
    if (timer) clearInterval(timer);
    timer = null;
    timeLeft = 15;
    score = 0;
    v.$("#tap-score").textContent = "Score: 0";
    v.$("#tap-time").textContent = "Time: 15";
    placeHeart();
  }

  function start() {
    if (timer) return;
    timer = setInterval(() => {
      timeLeft -= 1;
      v.$("#tap-time").textContent = `Time: ${timeLeft}`;
      if (timeLeft <= 0) {
        clearInterval(timer);
        timer = null;
        v.setPoemSelection("tap", `Score: ${score} hearts collected.`);
        location.replace("./poem.html");
      }
    }, 1000);
  }

  const startBtn = v.$("#tap-start");
  const heartBtn = v.$("#tap-heart");

  if (startBtn) startBtn.addEventListener("click", start);
  if (heartBtn) {
    heartBtn.addEventListener("click", () => {
      if (!timer) return;
      score += 1;
      v.$("#tap-score").textContent = `Score: ${score}`;
      placeHeart();
    });
  }

  window.addEventListener("resize", placeHeart);
  reset();
})();
