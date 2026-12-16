import {
  THEME_KEY,
  parseStoredTheme,
  resolveTheme,
  systemTheme,
  toggleTheme,
  type Theme,
} from "./themePreference";

const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

function storedTheme(): Theme | null {
  return parseStoredTheme(localStorage.getItem(THEME_KEY));
}

let currentTheme: Theme = resolveTheme(
  storedTheme(),
  systemTheme(darkQuery.matches)
);

function reflect(): void {
  const root = document.firstElementChild;
  root?.setAttribute("data-theme", currentTheme);
  root?.classList.toggle("dark", currentTheme === "dark");
  document
    .querySelector("#theme-btn")
    ?.setAttribute("aria-label", currentTheme);

  // Fill <meta name="theme-color"> with the computed background colour so
  // Android's browser chrome matches the page background.
  const bg = window.getComputedStyle(document.body).backgroundColor;
  document
    .querySelector("meta[name='theme-color']")
    ?.setAttribute("content", bg);
}

function setup(): void {
  reflect();
  document.querySelector("#theme-btn")?.addEventListener("click", () => {
    currentTheme = toggleTheme(currentTheme);
    localStorage.setItem(THEME_KEY, currentTheme);
    reflect();
  });
}

setup();

// Re-run after View Transitions navigation.
document.addEventListener("astro:after-swap", setup);

// Carry the theme-color value across View Transitions to prevent the
// Android navigation bar from flashing during page transitions.
document.addEventListener("astro:before-swap", event => {
  const color = document
    .querySelector("meta[name='theme-color']")
    ?.getAttribute("content");
  if (color) {
    (event as { newDocument: Document }).newDocument
      .querySelector("meta[name='theme-color']")
      ?.setAttribute("content", color);
  }
});

// Follow OS dark/light changes. A stored choice still wins, and nothing is written to storage.
darkQuery.addEventListener("change", ({ matches }) => {
  currentTheme = resolveTheme(storedTheme(), systemTheme(matches));
  reflect();
});
