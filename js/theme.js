
(function () {
  const STORAGE_KEY = "auroraTheme";
  const root = document.documentElement;
  const DARK_COLOR = "#101820";
  const LIGHT_COLOR = "#f3f6f1";

  function readSavedTheme() {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch (error) {
      return null;
    }
  }

  function systemTheme() {
    return window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === "light" ? LIGHT_COLOR : DARK_COLOR;
    updateToggle(theme);
  }

  function updateToggle(theme) {
    const button = document.querySelector("[data-theme-toggle]");
    if (!button) return;
    const isLight = theme === "light";
    button.textContent = isLight ? "☾" : "☀";
    button.setAttribute("aria-pressed", String(isLight));
    const label = isLight ? "Включить тёмную тему" : "Включить светлую тему";
    button.setAttribute("aria-label", label);
    button.title = label;
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (error) {
    }
  }

  function toggleTheme() {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    applyTheme(next);
    saveTheme(next);
  }

  applyTheme(readSavedTheme() || systemTheme());

  document.addEventListener("DOMContentLoaded", function () {
    const button = document.querySelector("[data-theme-toggle]");
    if (button) button.addEventListener("click", toggleTheme);
    updateToggle(root.dataset.theme);

    const query = window.matchMedia("(prefers-color-scheme: light)");
    query.addEventListener("change", function (event) {
      if (readSavedTheme()) return;
      applyTheme(event.matches ? "light" : "dark");
    });
  });
})();
