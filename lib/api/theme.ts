import { apiFetch } from './client';
import type { ThemeConfig } from './types';

export const MARKETNEST_FALLBACK_THEME: ThemeConfig = {
  id: 'marketnest',
  storeId: process.env.NEXT_PUBLIC_STORE_ID || '',
  storeName: process.env.NEXT_PUBLIC_STORE_NAME || 'Storefront',
  description: '',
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
  headerAnnouncement: '',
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
