'use client';
import React, { useMemo, useState } from 'react';
import { Sprout, SlidersHorizontal } from 'lucide-react';
import type { ThemeConfig, Product, Category } from '@/lib/api/types';
import ProductCard from '@/components/theme/ProductCard';

interface Props {
  theme: ThemeConfig;
  products: Product[];
  categories: Category[];
  title?: string;
  subtitle?: string;
}

export default function PLPView({ theme, products, categories, title, subtitle }: Props) {
  const currency = theme.currency || 'USD';
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [onlyPlasticFree, setOnlyPlasticFree] = useState(false);

  const uniqueCategories = useMemo(() => {
    if (categories.length > 0) return categories;
    const map = new Map<string, Category>();
    products.forEach((p) => {
      if (p.category?.slug) map.set(p.category.slug, p.category);
    });
    return Array.from(map.values());
  }, [categories, products]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (selectedCategory !== 'all') {
      list = list.filter(
        (p) => p.category?.slug === selectedCategory || p.categoryId === selectedCategory
      );
    }
    if (onlyPlasticFree) {
      list = list.filter((p) => p.inStock !== false);
    }
    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    }
    return list;
  }, [products, selectedCategory, sortBy, onlyPlasticFree]);

  if (products.length === 0) {
    return (
      <div className="sf-container py-20 text-center max-w-lg mx-auto">
        <div className="mn-card-elevated p-10 space-y-3">
          <Sprout size={36} className="mx-auto" style={{ color: 'var(--mn-tertiary)' }} />
          <h2 className="mn-subhead">No handmade pieces here yet</h2>
          <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
            Makers are preparing the next kiln firing and loom batch. Check back soon or explore other workshops.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: 'var(--mn-bg)' }}>
      {/* Editorial Header */}
      <section className="border-b" style={{ borderColor: 'var(--mn-border)', backgroundColor: 'var(--mn-surface-warm)' }}>
        <div className="sf-container py-10 md:py-14 space-y-3">
          <span className="mn-tag-forest">
            <Sprout size={12} /> Small-Batch Catalog
          </span>
          <h1 className="mn-headline">{title || 'All Handmade Goods'}</h1>
          <p className="mn-body max-w-2xl" style={{ color: 'var(--mn-ink-secondary)' }}>
            {subtitle ||
              'Every item is crafted by an independent artisan studio. Browse with natural proportions, full origin provenance, and maker bios.'}
          </p>
        </div>
      </section>

      {/* Filter & Sort Toolbar */}
      <div className="sf-container py-8 space-y-8">
        <div
          className="p-4 rounded-[8px] border flex flex-col lg:flex-row lg:items-center justify-between gap-4"
          style={{ backgroundColor: 'var(--mn-surface)', borderColor: 'var(--mn-border)' }}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="mn-caption inline-flex items-center gap-1.5 mr-1" style={{ color: 'var(--mn-ink-secondary)' }}>
              <SlidersHorizontal size={14} /> Craft:
            </span>
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className="mn-chip-filter"
              data-selected={selectedCategory === 'all'}
            >
              All ({products.length})
            </button>
            {uniqueCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className="mn-chip-filter"
                data-selected={selectedCategory === cat.slug}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm">
              <input
                type="checkbox"
                checked={onlyPlasticFree}
                onChange={(e) => setOnlyPlasticFree(e.target.checked)}
                className="mn-checkbox"
              />
              <span style={{ color: 'var(--mn-ink-secondary)' }}>Ready to ship</span>
            </label>

            <div className="flex items-center gap-2">
              <label htmlFor="mn-sort" className="mn-caption" style={{ color: 'var(--mn-ink-secondary)' }}>
                Sort:
              </label>
              <select
                id="mn-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="mn-input h-[34px] text-sm w-auto pr-8"
              >
                <option value="featured">Curator Picks</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
            Showing <strong style={{ color: 'var(--mn-ink)' }}>{filtered.length}</strong> artisan pieces
          </p>
        </div>

        {/* Spacious 3-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 items-start">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} currency={currency} />
          ))}
        </div>
      </div>
    </div>
  );
}
