'use client';
import React, { createContext, useContext, useEffect } from 'react';
import type { ThemeConfig } from '@/lib/api/types';

interface ThemeContextValue {
  theme: ThemeConfig;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children, theme }: { children: React.ReactNode; theme: ThemeConfig }) {
  useEffect(() => {
    if (!theme) return;
    // Preserve MarketNest's authentic warm palette & Lora/Open Sans/Source Code Pro typography
    // while honoring store customCss when explicitly configured in CMS.
    if (theme.customCss) {
      let el = document.getElementById('sf-custom-css');
      if (!el) {
        el = document.createElement('style');
        el.id = 'sf-custom-css';
        document.head.appendChild(el);
      }
      el.textContent = theme.customCss;
    }
  }, [theme]);

  return <ThemeContext.Provider value={{ theme }}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be within ThemeProvider');
  return ctx;
}
