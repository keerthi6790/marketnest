import type { Metadata } from 'next';
import { Lora, Open_Sans, Source_Code_Pro } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/shared/ThemeProvider';
import { ToastProvider } from '@/context/ToastContext';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';
import { MenuProvider } from '@/context/MenuContext';
import { Suspense } from 'react';
import { StorefrontAiAssistant } from '@/components/ai/StorefrontAiAssistant';
import { NotificationBannerAndModal } from '@/components/notifications/NotificationBannerAndModal';
import { AnalyticsProvider } from '@/components/analytics/AnalyticsProvider';
import { ConsentBanner } from '@/components/analytics/ConsentBanner';
import CartDrawer from '@/components/cart/CartDrawer';
import MaintenanceView from '@/components/theme/MaintenanceView';
import { getTheme } from '@/lib/api/theme';
import { getMenu } from '@/lib/api/catalog';

const lora = Lora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-lora',
});

const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-open-sans',
});

const sourceCodePro = Source_Code_Pro({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-source-code-pro',
});

export async function generateMetadata(): Promise<Metadata> {
  const theme = await getTheme();
  const title = theme.seoSiteTitle || (theme.storeName && theme.storeName !== 'My Store' ? theme.storeName : 'MarketNest');
  const description =
    theme.seoMetaDescription ||
    'Warm, community-driven artisan marketplace where every handmade piece tells the story of its maker.';
  const ogImage = theme.seoOgImage || theme.logo || undefined;
  const apiBase = (process.env.NEXT_PUBLIC_API_URL || '').replace(/\/+$/, '');
  const rawFavicon = theme.favicon || '';
  const faviconUrl = rawFavicon
    ? rawFavicon.startsWith('/') && apiBase
      ? `${apiBase}${rawFavicon}`
      : rawFavicon
    : '/favicon.ico';

  return {
    title: { default: `${title} — Handmade & Artisan Marketplace`, template: `%s | ${title}` },
    description,
    icons: {
      icon: [{ url: faviconUrl, sizes: 'any' }],
      shortcut: [faviconUrl],
      apple: [{ url: faviconUrl }],
    },
    openGraph: {
      title: theme.seoOgTitle || title,
      description: theme.seoOgDescription || description,
      siteName: title,
      images: ogImage ? [{ url: ogImage }] : undefined,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: theme.seoOgTitle || title,
      description: theme.seoOgDescription || description,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [theme, headerMenu, footerMenu, mobileMenu] = await Promise.all([
    getTheme(),
    getMenu('header'),
    getMenu('footer'),
    getMenu('mobile').catch(() => null),
  ]);

  const fontVars = `${lora.variable} ${openSans.variable} ${sourceCodePro.variable}`;
  const displayName = theme.storeName && theme.storeName !== 'My Store' ? theme.storeName : 'MarketNest';

  const fallbackSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: displayName,
        ...(theme.logo ? { logo: theme.logo } : {}),
        ...(theme.description ? { description: theme.description } : {}),
      },
      {
        '@type': 'WebSite',
        name: theme.seoSiteTitle || displayName,
        description: theme.seoMetaDescription || theme.description || `Handmade artisan goods at ${displayName}`,
      },
    ],
  });

  let schemaMarkup = fallbackSchema;
  if (theme.seoStructuredDataJson && theme.seoStructuredDataJson.trim()) {
    try {
      JSON.parse(theme.seoStructuredDataJson);
      schemaMarkup = theme.seoStructuredDataJson;
    } catch {
      schemaMarkup = fallbackSchema;
    }
  }

  const apiBase = (process.env.NEXT_PUBLIC_API_URL || '').replace(/\/+$/, '');
  const rawFav = theme.favicon || '';
  const resolvedFavicon = rawFav
    ? rawFav.startsWith('/') && apiBase
      ? `${apiBase}${rawFav}`
      : rawFav
    : '/favicon.ico';

  return (
    <html lang={theme.language || 'en'} className={`h-full antialiased ${fontVars}`}>
      <head>
        <link rel="icon" href={resolvedFavicon} sizes="any" />
        <link rel="shortcut icon" href={resolvedFavicon} />
        <link rel="apple-touch-icon" href={resolvedFavicon} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: schemaMarkup.replace(/</g, '\\u003c') }}
        />
      </head>
      <body
        className="min-h-full flex flex-col"
        style={{
          backgroundColor: 'var(--mn-bg)',
          color: 'var(--mn-ink)',
          fontFamily: 'var(--sf-body-font)',
        }}
      >
        <ThemeProvider theme={theme}>
          <ToastProvider>
            <CartProvider>
              <WishlistProvider>
                <MenuProvider headerMenu={headerMenu} footerMenu={footerMenu} mobileMenu={mobileMenu}>
                  <Suspense fallback={null}>
                    <AnalyticsProvider
                      storeId={(theme as any)?.storeId || (theme as any)?.id || null}
                      currency={theme.currency || 'USD'}
                    >
                      {theme.maintenanceMode ? (
                        <MaintenanceView theme={theme} />
                      ) : (
                        <>
                          <NotificationBannerAndModal theme={theme} />
                          {children}
                          <CartDrawer theme={theme} />
                          <StorefrontAiAssistant theme={theme} />
                          <ConsentBanner />
                        </>
                      )}
                    </AnalyticsProvider>
                  </Suspense>
                </MenuProvider>
              </WishlistProvider>
            </CartProvider>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
