export const themes = ["light", "dark"] as const;

export type TTheme = (typeof themes)[number];

export function getTheme(): TTheme {
  const saved = localStorage.getItem("theme");

  const theme = themes.find((theme) => theme === saved);
  if (theme) return theme;

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

let appliedTheme = getTheme();

export function applyTheme(theme: TTheme) {
  if (theme === appliedTheme) return;
  appliedTheme = theme;

  function updateClass() {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }

  if (!document.startViewTransition) {
    updateClass();
    return;
  }

  document.startViewTransition(updateClass).ready.catch(() => {});
}
