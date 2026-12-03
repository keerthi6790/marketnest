import type { Product, ProductDetail, Category, Collection, BlogPost, ProductReview } from './api/types';

export interface ArtisanMaker {
  id: string;
  name: string;
  studio: string;
  location: string;
  avatar: string;
  specialty: string;
  yearsActive: number;
  bio: string;
  story: string;
  shippingOrigin: string;
  leadTime: string;
}

export const MARKETNEST_MAKERS: ArtisanMaker[] = [];
export const MARKETNEST_CATEGORIES: Category[] = [];
export const MARKETNEST_COLLECTIONS: Collection[] = [];
export const MARKETNEST_CURATED_PRODUCTS: ProductDetail[] = [];
export const MARKETNEST_BLOG_POSTS: BlogPost[] = [];

export function getArtisanForProduct(_product: Pick<Product, 'id' | 'slug' | 'name' | 'category'>): {
  maker: ArtisanMaker | null;
  processTag: string;
  materials: string[];
} {
  return {
    maker: null,
    processTag: _product.category?.name || '',
    materials: [],
  };
}

export function getApprovedDemoReviews(_productSlug: string): ProductReview[] {
  return [];
}
