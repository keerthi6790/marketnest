import { apiFetch } from './client';
import type { Category, Collection, Menu } from './types';
import { MARKETNEST_CATEGORIES, MARKETNEST_COLLECTIONS } from '@/lib/marketnestData';

export async function getCategories(): Promise<Category[]> {
  try {
    const res = await apiFetch<{ data?: Category[]; categories?: Category[] } | Category[]>(
      '/api/categories',
      { signal: AbortSignal.timeout(3000) }
    );
    const list = Array.isArray(res) ? res : res.data || res.categories || [];
    if (list.length > 0) {
      const slugs = new Set(list.map((c) => c.slug));
      return [...MARKETNEST_CATEGORIES.filter((c) => !slugs.has(c.slug)), ...list];
    }
    return MARKETNEST_CATEGORIES;
  } catch {
    return MARKETNEST_CATEGORIES;
  }
}

export async function getCollections(): Promise<Collection[]> {
  try {
    const res = await apiFetch<{ data?: Collection[]; collections?: Collection[] } | Collection[]>(
      '/api/collections',
      { signal: AbortSignal.timeout(3000) }
    );
    const list = Array.isArray(res) ? res : res.data || res.collections || [];
    if (list.length > 0) {
      const slugs = new Set(list.map((c) => c.slug));
      return [...MARKETNEST_COLLECTIONS.filter((c) => !slugs.has(c.slug)), ...list];
    }
    return MARKETNEST_COLLECTIONS;
  } catch {
    return MARKETNEST_COLLECTIONS;
  }
}

export async function getMenu(handle: string): Promise<Menu | null> {
  try {
    return await apiFetch<Menu>(`/api/menus/${handle}`, {
      signal: AbortSignal.timeout(2500),
    });
  } catch {
    return null;
  }
}
