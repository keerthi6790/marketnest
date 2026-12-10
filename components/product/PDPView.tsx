'use client';
import SafeImage, { healProductImageUrl } from '@/components/ui/SafeImage';
import { useState } from 'react';
import Link from 'next/link';
import {
  ShoppingBag,
  Heart,
  MessageSquare,
  CheckCircle2,
  Tag,
  Bell,
} from 'lucide-react';
import type { ThemeConfig, ProductDetail } from '@/lib/api/types';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { formatPrice } from '@/lib/currency';
import { submitProductReview, subscribeBackInStock } from '@/lib/api/products';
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

  // Back-in-stock Notify Me state
  const [notifyOpen, setNotifyOpen] = useState(false);
  const [notifyEmail, setNotifyEmail] = useState('');
  const [notifySubmitting, setNotifySubmitting] = useState(false);
  const [notifyMessage, setNotifyMessage] = useState<string | null>(null);
  const [notifyError, setNotifyError] = useState<string | null>(null);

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
  const availableStock =
    typeof product.stockQuantity === 'number'
      ? product.stockQuantity
      : product.inStock === false
        ? 0
        : undefined;
  const isOutOfStock = product.inStock === false || (typeof availableStock === 'number' && availableStock <= 0);

  const handleNotifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifyEmail.trim()) {
      setNotifyError('Please enter your email address.');
      return;
    }
    setNotifySubmitting(true);
    setNotifyError(null);
    setNotifyMessage(null);
    try {
      const res = await subscribeBackInStock({
        productId: product.id,
        productName: product.name,
        productSku: product.sku || null,
        productImage: healProductImageUrl(product.thumbnail || product.images?.[0]) || null,
        productPrice: product.price,
        customerEmail: notifyEmail.trim(),
      });
      setNotifyMessage(res.message || "We'll notify you as soon as this piece is back in stock!");
      setNotifyEmail('');
    } catch (err: any) {
      setNotifyError(err?.message || 'Failed to subscribe for stock alerts.');
    } finally {
      setNotifySubmitting(false);
    }
  };

  const galleryImages =
    product.images && product.images.length > 0
      ? product.images
      : product.thumbnail
        ? [product.thumbnail]
        : [];
  const mainImage = galleryImages[activeImageIdx] || galleryImages[0];

  const isReviewsEnabled = theme.reviewsEnabled !== false && product.reviewsEnabled !== false;
  const approvedReviews = (product.reviews || []).filter((r) => r.status === 'APPROVED');
  const totalReviews = approvedReviews.length;
  const averageRating =
    totalReviews > 0
      ? (approvedReviews.reduce((acc, r) => acc + r.rating, 0) / totalReviews).toFixed(1)
      : null;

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
                {product.brand?.name && (
                  <span className="mn-tag-forest">
                    <Tag size={12} /> {product.brand.name}
                  </span>
                )}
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

                {isReviewsEnabled && averageRating && (
                  <div className="flex items-center gap-1.5 text-sm">
                    <span style={{ color: 'var(--mn-warning)' }}>★</span>
                    <span className="font-semibold">{averageRating}</span>
                    <span style={{ color: 'var(--mn-ink-secondary)' }}>
                      ({totalReviews} {totalReviews === 1 ? 'review' : 'reviews'})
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
              {isOutOfStock ? (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setNotifyOpen((o) => !o)}
                      className="mn-btn-primary flex-1 flex items-center justify-center gap-2"
                    >
                      <Bell size={17} /> Notify Me When Available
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
                  {notifyOpen && (
                    <form onSubmit={handleNotifySubmit} className="flex flex-col sm:flex-row gap-2 pt-1">
                      <input
                        type="email"
                        required
                        value={notifyEmail}
                        onChange={(e) => setNotifyEmail(e.target.value)}
                        placeholder="Enter your email for restock alert"
                        className="flex-1 px-3 py-2 text-sm rounded-[4px] border outline-none"
                        style={{ borderColor: 'var(--mn-border-medium)', backgroundColor: 'var(--mn-bg)', color: 'var(--mn-ink)' }}
                      />
                      <button
                        type="submit"
                        disabled={notifySubmitting}
                        className="mn-btn-primary mn-btn-sm disabled:opacity-60"
                      >
                        {notifySubmitting ? 'Submitting...' : 'Notify Me'}
                      </button>
                    </form>
                  )}
                  {notifyMessage && (
                    <p className="text-xs font-medium text-emerald-700">{notifyMessage}</p>
                  )}
                  {notifyError && (
                    <p className="text-xs font-medium text-rose-600">{notifyError}</p>
                  )}
                </div>
              ) : (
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
                      onClick={() =>
                        setQty((q) => (typeof availableStock === 'number' ? Math.min(availableStock, q + 1) : q + 1))
                      }
                      className="px-3.5 h-full text-base font-semibold hover:bg-[var(--mn-primary-tint)] cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (qty <= 0 || isOutOfStock) return;
                      if (typeof availableStock === 'number' && qty > availableStock) return;
                      add({
                        productId: product.id,
                        name: product.name,
                        price: product.price,
                        quantity: qty,
                        image: healProductImageUrl(mainImage),
                        slug: product.slug,
                      });
                    }}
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
              )}

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 mn-caption" style={{ color: 'var(--mn-ink-secondary)' }}>
                <span>{isOutOfStock ? 'Currently out of stock' : 'In stock and ready to ship'}</span>
              </div>
            </div>

            {/* Product Details & Specifications */}
            {(product.sku ||
              product.category?.name ||
              product.brand?.name ||
              (product.specifications && Object.keys(product.specifications).length > 0)) && (
              <div className="mn-card overflow-hidden">
                <div className="px-4 py-3 border-b" style={{ backgroundColor: 'var(--mn-surface-warm)', borderColor: 'var(--mn-border)' }}>
                  <span className="mn-overline">Product Details</span>
                </div>
                <div>
                  {product.brand?.name && (
                    <div className="mn-list-item justify-between">
                      <span className="mn-body-sm font-semibold" style={{ color: 'var(--mn-ink-secondary)' }}>
                        Brand
                      </span>
                      <span className="mn-body-sm">{product.brand.name}</span>
                    </div>
                  )}
                  {product.category?.name && (
                    <div className="mn-list-item justify-between">
                      <span className="mn-body-sm font-semibold" style={{ color: 'var(--mn-ink-secondary)' }}>
                        Category
                      </span>
                      <span className="mn-body-sm">{product.category.name}</span>
                    </div>
                  )}
                  {product.sku && (
                    <div className="mn-list-item justify-between">
                      <span className="mn-body-sm font-semibold" style={{ color: 'var(--mn-ink-secondary)' }}>
                        SKU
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
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Customer Reviews */}
        {isReviewsEnabled && (
          <section className="pt-12 border-t space-y-8" style={{ borderColor: 'var(--mn-border)' }}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="mn-overline block mb-1.5" style={{ color: 'var(--mn-tertiary)' }}>
                  Customer Feedback
                </span>
                <h2 className="mn-headline">Customer Reviews</h2>
                <p className="mn-body-sm mt-1" style={{ color: 'var(--mn-ink-secondary)' }}>
                  {totalReviews > 0 && averageRating
                    ? `${averageRating} average across ${totalReviews} ${totalReviews === 1 ? 'review' : 'reviews'}`
                    : 'No reviews yet. Be the first to share your experience.'}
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
                {showReviewForm ? 'Cancel Note' : 'Write a Review'}
              </button>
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
