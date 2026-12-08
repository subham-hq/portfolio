/**
 * THEME
 *
 * The site follows the visitor's system setting. The toggle in the header
 * overrides it, and that choice is remembered in localStorage.
 *
 *   No stored choice  → no `data-theme` attribute; CSS follows
 *                       prefers-color-scheme, live.
 *   Stored choice     → `data-theme="light" | "dark"` on <html>, set before
 *                       first paint by the inline script in layout.tsx.
 *
 * The attribute and the media query are the only sources of truth, so nothing
 * here keeps state of its own.
 */

export type Theme = "light" | "dark";

export const STORAGE_KEY = "theme";

/** Must match --bg in globals.css. Drives the browser chrome on mobile. */
export const THEME_COLOR: Record<Theme, string> = {
  light: "#ffffff",
  dark: "#0b0b0b",
};

/** The theme on screen right now: the stored choice, else the system's. */
export function currentTheme(): Theme {
  const chosen = document.documentElement.getAttribute("data-theme");
  if (chosen === "light" || chosen === "dark") return chosen;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/**
 * The viewport metadata renders two theme-color tags, one per system scheme.
 * When the visitor overrides the system, both must carry the chosen colour or
 * the browser chrome keeps following the OS.
 */
export function syncThemeColor(theme: Theme): void {
  document
    .querySelectorAll('meta[name="theme-color"]')
    .forEach((meta) => meta.setAttribute("content", THEME_COLOR[theme]));
}

export function toggleTheme(): Theme {
  const next: Theme = currentTheme() === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Storage blocked (some private modes). The change still applies to this
    // page view; it just will not be remembered.
  }
  syncThemeColor(next);
  return next;
}
