(function () {
  function setup() {
    const grid = document.querySelector(".reader-grid");
    if (!grid || document.querySelector(".mobile-reader-tabs")) return;
    grid.id = "reader-layout";
    grid.dataset.mobileView = "task";
    const controls = document.createElement("div");
    controls.className = "mobile-reader-tabs";
    controls.setAttribute("aria-label", "Lernansicht");
    controls.innerHTML =
      '<button class="btn active" data-view="task" aria-pressed="true" aria-controls="reader-layout">▤ Aufgabe</button><button class="btn" data-view="work" aria-pressed="false" aria-controls="reader-layout">✎ Antworten & Lösungen</button>';
    grid.before(controls);
    controls.addEventListener("click", (event) => {
      const button = event.target.closest("[data-view]");
      if (!button) return;
      grid.dataset.mobileView = button.dataset.view;
      for (const option of controls.querySelectorAll("button")) {
        const active = option === button;
        option.classList.toggle("active", active);
        option.setAttribute("aria-pressed", String(active));
      }
      controls.scrollIntoView({ block: "start", behavior: "instant" });
    });
  }
  window.addEventListener("hashchange", setup);
  setup();
})();
