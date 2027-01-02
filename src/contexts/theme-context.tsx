import { type ReactNode, createContext, useContext, useState } from "react";

import { type TTheme, applyTheme, getTheme } from "@/lib";

interface IThemeContext {
  theme: TTheme;
  selectTheme: (theme: TTheme) => void;
}

const ThemeContext = createContext<IThemeContext | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<TTheme>(getTheme);

  function selectTheme(newTheme: TTheme) {
    applyTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    setTheme(newTheme);
  }

  return <ThemeContext value={{ theme, selectTheme }}>{children}</ThemeContext>;
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) throw new Error("useTheme must be used inside ThemeProvider");

  return context;
}
