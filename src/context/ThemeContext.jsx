import React, { createContext, useContext, useEffect, useState } from 'react';
import { THEME_KEY, loadThemePreference, rememberTheme, updateRememberedTheme, forgetTheme } from './themePreference.mjs';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  // The initial client render matches the pre-rendered HTML.
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [themeReady, setThemeReady] = useState(false);
  const [savedPreference, setSavedPreference] = useState(null);
  const [preferenceMessage, setPreferenceMessage] = useState('');

  useEffect(() => {
    let saved = null;
    try { saved = loadThemePreference(window.localStorage); } catch {}
    setSavedPreference(saved);
    setIsDarkMode(saved ? saved.theme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches);
    setThemeReady(true);

    const sync = (event) => {
      if (event && event.type === 'storage' && event.key !== THEME_KEY && event.key !== null) return;
      try {
        const record = loadThemePreference(window.localStorage);
        setSavedPreference(record);
        if (record && event?.type === 'storage') setIsDarkMode(record.theme === 'dark');
      } catch {}
    };
    window.addEventListener('storage', sync);
    window.addEventListener('focus', sync);
    const interval = window.setInterval(sync, 60 * 1000);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('focus', sync);
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    if (themeReady) document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode, themeReady]);

  const toggleTheme = () => {
    const next = !isDarkMode;
    setIsDarkMode(next);
    if (!savedPreference) return;
    try {
      const updated = updateRememberedTheme(window.localStorage, next ? 'dark' : 'light');
      setSavedPreference(updated);
      setPreferenceMessage(updated ? 'Saved theme updated.' : 'The saved preference expired or was removed.');
    } catch {
      setPreferenceMessage('Could not update saved theme. Your current display has changed; check browser site-data settings.');
    }
  };

  const enableThemeMemory = () => {
    try {
      const record = rememberTheme(window.localStorage, isDarkMode ? 'dark' : 'light');
      setSavedPreference(record);
      setPreferenceMessage('Your theme preference is now remembered for 90 days.');
    } catch {
      setPreferenceMessage('Browser storage is unavailable. Your display choice has not been saved.');
    }
  };

  const disableThemeMemory = () => {
    try {
      forgetTheme(window.localStorage);
      setSavedPreference(null);
      setPreferenceMessage('Saved theme removed. Your current display stays unchanged until you reload.');
    } catch {
      setPreferenceMessage('Could not remove the saved preference. Please clear this site’s browser data directly.');
    }
  };

  return <ThemeContext.Provider value={{
    isDarkMode, toggleTheme, themeReady, savedPreference, preferenceMessage, enableThemeMemory, disableThemeMemory
  }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) throw new Error('useTheme must be used within a ThemeProvider');
  return context;
}
