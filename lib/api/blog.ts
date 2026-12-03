import { apiFetch } from './client';
import type { BlogPost } from './types';

export async function getBlogPosts(query?: {
  category?: string;
  tag?: string;
  search?: string;
}): Promise<BlogPost[]> {
  try {
    const params = new URLSearchParams();
    if (query?.category) params.set('category', query.category);
    if (query?.tag) params.set('tag', query.tag);
    if (query?.search) params.set('search', query.search);
    const qs = params.toString() ? `?${params.toString()}` : '';

    const res = await apiFetch<BlogPost[] | { data: BlogPost[] }>(`/api/blogs${qs}`, {
      signal: AbortSignal.timeout(5000),
    });
    return Array.isArray(res) ? res : (res as any)?.data || [];
  } catch {
    return [];
  }
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  if (!slug) return null;
  try {
    const res = await apiFetch<BlogPost>(`/api/blog/${encodeURIComponent(slug)}`, {
      signal: AbortSignal.timeout(5000),
    });
    if (res && res.slug) return res;
  } catch {
    // Return null if not found
  }
  return null;
}
