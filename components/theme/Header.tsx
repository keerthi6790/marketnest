'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ShoppingBag, Heart, Search, Menu, X, User, Sprout, ChevronDown } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useMenu } from '@/context/MenuContext';
import { useTheme } from '@/components/shared/ThemeProvider';
import type { MenuItem } from '@/lib/api/types';

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { cart, openCart } = useCart();
  const { wishlist } = useWishlist();
  const { headerMenu, openMobile, closeMobile, isMobileOpen } = useMenu();
  const { theme } = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [expandedMobileIds, setExpandedMobileIds] = useState<Record<string, boolean>>({});

  const toggleMobileSubmenu = (id: string) => {
    setExpandedMobileIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const storeTitle =
    theme.storeName && theme.storeName !== 'My Store' ? theme.storeName : 'MarketNest';

  const defaultNav: MenuItem[] = [
    { id: 'shop', label: 'All Goods', url: '/products', target: '_self' as const },
    { id: 'categories', label: 'Crafts', url: '/categories', target: '_self' as const },
    { id: 'makers', label: 'Meet the Makers', url: '/makers', target: '_self' as const },
    { id: 'collections', label: 'Collections', url: '/collections', target: '_self' as const },
    { id: 'blog', label: 'Journal', url: '/blog', target: '_self' as const },
  ];

  const navItems = headerMenu?.items && headerMenu.items.length > 0 ? headerMenu.items : defaultNav;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <>
      {/* Calm Provenance Top Bar */}
      <div
        className="py-2 px-4 text-center border-b"
        style={{
          backgroundColor: 'var(--mn-surface-warm)',
          borderColor: 'var(--mn-border)',
          color: 'var(--mn-ink-secondary)',
        }}
      >
        <div className="sf-container flex items-center justify-center gap-2 text-xs font-medium">
          <Sprout size={14} style={{ color: 'var(--mn-tertiary)' }} />
          <span>
            {theme.headerAnnouncement ||
              'Directly from 45+ independent workshops · Natural materials · Plastic-free studio packaging'}
          </span>
        </div>
      </div>

      {/* Main Flat Border-Driven Header */}
      <header
        className="sticky top-0 z-40 border-b"
        style={{
          backgroundColor: 'var(--mn-bg)',
          borderColor: 'var(--mn-border)',
          height: 'var(--sf-nav-height)',
        }}
      >
        <div className="sf-container h-full flex items-center justify-between gap-6">
          {/* Brand Wordmark */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            {theme.logo ? (
              <img src={theme.logo} alt={storeTitle} className="max-h-9 max-w-[150px] w-auto object-contain" />
            ) : (
              <div className="flex items-center gap-2.5">
                <span
                  className="w-9 h-9 rounded-lg flex items-center justify-center border"
                  style={{
                    backgroundColor: 'var(--mn-primary-tint)',
                    borderColor: 'var(--mn-secondary)',
                    color: 'var(--mn-primary)',
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3c-4 3.5-6 7.5-6 11a6 6 0 0 0 12 0c0-3.5-2-7.5-6-11z" />
                    <path d="M9.5 14.5c1 1 4 1 5 0" />
                  </svg>
                </span>
                <div>
                  <span
                    className="block text-xl font-bold leading-none tracking-tight"
                    style={{ color: 'var(--mn-ink)', fontFamily: 'var(--sf-heading-font)' }}
                  >
                    {storeTitle}
                  </span>
                  <span className="mn-overline block mt-0.5" style={{ color: 'var(--mn-tertiary)' }}>
                    Artisan Guild
                  </span>
                </div>
              </div>
            )}
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
            {navItems.map((item) => {
              const isActive =
                item.url === '/'
                  ? pathname === '/'
                  : pathname === item.url || pathname.startsWith(`${item.url}/`);
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const isOpen = openDropdownId === item.id;
              if (!hasChildren) {
                return (
                  <Link
                    key={item.id}
                    href={item.url || '#'}
                    target={item.target}
                    className="relative py-2 text-[15px] font-semibold transition-colors"
                    style={{
                      color: isActive ? 'var(--mn-primary)' : 'var(--mn-ink-secondary)',
                    }}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        className="absolute left-0 right-0 -bottom-[1px] h-[2px]"
                        style={{ backgroundColor: 'var(--mn-primary)' }}
                      />
                    )}
                  </Link>
                );
              }
              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => setOpenDropdownId(item.id)}
                  onMouseLeave={() => setOpenDropdownId(null)}
                >
                  <div className="flex items-center gap-1">
                    <Link
                      href={item.url || '#'}
                      target={item.target}
                      className="relative py-2 text-[15px] font-semibold transition-colors"
                      style={{
                        color: isActive ? 'var(--mn-primary)' : 'var(--mn-ink-secondary)',
                      }}
                    >
                      {item.label}
                      {isActive && (
                        <span
                          className="absolute left-0 right-0 -bottom-[1px] h-[2px]"
                          style={{ backgroundColor: 'var(--mn-primary)' }}
                        />
                      )}
                    </Link>
                    <button
                      type="button"
                      aria-label={`Toggle ${item.label} submenu`}
                      aria-expanded={isOpen}
                      onClick={() => setOpenDropdownId(isOpen ? null : item.id)}
                      className="p-0.5 rounded hover:opacity-75 cursor-pointer"
                      style={{ color: isActive ? 'var(--mn-primary)' : 'var(--mn-ink-secondary)' }}
                    >
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                  </div>
                  {isOpen && (
                    <div className="absolute left-0 top-full pt-1.5 z-50 min-w-[230px]">
                      <div
                        className="rounded-[8px] mn-overlay-surface py-2 border"
                        style={{
                          backgroundColor: 'var(--mn-bg)',
                          borderColor: 'var(--mn-border-medium)',
                        }}
                      >
                        {item.children!.map((child) => (
                          <div key={child.id}>
                            <Link
                              href={child.url || '#'}
                              target={child.target}
                              onClick={() => setOpenDropdownId(null)}
                              className="block px-4 py-2 text-sm font-medium hover:bg-[var(--mn-primary-tint)] transition-colors"
                              style={{ color: 'var(--mn-ink)' }}
                            >
                              {child.label}
                            </Link>
                            {child.children && child.children.length > 0 && (
                              <div className="pl-4 pb-1 space-y-0.5">
                                {child.children.map((grandChild) => (
                                  <Link
                                    key={grandChild.id}
                                    href={grandChild.url || '#'}
                                    target={grandChild.target}
                                    onClick={() => setOpenDropdownId(null)}
                                    className="block px-4 py-1.5 text-xs hover:bg-[var(--mn-primary-tint)] transition-colors"
                                    style={{ color: 'var(--mn-ink-secondary)' }}
                                  >
                                    {grandChild.label}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search handmade goods"
              className="p-2.5 rounded-[4px] border border-transparent hover:border-[var(--mn-border)] hover:bg-[var(--mn-primary-tint)] transition-colors cursor-pointer"
              style={{ color: 'var(--mn-ink)' }}
            >
              <Search size={18} />
            </button>

            <Link
              href="/wishlist"
              aria-label="Saved pieces"
              className="relative p-2.5 rounded-[4px] border border-transparent hover:border-[var(--mn-border)] hover:bg-[var(--mn-primary-tint)] transition-colors hidden sm:flex"
              style={{ color: 'var(--mn-ink)' }}
            >
              <Heart size={18} />
              {wishlist.length > 0 && (
                <span
                  className="absolute top-1 right-1 w-2 h-2 rounded-full"
                  style={{ backgroundColor: 'var(--mn-tertiary)' }}
                />
              )}
            </Link>

            <Link
              href="/account"
              aria-label="Member account"
              className="p-2.5 rounded-[4px] border border-transparent hover:border-[var(--mn-border)] hover:bg-[var(--mn-primary-tint)] transition-colors hidden sm:flex"
              style={{ color: 'var(--mn-ink)' }}
            >
              <User size={18} />
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label="Open market basket"
              className="relative inline-flex items-center gap-2 px-3 py-2 rounded-[4px] border transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--mn-surface)',
                borderColor: 'var(--mn-border-medium)',
                color: 'var(--mn-ink)',
              }}
            >
              <ShoppingBag size={17} style={{ color: 'var(--mn-primary)' }} />
              <span className="hidden sm:inline text-sm font-semibold">Basket</span>
              {cart.itemCount > 0 && (
                <span
                  className="text-xs font-bold px-1.5 py-0.5 rounded-[4px] leading-none text-white"
                  style={{ backgroundColor: 'var(--mn-primary)' }}
                >
                  {cart.itemCount > 99 ? '99+' : cart.itemCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={isMobileOpen ? closeMobile : openMobile}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2.5 rounded-[4px] border cursor-pointer"
              style={{
                borderColor: 'var(--mn-border-medium)',
                color: 'var(--mn-ink)',
              }}
            >
              {isMobileOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-30 pt-[108px]"
          style={{ backgroundColor: 'var(--mn-overlay)' }}
          onClick={closeMobile}
        >
          <div
            className="mx-4 mt-2 rounded-[8px] mn-overlay-surface overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {navItems
              .concat([
                { id: 'wish', label: 'Saved Pieces', url: '/wishlist', target: '_self' as const, children: [] },
                { id: 'acc', label: 'My Account', url: '/account', target: '_self' as const, children: [] },
              ])
              .map((item) => {
                const hasChildren = Boolean(item.children && item.children.length > 0);
                const isExpanded = Boolean(expandedMobileIds[item.id]);
                return (
                  <div key={item.id} className="border-b last:border-0" style={{ borderColor: 'var(--mn-border)' }}>
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.url || '#'}
                        target={item.target}
                        onClick={closeMobile}
                        className="mn-list-item flex-1 justify-between"
                        data-selected={pathname === item.url ? 'true' : 'false'}
                      >
                        <span className="font-medium">{item.label}</span>
                        {!hasChildren && (
                          <span className="text-xs" style={{ color: 'var(--mn-ink-muted)' }}>
                            →
                          </span>
                        )}
                      </Link>
                      {hasChildren && (
                        <button
                          type="button"
                          aria-label={`Expand ${item.label}`}
                          onClick={() => toggleMobileSubmenu(item.id)}
                          className="px-4 py-3 cursor-pointer"
                          style={{ color: 'var(--mn-ink-secondary)' }}
                        >
                          <ChevronDown
                            size={16}
                            className={`transition-transform duration-150 ${isExpanded ? 'rotate-180' : ''}`}
                          />
                        </button>
                      )}
                    </div>
                    {hasChildren && isExpanded && (
                      <div className="pl-5 pb-2 space-y-1">
                        {item.children!.map((child) => (
                          <div key={child.id}>
                            <Link
                              href={child.url || '#'}
                              target={child.target}
                              onClick={closeMobile}
                              className="block py-2 px-3 text-sm font-medium rounded-[4px] hover:bg-[var(--mn-primary-tint)]"
                              style={{ color: 'var(--mn-ink-secondary)' }}
                            >
                              {child.label}
                            </Link>
                            {child.children && child.children.length > 0 && (
                              <div className="pl-4 space-y-1">
                                {child.children.map((grandChild) => (
                                  <Link
                                    key={grandChild.id}
                                    href={grandChild.url || '#'}
                                    target={grandChild.target}
                                    onClick={closeMobile}
                                    className="block py-1.5 px-3 text-xs rounded-[4px] hover:bg-[var(--mn-primary-tint)]"
                                    style={{ color: 'var(--mn-ink-muted)' }}
                                  >
                                    {grandChild.label}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* Search Modal (Overlay shadow exception applies to modals) */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4"
          style={{ backgroundColor: 'var(--mn-overlay)' }}
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-[8px] mn-overlay-surface overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <form onSubmit={handleSearchSubmit} className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="mn-overline" style={{ color: 'var(--mn-tertiary)' }}>
                  Search Artisan Marketplace
                </span>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="p-1 rounded-[4px] hover:bg-[var(--mn-primary-tint)] cursor-pointer"
                  style={{ color: 'var(--mn-ink-secondary)' }}
                >
                  <X size={18} />
                </button>
              </div>
              <div className="flex gap-2">
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search stoneware, indigo linen, walnut, beeswax…"
                  className="mn-input flex-1"
                />
                <button type="submit" className="mn-btn-primary">
                  Search
                </button>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {['Stoneware', 'Indigo', 'Walnut', 'Beeswax', 'Basket'].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      router.push(`/search?q=${encodeURIComponent(term)}`);
                    }}
                    className="mn-chip-filter"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
