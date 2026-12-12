'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import SafeImage from '@/components/ui/SafeImage';
import {
  Trash2,
  ShoppingBag,
  Truck,
  MapPin,
  ArrowRight,
  ShieldCheck,
  Tag,
  Sprout,
} from 'lucide-react';
import type { ThemeConfig, CheckoutSummary } from '@/lib/api/types';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/currency';
import { fetchCheckoutSummary } from '@/lib/api/checkout';

interface Props {
  theme: ThemeConfig;
}

export default function CartView({ theme }: Props) {
  const { cart, remove, updateQty } = useCart();
  const currency = theme.currency || 'USD';

  const [summary, setSummary] = useState<CheckoutSummary | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [appliedCouponInput, setAppliedCouponInput] = useState('');

  useEffect(() => {
    if (cart.items.length === 0) {
      setSummary(null);
      return;
    }

    let isMounted = true;
    setIsLoading(true);

    const itemsPayload = cart.items.map((item) => ({
      productId: item.productId,
      variantId: item.variantId || undefined,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      sku: item.slug,
      image: item.image || undefined,
    }));

    fetchCheckoutSummary({
      items: itemsPayload,
      couponCode: appliedCouponInput || undefined,
      country: 'India',
    })
      .then((res) => {
        if (isMounted) setSummary(res);
      })
      .catch(() => {
        // Fallback summary when local curated items are used
        if (isMounted) {
          const threshold = 120;
          const unlocked = cart.subtotal >= threshold;
          setSummary({
            subtotal: cart.subtotal,
            discountSavings: 0,
            discountedSubtotal: cart.subtotal,
            appliedCoupon: null,
            taxRate: 0,
            taxAmount: 0,
            shippingFee: unlocked ? 0 : 12,
            grandTotal: cart.subtotal + (unlocked ? 0 : 12),
            finalPayable: cart.subtotal + (unlocked ? 0 : 12),
            currency,
            freeShipping: {
              threshold,
              amountNeeded: Math.max(0, threshold - cart.subtotal),
              unlocked,
              progressPercent: Math.min(100, Math.round((cart.subtotal / threshold) * 100)),
              message: unlocked
                ? 'Complimentary studio shipping unlocked'
                : `Add ${formatPrice(Math.max(0, threshold - cart.subtotal), currency)} for complimentary studio shipping`,
            },
          });
        }
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [cart.items, cart.subtotal, appliedCouponInput, currency]);

  if (cart.items.length === 0) {
    return (
      <div className="sf-container py-20 text-center max-w-lg mx-auto">
        <div className="mn-card-elevated p-10 space-y-4">
          <ShoppingBag size={40} className="mx-auto" style={{ color: 'var(--mn-secondary)' }} />
          <h1 className="mn-subhead">Your Market Basket is Empty</h1>
          <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
            Explore independent workshops to discover small-batch stoneware, handloomed textiles, and natural goods.
          </p>
          <Link href="/products" className="mn-btn-primary">
            Explore Handmade Goods
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = summary?.subtotal ?? cart.subtotal;
  const activeDiscountName = appliedCouponInput || summary?.appliedCoupon;
  const discountAmount = summary?.discountSavings ?? 0;
  const hasActiveDiscount = Boolean(activeDiscountName && discountAmount > 0);

  return (
    <div className="sf-container py-10 md:py-14 space-y-8">
      <div className="space-y-4">
        <div>
          <span className="mn-overline block mb-1" style={{ color: 'var(--mn-tertiary)' }}>
            Community Basket
          </span>
          <h1 className="mn-headline">Your Selected Handmade Pieces</h1>
        </div>

        {/* Calm Free Studio Shipping Meter */}
        {summary?.freeShipping && (
          <div
            className="p-4 rounded-[8px] border space-y-2"
            style={{
              backgroundColor: summary.freeShipping.unlocked ? 'var(--mn-tertiary-bg)' : 'var(--mn-surface)',
              borderColor: summary.freeShipping.unlocked ? 'var(--mn-tertiary-border)' : 'var(--mn-border-medium)',
            }}
          >
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="inline-flex items-center gap-2" style={{ color: 'var(--mn-tertiary)' }}>
                <Truck size={15} />
                {summary.freeShipping.unlocked
                  ? 'Complimentary plastic-free studio shipping unlocked.'
                  : summary.freeShipping.message}
              </span>
              <span style={{ color: 'var(--mn-ink-secondary)' }}>
                {summary.freeShipping.progressPercent}%
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--mn-border)' }}>
              <div
                className="h-full transition-transform duration-300 origin-left"
                style={{
                  transform: `scaleX(${Math.min(100, Math.max(4, summary.freeShipping.progressPercent)) / 100})`,
                  backgroundColor: 'var(--mn-tertiary)',
                }}
              />
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Basket Items */}
        <div className="lg:col-span-7 space-y-4">
          {cart.items.map((item) => (
            <div key={item.id} className="mn-card p-5 flex flex-col sm:flex-row sm:items-center gap-4">
              <div
                className="w-24 h-24 rounded-[4px] overflow-hidden shrink-0 border flex items-center justify-center"
                style={{ backgroundColor: 'var(--mn-surface-warm)', borderColor: 'var(--mn-border)' }}
              >
                {item.image ? (
                  <SafeImage
                    src={item.image}
                    alt={item.name}
                    width={200}
                    height={200}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ShoppingBag size={24} style={{ color: 'var(--mn-secondary)' }} />
                )}
              </div>

              <div className="flex-1 min-w-0 space-y-1">
                <Link
                  href={`/products/${item.slug}`}
                  className="text-base font-semibold hover:underline line-clamp-1"
                  style={{ fontFamily: 'var(--sf-heading-font)' }}
                >
                  {item.name}
                </Link>
                <p className="mn-caption flex items-center gap-1" style={{ color: 'var(--mn-ink-secondary)' }}>
                  <MapPin size={12} style={{ color: 'var(--mn-tertiary)' }} />
                  Ships directly from maker workshop in recyclable kraft wrap
                </p>
                <p className="text-sm font-bold pt-1">
                  {formatPrice(item.price, currency)}
                </p>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3">
                <div
                  className="inline-flex items-center rounded-[4px] border h-[36px]"
                  style={{ borderColor: 'var(--mn-border-medium)', backgroundColor: 'var(--mn-bg)' }}
                >
                  <button
                    type="button"
                    onClick={() => updateQty(item.id, item.quantity - 1)}
                    className="px-3 h-full text-sm font-semibold hover:bg-[var(--mn-primary-tint)] cursor-pointer"
                  >
                    −
                  </button>
                  <span className="px-3 text-sm font-semibold">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateQty(item.id, item.quantity + 1)}
                    className="px-3 h-full text-sm font-semibold hover:bg-[var(--mn-primary-tint)] cursor-pointer"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => remove(item.id)}
                  aria-label="Remove item"
                  className="p-2 rounded-[4px] border border-transparent hover:border-[var(--mn-border)] hover:bg-[var(--mn-error-bg)] cursor-pointer"
                  style={{ color: 'var(--mn-ink-muted)' }}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}

          <div className="mn-card p-5 flex items-start gap-3" style={{ backgroundColor: 'var(--mn-surface-warm)' }}>
            <Sprout size={18} style={{ color: 'var(--mn-tertiary)' }} className="shrink-0 mt-0.5" />
            <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
              Over 85% of your basket total goes straight to the independent studios who crafted these pieces.
            </p>
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-5 sticky top-24">
          <div className="mn-card-elevated p-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b" style={{ borderColor: 'var(--mn-border)' }}>
              <h2 className="mn-subhead text-xl">Basket Summary</h2>
              <span className="mn-caption" style={{ color: 'var(--mn-ink-secondary)' }}>
                {cart.itemCount} {cart.itemCount === 1 ? 'piece' : 'pieces'}
              </span>
            </div>

            {/* Studio Code / Coupon */}
            <div className="space-y-2.5">
              {hasActiveDiscount && (
                <div className="mn-status-success w-full justify-between py-2 px-3">
                  <span className="inline-flex items-center gap-1.5">
                    <Tag size={13} />
                    <span className="mn-code">{activeDiscountName}</span>
                  </span>
                  <span>−{formatPrice(discountAmount, currency)}</span>
                </div>
              )}

              {!appliedCouponInput ? (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Studio gift or promo code"
                    className="mn-input flex-1 h-[38px] text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (couponCode.trim()) setAppliedCouponInput(couponCode.trim());
                    }}
                    className="mn-btn-secondary mn-btn-sm"
                  >
                    Apply
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setCouponCode('');
                    setAppliedCouponInput('');
                  }}
                  className="text-xs font-semibold hover:underline cursor-pointer"
                  style={{ color: 'var(--mn-error)' }}
                >
                  Remove code (<span className="mn-code">{appliedCouponInput}</span>)
                </button>
              )}
            </div>

            <div className="space-y-2.5 pt-3 border-t mn-body-sm" style={{ borderColor: 'var(--mn-border)' }}>
              <div className="flex justify-between">
                <span style={{ color: 'var(--mn-ink-secondary)' }}>Subtotal</span>
                <span className="font-semibold">{formatPrice(subtotal, currency)}</span>
              </div>
              {hasActiveDiscount && (
                <div className="flex justify-between" style={{ color: 'var(--mn-tertiary)' }}>
                  <span>Studio Discount</span>
                  <span>−{formatPrice(discountAmount, currency)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span style={{ color: 'var(--mn-ink-secondary)' }}>Studio Shipping</span>
                <span className="font-semibold">
                  {summary?.shippingFee === 0 ? 'Complimentary' : formatPrice(summary?.shippingFee ?? 12, currency)}
                </span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--mn-ink-secondary)' }}>Estimated Taxes</span>
                <span className="font-semibold">
                  {summary && summary.taxAmount > 0 ? formatPrice(summary.taxAmount, currency) : 'Calculated at checkout'}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t space-y-4" style={{ borderColor: 'var(--mn-border)' }}>
              <div className="flex items-center justify-between">
                <span className="font-semibold">Estimated Total</span>
                <span className="text-2xl font-bold" style={{ fontFamily: 'var(--sf-heading-font)', color: 'var(--mn-primary)' }}>
                  {isLoading ? '…' : formatPrice(summary?.finalPayable ?? summary?.grandTotal ?? subtotal, currency)}
                </span>
              </div>

              <Link
                href={appliedCouponInput ? `/checkout?coupon=${encodeURIComponent(appliedCouponInput)}` : '/checkout'}
                className="mn-btn-primary w-full mn-btn-lg"
              >
                Continue to Checkout <ArrowRight size={16} />
              </Link>

              <p className="mn-caption text-center flex items-center justify-center gap-1.5" style={{ color: 'var(--mn-ink-muted)' }}>
                <ShieldCheck size={14} style={{ color: 'var(--mn-tertiary)' }} />
                Protected community checkout with Fair maker guarantee
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
