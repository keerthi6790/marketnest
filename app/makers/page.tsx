import Link from 'next/link';
import { MapPin, Sprout, Clock, ArrowRight } from 'lucide-react';
import ThemeHeader from '@/components/theme/Header';
import ThemeFooter from '@/components/theme/Footer';
import { MARKETNEST_MAKERS } from '@/lib/marketnestData';

export const dynamic = 'force-dynamic';

export default function MakersPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--mn-bg)' }}>
      <ThemeHeader />
      <main className="flex-1">
        <section className="border-b" style={{ borderColor: 'var(--mn-border)', backgroundColor: 'var(--mn-surface-warm)' }}>
          <div className="sf-container py-14 md:py-20 max-w-4xl">
            <span className="mn-tag-forest mb-4">
              <Sprout size={12} /> Independent Studio Directory
            </span>
            <h1 className="mn-display mb-4">Meet the Hands Behind MarketNest</h1>
            <p className="mn-body-lg" style={{ color: 'var(--mn-ink-secondary)' }}>
              Every maker on MarketNest works out of an independent workshop, shares their exact materials and firing or dyeing process, and ships directly to your home.
            </p>
          </div>
        </section>

        <section className="mn-section">
          <div className="sf-container grid grid-cols-1 md:grid-cols-2 gap-8">
            {MARKETNEST_MAKERS.map((maker) => (
              <article key={maker.id} className="mn-card-elevated p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <img
                      src={maker.avatar}
                      alt={maker.name}
                      className="w-16 h-16 rounded-full object-cover border shrink-0"
                      style={{ borderColor: 'var(--mn-secondary)' }}
                    />
                    <div className="space-y-1">
                      <span className="mn-tag-forest">{maker.specialty}</span>
                      <h2 className="mn-subhead">{maker.name}</h2>
                      <p className="text-sm font-semibold" style={{ color: 'var(--mn-ink-secondary)' }}>
                        {maker.studio}
                      </p>
                    </div>
                  </div>

                  <p className="mn-body" style={{ color: 'var(--mn-ink)' }}>
                    {maker.bio}
                  </p>
                  <p className="mn-body-sm leading-relaxed" style={{ color: 'var(--mn-ink-secondary)' }}>
                    {maker.story}
                  </p>
                </div>

                <div
                  className="pt-4 border-t flex flex-wrap items-center justify-between gap-3"
                  style={{ borderColor: 'var(--mn-border)' }}
                >
                  <div className="space-y-1">
                    <p className="mn-caption flex items-center gap-1.5" style={{ color: 'var(--mn-ink)' }}>
                      <MapPin size={13} style={{ color: 'var(--mn-tertiary)' }} />
                      {maker.shippingOrigin} ({maker.location})
                    </p>
                    <p className="mn-caption flex items-center gap-1.5" style={{ color: 'var(--mn-ink-muted)' }}>
                      <Clock size={13} />
                      {maker.leadTime} · {maker.yearsActive} years in craft
                    </p>
                  </div>
                  <Link href="/products" className="mn-btn-secondary mn-btn-sm">
                    View Studio Goods <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <ThemeFooter />
    </div>
  );
}

