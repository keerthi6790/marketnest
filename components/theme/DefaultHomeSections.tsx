'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { MapPin, Sprout, HeartHandshake, PackageCheck, ArrowRight, Star, Camera } from 'lucide-react';
import type { ThemeConfig, Product, Collection, Category } from '@/lib/api/types';
import { MARKETNEST_MAKERS, MARKETNEST_BLOG_POSTS } from '@/lib/marketnestData';
import ProductCard from './ProductCard';
import SafeImage from '@/components/ui/SafeImage';

interface Props {
  theme: ThemeConfig;
  products: Product[];
  collections: Collection[];
  categories: Category[];
}

export default function DefaultHomeSections({ theme, products, collections, categories }: Props) {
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

  const communityStories = [
    {
      author: 'Nadia Patel',
      location: 'Austin, TX',
      item: 'Speckled Stoneware Pouring Pitcher',
      photo: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=700&q=80',
      text: 'The unglazed foot feels like warm river stone in the hand. It arrived nestled in kraft paper with a handwritten note from Mira’s studio.',
    },
    {
      author: 'Claire Beaumont',
      location: 'Montreal, QC',
      item: 'Wild Indigo Handloomed Table Runner',
      photo: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=700&q=80',
      text: 'You can see the subtle shifts from the natural indigo vat along every thread. Our dining table feels warm and lived-in.',
    },
    {
      author: 'Samir Rao',
      location: 'Bengaluru, IN',
      item: 'Moss-Glaze Ceremonial Tea Bowl',
      photo: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=700&q=80',
      text: 'Knowing the exact workshop and kiln schedule behind the piece makes every morning cup of tea feel intentional.',
    },
  ];

  return (
    <div style={{ backgroundColor: 'var(--mn-bg)' }}>
      {/* 1. EDITORIAL HERO SECTION */}
      <section className="border-b" style={{ borderColor: 'var(--mn-border)' }}>
        <div className="sf-container py-12 md:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="mn-tag-forest">
                  <Sprout size={12} /> Small-Batch Artisan Marketplace
                </span>
                <span
                  className="mn-overline px-2.5 py-1 rounded-[4px]"
                  style={{
                    backgroundColor: 'var(--mn-surface-warm)',
                    border: '1px solid var(--mn-secondary)',
                    color: 'var(--mn-ink)',
                  }}
                >
                  45+ Independent Studios
                </span>
              </div>

              <h1 className="mn-display" style={{ color: 'var(--mn-ink)' }}>
                Handmade goods shaped by patient hands,{' '}
                <span className="italic font-normal" style={{ color: 'var(--mn-primary)' }}>
                  every piece with a story.
                </span>
              </h1>

              <p className="mn-body-lg max-w-xl" style={{ color: 'var(--mn-ink-secondary)' }}>
                {theme.description ||
                  'Discover wood-fired stoneware, botanical-dyed linens, and hand-carved timber straight from the makers’ workbenches — with full provenance and zero factory rush.'}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link href="/products" className="mn-btn-primary mn-btn-lg">
                  Explore Handmade Goods <ArrowRight size={17} />
                </Link>
                <Link href="/makers" className="mn-btn-secondary mn-btn-lg">
                  Meet the Makers
                </Link>
              </div>

              {/* Provenance Trust Bar */}
              <div
                className="pt-6 border-t grid grid-cols-3 gap-4"
                style={{ borderColor: 'var(--mn-border)' }}
              >
                <div>
                  <p className="text-xl font-bold" style={{ fontFamily: 'var(--sf-heading-font)', color: 'var(--mn-ink)' }}>
                    100%
                  </p>
                  <p className="mn-caption" style={{ color: 'var(--mn-ink-secondary)' }}>
                    Maker-verified origin
                  </p>
                </div>
                <div>
                  <p className="text-xl font-bold" style={{ fontFamily: 'var(--sf-heading-font)', color: 'var(--mn-ink)' }}>
                    Zero
                  </p>
                  <p className="mn-caption" style={{ color: 'var(--mn-ink-secondary)' }}>
                    Plastic wrap or rush timers
                  </p>
                </div>
                <div>
                  <p className="text-xl font-bold" style={{ fontFamily: 'var(--sf-heading-font)', color: 'var(--mn-ink)' }}>
                    85%+
                  </p>
                  <p className="mn-caption" style={{ color: 'var(--mn-ink-secondary)' }}>
                    Direct to studio artisans
                  </p>
                </div>
              </div>
            </div>

            {/* Hero Natural Craft Visual + Featured Maker Card */}
            <div className="lg:col-span-6 space-y-4">
              <div
                className="overflow-hidden rounded-[20px] border"
                style={{
                  borderColor: 'var(--mn-border-medium)',
                  backgroundColor: 'var(--mn-surface-warm)',
                }}
              >
                <SafeImage
                  src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1200&q=80"
                  alt="Artisan ceramicist shaping speckled stoneware in warm natural studio light"
                  width={1200}
                  height={850}
                  className="w-full h-auto block"
                />
              </div>

              {/* Featured Maker Provenance Card */}
              <div className="mn-card-elevated p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <img
                    src={MARKETNEST_MAKERS[0].avatar}
                    alt={MARKETNEST_MAKERS[0].name}
                    className="w-12 h-12 rounded-full object-cover shrink-0 border"
                    style={{ borderColor: 'var(--mn-secondary)' }}
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-sm" style={{ fontFamily: 'var(--sf-heading-font)' }}>
                        {MARKETNEST_MAKERS[0].name}
                      </span>
                      <span className="mn-tag-forest">October Firing</span>
                    </div>
                    <p className="mn-caption flex items-center gap-1 mt-0.5" style={{ color: 'var(--mn-ink-secondary)' }}>
                      <MapPin size={12} style={{ color: 'var(--mn-tertiary)' }} />
                      {MARKETNEST_MAKERS[0].studio} · {MARKETNEST_MAKERS[0].location}
                    </p>
                  </div>
                </div>
                <Link href="/makers" className="mn-btn-ghost mn-btn-sm shrink-0">
                  Read Story →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EXPLORE BY CRAFT (CATEGORIES) */}
      {categories.length > 0 && (
        <section className="mn-section border-b" style={{ borderColor: 'var(--mn-border)', backgroundColor: 'var(--mn-surface)' }}>
          <div className="sf-container">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="mn-overline block mb-2" style={{ color: 'var(--mn-tertiary)' }}>
                  Browse by Discipline
                </span>
                <h2 className="mn-headline">Explore the Workshops</h2>
              </div>
              <Link href="/categories" className="mn-btn-secondary mn-btn-sm self-start">
                All Craft Categories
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
                        Craft Studio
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
                        {cat.productCount} handmade pieces →
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. FRESH FROM THE STUDIO (PRODUCT GRID WITH FILTER CHIPS) */}
      <section className="mn-section">
        <div className="sf-container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="space-y-2">
              <span className="mn-overline block" style={{ color: 'var(--mn-tertiary)' }}>
                Small-Batch Releases
              </span>
              <h2 className="mn-headline">Fresh from the Studio</h2>
              <p className="mn-body max-w-2xl" style={{ color: 'var(--mn-ink-secondary)' }}>
                Every card introduces the maker behind the object, where it is crafted, and the natural materials used.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className="mn-chip-filter"
                data-selected={selectedCategory === 'all'}
              >
                All Studios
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
                No pieces match that studio filter right now.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className="mn-btn-secondary mn-btn-sm"
              >
                Show All Handmade Goods
              </button>
            </div>
          )}

          <div className="mt-12 text-center">
            <Link href="/products" className="mn-btn-secondary mn-btn-lg">
              Browse Full Artisan Catalog ({products.length} Pieces)
            </Link>
          </div>
        </div>
      </section>

      {/* 4. MEET THE MAKERS SPOTLIGHT */}
      <section
        className="mn-section border-y"
        style={{ backgroundColor: 'var(--mn-surface-warm)', borderColor: 'var(--mn-border-medium)' }}
      >
        <div className="sf-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="mn-overline block mb-2" style={{ color: 'var(--mn-tertiary)' }}>
                Community Directory
              </span>
              <h2 className="mn-headline">Makers Behind the Work</h2>
            </div>
            <Link href="/makers" className="mn-btn-ghost mn-btn-sm">
              Visit All 6 Studios →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MARKETNEST_MAKERS.slice(0, 3).map((maker) => (
              <div key={maker.id} className="mn-card-elevated p-6 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={maker.avatar}
                      alt={maker.name}
                      className="w-14 h-14 rounded-full object-cover border shrink-0"
                      style={{ borderColor: 'var(--mn-secondary)' }}
                    />
                    <div>
                      <h3 className="mn-subhead text-xl">{maker.name}</h3>
                      <p className="text-sm font-semibold" style={{ color: 'var(--mn-ink-secondary)' }}>
                        {maker.studio}
                      </p>
                    </div>
                  </div>
                  <span className="mn-tag-forest">{maker.specialty}</span>
                  <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
                    {maker.story}
                  </p>
                </div>

                <div
                  className="pt-4 border-t flex items-center justify-between text-xs"
                  style={{ borderColor: 'var(--mn-border)', color: 'var(--mn-ink-muted)' }}
                >
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={12} style={{ color: 'var(--mn-tertiary)' }} />
                    {maker.location}
                  </span>
                  <span>{maker.yearsActive} yrs crafting</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CURATED COLLECTIONS */}
      {collections.length > 0 && (
        <section className="mn-section">
          <div className="sf-container">
            <div className="mb-10">
              <span className="mn-overline block mb-2" style={{ color: 'var(--mn-tertiary)' }}>
                Seasonal Edits
              </span>
              <h2 className="mn-headline">Curated Craft Stories</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {collections.slice(0, 3).map((col) => (
                <Link
                  key={col.id}
                  href={`/collections/${col.slug}`}
                  className="group rounded-[12px] overflow-hidden border flex flex-col"
                  style={{ backgroundColor: 'var(--mn-surface)', borderColor: 'var(--mn-border)' }}
                >
                  <div className="overflow-hidden" style={{ backgroundColor: 'var(--mn-surface-warm)' }}>
                    {col.image && (
                      <SafeImage
                        src={col.image}
                        alt={col.name}
                        width={800}
                        height={520}
                        className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    )}
                  </div>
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

      {/* 6. COMMUNITY REVIEWS WITH REAL CUSTOMER PHOTOS */}
      <section className="mn-section border-t" style={{ backgroundColor: 'var(--mn-surface)', borderColor: 'var(--mn-border)' }}>
        <div className="sf-container">
          <div className="max-w-2xl mb-10">
            <span className="mn-overline inline-flex items-center gap-1.5 mb-2" style={{ color: 'var(--mn-tertiary)' }}>
              <Camera size={12} /> In Buyers’ Homes
            </span>
            <h2 className="mn-headline">Real Photos from Our Community</h2>
            <p className="mn-body mt-2" style={{ color: 'var(--mn-ink-secondary)' }}>
              See how handmade ceramics, woven linens, and walnut boards live on real kitchen counters and dining tables.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {communityStories.map((story, idx) => (
              <div key={idx} className="mn-card overflow-hidden flex flex-col justify-between">
                <div>
                  <SafeImage
                    src={story.photo}
                    alt={`${story.item} in ${story.author}'s home`}
                    width={700}
                    height={500}
                    className="w-full h-auto block"
                  />
                  <div className="p-5 space-y-3">
                    <div className="flex items-center gap-1" style={{ color: 'var(--mn-warning)' }}>
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill="currentColor" />
                      ))}
                    </div>
                    <p className="mn-body-sm leading-relaxed" style={{ color: 'var(--mn-ink)' }}>
                      “{story.text}”
                    </p>
                  </div>
                </div>
                <div
                  className="px-5 py-3.5 border-t flex items-center justify-between"
                  style={{ borderColor: 'var(--mn-border)', backgroundColor: 'var(--mn-bg)' }}
                >
                  <div>
                    <p className="text-xs font-semibold" style={{ color: 'var(--mn-ink)' }}>
                      {story.author}
                    </p>
                    <p className="mn-caption" style={{ color: 'var(--mn-ink-muted)' }}>
                      {story.location}
                    </p>
                  </div>
                  <span className="mn-status-success">Verified Buyer</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. STUDIO JOURNAL TEASER + MARKETPLACE VALUES */}
      <section className="mn-section border-t" style={{ borderColor: 'var(--mn-border)' }}>
        <div className="sf-container space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: HeartHandshake,
                title: 'Fair Direct Earnings',
                desc: 'Makers set their own studio prices and keep over 85% of every sale.',
              },
              {
                icon: MapPin,
                title: 'Full Origin Transparency',
                desc: 'Every listing names the maker, town, materials, and studio dispatch window.',
              },
              {
                icon: PackageCheck,
                title: 'Plastic-Free Dispatch',
                desc: 'Cushioned in shredded kraft paper, corrugated wool, and recycled boxes.',
              },
            ].map((val, idx) => {
              const Icon = val.icon;
              return (
                <div key={idx} className="mn-card p-6 flex items-start gap-4">
                  <div
                    className="p-2.5 rounded-[4px] border shrink-0"
                    style={{
                      backgroundColor: 'var(--mn-tertiary-bg)',
                      borderColor: 'var(--mn-tertiary-border)',
                      color: 'var(--mn-tertiary)',
                    }}
                  >
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-base mb-1" style={{ fontFamily: 'var(--sf-heading-font)' }}>
                      {val.title}
                    </h3>
                    <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
                      {val.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Journal Strip */}
          <div>
            <div className="flex items-end justify-between mb-8">
              <div>
                <span className="mn-overline block mb-2" style={{ color: 'var(--mn-tertiary)' }}>
                  Notes from the Workbench
                </span>
                <h2 className="mn-headline">Studio Journal</h2>
              </div>
              <Link href="/blog" className="mn-btn-ghost mn-btn-sm">
                Read All Stories →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {MARKETNEST_BLOG_POSTS.map((post) => (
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

          {/* Newsletter */}
          <div className="mn-card-elevated p-8 sm:p-12 text-center max-w-3xl mx-auto">
            <span className="mn-overline block mb-2" style={{ color: 'var(--mn-tertiary)' }}>
              Sunday Studio Dispatch
            </span>
            <h2 className="mn-headline mb-3">Kiln openings & seasonal craft notes</h2>
            <p className="mn-body max-w-lg mx-auto mb-6" style={{ color: 'var(--mn-ink-secondary)' }}>
              One gentle letter each Sunday sharing new small-batch releases, maker studio visits, and care guides.
            </p>
            {subscribed ? (
              <div className="mn-status-success mx-auto">
                Welcome to the MarketNest community letter.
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
                  Join Letter
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
