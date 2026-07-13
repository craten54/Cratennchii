export type Theme = "dark" | "light";

export const DEFAULT_THEME: Theme = "dark";

const THEME_STORAGE_KEY = "theme";

const isTheme = (value: unknown): value is Theme =>
  value === "dark" || value === "light";

/**
 * Reads the persisted theme from localStorage. Access to localStorage can throw
 * (private browsing, disabled storage, security policies), so failures are
 * logged and reported as "no stored theme" instead of crashing the caller.
 */
export function readStoredTheme(): Theme | null {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return isTheme(saved) ? saved : null;
  } catch (error) {
    console.warn("Failed to read theme from localStorage:", error);
    return null;
  }
}

/**
 * Persists the theme to localStorage, returning whether the write succeeded.
 * localStorage.setItem can throw (quota exceeded, disabled storage), so the
 * failure is surfaced to the caller rather than silently swallowed.
 */
export function writeStoredTheme(theme: Theme): boolean {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    return true;
  } catch (error) {
    console.warn("Failed to persist theme to localStorage:", error);
    return false;
  }
}
