export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  images: string[]; // local /images/ paths
  fragranceNotes: string[];
  burnTime: string; // e.g. "60h"
  waxType: string;
  sizes: { id: string; label: string; price: number }[];
  stock: number;
  category: string;
}

export interface Mood {
  id: string;
  label: string;
  description: string;
  heroImage: string;
  particlePreset: string;
  flameColor: string;
  backgroundGradient: string;
  productSlugs?: string[];
}

export interface JournalPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  coverImage: string;
  content: string; // raw MDX string
}