(() => {
  const v = window.Valentine;
  if (!v) return;
  if (!v.requireUnlocked()) return;

  function render() {
    const grid = v.$("#gallery-grid");
    if (!grid) return;
    grid.innerHTML = "";
    v.galleryImages.forEach((src) => {
      const frame = document.createElement("div");
      frame.className = "photo";
      const img = document.createElement("img");
      img.loading = "lazy";
      img.alt = "Photo";
      img.src = src;
      frame.appendChild(img);
      grid.appendChild(frame);
    });
  }

  const poemLink = v.$("#gallery-poem");
  if (poemLink) {
    poemLink.addEventListener("click", () => {
      v.setPoemSelection("gallery");
    });
  }

  render();
})();
