'use client';

import { motion } from 'framer-motion';
import { IngredientItem } from './IngredientItem';

const ingredients = [
  { icon: '🕯️', title: '100% Premium Wax', desc: 'Clean-burning soy blend sourced from sustainable farms.' },
  { icon: '👐', title: 'Hand-Poured', desc: 'Each candle poured in small batches for perfect consistency.' },
  { icon: '⏳', title: 'Long-Lasting Fragrance', desc: 'Up to 70 hours of consistent scent throw.' },
  { icon: '🧵', title: 'Cotton Wick', desc: 'Lead-free, self-trimming for an even burn.' },
  { icon: '🐰', title: 'Cruelty Free', desc: 'Never tested on animals. Vegan friendly.' },
  { icon: '🤲', title: 'Thoughtfully Crafted', desc: 'Designed with intention, made with care.' },
];

export function IngredientsQuality() {
  return (
    <section className="py-24 md:py-40 px-6 bg-cream/30" aria-labelledby="quality-heading">
      <div className="mx-auto max-w-7xl">
        <header className="text-center mb-20">
          <h2 id="quality-heading" className="font-serif text-4xl md:text-6xl font-medium tracking-tight text-charcoal">
            INGREDIENTS & <br /><span className="text-gold">QUALITY</span>
          </h2>
          <p className="mt-4 text-cream/90 text-lg max-w-2xl mx-auto">Every element chosen for purity, performance, and planet.</p>
        </header>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {ingredients.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <IngredientItem {...item} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}