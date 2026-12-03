'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Sprout } from 'lucide-react';

export default function CheckoutSuccessView() {
  const [orderNumber, setOrderNumber] = useState('MN-2026-4812');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const ord = params.get('order');
      if (ord) setOrderNumber(ord);
    }
  }, []);

  return (
    <div className="sf-container py-20 max-w-xl mx-auto text-center">
      <div className="mn-card-elevated p-8 sm:p-12 space-y-5">
        <div
          className="w-14 h-14 rounded-full mx-auto flex items-center justify-center"
          style={{ backgroundColor: 'var(--mn-success-bg)', color: 'var(--mn-success-text)' }}
        >
          <CheckCircle2 size={30} />
        </div>
        <span className="mn-tag-forest mx-auto">
          <Sprout size={12} /> Studio Order Received
        </span>
        <h1 className="mn-headline">Thank You for Supporting Independent Makers</h1>
        <p className="mn-body" style={{ color: 'var(--mn-ink-secondary)' }}>
          Your order has been forwarded to the studio workbenches. You will receive tracking details once your pieces are wrapped in kraft paper and dispatched.
        </p>

        <div
          className="p-4 rounded-[8px] border inline-block"
          style={{ backgroundColor: 'var(--mn-surface)', borderColor: 'var(--mn-border-medium)' }}
        >
          <span className="mn-caption block" style={{ color: 'var(--mn-ink-muted)' }}>
            Order Reference
          </span>
          <span className="mn-code font-semibold" style={{ color: 'var(--mn-ink)' }}>
            {orderNumber}
          </span>
        </div>

        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <Link href="/products" className="mn-btn-primary">
            Continue Exploring
          </Link>
          <Link href="/account/orders" className="mn-btn-secondary">
            View My Orders
          </Link>
        </div>
      </div>
    </div>
  );
}
