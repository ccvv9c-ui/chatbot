import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const getInitialTheme = () => {
    const saved = localStorage.getItem('grg-theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  const [theme, setTheme] = useState(() => {
    try { return getInitialTheme(); } catch { return 'light'; }
  });

  const [isHighContrast, setIsHighContrast] = useState(() => {
    try { return localStorage.getItem('grg-contrast') === 'high'; } catch { return false; }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try { localStorage.setItem('grg-theme', theme); } catch {}
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    if (isHighContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }
    try { localStorage.setItem('grg-contrast', isHighContrast ? 'high' : 'normal'); } catch {}
  }, [isHighContrast]);

  const toggle = () => setTheme(t => t === 'dark' ? 'light' : 'dark');
  const toggleContrast = () => setIsHighContrast(v => !v);

  return (
    <ThemeContext.Provider value={{ theme, toggle, isDark: theme === 'dark', isHighContrast, toggleContrast }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
