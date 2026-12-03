'use client';
import React from 'react';
import Link from 'next/link';
import { Heart, MapPin, ShoppingBag, Sprout } from 'lucide-react';
import type { Product } from '@/lib/api/types';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { formatPrice } from '@/lib/currency';
import { getArtisanForProduct } from '@/lib/marketnestData';
import SafeImage, { healProductImageUrl } from '@/components/ui/SafeImage';

interface Props {
  product: Product;
  currency?: string;
}

export default function ProductCard({ product, currency = 'USD' }: Props) {
  const { add } = useCart();
  const { toggle, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(product.id);
  const hasDiscount = Boolean(product.compareAtPrice && product.compareAtPrice > product.price);
  const artisan = getArtisanForProduct(product);
  const imageSrc = product.thumbnail || product.images?.[0];

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    add({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: healProductImageUrl(imageSrc),
      slug: product.slug,
    });
  };

  return (
    <article className="mn-card overflow-hidden flex flex-col justify-between group">
      <div>
        {/* Image flush top (padding: 0), natural aspect ratio — never cropped to forced squares */}
        <Link href={`/products/${product.slug}`} className="block relative overflow-hidden" style={{ backgroundColor: 'var(--mn-surface-warm)' }}>
          {imageSrc ? (
            <SafeImage
              src={imageSrc}
              alt={product.name}
              width={900}
              height={700}
              className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.02]"
            />
          ) : (
            <div className="w-full py-16 flex items-center justify-center">
              <ShoppingBag size={36} style={{ color: 'var(--mn-secondary)' }} />
            </div>
          )}

          {/* Wishlist Toggle */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggle(product.id);
            }}
            aria-label={wishlisted ? 'Remove from saved pieces' : 'Save piece'}
            className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center border transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--mn-bg)',
              borderColor: 'var(--mn-border-medium)',
              color: wishlisted ? 'var(--mn-primary)' : 'var(--mn-ink-secondary)',
            }}
          >
            <Heart size={14} fill={wishlisted ? 'currentColor' : 'none'} />
          </button>
        </Link>

        {/* Content Area (padding: 20px) */}
        <div className="p-5 space-y-3">
          {/* Forest Green Material / Process Tag */}
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="mn-tag-forest">
              <Sprout size={11} />
              {artisan.processTag}
            </span>
          </div>

          {/* Product Title */}
          <Link href={`/products/${product.slug}`} className="block">
            <h3
              className="text-lg font-semibold leading-snug group-hover:underline"
              style={{ color: 'var(--mn-ink)', fontFamily: 'var(--sf-heading-font)' }}
            >
              {product.name}
            </h3>
          </Link>

          {/* Price */}
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold" style={{ color: 'var(--mn-ink)' }}>
              {formatPrice(product.price, currency)}
            </span>
            {hasDiscount && (
              <span className="text-sm line-through" style={{ color: 'var(--mn-ink-muted)' }}>
                {formatPrice(product.compareAtPrice!, currency)}
              </span>
            )}
          </div>

          {/* Maker Avatar, Short Bio & Location Provenance (Required on every product card) */}
          <div
            className="pt-3 border-t space-y-2"
            style={{ borderColor: 'var(--mn-border)' }}
          >
            <div className="flex items-center gap-2.5">
              <img
                src={artisan.maker.avatar}
                alt={artisan.maker.name}
                className="w-8 h-8 rounded-full object-cover shrink-0 border"
                style={{ borderColor: 'var(--mn-border-medium)' }}
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold truncate" style={{ color: 'var(--mn-ink)' }}>
                  {artisan.maker.name} · <span style={{ color: 'var(--mn-ink-secondary)' }}>{artisan.maker.studio}</span>
                </p>
                <p className="mn-caption flex items-center gap-1 truncate" style={{ color: 'var(--mn-ink-muted)' }}>
                  <MapPin size={11} style={{ color: 'var(--mn-tertiary)' }} />
                  <span>{artisan.maker.location}</span>
                </p>
              </div>
            </div>
            <p className="mn-body-sm line-clamp-2" style={{ color: 'var(--mn-ink-secondary)' }}>
              {artisan.maker.bio}
            </p>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="px-5 pb-5 pt-1 flex items-center justify-between gap-2">
        <span className="mn-caption" style={{ color: 'var(--mn-ink-muted)' }}>
          {artisan.maker.leadTime}
        </span>
        <button
          type="button"
          onClick={handleAddToCart}
          className="mn-btn-primary mn-btn-sm shrink-0"
        >
          Add to Basket
        </button>
      </div>
    </article>
  );
}
