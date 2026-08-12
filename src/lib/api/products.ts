import { products } from '@/lib/data/products';
import { Product } from '@/types';

export async function getProducts(): Promise<Product[]> {
  // Simulate async
  return products;
}

export async function getProduct(slug: string): Promise<Product | null> {
  return products.find((p) => p.slug === slug) ?? null;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  return products.slice(0, 4);
}