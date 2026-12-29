import { createContext, useContext, useEffect, useState } from 'react';

const VALID_THEMES = ['default', 'light', 'dark'];

const getInitialTheme = () => {
  const saved = localStorage.getItem('theme');
  if (saved && VALID_THEMES.includes(saved)) {
    return saved;
  }
  return 'default';
};

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setThemeState] = useState(getInitialTheme);

  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  const setTheme = (nextTheme) => {
    if (VALID_THEMES.includes(nextTheme)) {
      setThemeState(nextTheme);
    }
  };

  const toggleTheme = () => {
    setThemeState((prev) => {
      if (prev === 'default') return 'light';
      if (prev === 'light') return 'dark';
      return 'default';
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme, themes: VALID_THEMES }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook
export const useTheme = () => useContext(ThemeContext);
