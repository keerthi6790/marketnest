'use client';
import SafeImage, { healProductImageUrl } from '@/components/ui/SafeImage';
import { useState } from 'react';
import Link from 'next/link';
import {
  ShoppingBag,
  Heart,
  MessageSquare,
  CheckCircle2,
  MapPin,
  Clock,
  Sprout,
  Camera,
  PackageCheck,
} from 'lucide-react';
import type { ThemeConfig, ProductDetail } from '@/lib/api/types';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { formatPrice } from '@/lib/currency';
import { submitProductReview } from '@/lib/api/products';
import { getArtisanForProduct, getApprovedDemoReviews } from '@/lib/marketnestData';
import ProductCard from '@/components/theme/ProductCard';

interface Props {
  theme: ThemeConfig;
  product: ProductDetail | null;
}

export default function PDPView({ theme, product }: Props) {
  const { add } = useCart();
  const { toggle, isWishlisted } = useWishlist();
  const [qty, setQty] = useState(1);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // Review submission state
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [formRating, setFormRating] = useState(5);
  const [formHoverRating, setFormHoverRating] = useState(0);
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formTitle, setFormTitle] = useState('');
  const [formComment, setFormComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  if (!product) {
    return (
      <div className="sf-container py-20 text-center max-w-lg mx-auto">
        <div className="mn-card-elevated p-10 space-y-4">
          <h1 className="mn-subhead">Piece Not Found</h1>
          <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
            This handmade piece may have finished its small-batch run. Explore current works from our studios.
          </p>
          <Link href="/products" className="mn-btn-primary">
            Browse All Handmade Goods
          </Link>
        </div>
      </div>
    );
  }

  const currency = theme.currency || 'USD';
  const wishlisted = isWishlisted(product.id);
  const artisan = getArtisanForProduct(product);

  const galleryImages =
    product.images && product.images.length > 0
      ? product.images
      : product.thumbnail
        ? [product.thumbnail]
        : [];
  const mainImage = galleryImages[activeImageIdx] || galleryImages[0];

  const isReviewsEnabled = theme.reviewsEnabled !== false && product.reviewsEnabled !== false;
  const approvedFromProduct = (product.reviews || []).filter((r) => r.status === 'APPROVED');
  const approvedReviews =
    approvedFromProduct.length > 0 ? approvedFromProduct : getApprovedDemoReviews(product.slug);
  const totalReviews = approvedReviews.length;
  const averageRating =
    totalReviews > 0
      ? (approvedReviews.reduce((acc, r) => acc + r.rating, 0) / totalReviews).toFixed(1)
      : '5.0';

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formComment.trim()) {
      setSubmitError('Please share your name and review thoughts.');
      return;
    }
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      await submitProductReview(product.id, {
        userName: formName.trim(),
        userEmail: formEmail.trim() || undefined,
        rating: formRating,
        title: formTitle.trim() || undefined,
        comment: formComment.trim(),
      });
      setSubmitSuccess(true);
      setShowReviewForm(false);
      setFormName('');
      setFormEmail('');
      setFormTitle('');
      setFormComment('');
      setFormRating(5);
    } catch (err: any) {
      setSubmitError(err?.message || 'Failed to submit review. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ backgroundColor: 'var(--mn-bg)' }}>
      <div className="sf-container py-10 md:py-14 space-y-16">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 mn-caption" style={{ color: 'var(--mn-ink-muted)' }}>
          <Link href="/" className="hover:underline">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:underline">Handmade Goods</Link>
          {product.category && (
            <>
              <span>/</span>
              <Link href={`/categories/${product.category.slug}`} className="hover:underline">
                {product.category.name}
              </Link>
            </>
          )}
          <span>/</span>
          <span style={{ color: 'var(--mn-ink)' }}>{product.name}</span>
        </nav>

        {/* Main 2-Column Editorial Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Natural Aspect Ratio Imagery */}
          <div className="lg:col-span-6 space-y-4">
            <div
              className="rounded-[12px] overflow-hidden border"
              style={{
                backgroundColor: 'var(--mn-surface-warm)',
                borderColor: 'var(--mn-border)',
              }}
            >
              {mainImage ? (
                <SafeImage
                  src={mainImage}
                  alt={product.name}
                  width={1100}
                  height={900}
                  className="w-full h-auto block"
                />
              ) : (
                <div className="py-28 flex items-center justify-center">
                  <ShoppingBag size={56} style={{ color: 'var(--mn-secondary)' }} />
                </div>
              )}
            </div>

            {galleryImages.length > 1 && (
              <div className="flex flex-wrap gap-3">
                {galleryImages.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveImageIdx(i)}
                    className="w-20 rounded-[8px] overflow-hidden border cursor-pointer transition-colors"
                    style={{
                      borderColor:
                        i === activeImageIdx ? 'var(--mn-primary)' : 'var(--mn-border-medium)',
                      borderWidth: i === activeImageIdx ? '2px' : '1px',
                    }}
                  >
                    <SafeImage
                      src={img}
                      alt={`${product.name} view ${i + 1}`}
                      width={200}
                      height={160}
                      className="w-full h-auto block"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Story, Provenance, Specs, Actions */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="mn-tag-forest">
                  <Sprout size={12} /> {artisan.processTag}
                </span>
                {product.category && (
                  <Link
                    href={`/categories/${product.category.slug}`}
                    className="mn-overline px-2.5 py-1 rounded-[4px] border"
                    style={{
                      backgroundColor: 'var(--mn-surface)',
                      borderColor: 'var(--mn-border-medium)',
                      color: 'var(--mn-ink-secondary)',
                    }}
                  >
                    {product.category.name}
                  </Link>
                )}
              </div>

              <h1 className="mn-headline">{product.name}</h1>

              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-2xl font-bold" style={{ fontFamily: 'var(--sf-heading-font)' }}>
                    {formatPrice(product.price, currency)}
                  </span>
                  {product.compareAtPrice && product.compareAtPrice > product.price && (
                    <span className="text-base line-through" style={{ color: 'var(--mn-ink-muted)' }}>
                      {formatPrice(product.compareAtPrice, currency)}
                    </span>
                  )}
                </div>

                {isReviewsEnabled && (
                  <div className="flex items-center gap-1.5 text-sm">
                    <span style={{ color: 'var(--mn-warning)' }}>★</span>
                    <span className="font-semibold">{averageRating}</span>
                    <span style={{ color: 'var(--mn-ink-secondary)' }}>
                      ({totalReviews} {totalReviews === 1 ? 'story' : 'stories'})
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Product Narrative */}
            {(product.fullDescription || product.description) && (
              <div className="space-y-3">
                <p className="mn-body-lg" style={{ color: 'var(--mn-ink)' }}>
                  {product.description}
                </p>
                {product.fullDescription && product.fullDescription !== product.description && (
                  <p className="mn-body-sm leading-relaxed" style={{ color: 'var(--mn-ink-secondary)' }}>
                    {product.fullDescription}
                  </p>
                )}
              </div>
            )}

            {/* Add to Basket Controls (No urgency pressure!) */}
            <div
              className="p-5 rounded-[8px] border space-y-4"
              style={{ backgroundColor: 'var(--mn-surface)', borderColor: 'var(--mn-border)' }}
            >
              <div className="flex flex-wrap items-center gap-3">
                <div
                  className="inline-flex items-center rounded-[4px] border h-[42px]"
                  style={{ borderColor: 'var(--mn-border-medium)', backgroundColor: 'var(--mn-bg)' }}
                >
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="px-3.5 h-full text-base font-semibold hover:bg-[var(--mn-primary-tint)] cursor-pointer"
                  >
                    −
                  </button>
                  <span className="px-4 text-sm font-semibold">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    className="px-3.5 h-full text-base font-semibold hover:bg-[var(--mn-primary-tint)] cursor-pointer"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    add({
                      productId: product.id,
                      name: product.name,
                      price: product.price,
                      quantity: qty,
                      image: healProductImageUrl(mainImage),
                      slug: product.slug,
                    })
                  }
                  className="mn-btn-primary flex-1"
                >
                  <ShoppingBag size={17} /> Add to Basket
                </button>

                <button
                  type="button"
                  onClick={() => toggle(product.id)}
                  aria-label="Save piece"
                  className="mn-btn-secondary px-3.5"
                >
                  <Heart size={18} fill={wishlisted ? 'currentColor' : 'none'} />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 mn-caption" style={{ color: 'var(--mn-ink-secondary)' }}>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={13} style={{ color: 'var(--mn-tertiary)' }} />
                  {artisan.maker.shippingOrigin}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={13} />
                  {artisan.maker.leadTime}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <PackageCheck size={13} style={{ color: 'var(--mn-tertiary)' }} />
                  Plastic-free kraft packaging
                </span>
              </div>
            </div>

            {/* Maker Provenance Card */}
            <div className="mn-card-elevated p-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <img
                    src={artisan.maker.avatar}
                    alt={artisan.maker.name}
                    className="w-12 h-12 rounded-full object-cover border shrink-0"
                    style={{ borderColor: 'var(--mn-secondary)' }}
                  />
                  <div>
                    <span className="mn-overline block" style={{ color: 'var(--mn-tertiary)' }}>
                      Meet the Maker
                    </span>
                    <h2 className="text-lg font-semibold" style={{ fontFamily: 'var(--sf-heading-font)' }}>
                      {artisan.maker.name} · {artisan.maker.studio}
                    </h2>
                  </div>
                </div>
                <Link href="/makers" className="mn-btn-ghost mn-btn-sm shrink-0">
                  Studio Profile →
                </Link>
              </div>

              <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
                {artisan.maker.story}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {artisan.materials.map((mat, i) => (
                  <span key={i} className="mn-tag-forest">
                    {mat}
                  </span>
                ))}
              </div>
            </div>

            {/* Materials & Craft Specifications List */}
            <div className="mn-card overflow-hidden">
              <div className="px-4 py-3 border-b" style={{ backgroundColor: 'var(--mn-surface-warm)', borderColor: 'var(--mn-border)' }}>
                <span className="mn-overline">Craft Details & Provenance</span>
              </div>
              <div>
                <div className="mn-list-item justify-between">
                  <span className="mn-body-sm font-semibold" style={{ color: 'var(--mn-ink-secondary)' }}>
                    Workshop Origin
                  </span>
                  <span className="mn-body-sm">{artisan.maker.location}</span>
                </div>
                {product.sku && (
                  <div className="mn-list-item justify-between">
                    <span className="mn-body-sm font-semibold" style={{ color: 'var(--mn-ink-secondary)' }}>
                      Batch Reference
                    </span>
                    <span className="mn-code">{product.sku}</span>
                  </div>
                )}
                {product.specifications &&
                  Object.entries(product.specifications).map(([key, val]) => (
                    <div key={key} className="mn-list-item justify-between gap-4">
                      <span className="mn-body-sm font-semibold shrink-0" style={{ color: 'var(--mn-ink-secondary)' }}>
                        {key}
                      </span>
                      <span className="mn-body-sm text-right">{val}</span>
                    </div>
                  ))}
                <div className="mn-list-item justify-between gap-4">
                  <span className="mn-body-sm font-semibold shrink-0" style={{ color: 'var(--mn-ink-secondary)' }}>
                    Care Note
                  </span>
                  <span className="mn-body-sm text-right" style={{ color: 'var(--mn-ink-secondary)' }}>
                    {artisan.careNote}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Community Reviews & Real Customer Photos */}
        {isReviewsEnabled && (
          <section className="pt-12 border-t space-y-8" style={{ borderColor: 'var(--mn-border)' }}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="mn-overline block mb-1.5" style={{ color: 'var(--mn-tertiary)' }}>
                  Community Feedback
                </span>
                <h2 className="mn-headline">Notes & Real Customer Photos</h2>
                <p className="mn-body-sm mt-1" style={{ color: 'var(--mn-ink-secondary)' }}>
                  {averageRating} average across {totalReviews} {totalReviews === 1 ? 'review' : 'reviews'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowReviewForm(!showReviewForm);
                  setSubmitSuccess(false);
                  setSubmitError(null);
                }}
                className="mn-btn-secondary"
              >
                <MessageSquare size={16} />
                {showReviewForm ? 'Cancel Note' : 'Share Your Experience'}
              </button>
            </div>

            {/* Real Customer Photos Strip */}
            <div className="space-y-3">
              <p className="mn-caption inline-flex items-center gap-1.5" style={{ color: 'var(--mn-tertiary)' }}>
                <Camera size={14} /> Customer Home Photos
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {artisan.customerPhotos.map((cp, idx) => (
                  <div key={idx} className="mn-card overflow-hidden">
                    <SafeImage
                      src={cp.url}
                      alt={cp.caption}
                      width={600}
                      height={420}
                      className="w-full h-auto block"
                    />
                    <div className="p-4 space-y-1">
                      <p className="mn-body-sm" style={{ color: 'var(--mn-ink)' }}>
                        “{cp.caption}”
                      </p>
                      <p className="mn-caption" style={{ color: 'var(--mn-ink-muted)' }}>
                        Photo by {cp.reviewer} · Verified Owner
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {submitSuccess && (
              <div
                className="p-4 rounded-[8px] border flex items-start gap-3"
                style={{
                  backgroundColor: 'var(--mn-success-bg)',
                  borderColor: 'var(--mn-tertiary-border)',
                  color: 'var(--mn-success-text)',
                }}
              >
                <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">Thank you for sharing with the community!</p>
                  <p className="mn-caption mt-0.5">
                    Your note has been received and will appear once reviewed by the studio.
                  </p>
                </div>
              </div>
            )}

            {showReviewForm && (
              <form onSubmit={handleSubmitReview} className="mn-card-elevated p-6 space-y-5 max-w-2xl">
                <h3 className="mn-subhead text-xl">Write a Community Review</h3>

                {submitError && <div className="mn-status-error">{submitError}</div>}

                <div>
                  <label className="mn-label">Rating *</label>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onMouseEnter={() => setFormHoverRating(star)}
                        onMouseLeave={() => setFormHoverRating(0)}
                        onClick={() => setFormRating(star)}
                        className="text-2xl cursor-pointer"
                        style={{ color: 'var(--mn-warning)' }}
                      >
                        {star <= (formHoverRating || formRating) ? '★' : '☆'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="mn-label">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="e.g. Nadia Patel"
                      className="mn-input"
                    />
                  </div>
                  <div>
                    <label className="mn-label">Email (Optional)</label>
                    <input
                      type="email"
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      placeholder="nadia@example.com"
                      className="mn-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="mn-label">Headline</label>
                  <input
                    type="text"
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="e.g. Warm glaze and thoughtful packaging"
                    className="mn-input"
                  />
                </div>

                <div>
                  <label className="mn-label">Your Experience *</label>
                  <textarea
                    required
                    rows={4}
                    value={formComment}
                    onChange={(e) => setFormComment(e.target.value)}
                    placeholder="How does this piece feel in your home?"
                    className="mn-textarea"
                  />
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowReviewForm(false)}
                    className="mn-btn-ghost mn-btn-sm"
                  >
                    Cancel
                  </button>
                  <button type="submit" disabled={isSubmitting} className="mn-btn-primary mn-btn-sm">
                    {isSubmitting ? 'Submitting…' : 'Submit Review'}
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {approvedReviews.map((rev) => (
                <div key={rev.id} className="mn-card p-6 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm">{rev.userName}</span>
                      {rev.verified && <span className="mn-status-success">Verified Buyer</span>}
                    </div>
                    <span className="mn-caption" style={{ color: 'var(--mn-ink-muted)' }}>
                      {new Date(rev.createdAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <div className="flex text-sm" style={{ color: 'var(--mn-warning)' }}>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <span key={s}>{s <= rev.rating ? '★' : '☆'}</span>
                    ))}
                  </div>
                  {rev.title && <h4 className="font-semibold text-base" style={{ fontFamily: 'var(--sf-heading-font)' }}>{rev.title}</h4>}
                  <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
                    {rev.comment}
                  </p>
                  {rev.adminReply && (
                    <div
                      className="p-3.5 rounded-[4px] border text-xs space-y-1"
                      style={{ backgroundColor: 'var(--mn-surface-warm)', borderColor: 'var(--mn-border)' }}
                    >
                      <span className="font-semibold block">Studio Response</span>
                      <p style={{ color: 'var(--mn-ink-secondary)' }}>{rev.adminReply}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related Studio Pieces */}
        {product.relatedProducts && product.relatedProducts.length > 0 && (
          <section className="pt-12 border-t space-y-8" style={{ borderColor: 'var(--mn-border)' }}>
            <div>
              <span className="mn-overline block mb-1.5" style={{ color: 'var(--mn-tertiary)' }}>
                Continue Exploring
              </span>
              <h2 className="mn-headline">More from Independent Studios</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 items-start">
              {product.relatedProducts.slice(0, 3).map((rel) => (
                <ProductCard key={rel.id} product={rel} currency={currency} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
