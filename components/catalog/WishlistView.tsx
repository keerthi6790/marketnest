'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';
import type { ThemeConfig, Product } from '@/lib/api/types';
import { getProducts } from '@/lib/api/products';
import ProductCard from '@/components/theme/ProductCard';

interface Props {
  theme: ThemeConfig;
}

export default function WishlistView({ theme }: Props) {
  const { wishlist } = useWishlist();
  const [items, setItems] = useState<Product[]>([]);

  useEffect(() => {
    if (wishlist.length === 0) {
      setItems([]);
      return;
    }
    getProducts({ limit: 50 }).then((all) => {
      setItems(all.filter((p) => wishlist.includes(p.id)));
    });
  }, [wishlist]);

  if (wishlist.length === 0) {
    return (
      <div className="sf-container py-20 text-center max-w-lg mx-auto">
        <div className="mn-card-elevated p-10 space-y-4">
          <Heart size={40} className="mx-auto" style={{ color: 'var(--mn-secondary)' }} />
          <h1 className="mn-subhead">Your Saved Pieces List is Empty</h1>
          <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
            Bookmark ceramics, woven textiles, or woodwork you love while browsing studios.
          </p>
          <Link href="/products" className="mn-btn-primary">
            Explore Handmade Goods
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="sf-container py-12 space-y-8">
      <div>
        <span className="mn-overline block mb-1.5" style={{ color: 'var(--mn-tertiary)' }}>
          Saved Favorites
        </span>
        <h1 className="mn-headline">Saved Pieces ({wishlist.length})</h1>
      </div>

      {items.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 items-start">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} currency={theme.currency || 'USD'} />
          ))}
        </div>
      ) : (
        <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
          Loading your saved artisan pieces…
        </p>
      )}
    </div>
  );
}
