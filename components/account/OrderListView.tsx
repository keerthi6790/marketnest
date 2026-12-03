'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Package, ChevronRight, ShoppingBag, LogIn } from 'lucide-react';
import { formatPrice } from '@/lib/currency';
import { healProductImageUrl, DEFAULT_PRODUCT_FALLBACK } from '@/components/ui/SafeImage';
import {
  getCustomerOrders,
  type CustomerOrder,
  type CustomerOrderItem,
} from '@/lib/api/customer';

function parseOrderItems(order: CustomerOrder): CustomerOrderItem[] {
  if (Array.isArray(order.items)) return order.items;
  if (order.itemsJson) {
    try {
      const parsed = JSON.parse(order.itemsJson);
      if (Array.isArray(parsed)) return parsed;
    } catch {}
  }
  return [];
}

export default function OrderListView() {
  const [orders, setOrders] = useState<CustomerOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [unauthorized, setUnauthorized] = useState(false);
  const [filter, setFilter] = useState<'all' | 'active' | 'delivered'>('all');

  useEffect(() => {
    getCustomerOrders().then((data) => {
      if (!data) {
        setUnauthorized(true);
      } else {
        setOrders(data);
      }
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="py-8 text-sm" style={{ color: 'var(--mn-ink-muted)' }}>
        Loading orders...
      </div>
    );
  }

  if (unauthorized) {
    return (
      <div className="mn-card-elevated p-8 space-y-4">
        <h2 className="mn-subhead">Sign in to view your orders</h2>
        <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
          Sign in with the email used at checkout to view your order history and tracking status.
        </p>
        <Link href="/auth/login" className="mn-btn-primary">
          <LogIn size={16} /> Sign In
        </Link>
      </div>
    );
  }

  const filtered = orders.filter((o) => {
    const status = (o.status || '').toUpperCase();
    if (filter === 'all') return true;
    if (filter === 'delivered') return status === 'DELIVERED';
    return status !== 'DELIVERED' && status !== 'CANCELLED';
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="mn-overline block mb-1" style={{ color: 'var(--mn-tertiary)' }}>
            Order History
          </span>
          <h1 className="mn-headline">My Orders</h1>
        </div>

        <div className="flex gap-2">
          {(['all', 'active', 'delivered'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className="mn-chip-filter capitalize"
              data-selected={filter === tab}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mn-card p-10 text-center space-y-4">
          <Package size={32} className="mx-auto" style={{ color: 'var(--mn-ink-muted)' }} />
          <div>
            <h3 className="mn-subhead text-lg">No orders found</h3>
            <p className="mn-body-sm mt-1" style={{ color: 'var(--mn-ink-secondary)' }}>
              {orders.length === 0
                ? 'You have not placed any orders yet.'
                : 'No orders match the selected filter.'}
            </p>
          </div>
          <Link href="/products" className="mn-btn-primary mn-btn-sm">
            <ShoppingBag size={14} /> Browse Catalog
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((order) => {
            const statusUpper = (order.status || 'PENDING').toUpperCase();
            const isDelivered = statusUpper === 'DELIVERED';
            const items = parseOrderItems(order);
            const total = Number(order.totalAmount ?? order.total ?? 0);
            const displayDate = order.createdAt
              ? new Date(order.createdAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })
              : '';

            return (
              <div key={order.id} className="mn-card p-5 sm:p-6 space-y-4">
                <div
                  className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b"
                  style={{ borderColor: 'var(--mn-border)' }}
                >
                  <div className="flex items-center gap-3">
                    <Package size={18} style={{ color: 'var(--mn-primary)' }} />
                    <div>
                      <span className="mn-code font-semibold block">
                        #{order.orderNumber || order.id.slice(0, 8).toUpperCase()}
                      </span>
                      {displayDate && (
                        <span className="mn-caption" style={{ color: 'var(--mn-ink-muted)' }}>
                          Placed {displayDate}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={isDelivered ? 'mn-status-success' : 'mn-status-warning'}>
                      {order.status}
                    </span>
                    <span className="font-bold text-sm">
                      {formatPrice(total, order.currency || 'USD')}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 overflow-x-auto">
                    {items.slice(0, 4).map((item, i) => (
                      <img
                        key={i}
                        src={healProductImageUrl(item.image || undefined)}
                        alt={item.name}
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src = DEFAULT_PRODUCT_FALLBACK;
                        }}
                        className="w-14 h-14 rounded-[4px] object-cover border shrink-0"
                        style={{ borderColor: 'var(--mn-border)' }}
                      />
                    ))}
                    <div>
                      <p className="text-sm font-medium">
                        {items[0]?.name || 'Store Order'}
                        {items.length > 1 ? ` + ${items.length - 1} more` : ''}
                      </p>
                      <p className="mn-caption" style={{ color: 'var(--mn-ink-muted)' }}>
                        {items.reduce((sum, it) => sum + (it.quantity || 1), 0)} item(s)
                      </p>
                    </div>
                  </div>

                  <Link href={`/account/orders/${order.id}`} className="mn-btn-ghost mn-btn-sm shrink-0">
                    Details <ChevronRight size={14} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
