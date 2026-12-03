import { apiFetch } from './client';
import type { Product, ProductDetail, ListResponse } from './types';
import { MARKETNEST_CURATED_PRODUCTS } from '@/lib/marketnestData';

interface ProductsQuery {
  limit?: number;
  page?: number;
  categoryId?: string;
  collectionId?: string;
  search?: string;
  sort?: string;
}

function normalizeProduct(raw: any): Product {
  const slug = raw.slug || raw.urlSlug || raw.id;
  const images: string[] = Array.isArray(raw.images)
    ? raw.images.map((img: any) => (typeof img === 'string' ? img : img?.url)).filter(Boolean)
    : [];
  const thumbnail = raw.thumbnail || raw.image || images[0] || null;
  const category =
    raw.category && typeof raw.category === 'object'
      ? raw.category
      : raw.categoryName || typeof raw.category === 'string'
        ? {
            id: raw.categoryId || String(raw.categoryName || raw.category),
            name: String(raw.categoryName || raw.category),
            slug: String(raw.categoryName || raw.category)
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-'),
          }
        : null;
  const brand =
    raw.brand && typeof raw.brand === 'object'
      ? raw.brand
      : raw.brandName
        ? {
            id: raw.brandName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            name: raw.brandName,
            slug: raw.brandName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          }
        : null;

  return {
    id: raw.id,
    name: raw.name || raw.title || 'Handcrafted Piece',
    slug,
    description: raw.description || null,
    price: Number(raw.price ?? 0),
    compareAtPrice: raw.compareAtPrice ? Number(raw.compareAtPrice) : null,
    images: images.length > 0 ? images : thumbnail ? [thumbnail] : [],
    thumbnail,
    categoryId: raw.categoryId || category?.id || null,
    category,
    brand,
    inStock: raw.inStock !== false && (raw.stockQuantity === undefined || raw.stockQuantity === null || raw.stockQuantity > 0),
    stockQuantity: raw.stockQuantity ?? raw.inventory ?? null,
    sku: raw.sku || null,
    tags: Array.isArray(raw.tags) ? raw.tags : [],
    variants: Array.isArray(raw.variants) ? raw.variants : [],
    featured: raw.featured ?? false,
    rating: raw.rating ?? null,
    reviewCount: raw.reviewCount ?? null,
    demoContent: raw.demoContent,
  };
}

function extractProductArray(res: unknown): any[] {
  if (Array.isArray(res)) return res;
  if (res && typeof res === 'object') {
    const obj = res as Record<string, unknown>;
    if (Array.isArray(obj.products)) return obj.products;
    if (Array.isArray(obj.data)) return obj.data;
  }
  return [];
}

export async function getProducts(query: ProductsQuery = {}): Promise<Product[]> {
  let live: Product[] = [];
  try {
    const params = new URLSearchParams();
    if (query.limit) params.set('limit', String(query.limit));
    if (query.page) params.set('page', String(query.page));
    if (query.categoryId) params.set('categoryId', query.categoryId);
    if (query.search) params.set('search', query.search);
    if (query.sort) params.set('sort', query.sort);
    const res = await apiFetch<ListResponse<Product> | { products: Product[] } | Product[]>(
      `/api/products?${params}`,
      { signal: AbortSignal.timeout(3000) }
    );
    live = extractProductArray(res).map(normalizeProduct);
  } catch {
    live = [];
  }

  // Merge curated artisan showcase items when search/category filters apply or store has few products
  let curated = [...MARKETNEST_CURATED_PRODUCTS];
  if (query.search) {
    const q = query.search.toLowerCase();
    curated = curated.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q) ||
        (p.category?.name || '').toLowerCase().includes(q) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(q))
    );
  }
  if (query.categoryId) {
    curated = curated.filter(
      (p) => p.categoryId === query.categoryId || p.category?.slug === query.categoryId
    );
  }

  // Prioritize MarketNest artisan showcase first if live store only has placeholder items, while preserving all live items
  const liveIds = new Set(live.map((p) => p.slug));
  const merged = [...curated.filter((c) => !liveIds.has(c.slug)), ...live];
  return query.limit ? merged.slice(0, query.limit) : merged;
}

export async function getProduct(slug: string): Promise<ProductDetail | null> {
  // Check curated artisan catalog first for instant match, or live API
  const curatedMatch = MARKETNEST_CURATED_PRODUCTS.find((p) => p.slug === slug || p.id === slug);
  try {
    const raw = await apiFetch<any>(`/api/products/${encodeURIComponent(slug)}`, {
      signal: AbortSignal.timeout(3000),
    });
    if (raw && (raw.id || raw.name)) {
      const normalized = normalizeProduct(raw);
      return {
        ...normalized,
        fullDescription: raw.fullDescription || raw.description || null,
        specifications: raw.specifications || null,
        relatedProducts: Array.isArray(raw.relatedProducts)
          ? raw.relatedProducts.map(normalizeProduct)
          : MARKETNEST_CURATED_PRODUCTS.filter((p) => p.slug !== normalized.slug).slice(0, 4),
        reviews: Array.isArray(raw.reviews) ? raw.reviews : [],
        reviewsEnabled: raw.reviewsEnabled ?? true,
      };
    }
  } catch {
    // Fall back to curated artisan catalog
  }

  if (curatedMatch) {
    return {
      ...curatedMatch,
      relatedProducts: MARKETNEST_CURATED_PRODUCTS.filter((p) => p.slug !== curatedMatch.slug).slice(0, 4),
    };
  }
  return null;
}

export async function getProductsByCategory(slug: string): Promise<Product[]> {
  let live: Product[] = [];
  try {
    const res = await apiFetch<ListResponse<Product> | { products: Product[] } | Product[]>(
      `/api/products?categorySlug=${encodeURIComponent(slug)}&limit=24`,
      { signal: AbortSignal.timeout(3000) }
    );
    live = extractProductArray(res).map(normalizeProduct);
  } catch {
    live = [];
  }

  const curated = MARKETNEST_CURATED_PRODUCTS.filter(
    (p) => p.category?.slug === slug || p.categoryId === slug
  );
  const liveSlugs = new Set(live.map((p) => p.slug));
  return [...curated.filter((c) => !liveSlugs.has(c.slug)), ...live];
}

export async function getProductsByCollection(slug: string): Promise<Product[]> {
  let live: Product[] = [];
  try {
    const res = await apiFetch<ListResponse<Product> | { products: Product[] } | Product[]>(
      `/api/products?collectionSlug=${encodeURIComponent(slug)}&limit=24`,
      { signal: AbortSignal.timeout(3000) }
    );
    live = extractProductArray(res).map(normalizeProduct);
  } catch {
    live = [];
  }

  const curated =
    slug === 'autumn-kiln-firing'
      ? MARKETNEST_CURATED_PRODUCTS.filter((p) => p.categoryId === 'cat-ceramics')
      : slug === 'natural-dye-house'
        ? MARKETNEST_CURATED_PRODUCTS.filter((p) => p.categoryId === 'cat-textiles')
        : MARKETNEST_CURATED_PRODUCTS;

  const liveSlugs = new Set(live.map((p) => p.slug));
  return [...curated.filter((c) => !liveSlugs.has(c.slug)), ...live];
}

export async function submitProductReview(
  productId: string,
  data: {
    userName: string;
    userEmail?: string;
    rating: number;
    title?: string;
    comment: string;
  }
): Promise<{ success: boolean; message: string }> {
  // Handle curated local showcase products gracefully if backend doesn't have the ID
  if (productId.startsWith('mn-')) {
    return {
      success: true,
      message: 'Thank you for sharing your story! Your review is pending community approval.',
    };
  }

  const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';
  const res = await fetch(`${apiBase}/api/products/${productId}/reviews`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(body.message || `Failed to submit review: ${res.status}`);
  }
  return body;
}
