import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ThemeHeader from '@/components/theme/Header';
import ThemeFooter from '@/components/theme/Footer';
import { getTheme } from '@/lib/api/theme';
import { getBrands } from '@/lib/api/catalog';
import SafeImage from '@/components/ui/SafeImage';

export const dynamic = 'force-dynamic';

export default async function MakersPage() {
  const [theme, brands] = await Promise.all([getTheme(), getBrands()]);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--mn-bg)' }}>
      <ThemeHeader />
      <main className="flex-1">
        <section className="border-b" style={{ borderColor: 'var(--mn-border)', backgroundColor: 'var(--mn-surface-warm)' }}>
          <div className="sf-container py-14 md:py-20 max-w-4xl">
            <span className="mn-tag-forest mb-4">Brands &amp; Makers</span>
            <h1 className="mn-display mb-4">{theme.storeName}</h1>
            {theme.description && (
              <p className="mn-body-lg" style={{ color: 'var(--mn-ink-secondary)' }}>
                {theme.description}
              </p>
            )}
          </div>
        </section>

        <section className="mn-section">
          {brands.length === 0 ? (
            <div className="sf-container text-center py-12 space-y-4">
              <p className="mn-body" style={{ color: 'var(--mn-ink-secondary)' }}>
                No brands have been published for this store yet.
              </p>
              <Link href="/products" className="mn-btn-primary">
                Browse Products <ArrowRight size={15} />
              </Link>
            </div>
          ) : (
            <div className="sf-container grid grid-cols-1 md:grid-cols-2 gap-8">
              {brands.map((brand) => (
                <article key={brand.id} className="mn-card-elevated p-6 sm:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      {brand.logo && (
                        <SafeImage
                          src={brand.logo}
                          alt={brand.name}
                          width={64}
                          height={64}
                          className="w-16 h-16 rounded-full object-contain border shrink-0 bg-white p-1"
                        />
                      )}
                      <div>
                        <h2 className="mn-subhead">{brand.name}</h2>
                      </div>
                    </div>
                    {brand.description && (
                      <p className="mn-body-sm leading-relaxed" style={{ color: 'var(--mn-ink-secondary)' }}>
                        {brand.description}
                      </p>
                    )}
                  </div>

                  <div className="pt-4 border-t flex justify-end" style={{ borderColor: 'var(--mn-border)' }}>
                    <Link href="/products" className="mn-btn-secondary mn-btn-sm">
                      View Products <ArrowRight size={14} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
      <ThemeFooter />
    </div>
  );
}
