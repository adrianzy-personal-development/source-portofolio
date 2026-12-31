'use client';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

type Theme = 'dark' | 'glass' | 'retro';
type ThemeContextValue = { theme: Theme; setTheme: (theme: Theme) => Promise<void>; switching: boolean };
const ThemeContext = createContext<ThemeContextValue | null>(null);

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('dark');
  const [switching, setSwitching] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem('yann-theme');
    if (saved === 'glass' || saved === 'dark' || saved === 'retro') setThemeState(saved);
    else if (saved === 'neo') { setThemeState('retro'); window.localStorage.setItem('yann-theme', 'retro'); }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = 'dark';
  }, [theme]);

  useEffect(() => {
    const preventContextMenu = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('input, textarea, [contenteditable="true"]')) return;
      event.preventDefault();
    };
    document.addEventListener('contextmenu', preventContextMenu);
    return () => document.removeEventListener('contextmenu', preventContextMenu);
  }, []);

  const setTheme = async (next: Theme) => {
    if (next === theme || switching) return;
    setSwitching(true);
    await new Promise(resolve => setTimeout(resolve, 900));
    setThemeState(next);
    window.localStorage.setItem('yann-theme', next);
    setSwitching(false);
  };

  return <ThemeContext.Provider value={{ theme, setTheme, switching }}>{children}{switching && <div className="theme-loader" role="status" aria-live="polite"><div className="loader-orb"/><span>Switching visual system…</span><small>Applying {theme === 'dark' ? 'Dark Minimalist' : theme === 'glass' ? 'Glassmorphism' : 'Retro'} style</small></div>}</ThemeContext.Provider>;
}

export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error('useTheme must be used inside ThemeProvider');
  return value;
}
