'use client';
import React from 'react';
import Link from 'next/link';
import { X, Trash2, ShoppingBag, MapPin, ArrowRight, Sprout } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useTheme } from '@/components/shared/ThemeProvider';
import { formatPrice } from '@/lib/currency';
import type { ThemeConfig } from '@/lib/api/types';
import SafeImage from '@/components/ui/SafeImage';

interface Props {
  theme: ThemeConfig;
}

export default function CartDrawer({ theme }: Props) {
  const { cart, isOpen, closeCart, remove, updateQty } = useCart();
  const { theme: liveTheme } = useTheme();
  const currency = liveTheme?.currency || theme.currency || 'USD';

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      style={{ backgroundColor: 'var(--mn-overlay)' }}
      onClick={closeCart}
    >
      <aside
        className="w-full max-w-md h-full flex flex-col mn-overlay-surface border-l"
        style={{
          backgroundColor: 'var(--mn-bg)',
          borderColor: 'var(--mn-border-medium)',
        }}
        onClick={(e) => e.stopPropagation()}
        aria-label="Your Market Basket"
      >
        {/* Header */}
        <div
          className="px-6 py-5 flex items-center justify-between border-b"
          style={{ backgroundColor: 'var(--mn-surface)', borderColor: 'var(--mn-border)' }}
        >
          <div>
            <span className="mn-overline block" style={{ color: 'var(--mn-tertiary)' }}>
              Community Basket
            </span>
            <h2 className="text-xl font-semibold" style={{ fontFamily: 'var(--sf-heading-font)' }}>
              Your Picks ({cart.itemCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close basket"
            className="p-2 rounded-[4px] border hover:bg-[var(--mn-primary-tint)] cursor-pointer"
            style={{ borderColor: 'var(--mn-border)', color: 'var(--mn-ink)' }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.items.length === 0 ? (
            <div
              className="p-8 text-center rounded-[8px] border"
              style={{ backgroundColor: 'var(--mn-surface)', borderColor: 'var(--mn-border)' }}
            >
              <ShoppingBag size={36} className="mx-auto mb-3" style={{ color: 'var(--mn-secondary)' }} />
              <p className="font-semibold mb-1" style={{ fontFamily: 'var(--sf-heading-font)' }}>
                Your basket is waiting
              </p>
              <p className="mn-body-sm mb-5" style={{ color: 'var(--mn-ink-secondary)' }}>
                Explore small-batch ceramics, handloomed textiles, and natural goods from independent makers.
              </p>
              <Link href="/products" onClick={closeCart} className="mn-btn-primary mn-btn-sm">
                Explore Handmade Goods
              </Link>
            </div>
          ) : (
            <>
              {cart.items.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-[8px] border flex gap-3.5"
                  style={{ backgroundColor: 'var(--mn-surface)', borderColor: 'var(--mn-border)' }}
                >
                  <div
                    className="w-20 h-20 rounded-[4px] overflow-hidden shrink-0 border flex items-center justify-center"
                    style={{ backgroundColor: 'var(--mn-surface-warm)', borderColor: 'var(--mn-border)' }}
                  >
                    {item.image ? (
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        width={160}
                        height={160}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <ShoppingBag size={20} style={{ color: 'var(--mn-secondary)' }} />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={closeCart}
                      className="font-semibold text-sm hover:underline line-clamp-1"
                      style={{ color: 'var(--mn-ink)', fontFamily: 'var(--sf-heading-font)' }}
                    >
                      {item.name}
                    </Link>
                    <p className="mn-caption flex items-center gap-1 mt-0.5" style={{ color: 'var(--mn-ink-secondary)' }}>
                      <MapPin size={11} style={{ color: 'var(--mn-tertiary)' }} />
                      <span>Direct from maker studio</span>
                    </p>
                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <div
                        className="inline-flex items-center rounded-[4px] border"
                        style={{ borderColor: 'var(--mn-border-medium)', backgroundColor: 'var(--mn-bg)' }}
                      >
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, item.quantity - 1)}
                          className="px-2.5 py-1 text-sm font-semibold hover:bg-[var(--mn-primary-tint)] cursor-pointer"
                        >
                          −
                        </button>
                        <span className="px-2.5 text-xs font-semibold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, item.quantity + 1)}
                          className="px-2.5 py-1 text-sm font-semibold hover:bg-[var(--mn-primary-tint)] cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-sm font-bold" style={{ color: 'var(--mn-ink)' }}>
                        {formatPrice(item.price * item.quantity, currency)}
                      </span>
                      <button
                        type="button"
                        onClick={() => remove(item.id)}
                        aria-label="Remove item"
                        className="p-1.5 rounded-[4px] hover:bg-[var(--mn-error-bg)] cursor-pointer"
                        style={{ color: 'var(--mn-ink-muted)' }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              <div
                className="p-3.5 rounded-[8px] border flex items-start gap-2.5"
                style={{
                  backgroundColor: 'var(--mn-tertiary-bg)',
                  borderColor: 'var(--mn-tertiary-border)',
                  color: 'var(--mn-tertiary)',
                }}
              >
                <Sprout size={16} className="shrink-0 mt-0.5" />
                <p className="mn-caption">
                  Every order supports independent studios directly and ships plastic-free in recyclable kraft wrap.
                </p>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {cart.items.length > 0 && (
          <div
            className="p-6 border-t space-y-3"
            style={{ backgroundColor: 'var(--mn-surface)', borderColor: 'var(--mn-border)' }}
          >
            <div className="flex items-center justify-between">
              <span className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
                Subtotal (before studio shipping)
              </span>
              <span className="text-lg font-bold" style={{ color: 'var(--mn-ink)', fontFamily: 'var(--sf-heading-font)' }}>
                {formatPrice(cart.subtotal, currency)}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <Link href="/cart" onClick={closeCart} className="mn-btn-secondary w-full mn-btn-sm">
                View Basket
              </Link>
              <Link href="/checkout" onClick={closeCart} className="mn-btn-primary w-full mn-btn-sm">
                Checkout <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}

