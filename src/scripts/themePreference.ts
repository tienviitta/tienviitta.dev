/**
 * Pure rules for the light/dark theme. No DOM or storage access here, so the
 * rules can be tested directly. `theme.ts` does the reading, writing and
 * reflecting around them.
 *
 * Only a user's explicit choice is stored. A system change never writes to
 * storage, so it can't overwrite a choice the user made.
 */

export type Theme = "light" | "dark";

export const THEME_KEY = "theme";

/** A stored value counts only if it is a known theme. Anything else means no choice. */
export function parseStoredTheme(value: string | null): Theme | null {
  return value === "light" || value === "dark" ? value : null;
}

export function systemTheme(prefersDark: boolean): Theme {
  return prefersDark ? "dark" : "light";
}

/** A stored choice wins. Without one, the theme follows the system. */
export function resolveTheme(stored: Theme | null, system: Theme): Theme {
  return stored ?? system;
}

export function toggleTheme(current: Theme): Theme {
  return current === "light" ? "dark" : "light";
}
