import React, { createContext, useContext, useState } from 'react';
import { THEMES, Theme, ThemeName } from './tokens';

interface ThemeCtx {
  theme: Theme;
  themeName: ThemeName;
  setTheme: (name: ThemeName) => void;
}

const ThemeContext = createContext<ThemeCtx>({
  theme: THEMES.warm,
  themeName: 'warm',
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeName, setThemeName] = useState<ThemeName>('warm');
  return (
    <ThemeContext.Provider value={{ theme: THEMES[themeName], themeName, setTheme: setThemeName }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
