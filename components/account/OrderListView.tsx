'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Package, ChevronRight } from 'lucide-react';
import { formatPrice } from '@/lib/currency';
import { healProductImageUrl, DEFAULT_PRODUCT_FALLBACK } from '@/components/ui/SafeImage';

interface MockOrder {
  id: string;
  date: string;
  status: 'delivered' | 'shipped';
  total: number;
  itemCount: number;
  studio: string;
  items: Array<{ name: string; image: string }>;
}

const MOCK_ORDERS: MockOrder[] = [
  {
    id: 'MN-2026-9842',
    date: 'Nov 16, 2026',
    status: 'delivered',
    total: 152.0,
    itemCount: 2,
    studio: 'Clay & Hearth Studio · Jaipur',
    items: [
      {
        name: 'Speckled Stoneware Pouring Pitcher',
        image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=300&q=80',
      },
      {
        name: 'Wild Indigo Handloomed Table Runner',
        image: 'https://images.unsplash.com/photo-1606722590583-6951b5ea92ef?auto=format&fit=crop&w=300&q=80',
      },
    ],
  },
  {
    id: 'MN-2026-9204',
    date: 'Nov 12, 2026',
    status: 'shipped',
    total: 92.0,
    itemCount: 1,
    studio: 'Cedar & Chisel Co. · Portland',
    items: [
      {
        name: 'Salvaged Black Walnut Bread Board',
        image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=300&q=80',
      },
    ],
  },
];

export default function OrderListView() {
  const [filter, setFilter] = useState<'all' | 'shipped' | 'delivered'>('all');

  const filtered = MOCK_ORDERS.filter((o) => (filter === 'all' ? true : o.status === filter));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="mn-overline block mb-1" style={{ color: 'var(--mn-tertiary)' }}>
            Order History
          </span>
          <h1 className="mn-headline">My Studio Orders</h1>
        </div>

        <div className="flex gap-2">
          {(['all', 'shipped', 'delivered'] as const).map((tab) => (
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

      <div className="space-y-4">
        {filtered.map((order) => {
          const isDelivered = order.status === 'delivered';
          return (
            <div key={order.id} className="mn-card p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b" style={{ borderColor: 'var(--mn-border)' }}>
                <div className="flex items-center gap-3">
                  <Package size={18} style={{ color: 'var(--mn-primary)' }} />
                  <div>
                    <span className="mn-code font-semibold block">{order.id}</span>
                    <span className="mn-caption" style={{ color: 'var(--mn-ink-muted)' }}>
                      Placed {order.date} · {order.studio}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className={isDelivered ? 'mn-status-success' : 'mn-status-warning'}>
                    {isDelivered ? 'Delivered' : 'In Transit'}
                  </span>
                  <span className="font-bold text-sm">{formatPrice(order.total, 'USD')}</span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  {order.items.map((item, i) => (
                    <img
                      key={i}
                      src={healProductImageUrl(item.image)}
                      alt={item.name}
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = DEFAULT_PRODUCT_FALLBACK;
                      }}
                      className="w-14 h-14 rounded-[4px] object-cover border"
                      style={{ borderColor: 'var(--mn-border)' }}
                    />
                  ))}
                  <span className="mn-caption" style={{ color: 'var(--mn-ink-secondary)' }}>
                    {order.itemCount} handmade {order.itemCount === 1 ? 'piece' : 'pieces'}
                  </span>
                </div>

                <Link href={`/account/orders/${order.id}`} className="mn-btn-secondary mn-btn-sm shrink-0">
                  View Details <ChevronRight size={14} />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
