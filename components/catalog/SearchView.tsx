'use client';
import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import type { ThemeConfig, Product } from '@/lib/api/types';
import { getProducts } from '@/lib/api/products';
import ProductCard from '@/components/theme/ProductCard';

interface Props {
  theme: ThemeConfig;
}

export default function SearchView({ theme }: Props) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const q = params.get('q') || '';
      setQuery(q);
    }
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getProducts({ search: query.trim() || undefined, limit: 18 })
      .then((items) => {
        if (active) setResults(items);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [query]);

  return (
    <div className="sf-container py-12 space-y-8">
      <div className="max-w-2xl space-y-3">
        <span className="mn-overline block" style={{ color: 'var(--mn-tertiary)' }}>
          Marketplace Search
        </span>
        <h1 className="mn-headline">Find Handmade Goods</h1>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex gap-2.5 pt-2"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search stoneware, indigo, walnut, beeswax, Jaipur…"
            className="mn-input flex-1"
          />
          <button type="submit" className="mn-btn-primary">
            <Search size={16} /> Search
          </button>
        </form>
        <div className="flex flex-wrap gap-2 pt-1">
          {['Stoneware', 'Indigo', 'Walnut', 'Beeswax', 'Brass'].map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => setQuery(chip)}
              className="mn-chip-filter"
              data-selected={query.toLowerCase() === chip.toLowerCase()}
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
          Searching artisan workshops…
        </p>
      ) : results.length > 0 ? (
        <div className="space-y-4">
          <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
            {query ? (
              <>
                Found <strong style={{ color: 'var(--mn-ink)' }}>{results.length}</strong> pieces matching “{query}”
              </>
            ) : (
              <>Showing {results.length} curated pieces</>
            )}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 items-start">
            {results.map((p) => (
              <ProductCard key={p.id} product={p} currency={theme.currency || 'USD'} />
            ))}
          </div>
        </div>
      ) : (
        <div className="mn-card p-10 text-center max-w-lg">
          <p className="mn-body mb-3" style={{ color: 'var(--mn-ink-secondary)' }}>
            No pieces found for “{query}”. Try searching for stoneware, linen, walnut, or candles.
          </p>
          <button type="button" onClick={() => setQuery('')} className="mn-btn-secondary mn-btn-sm">
            Reset Search
          </button>
        </div>
      )}
    </div>
  );
}
