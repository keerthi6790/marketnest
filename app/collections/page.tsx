import Link from 'next/link';
import { getTheme } from '@/lib/api/theme';
import { getCollections } from '@/lib/api/catalog';
import ThemeHeader from '@/components/theme/Header';
import ThemeFooter from '@/components/theme/Footer';
import SafeImage from '@/components/ui/SafeImage';

export const dynamic = 'force-dynamic';

export default async function CollectionsPage() {
  const [theme, collections] = await Promise.all([getTheme(), getCollections()]);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--mn-bg)' }}>
      <ThemeHeader />
      <main className="flex-1">
        <section className="border-b" style={{ borderColor: 'var(--mn-border)', backgroundColor: 'var(--mn-surface-warm)' }}>
          <div className="sf-container py-12 space-y-3">
            <span className="mn-tag-forest">Seasonal Edits</span>
            <h1 className="mn-headline">Curated Collections</h1>
            <p className="mn-body max-w-2xl" style={{ color: 'var(--mn-ink-secondary)' }}>
              Thematic gatherings from {theme.storeName || 'MarketNest'} studios, shaped around shared materials and techniques.
            </p>
          </div>
        </section>

        <section className="sf-container py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {collections.map((col) => (
              <Link
                key={col.id}
                href={`/collections/${col.slug}`}
                className="mn-card overflow-hidden group"
                style={{ borderRadius: '12px' }}
              >
                {col.image && (
                  <SafeImage
                    src={col.image}
                    alt={col.name}
                    width={800}
                    height={520}
                    className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                )}
                <div className="p-6 space-y-2">
                  <h2 className="mn-subhead text-xl group-hover:underline">{col.name}</h2>
                  {col.description && (
                    <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
                      {col.description}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <ThemeFooter />
    </div>
  );
}

