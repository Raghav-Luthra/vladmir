import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export type ThemePalette = "brown" | "blue";

interface ThemeContextType {
  theme: ThemePalette;
  setTheme: (theme: ThemePalette) => void;
}

const STORAGE_KEY = "vladimir-portfolio-theme";

const ThemeContext = createContext<ThemeContextType | null>(null);

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setThemeState] = useState<ThemePalette>(() => {
    if (typeof window === "undefined") return "blue";
    try {
      const saved = window.localStorage?.getItem(STORAGE_KEY);
      return saved === "brown" ? "brown" : "blue";
    } catch {
      return "blue";
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      window.localStorage?.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  const setTheme = (next: ThemePalette) => {
    setThemeState(next);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
