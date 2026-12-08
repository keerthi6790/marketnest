'use client';
import Link from 'next/link';
import { Sprout, MapPin, ShieldCheck } from 'lucide-react';
import { useTheme } from '@/components/shared/ThemeProvider';
import { useMenu } from '@/context/MenuContext';

export default function Footer() {
  const { theme } = useTheme();
  const { footerMenu } = useMenu();
  const year = new Date().getFullYear();
  const storeTitle =
    theme.storeName && theme.storeName !== 'My Store' ? theme.storeName : 'MarketNest';

  const footerLinks = footerMenu?.items || [
    { id: 'terms', label: 'Terms of Service', url: '/policies/terms-of-service' },
    { id: 'privacy', label: 'Privacy Policy', url: '/policies/privacy-policy' },
    { id: 'returns', label: 'Care & Returns', url: '/policies/return-policy' },
    { id: 'contact', label: 'Contact Studios', url: '/contact' },
    { id: 'support', label: 'Buyer Support', url: '/support' },
  ];

  return (
    <footer
      className="border-t"
      style={{
        backgroundColor: 'var(--mn-surface-warm)',
        borderColor: 'var(--mn-border-medium)',
      }}
    >
      {/* Decorative Secondary Sand Accent Strip */}
      <div className="h-1 w-full" style={{ backgroundColor: 'var(--mn-secondary)' }} />

      <div className="sf-container py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b" style={{ borderColor: 'var(--mn-border-medium)' }}>
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              {theme.logo ? (
                <img src={theme.logo} alt={storeTitle} className="max-h-8 max-w-[130px] w-auto object-contain" />
              ) : (
                <span
                  className="text-2xl font-bold"
                  style={{ color: 'var(--mn-ink)', fontFamily: 'var(--sf-heading-font)' }}
                >
                  {storeTitle}
                </span>
              )}
              <span className="mn-tag-forest">Community Guild</span>
            </div>
            <p className="mn-body-sm max-w-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
              {theme.description ||
                'A warm gathering place for independent potters, weavers, woodworkers, and apothecaries. Every piece carries its maker’s story and true provenance.'}
            </p>
            <div className="flex flex-wrap gap-4 pt-1">
              <span className="mn-caption inline-flex items-center gap-1.5" style={{ color: 'var(--mn-tertiary)' }}>
                <Sprout size={14} /> Natural & Reclaimed Materials
              </span>
              <span className="mn-caption inline-flex items-center gap-1.5" style={{ color: 'var(--mn-ink-secondary)' }}>
                <MapPin size={14} style={{ color: 'var(--mn-secondary)' }} /> Transparent Origin
              </span>
              <span className="mn-caption inline-flex items-center gap-1.5" style={{ color: 'var(--mn-ink-secondary)' }}>
                <ShieldCheck size={14} style={{ color: 'var(--mn-tertiary)' }} /> Maker Fair-Pay Pledge
              </span>
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="mn-overline mb-4" style={{ color: 'var(--mn-ink)' }}>
              Explore Craft
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: 'All Handmade Goods', url: '/products' },
                { label: 'Browse Categories', url: '/categories' },
                { label: 'Curated Collections', url: '/collections' },
                { label: 'Saved Wishlist', url: '/wishlist' },
              ].map((l) => (
                <li key={l.url}>
                  <Link
                    href={l.url}
                    className="mn-body-sm hover:underline"
                    style={{ color: 'var(--mn-ink-secondary)' }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="mn-overline mb-4" style={{ color: 'var(--mn-ink)' }}>
              Community
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Meet the Makers', url: '/makers' },
                { label: 'Studio Journal', url: '/blog' },
                ...(theme.serviceBookingsEnabled !== false ? [{ label: 'Book a Service', url: '/bookings' }] : []),
                { label: 'My Orders', url: '/account/orders' },
                { label: 'Search Marketplace', url: '/search' },
              ].map((l) => (
                <li key={l.url}>
                  <Link
                    href={l.url}
                    className="mn-body-sm hover:underline"
                    style={{ color: 'var(--mn-ink-secondary)' }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="mn-overline mb-4" style={{ color: 'var(--mn-ink)' }}>
              Provenance & Care
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.slice(0, 5).map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.url || '#'}
                    className="mn-body-sm hover:underline"
                    style={{ color: 'var(--mn-ink-secondary)' }}
                  >
                    {item.label}
                  </Link>
                  {'children' in item && Array.isArray(item.children) && item.children.length > 0 && (
                    <ul className="pl-3 mt-1.5 space-y-1">
                      {item.children.map((sub) => (
                        <li key={sub.id}>
                          <Link
                            href={sub.url || '#'}
                            className="text-xs hover:underline"
                            style={{ color: 'var(--mn-ink-muted)' }}
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="mn-caption" style={{ color: 'var(--mn-ink-muted)' }}>
            © {year} {storeTitle}. Crafted with patience & community trust.
          </p>
          <p className="mn-caption" style={{ color: 'var(--mn-ink-muted)' }}>
            Powered by <span className="font-semibold" style={{ color: 'var(--mn-primary)' }}>OmniStore</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
