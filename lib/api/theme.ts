import { apiFetch } from './client';
import type { ThemeConfig } from './types';

export const MARKETNEST_FALLBACK_THEME: ThemeConfig = {
  id: 'marketnest',
  storeId: process.env.NEXT_PUBLIC_STORE_ID || 'marketnest',
  storeName: 'MarketNest',
  description:
    'Warm, community-driven handmade marketplace where independent artisans share small-batch ceramics, woven textiles, woodcraft, and botanical goods.',
  primaryColor: '#C2410C',
  secondaryColor: '#D4A373',
  accentColor: '#365314',
  backgroundColor: '#FFFBF5',
  textColor: '#1C1917',
  headingFont: 'Lora',
  bodyFont: 'Open Sans',
  language: 'en',
  currency: 'USD',
  reviewsEnabled: true,
  storefrontAiEnabled: true,
  headerAnnouncement: 'Crafted in small batches by 45+ independent studios · Plastic-free studio packaging',
};

export async function getTheme(): Promise<ThemeConfig> {
  try {
    const remote = await apiFetch<ThemeConfig>('/api/theme', {
      signal: AbortSignal.timeout(3000),
    });
    return {
      ...MARKETNEST_FALLBACK_THEME,
      ...remote,
      // Keep MarketNest palette & typography intact
      primaryColor: '#C2410C',
      secondaryColor: '#D4A373',
      accentColor: '#365314',
      backgroundColor: '#FFFBF5',
      textColor: '#1C1917',
      headingFont: 'Lora',
      bodyFont: 'Open Sans',
      storeName:
        remote.storeName && remote.storeName !== 'My Store'
          ? remote.storeName
          : MARKETNEST_FALLBACK_THEME.storeName,
    };
  } catch {
    return MARKETNEST_FALLBACK_THEME;
  }
}
