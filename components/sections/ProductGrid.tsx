'use client';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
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
        <h2 className="mn-headline">{title}</h2>
        <Link href="/products" className="mn-btn-ghost mn-btn-sm">
          View All <ArrowRight size={14} />
        </Link>
      </div>
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[repeat(3,minmax(0,1fr))] gap-7 items-start">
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
