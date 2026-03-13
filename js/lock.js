(() => {
  const v = window.Valentine;
  if (!v) return;

  if (v.isUnlocked()) {
    location.replace("./menu.html");
    return;
  }

  const form = v.$("#lock-form");
  const input = v.$("#password");
  const error = v.$("#lock-error");
  if (!form || !input || !error) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    error.textContent = "";
    const entered = input.value ?? "";
    if (entered === v.PASSWORD) {
      input.value = "";
      v.setUnlocked(true);
      location.replace("./menu.html");
      return;
    }
    error.textContent = "Wrong password. Try again.";
    input.select();
  });
})();
