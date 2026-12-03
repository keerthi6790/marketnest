'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Package, Truck } from 'lucide-react';
import { formatPrice } from '@/lib/currency';
import { healProductImageUrl, DEFAULT_PRODUCT_FALLBACK } from '@/components/ui/SafeImage';
import {
  getCustomerOrder,
  type CustomerOrder,
  type CustomerOrderItem,
} from '@/lib/api/customer';

interface Props {
  orderId: string;
}

export default function OrderDetailView({ orderId }: Props) {
  const [order, setOrder] = useState<CustomerOrder | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCustomerOrder(orderId).then((data) => {
      setOrder(data);
      setLoading(false);
    });
  }, [orderId]);

  if (loading) {
    return (
      <div className="py-8 text-sm" style={{ color: 'var(--mn-ink-muted)' }}>
        Loading order details...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="space-y-6">
        <Link href="/account/orders" className="mn-btn-ghost mn-btn-sm -ml-3">
          <ArrowLeft size={15} /> Back to My Orders
        </Link>
        <div className="mn-card-elevated p-8 space-y-2">
          <h1 className="mn-subhead">Order not found</h1>
          <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
            Make sure you are signed in with the account associated with order {orderId}.
          </p>
        </div>
      </div>
    );
  }

  let items: CustomerOrderItem[] = Array.isArray(order.items) ? order.items : [];
  if (items.length === 0 && order.itemsJson) {
    try {
      const parsed = JSON.parse(order.itemsJson);
      if (Array.isArray(parsed)) items = parsed;
    } catch {}
  }

  let shippingAddress: Record<string, any> | null = null;
  if (order.shippingAddressJson) {
    try {
      shippingAddress = JSON.parse(order.shippingAddressJson);
    } catch {}
  }

  const total = Number(order.totalAmount ?? order.total ?? 0);

  return (
    <div className="space-y-6">
      <Link href="/account/orders" className="mn-btn-ghost mn-btn-sm -ml-3">
        <ArrowLeft size={15} /> Back to My Orders
      </Link>

      <div className="mn-card-elevated p-6 space-y-6">
        <div
          className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b"
          style={{ borderColor: 'var(--mn-border)' }}
        >
          <div className="flex items-center gap-3">
            <Package size={20} style={{ color: 'var(--mn-primary)' }} />
            <div>
              <span className="mn-caption block" style={{ color: 'var(--mn-ink-muted)' }}>
                Order Reference
              </span>
              <h1 className="mn-code font-bold text-lg">
                #{order.orderNumber || order.id}
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="mn-status-success">{order.status}</span>
            <span className="font-bold text-base">
              {formatPrice(total, order.currency || 'USD')}
            </span>
          </div>
        </div>

        {order.trackingNumber && (
          <div
            className="p-4 rounded-xl border flex items-center gap-3 text-sm"
            style={{ borderColor: 'var(--mn-border)', backgroundColor: 'var(--mn-surface-warm)' }}
          >
            <Truck size={18} style={{ color: 'var(--mn-primary)' }} />
            <div>
              <span className="font-semibold">
                {order.courierName ? `${order.courierName} · ` : ''}Tracking:
              </span>{' '}
              <span className="mn-code">{order.trackingNumber}</span>
            </div>
          </div>
        )}

        <div className="space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider" style={{ color: 'var(--mn-ink-muted)' }}>
            Items
          </h2>
          {items.length === 0 ? (
            <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
              No line items recorded.
            </p>
          ) : (
            <div className="divide-y" style={{ borderColor: 'var(--mn-border)' }}>
              {items.map((item, idx) => (
                <div key={idx} className="py-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={healProductImageUrl(item.image || undefined)}
                      alt={item.name}
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = DEFAULT_PRODUCT_FALLBACK;
                      }}
                      className="w-12 h-12 rounded-[4px] object-cover border"
                      style={{ borderColor: 'var(--mn-border)' }}
                    />
                    <div>
                      <p className="text-sm font-semibold">{item.name}</p>
                      <p className="mn-caption" style={{ color: 'var(--mn-ink-muted)' }}>
                        Qty {item.quantity || 1} × {formatPrice(Number(item.price || 0), order.currency || 'USD')}
                      </p>
                    </div>
                  </div>
                  <span className="font-semibold text-sm">
                    {formatPrice(Number(item.price || 0) * (item.quantity || 1), order.currency || 'USD')}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {shippingAddress && (
          <div className="pt-4 border-t text-xs space-y-1" style={{ borderColor: 'var(--mn-border)', color: 'var(--mn-ink-secondary)' }}>
            <p className="font-bold uppercase tracking-wider" style={{ color: 'var(--mn-ink-muted)' }}>
              Shipping Destination
            </p>
            <p>
              {shippingAddress.street || shippingAddress.address}{' '}
              {shippingAddress.city} {shippingAddress.state} {shippingAddress.zip || shippingAddress.postalCode}{' '}
              {shippingAddress.country}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
