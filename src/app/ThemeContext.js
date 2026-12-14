'use client';

import { createContext, useContext, useEffect, useSyncExternalStore } from 'react';

const ThemeContext = createContext({
  theme: 'light',
  accent: 'marigold',
  toggleTheme: () => {},
  setAccent: () => {},
});

const VALID_THEMES = ['light', 'dark'];
const VALID_ACCENTS = ['marigold', 'mint', 'cobalt'];

const themeListeners = new Set();
const accentListeners = new Set();

function getClientTheme() {
  if (typeof window === 'undefined') return 'light';
  const saved = window.localStorage.getItem('porto-theme');
  if (VALID_THEMES.includes(saved)) return saved;
  return 'light';
}

function getClientAccent() {
  if (typeof window === 'undefined') return 'marigold';
  const saved = window.localStorage.getItem('porto-accent');
  if (VALID_ACCENTS.includes(saved)) return saved;
  return 'marigold';
}

function getServerTheme() {
  return 'light';
}

function getServerAccent() {
  return 'marigold';
}

function subscribeTheme(callback) {
  themeListeners.add(callback);
  const onStorage = (e) => {
    if (e.key === 'porto-theme') callback();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    themeListeners.delete(callback);
    window.removeEventListener('storage', onStorage);
  };
}

function subscribeAccent(callback) {
  accentListeners.add(callback);
  const onStorage = (e) => {
    if (e.key === 'porto-accent') callback();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    accentListeners.delete(callback);
    window.removeEventListener('storage', onStorage);
  };
}

function writeTheme(next) {
  window.localStorage.setItem('porto-theme', next);
  document.documentElement.setAttribute('data-theme', next);
  themeListeners.forEach((cb) => cb());
}

function writeAccent(next) {
  window.localStorage.setItem('porto-accent', next);
  document.documentElement.setAttribute('data-accent', next);
  accentListeners.forEach((cb) => cb());
}

export function ThemeProvider({ children }) {
  const theme = useSyncExternalStore(subscribeTheme, getClientTheme, getServerTheme);
  const accent = useSyncExternalStore(subscribeAccent, getClientAccent, getServerAccent);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', accent);
  }, [accent]);

  const toggleTheme = () => {
    writeTheme(theme === 'light' ? 'dark' : 'light');
  };

  const setAccent = (next) => {
    if (VALID_ACCENTS.includes(next)) {
      writeAccent(next);
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, accent, toggleTheme, setAccent }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
