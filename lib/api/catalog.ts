import { apiFetch } from './client';
import type { Brand, Category, Collection, Menu } from './types';

export async function getBrands(): Promise<Brand[]> {
  try {
    const res = await apiFetch<{ data?: Brand[]; brands?: Brand[] } | Brand[]>(
      '/api/brands',
      { signal: AbortSignal.timeout(5000) }
    );
    return Array.isArray(res) ? res : res.data || res.brands || [];
  } catch {
    return [];
  }
}

export async function getCategories(): Promise<Category[]> {
  try {
    const res = await apiFetch<{ data?: Category[]; categories?: Category[] } | Category[]>(
      '/api/categories',
      { signal: AbortSignal.timeout(5000) }
    );
    return Array.isArray(res) ? res : res.data || res.categories || [];
  } catch {
    return [];
  }
}

export async function getCollections(): Promise<Collection[]> {
  try {
    const res = await apiFetch<{ data?: Collection[]; collections?: Collection[] } | Collection[]>(
      '/api/collections',
      { signal: AbortSignal.timeout(5000) }
    );
    return Array.isArray(res) ? res : res.data || res.collections || [];
  } catch {
    return [];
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
