'use client';
import Link from 'next/link';
import { ArrowLeft, Package } from 'lucide-react';

interface Props {
  orderId: string;
}

export default function OrderDetailView({ orderId }: Props) {
  return (
    <div className="space-y-6">
      <Link href="/account/orders" className="mn-btn-ghost mn-btn-sm -ml-3">
        <ArrowLeft size={15} /> Back to My Orders
      </Link>

      <div className="mn-card-elevated p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b" style={{ borderColor: 'var(--mn-border)' }}>
          <div className="flex items-center gap-3">
            <Package size={20} style={{ color: 'var(--mn-primary)' }} />
            <div>
              <span className="mn-caption block" style={{ color: 'var(--mn-ink-muted)' }}>
                Order Reference
              </span>
              <h1 className="mn-code font-bold text-lg">{orderId}</h1>
            </div>
          </div>
          <span className="mn-status-success">Studio Confirmed</span>
        </div>

        <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
          Tracking updates and studio dispatch notes are synchronized automatically when your order is fulfilled in the CMS.
        </p>
      </div>
    </div>
  );
}
