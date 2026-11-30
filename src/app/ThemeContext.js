'use client';

import { createContext, useContext, useEffect, useSyncExternalStore } from 'react';

const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {},
});

const listeners = new Set();

function getClientTheme() {
  if (typeof window === 'undefined') return 'light';
  const saved = window.localStorage.getItem('porto-theme');
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getServerTheme() {
  return 'light';
}

function subscribe(callback) {
  listeners.add(callback);
  const onStorage = (e) => {
    if (e.key === 'porto-theme') callback();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener('storage', onStorage);
  };
}

function setStoredTheme(next) {
  window.localStorage.setItem('porto-theme', next);
  document.documentElement.setAttribute('data-theme', next);
  listeners.forEach((cb) => cb());
}

export function ThemeProvider({ children }) {
  const theme = useSyncExternalStore(subscribe, getClientTheme, getServerTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setStoredTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}