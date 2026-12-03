import { apiFetch } from './client';
import type { BlogPost } from './types';
import { MARKETNEST_BLOG_POSTS } from '@/lib/marketnestData';

export async function getBlogPosts(query?: {
  category?: string;
  tag?: string;
  search?: string;
}): Promise<BlogPost[]> {
  let posts: BlogPost[] = [];
  try {
    const params = new URLSearchParams();
    if (query?.category) params.set('category', query.category);
    if (query?.tag) params.set('tag', query.tag);
    if (query?.search) params.set('search', query.search);
    const qs = params.toString() ? `?${params.toString()}` : '';

    const res = await apiFetch<BlogPost[] | { data: BlogPost[] }>(`/api/blogs${qs}`, {
      signal: AbortSignal.timeout(3000),
    });
    posts = Array.isArray(res) ? res : (res as any)?.data || [];
  } catch {
    posts = [];
  }

  const slugs = new Set(posts.map((p) => p.slug));
  return [...posts, ...MARKETNEST_BLOG_POSTS.filter((p) => !slugs.has(p.slug))];
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  if (!slug) return null;
  try {
    const res = await apiFetch<BlogPost>(`/api/blog/${encodeURIComponent(slug)}`, {
      signal: AbortSignal.timeout(3000),
    });
    if (res && res.slug) return res;
  } catch {
    // Fall back to curated journal posts
  }

  return MARKETNEST_BLOG_POSTS.find((p) => p.slug === slug) || null;
}
