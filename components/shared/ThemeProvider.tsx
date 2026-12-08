'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';
import type { ThemeConfig } from '@/lib/api/types';

interface ThemeContextValue {
  theme: ThemeConfig;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children, theme }: { children: React.ReactNode; theme: ThemeConfig }) {
  const [liveTheme, setLiveTheme] = useState<ThemeConfig>(theme);

  useEffect(() => {
    setLiveTheme(theme);
  }, [theme]);

  useEffect(() => {
    let active = true;
    async function refreshTheme() {
      try {
        const apiBase = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001').replace(/\/+$/, '');
        const headers: Record<string, string> = {};
        if (process.env.NEXT_PUBLIC_STORE_ID) headers['x-store-id'] = process.env.NEXT_PUBLIC_STORE_ID;
        if (process.env.NEXT_PUBLIC_STORE_SLUG) headers['x-store-slug'] = process.env.NEXT_PUBLIC_STORE_SLUG;
        const res = await fetch(`${apiBase}/api/theme`, { cache: 'no-store', headers });
        if (!res.ok) return;
        const fresh = (await res.json()) as Partial<ThemeConfig>;
        if (active && fresh && typeof fresh === 'object') {
          setLiveTheme((prev) => ({
            ...prev,
            ...fresh,
            // Preserve MarketNest palette & typography
            primaryColor: prev.primaryColor,
            secondaryColor: prev.secondaryColor,
            accentColor: prev.accentColor,
            backgroundColor: prev.backgroundColor,
            textColor: prev.textColor,
            headingFont: prev.headingFont,
            bodyFont: prev.bodyFont,
          }));
        }
      } catch {}
    }
    refreshTheme();
    const onFocus = () => refreshTheme();
    window.addEventListener('focus', onFocus);
    return () => {
      active = false;
      window.removeEventListener('focus', onFocus);
    };
  }, []);

  useEffect(() => {
    if (!liveTheme) return;
    // Preserve MarketNest's authentic warm palette & Lora/Open Sans/Source Code Pro typography
    // while honoring store customCss when explicitly configured in CMS.
    if (liveTheme.customCss) {
      let el = document.getElementById('sf-custom-css');
      if (!el) {
        el = document.createElement('style');
        el.id = 'sf-custom-css';
        document.head.appendChild(el);
      }
      el.textContent = liveTheme.customCss;
    }
  }, [liveTheme]);

  return <ThemeContext.Provider value={{ theme: liveTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be within ThemeProvider');
  return ctx;
}
