'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import type { ThemeConfig, Product, Collection, Category, BlogPost } from '@/lib/api/types';
import ProductCard from './ProductCard';
import SafeImage from '@/components/ui/SafeImage';

interface Props {
  theme: ThemeConfig;
  products: Product[];
  collections: Collection[];
  categories: Category[];
  blogPosts?: BlogPost[];
}

export default function DefaultHomeSections({
  theme,
  products,
  collections,
  categories,
  blogPosts = [],
}: Props) {
  const currency = theme.currency || 'USD';
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter(
          (p) => p.category?.slug === selectedCategory || p.categoryId === selectedCategory
        );

  const heroProduct = products[0];
  const heroImage = heroProduct?.thumbnail || heroProduct?.images?.[0] || theme.seoOgImage || theme.logo;

  return (
    <div style={{ backgroundColor: 'var(--mn-bg)' }}>
      {/* 1. EDITORIAL HERO SECTION */}
      <section className="border-b" style={{ borderColor: 'var(--mn-border)' }}>
        <div className="sf-container py-12 md:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <h1 className="mn-display" style={{ color: 'var(--mn-ink)' }}>
                {theme.storeName || 'Welcome to our store'}
              </h1>

              {theme.description && (
                <p className="mn-body-lg max-w-xl" style={{ color: 'var(--mn-ink-secondary)' }}>
                  {theme.description}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link href="/products" className="mn-btn-primary mn-btn-lg">
                  Explore Catalog <ArrowRight size={17} />
                </Link>
                {categories.length > 0 && (
                  <Link href="/categories" className="mn-btn-secondary mn-btn-lg">
                    Browse Categories
                  </Link>
                )}
              </div>

              <div
                className="pt-6 border-t grid grid-cols-3 gap-4"
                style={{ borderColor: 'var(--mn-border)' }}
              >
                <div>
                  <p className="text-xl font-bold" style={{ fontFamily: 'var(--sf-heading-font)', color: 'var(--mn-ink)' }}>
                    {products.length}
                  </p>
                  <p className="mn-caption" style={{ color: 'var(--mn-ink-secondary)' }}>
                    Products
                  </p>
                </div>
                <div>
                  <p className="text-xl font-bold" style={{ fontFamily: 'var(--sf-heading-font)', color: 'var(--mn-ink)' }}>
                    {categories.length}
                  </p>
                  <p className="mn-caption" style={{ color: 'var(--mn-ink-secondary)' }}>
                    Categories
                  </p>
                </div>
                <div>
                  <p className="text-xl font-bold" style={{ fontFamily: 'var(--sf-heading-font)', color: 'var(--mn-ink)' }}>
                    {collections.length}
                  </p>
                  <p className="mn-caption" style={{ color: 'var(--mn-ink-secondary)' }}>
                    Collections
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              {heroImage ? (
                <div
                  className="overflow-hidden rounded-[20px] border"
                  style={{
                    borderColor: 'var(--mn-border-medium)',
                    backgroundColor: 'var(--mn-surface-warm)',
                  }}
                >
                  <SafeImage
                    src={heroImage}
                    alt={heroProduct?.name || theme.storeName}
                    width={1200}
                    height={850}
                    className="w-full h-auto block"
                  />
                </div>
              ) : (
                <div
                  className="rounded-[20px] border p-16 flex flex-col items-center justify-center text-center gap-3"
                  style={{
                    borderColor: 'var(--mn-border-medium)',
                    backgroundColor: 'var(--mn-surface-warm)',
                  }}
                >
                  <ShoppingBag size={40} style={{ color: 'var(--mn-secondary)' }} />
                  <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
                    {theme.storeName}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORIES */}
      {categories.length > 0 && (
        <section className="mn-section border-b" style={{ borderColor: 'var(--mn-border)', backgroundColor: 'var(--mn-surface)' }}>
          <div className="sf-container">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="mn-overline block mb-2" style={{ color: 'var(--mn-tertiary)' }}>
                  Shop by Category
                </span>
                <h2 className="mn-headline">Categories</h2>
              </div>
              <Link href="/categories" className="mn-btn-secondary mn-btn-sm self-start">
                All Categories
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.slice(0, 4).map((cat) => (
                <Link
                  key={cat.id}
                  href={`/categories/${cat.slug}`}
                  className="mn-card overflow-hidden group flex flex-col"
                >
                  <div className="overflow-hidden" style={{ backgroundColor: 'var(--mn-surface-warm)' }}>
                    {cat.image ? (
                      <SafeImage
                        src={cat.image}
                        alt={cat.name}
                        width={700}
                        height={520}
                        className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="h-44 flex items-center justify-center mn-body-sm" style={{ color: 'var(--mn-ink-muted)' }}>
                        {cat.name}
                      </div>
                    )}
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                    <div>
                      <h3
                        className="text-lg font-semibold group-hover:underline"
                        style={{ fontFamily: 'var(--sf-heading-font)', color: 'var(--mn-ink)' }}
                      >
                        {cat.name}
                      </h3>
                      {cat.description && (
                        <p className="mn-body-sm mt-1 line-clamp-2" style={{ color: 'var(--mn-ink-secondary)' }}>
                          {cat.description}
                        </p>
                      )}
                    </div>
                    {cat.productCount !== undefined && (
                      <span className="mn-caption inline-block pt-2" style={{ color: 'var(--mn-tertiary)' }}>
                        {cat.productCount} {cat.productCount === 1 ? 'product' : 'products'} →
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. PRODUCTS */}
      <section className="mn-section">
        <div className="sf-container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="space-y-2">
              <span className="mn-overline block" style={{ color: 'var(--mn-tertiary)' }}>
                Catalog
              </span>
              <h2 className="mn-headline">Featured Products</h2>
            </div>

            {categories.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className="mn-chip-filter"
                  data-selected={selectedCategory === 'all'}
                >
                  All
                </button>
                {categories.slice(0, 4).map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.slug)}
                    className="mn-chip-filter"
                    data-selected={selectedCategory === cat.slug}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 items-start">
              {filteredProducts.slice(0, 6).map((p) => (
                <ProductCard key={p.id} product={p} currency={currency} />
              ))}
            </div>
          ) : (
            <div className="mn-card p-12 text-center">
              <p className="mn-body mb-4" style={{ color: 'var(--mn-ink-secondary)' }}>
                {products.length === 0
                  ? 'No products published in this store yet.'
                  : 'No products match that category filter.'}
              </p>
              {selectedCategory !== 'all' && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className="mn-btn-secondary mn-btn-sm"
                >
                  Show All Products
                </button>
              )}
            </div>
          )}

          {products.length > 0 && (
            <div className="mt-12 text-center">
              <Link href="/products" className="mn-btn-secondary mn-btn-lg">
                Browse Full Catalog ({products.length})
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 4. COLLECTIONS */}
      {collections.length > 0 && (
        <section className="mn-section border-t" style={{ borderColor: 'var(--mn-border)', backgroundColor: 'var(--mn-surface)' }}>
          <div className="sf-container">
            <div className="mb-10">
              <span className="mn-overline block mb-2" style={{ color: 'var(--mn-tertiary)' }}>
                Curated
              </span>
              <h2 className="mn-headline">Collections</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {collections.slice(0, 3).map((col) => (
                <Link
                  key={col.id}
                  href={`/collections/${col.slug}`}
                  className="group rounded-[12px] overflow-hidden border flex flex-col"
                  style={{ backgroundColor: 'var(--mn-bg)', borderColor: 'var(--mn-border)' }}
                >
                  {col.image && (
                    <div className="overflow-hidden" style={{ backgroundColor: 'var(--mn-surface-warm)' }}>
                      <SafeImage
                        src={col.image}
                        alt={col.name}
                        width={800}
                        height={520}
                        className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                  <div className="p-6 space-y-2">
                    <span
                      className="mn-overline inline-block px-2 py-0.5 rounded-[4px]"
                      style={{ backgroundColor: 'var(--mn-surface-warm)', border: '1px solid var(--mn-secondary)' }}
                    >
                      Collection
                    </span>
                    <h3 className="mn-subhead text-xl group-hover:underline">{col.name}</h3>
                    {col.description && (
                      <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
                        {col.description}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. BLOG POSTS (ONLY WHEN PUBLISHED IN CMS) */}
      {blogPosts.length > 0 && (
        <section className="mn-section border-t" style={{ borderColor: 'var(--mn-border)' }}>
          <div className="sf-container">
            <div className="flex items-end justify-between mb-8">
              <div>
                <span className="mn-overline block mb-2" style={{ color: 'var(--mn-tertiary)' }}>
                  Journal
                </span>
                <h2 className="mn-headline">Latest Articles</h2>
              </div>
              <Link href="/blog" className="mn-btn-ghost mn-btn-sm">
                Read All →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blogPosts.slice(0, 3).map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`} className="mn-card overflow-hidden group flex flex-col">
                  {post.featuredImage && (
                    <SafeImage
                      src={post.featuredImage}
                      alt={post.title}
                      width={700}
                      height={450}
                      className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  )}
                  <div className="p-5 space-y-2 flex-1">
                    {post.category && <span className="mn-tag-forest">{post.category}</span>}
                    <h3 className="text-lg font-semibold group-hover:underline" style={{ fontFamily: 'var(--sf-heading-font)' }}>
                      {post.title}
                    </h3>
                    {post.excerpt && (
                      <p className="mn-body-sm line-clamp-2" style={{ color: 'var(--mn-ink-secondary)' }}>
                        {post.excerpt}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. NEWSLETTER */}
      <section className="mn-section border-t" style={{ borderColor: 'var(--mn-border)' }}>
        <div className="sf-container">
          <div className="mn-card-elevated p-8 sm:p-12 text-center max-w-3xl mx-auto">
            <span className="mn-overline block mb-2" style={{ color: 'var(--mn-tertiary)' }}>
              Newsletter
            </span>
            <h2 className="mn-headline mb-3">Stay updated with {theme.storeName}</h2>
            <p className="mn-body max-w-lg mx-auto mb-6" style={{ color: 'var(--mn-ink-secondary)' }}>
              Receive updates on new arrivals and store announcements.
            </p>
            {subscribed ? (
              <div className="mn-status-success mx-auto">
                Thank you for subscribing.
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (newsletterEmail.trim()) setSubscribed(true);
                }}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mn-input flex-1"
                />
                <button type="submit" className="mn-btn-primary">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
