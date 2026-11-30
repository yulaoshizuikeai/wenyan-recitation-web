export type AppTheme = "light" | "dark";

const THEME_STORAGE_KEY = "wenyan_minimal_theme";

/**
 * Get current active theme
 */
export function getStoredTheme(): AppTheme {
  if (typeof window === "undefined") return "light";
  try {
    const stored = window.localStorage?.getItem(THEME_STORAGE_KEY) as AppTheme | null;
    if (stored === "light" || stored === "dark") {
      return stored;
    }
  } catch {
    // Ignore storage access errors
  }
  // Check system preference
  try {
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
  } catch {
    // Ignore matchMedia errors
  }
  return "light";
}

/**
 * Apply theme to document element
 */
export function applyTheme(theme: AppTheme): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  if (theme === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    }
  } catch {
    // Ignore storage quota or security errors
  }
}

/**
 * Toggle theme between light and dark
 */
export function toggleTheme(current: AppTheme): AppTheme {
  const next: AppTheme = current === "light" ? "dark" : "light";
  applyTheme(next);
  return next;
}
