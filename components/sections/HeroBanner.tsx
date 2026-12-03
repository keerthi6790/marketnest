'use client';
import Link from 'next/link';
import type { SectionProps } from '@/lib/sections/types';

export default function HeroBanner({ config }: SectionProps) {
  const p = config.props || {};
  const headline = (p.headline as string) || 'Objects shaped by patient hands';
  const subheadline =
    (p.subheadline as string) ||
    'Discover small-batch stoneware, botanical-dyed textiles, and reclaimed timber directly from independent makers.';
  const ctaText = (p.ctaText as string) || 'Explore Handmade Goods';
  const ctaUrl = (p.ctaUrl as string) || '/products';
  const bgImage = p.bgImage as string | undefined;

  return (
    <section
      className="relative overflow-hidden py-20 sm:py-28 px-4 border-b"
      style={{
        backgroundColor: 'var(--mn-surface-warm)',
        borderColor: 'var(--mn-border)',
        backgroundImage: bgImage ? `url(${bgImage})` : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="sf-container relative z-10 max-w-3xl mx-auto text-center space-y-6">
        <span className="mn-tag-forest">Artisan Marketplace</span>
        <h1 className="mn-display" style={{ color: 'var(--mn-ink)' }}>
          {headline}
        </h1>
        <p className="mn-body-lg max-w-2xl mx-auto" style={{ color: 'var(--mn-ink-secondary)' }}>
          {subheadline}
        </p>
        <div className="pt-2">
          <Link href={ctaUrl} className="mn-btn-primary mn-btn-lg">
            {ctaText}
          </Link>
        </div>
      </div>
    </section>
  );
}
