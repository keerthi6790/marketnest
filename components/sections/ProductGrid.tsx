'use client';
import Link from 'next/link';
import type { SectionProps } from '@/lib/sections/types';
import ProductCard from '@/components/theme/ProductCard';

export default function ProductGrid({ config, theme, data }: SectionProps) {
  const p = config.props || {};
  const title = (p.title as string) || 'Fresh from the Studio';
  const limit = (p.limit as number) || 6;
  const products = (data?.products || []).slice(0, limit);

  return (
    <section className="sf-container mn-section">
      <div className="flex items-end justify-between gap-4 mb-8">
        <div>
          <span className="mn-overline block mb-1.5" style={{ color: 'var(--mn-tertiary)' }}>
            Handcrafted Releases
          </span>
          <h2 className="mn-headline">{title}</h2>
        </div>
        <Link href="/products" className="mn-btn-ghost mn-btn-sm">
          View All →
        </Link>
      </div>
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 items-start">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} currency={theme.currency || 'USD'} />
          ))}
        </div>
      ) : (
        <div className="mn-card p-14 text-center">
          <p className="mn-body" style={{ color: 'var(--mn-ink-secondary)' }}>
            No handmade pieces to display right now.
          </p>
        </div>
      )}
    </section>
  );
}
