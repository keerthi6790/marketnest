import { apiFetch } from './client';
import type { Product, ProductDetail, ListResponse } from './types';

interface ProductsQuery {
  limit?: number;
  page?: number;
  categoryId?: string;
  category?: string;
  collectionId?: string;
  collection?: string;
  search?: string;
  sort?: string;
}

function normalizeProduct(raw: any): Product {
  const slug = raw.urlSlug || raw.slug || raw.id;
  const images: string[] = Array.isArray(raw.images)
    ? raw.images.map((img: any) => (typeof img === 'string' ? img : img?.url)).filter(Boolean)
    : typeof raw.images === 'string'
      ? raw.images.split(',').map((s: string) => s.trim()).filter(Boolean)
      : [];
  const thumbnail = raw.thumbnail || raw.image || images[0] || null;
  const categoryLabel = raw.categoryName || (typeof raw.category === 'string' ? raw.category : null);
  const category =
    raw.category && typeof raw.category === 'object'
      ? raw.category
      : categoryLabel
        ? {
            id: raw.categoryId || String(categoryLabel),
            name: String(categoryLabel),
            slug: String(categoryLabel)
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-')
              .replace(/(^-|-$)/g, ''),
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
    name: raw.name || raw.title || 'Product',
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
    tags: Array.isArray(raw.tags)
      ? raw.tags
      : typeof raw.tags === 'string'
        ? raw.tags.split(',').map((t: string) => t.trim()).filter(Boolean)
        : [],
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

function mapSortParam(sort?: string): string | undefined {
  if (!sort) return undefined;
  if (sort === 'price-asc') return 'price_asc';
  if (sort === 'price-desc') return 'price_desc';
  return sort;
}

export async function getProducts(query: ProductsQuery = {}): Promise<Product[]> {
  try {
    const params = new URLSearchParams();
    if (query.limit) params.set('limit', String(query.limit));
    if (query.page) params.set('page', String(query.page));
    const categoryParam = query.category || query.categoryId;
    if (categoryParam) params.set('category', categoryParam);
    const collectionParam = query.collection || query.collectionId;
    if (collectionParam) params.set('collection', collectionParam);
    if (query.search) params.set('search', query.search);
    const sortBy = mapSortParam(query.sort);
    if (sortBy) params.set('sortBy', sortBy);

    const res = await apiFetch<ListResponse<Product> | { products: Product[] } | Product[]>(
      `/api/products?${params}`,
      { signal: AbortSignal.timeout(5000) }
    );
    return extractProductArray(res).map(normalizeProduct);
  } catch {
    return [];
  }
}

export async function getProduct(slug: string): Promise<ProductDetail | null> {
  try {
    const raw = await apiFetch<any>(`/api/products/${encodeURIComponent(slug)}`, {
      signal: AbortSignal.timeout(5000),
    });
    if (raw && (raw.id || raw.name)) {
      const normalized = normalizeProduct(raw);
      return {
        ...normalized,
        fullDescription: raw.fullDescription || raw.description || null,
        specifications: raw.specifications || null,
        relatedProducts: Array.isArray(raw.relatedProducts)
          ? raw.relatedProducts.map(normalizeProduct)
          : [],
        reviews: Array.isArray(raw.reviews) ? raw.reviews : [],
        reviewsEnabled: raw.reviewsEnabled ?? true,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export async function getProductsByCategory(slug: string): Promise<Product[]> {
  try {
    const res = await apiFetch<ListResponse<Product> | { products: Product[] } | Product[]>(
      `/api/products?category=${encodeURIComponent(slug)}&limit=24`,
      { signal: AbortSignal.timeout(5000) }
    );
    return extractProductArray(res).map(normalizeProduct);
  } catch {
    return [];
  }
}

export async function getProductsByCollection(slug: string): Promise<Product[]> {
  try {
    const res = await apiFetch<ListResponse<Product> | { products: Product[] } | Product[]>(
      `/api/products?collection=${encodeURIComponent(slug)}&limit=24`,
      { signal: AbortSignal.timeout(5000) }
    );
    return extractProductArray(res).map(normalizeProduct);
  } catch {
    return [];
  }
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

export async function subscribeBackInStock(payload: {
  productId: string;
  productName: string;
  productSku?: string | null;
  productImage?: string | null;
  productPrice?: number | null;
  variantId?: string | null;
  variantName?: string | null;
  customerEmail: string;
  storeId?: string | null;
}): Promise<{ success?: boolean; alreadySubscribed?: boolean; message: string }> {
  const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';
  const res = await fetch(`${apiBase}/api/product-notifications`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(body.message || `Failed to subscribe: ${res.status}`);
  }
  return body;
}
