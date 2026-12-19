(function () {
  const key = "mein-b1-theme";
  let theme = "light";
  try {
    theme =
      localStorage.getItem(key) ||
      (window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light");
  } catch {}
  if (!["light", "dark"].includes(theme)) theme = "light";
  function apply() {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    const button = document.getElementById("theme-toggle");
    if (button) {
      button.textContent = theme === "dark" ? "☀ Hell" : "☾ Dunkel";
      button.setAttribute("aria-pressed", String(theme === "dark"));
      button.setAttribute(
        "aria-label",
        theme === "dark" ? "Hellmodus einschalten" : "Dunkelmodus einschalten",
      );
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === "dark" ? "#111426" : "#5446d6";
  }
  apply();
  document.addEventListener("DOMContentLoaded", () => {
    apply();
    document.getElementById("theme-toggle")?.addEventListener("click", () => {
      theme = theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(key, theme);
      } catch {}
      apply();
    });
    const menu = document.getElementById("nav-toggle"),
      nav = document.getElementById("main-nav");
    function close() {
      nav.classList.remove("is-open");
      menu.setAttribute("aria-expanded", "false");
      menu.setAttribute("aria-label", "Menü öffnen");
      menu.textContent = "☰ Menü";
    }
    menu?.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      menu.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
      menu.textContent = open ? "✕ Schließen" : "☰ Menü";
    });
    window.addEventListener("hashchange", close);
  });
})();
