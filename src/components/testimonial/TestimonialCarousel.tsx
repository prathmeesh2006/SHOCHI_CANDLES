'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils/cn';

const testimonials = [
  { text: 'SHOCHI completely transformed the atmosphere of my room. The scent is intoxicating — elegant and long-lasting.', author: 'Elise M.', location: 'London' },
  { text: 'The scent throw is incredible. Hours later, the fragrance still lingers beautifully. Midnight Oud is perfection.', author: 'James K.', location: 'New York' },
  { text: 'Finally, a candle that burns clean and smells luxurious from start to finish. Worth every penny.', author: 'Sofia R.', location: 'Paris' },
  { text: 'Gifting SHOCHI feels like giving a piece of art. The packaging alone made my friend cry happy tears.', author: 'Priya L.', location: 'Mumbai' },
  { text: 'I light SHOCHI every evening as part of my wind-down ritual. It has genuinely changed how I feel at home.', author: 'Marcus T.', location: 'Berlin' },
];

export function TestimonialCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);
  const autoplayRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const scrollTo = useCallback((index: number) => {
    if (emblaApi) emblaApi.scrollTo(index);
  }, [emblaApi]);

  const startAutoplay = useCallback(() => {
    if (autoplayRef.current) clearInterval(autoplayRef.current);
    autoplayRef.current = setInterval(() => {
      if (emblaApi) emblaApi.scrollNext();
    }, 5000);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onInit = () => setScrollSnaps(emblaApi.scrollSnapList());
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on('init', onInit);
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onInit);
    onInit();
    startAutoplay();
    return () => {
      emblaApi.off('init', onInit);
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onInit);
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    };
  }, [emblaApi, startAutoplay]);

  return (
    <section className="py-24 md:py-40 px-6 bg-cream/20" aria-labelledby="testimonial-heading">
      <div className="mx-auto max-w-7xl">
        <header className="text-center mb-16">
          <motion.p
            className="text-xs font-medium tracking-[0.4em] uppercase text-gold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            From Our Customers
          </motion.p>
          <motion.h2
            id="testimonial-heading"
            className="font-serif text-4xl md:text-6xl font-medium tracking-tight text-charcoal"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            WHAT THEY <br /><span className="text-gold">SAY</span>
          </motion.h2>
        </header>

        {/* Embla carousel — correct structure */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="flex-[0_0_100%] min-w-0 px-4 md:px-16"
              >
                <article className="max-w-3xl mx-auto text-center py-8">
                  {/* Stars */}
                  <div className="flex justify-center gap-1 mb-6">
                    {[...Array(5)].map((_, j) => (
                      <span key={j} className="text-gold text-sm">✦</span>
                    ))}
                  </div>
                  <blockquote className="font-serif text-xl md:text-2xl lg:text-3xl font-medium leading-relaxed text-charcoal mb-8">
                    &ldquo;{t.text}&rdquo;
                  </blockquote>
                  <cite className="not-italic">
                    <p className="font-medium text-charcoal">{t.author}</p>
                    <p className="text-xs tracking-[0.3em] uppercase text-beige mt-1">{t.location}</p>
                  </cite>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation dots */}
        <div className="flex justify-center gap-2 mt-10" role="tablist" aria-label="Testimonial navigation">
          {scrollSnaps.map((_, i) => (
            <button
              key={i}
              role="tab"
              onClick={() => scrollTo(i)}
              className={cn(
                'h-1.5 rounded-full transition-all duration-300',
                i === selectedIndex ? 'bg-charcoal w-8' : 'bg-beige/50 w-1.5 hover:bg-beige'
              )}
              aria-label={`Go to testimonial ${i + 1}`}
              aria-selected={i === selectedIndex}
            />
          ))}
        </div>

        {/* Navigation arrows */}
        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={() => emblaApi?.scrollPrev()}
            className="w-10 h-10 rounded-full border border-beige/40 text-charcoal hover:border-gold hover:text-gold transition-colors flex items-center justify-center"
            aria-label="Previous testimonial"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => emblaApi?.scrollNext()}
            className="w-10 h-10 rounded-full border border-beige/40 text-charcoal hover:border-gold hover:text-gold transition-colors flex items-center justify-center"
            aria-label="Next testimonial"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}