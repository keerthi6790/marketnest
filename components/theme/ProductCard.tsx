'use client';
import React from 'react';
import Link from 'next/link';
import { Heart, ShoppingBag, Tag } from 'lucide-react';
import type { Product } from '@/lib/api/types';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { formatPrice } from '@/lib/currency';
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
  const imageSrc = product.thumbnail || product.images?.[0];
  const availableStock =
    typeof product.stockQuantity === 'number'
      ? product.stockQuantity
      : product.inStock === false
        ? 0
        : undefined;
  const isOutOfStock = product.inStock === false || (typeof availableStock === 'number' && availableStock <= 0);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) return;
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
        <Link
          href={`/products/${product.slug}`}
          className="block relative overflow-hidden"
          style={{ backgroundColor: 'var(--mn-surface-warm)' }}
        >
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

        <div className="p-5 space-y-3">
          {(product.category?.name || product.brand?.name) && (
            <div className="flex items-center justify-between gap-2 flex-wrap">
              {product.category?.name && (
                <span className="mn-tag-forest">
                  <Tag size={11} />
                  {product.category.name}
                </span>
              )}
              {product.brand?.name && (
                <span className="mn-caption" style={{ color: 'var(--mn-ink-muted)' }}>
                  {product.brand.name}
                </span>
              )}
            </div>
          )}

          <Link href={`/products/${product.slug}`} className="block">
            <h3
              className="text-lg font-semibold leading-snug group-hover:underline"
              style={{ color: 'var(--mn-ink)', fontFamily: 'var(--sf-heading-font)' }}
            >
              {product.name}
            </h3>
          </Link>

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

          {product.description && (
            <p className="mn-body-sm line-clamp-2 pt-1" style={{ color: 'var(--mn-ink-secondary)' }}>
              {product.description}
            </p>
          )}
        </div>
      </div>

      <div className="px-5 pb-5 pt-1 flex items-center justify-between gap-2">
        <span className="mn-caption" style={{ color: 'var(--mn-ink-muted)' }}>
          {isOutOfStock ? 'Out of stock' : 'In stock'}
        </span>
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          className="mn-btn-primary mn-btn-sm shrink-0 disabled:opacity-50"
        >
          {isOutOfStock ? 'Out of Stock' : 'Add to Basket'}
        </button>
      </div>
    </article>
  );
}
