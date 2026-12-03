'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { User, Package, MapPin, Heart, Wallet, LogOut, ChevronRight } from 'lucide-react';
import type { ThemeConfig } from '@/lib/api/types';
import { useWishlist } from '@/context/WishlistContext';

interface Props {
  theme: ThemeConfig;
}

export default function AccountSidebar({}: Props) {
  const pathname = usePathname();
  const { wishlist } = useWishlist();

  const navItems = [
    {
      label: 'Personal Info',
      href: '/account/info',
      icon: User,
      active: pathname === '/account' || pathname === '/account/info',
    },
    {
      label: 'My Orders',
      href: '/account/orders',
      icon: Package,
      active: pathname.startsWith('/account/orders'),
    },
    {
      label: 'Saved Addresses',
      href: '/account/addresses',
      icon: MapPin,
      active: pathname === '/account/addresses',
    },
    {
      label: 'Saved Pieces',
      href: '/account/wishlist',
      icon: Heart,
      active: pathname === '/account/wishlist',
      badge: wishlist.length > 0 ? wishlist.length : undefined,
    },
    {
      label: 'Studio Credits',
      href: '/account/wallet',
      icon: Wallet,
      active: pathname === '/account/wallet',
    },
  ];

  return (
    <aside className="w-full lg:w-64 shrink-0 space-y-4">
      <div className="mn-card-elevated p-5 flex items-center gap-3.5">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-base shrink-0 text-white"
          style={{ backgroundColor: 'var(--mn-tertiary)' }}
        >
          NP
        </div>
        <div className="min-w-0">
          <h3 className="text-sm font-semibold truncate" style={{ fontFamily: 'var(--sf-heading-font)' }}>
            Nadia Patel
          </h3>
          <p className="mn-caption truncate" style={{ color: 'var(--mn-ink-muted)' }}>
            nadia.patel@example.com
          </p>
          <span className="mn-tag-forest mt-1.5">Community Member</span>
        </div>
      </div>

      <nav className="mn-card overflow-hidden">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="mn-list-item justify-between"
              data-selected={item.active ? 'true' : 'false'}
            >
              <div className="flex items-center gap-3">
                <Icon size={18} />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
              <div className="flex items-center gap-1.5">
                {item.badge !== undefined && (
                  <span
                    className="text-[11px] font-bold px-2 py-0.5 rounded-[4px] text-white"
                    style={{ backgroundColor: 'var(--mn-primary)' }}
                  >
                    {item.badge}
                  </span>
                )}
                <ChevronRight size={14} style={{ color: 'var(--mn-ink-muted)' }} />
              </div>
            </Link>
          );
        })}

        <Link
          href="/auth/login"
          className="mn-list-item text-sm font-medium"
          style={{ color: 'var(--mn-error)' }}
        >
          <LogOut size={18} />
          <span>Sign Out</span>
        </Link>
      </nav>
    </aside>
  );
}
