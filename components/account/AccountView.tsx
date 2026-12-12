'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { User, Package, MapPin, Heart, LogIn } from 'lucide-react';
import type { ThemeConfig } from '@/lib/api/types';
import { getCustomerProfile, type CustomerProfile } from '@/lib/api/customer';

export default function AccountView({ theme }: { theme: ThemeConfig }) {
  const [customer, setCustomer] = useState<CustomerProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCustomerProfile().then((profile) => {
      setCustomer(profile);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="py-8 text-sm" style={{ color: 'var(--mn-ink-muted)' }}>
        Loading account...
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="mn-card-elevated p-8 max-w-lg space-y-4">
        <h1 className="mn-headline text-2xl">Sign in to your {theme.storeName} account</h1>
        <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
          Access your personal details, order history, and saved delivery addresses.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link href="/auth/login" className="mn-btn-primary">
            <LogIn size={16} /> Sign In
          </Link>
          <Link href="/auth/signup" className="mn-btn-secondary">
            Create Account
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="mn-headline">Welcome back, {customer.name}</h1>
        <p className="mn-body-sm mt-1" style={{ color: 'var(--mn-ink-secondary)' }}>
          {customer.email} — {customer.totalOrders} {customer.totalOrders === 1 ? 'order' : 'orders'}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
        <Link href="/account/info" className="mn-card p-5 flex items-center gap-3 hover:shadow-md transition-shadow">
          <User size={20} style={{ color: 'var(--mn-primary)' }} />
          <div>
            <span className="font-semibold block text-sm">Personal Info</span>
            <span className="mn-caption" style={{ color: 'var(--mn-ink-muted)' }}>Name, phone &amp; preferences</span>
          </div>
        </Link>
        <Link href="/account/orders" className="mn-card p-5 flex items-center gap-3 hover:shadow-md transition-shadow">
          <Package size={20} style={{ color: 'var(--mn-primary)' }} />
          <div>
            <span className="font-semibold block text-sm">My Orders ({customer.totalOrders})</span>
            <span className="mn-caption" style={{ color: 'var(--mn-ink-muted)' }}>Track shipments &amp; receipts</span>
          </div>
        </Link>
        <Link href="/account/addresses" className="mn-card p-5 flex items-center gap-3 hover:shadow-md transition-shadow">
          <MapPin size={20} style={{ color: 'var(--mn-primary)' }} />
          <div>
            <span className="font-semibold block text-sm">Saved Addresses ({customer.addresses?.length || 0})</span>
            <span className="mn-caption" style={{ color: 'var(--mn-ink-muted)' }}>Shipping destinations</span>
          </div>
        </Link>
        <Link href="/account/wishlist" className="mn-card p-5 flex items-center gap-3 hover:shadow-md transition-shadow">
          <Heart size={20} style={{ color: 'var(--mn-primary)' }} />
          <div>
            <span className="font-semibold block text-sm">Saved Pieces</span>
            <span className="mn-caption" style={{ color: 'var(--mn-ink-muted)' }}>Your saved items</span>
          </div>
        </Link>
      </div>
    </div>
  );
}
