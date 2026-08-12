'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { products } from '@/lib/data/products';
import { ProductCard } from '@/components/collection/ProductCard';

const categories = ['All', 'Signature', 'Energy', 'Comfort'];

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');

  const filtered = products.filter((p) => {
    if (activeCategory === 'All') return true;
    return p.category.toLowerCase() === activeCategory.toLowerCase();
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return 0;
  });

  return (
    <div className="min-h-screen bg-ivory">
      {/* Hero banner */}
      <div className="relative pt-28 pb-16 px-6 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(160deg, #1A1A1A 0%, #3A2810 100%)' }}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 60% 70% at 50% 50%, rgba(201,168,76,0.25) 0%, transparent 70%)' }}
        />
        <div className="relative z-10 mx-auto max-w-7xl text-center">
          <motion.p
            className="text-xs font-medium tracking-[0.4em] uppercase text-gold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Handcrafted with Intention
          </motion.p>
          <motion.h1
            className="font-serif text-5xl md:text-7xl font-medium text-ivory leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            SHOP ALL
          </motion.h1>
          <motion.p
            className="mt-4 text-beige/80 text-lg max-w-md mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {products.length} handcrafted scents, each a journey.
          </motion.p>
        </div>
      </div>

      {/* Filters */}
      <div className="sticky top-16 z-30 bg-ivory/95 backdrop-blur-md border-b border-beige/20">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between gap-4 flex-wrap">
          {/* Category filter */}
          <div className="flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 text-xs font-medium tracking-widest uppercase rounded-full transition-all ${
                  activeCategory === cat
                    ? 'bg-charcoal text-ivory'
                    : 'border border-beige/40 text-charcoal hover:border-charcoal'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="text-xs font-medium tracking-wider text-charcoal border border-beige/40 rounded-full px-4 py-2 bg-transparent focus:outline-none focus:border-gold"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name">Name A–Z</option>
          </select>
        </div>
      </div>

      {/* Product grid */}
      <div className="mx-auto max-w-7xl px-6 py-16">
        {sorted.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-serif text-2xl text-charcoal mb-2">No products found</p>
            <button onClick={() => setActiveCategory('All')} className="text-gold text-sm underline">
              View all products
            </button>
          </div>
        ) : (
          <motion.div
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            layout
          >
            {sorted.map((product, i) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}