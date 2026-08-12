'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import { moods } from '@/lib/data/moods';
import { Mood } from '@/types';
import { useReducedMotion } from '@/providers/ReducedMotionProvider';
import { cn } from '@/lib/utils/cn';

gsap.registerPlugin(ScrollTrigger);

// Procedural candle colors for each mood
const moodCandleColors: Record<string, { body: string; glow: string; flame: string }> = {
  calm:    { body: '#FAF9F6', glow: 'rgba(201,168,76,0.3)', flame: '#FFE8D0' },
  romance: { body: '#FFF0F2', glow: 'rgba(220,120,140,0.3)', flame: '#FFD0D8' },
  energy:  { body: '#FFFFF0', glow: 'rgba(220,190,50,0.4)', flame: '#FFE040' },
  mystery: { body: '#E8E0D0', glow: 'rgba(100,80,60,0.4)', flame: '#D4A850' },
  comfort: { body: '#FFF8F0', glow: 'rgba(201,168,76,0.35)', flame: '#FFCC80' },
};

export function MoodSelector() {
  const reduced = useReducedMotion();
  const [activeMood, setActiveMood] = useState<Mood>(moods[0]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.mood-pill',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: section, // Use the section ref directly, not a class name
            start: 'top 80%',
          },
        }
      );
    }, section);
    return () => ctx.revert();
  }, [reduced]);

  const colors = moodCandleColors[activeMood.id] ?? moodCandleColors.calm;

  return (
    <section ref={sectionRef} className="mood-section relative py-24 md:py-40 px-6 overflow-hidden" aria-labelledby="mood-heading">
      {/* Animated background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeMood.id}
          className="absolute inset-0 z-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          style={{ background: `linear-gradient(135deg, ${activeMood.backgroundGradient})` }}
          aria-hidden="true"
        />
      </AnimatePresence>

      <div className="relative z-10 mx-auto max-w-7xl">
        <header className="text-center mb-16">
          <p className="text-xs font-medium tracking-[0.4em] uppercase text-gold mb-4">Scent for Every State</p>
          <h2 id="mood-heading" className="font-serif text-4xl md:text-6xl font-medium tracking-tight text-charcoal">
            CHOOSE YOUR <br /><span className="text-gold">MOOD.</span>
          </h2>
        </header>

        {/* Mood pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-16" role="radiogroup" aria-label="Select mood">
          {moods.map((mood) => (
            <button
              key={mood.id}
              role="radio"
              aria-checked={activeMood.id === mood.id}
              onClick={() => setActiveMood(mood)}
              className={cn(
                'mood-pill px-6 py-3 text-sm font-medium tracking-wider rounded-full transition-all duration-300',
                activeMood.id === mood.id
                  ? 'bg-charcoal text-ivory shadow-lg scale-105'
                  : 'bg-ivory/80 text-charcoal hover:bg-cream border border-beige/50 hover:scale-105'
              )}
            >
              {mood.label}
            </button>
          ))}
        </div>

        {/* Content area */}
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          {/* Procedural candle visual */}
          <div className="relative aspect-square max-w-md mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMood.id}
                initial={{ opacity: 0, scale: 0.92, filter: 'blur(8px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 1.05, filter: 'blur(8px)' }}
                transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="relative z-10 w-full h-full flex items-center justify-center rounded-2xl overflow-hidden shadow-2xl"
                style={{ background: `linear-gradient(160deg, ${activeMood.backgroundGradient})` }}
              >
                {/* Glow */}
                <div
                  className="absolute inset-0"
                  style={{ background: `radial-gradient(ellipse 60% 60% at 50% 40%, ${colors.glow} 0%, transparent 70%)` }}
                />
                {/* Candle */}
                <div className="relative flex flex-col items-center z-10">
                  {/* Flame */}
                  <div className="relative mb-0.5">
                    <div
                      className="animate-flame w-5 h-10 rounded-full"
                      style={{
                        background: `radial-gradient(ellipse at 50% 80%, #FFFFFF 0%, ${colors.flame} 40%, rgba(255,150,0,0.7) 75%, transparent 100%)`,
                      }}
                    />
                    <div
                      className="absolute inset-0 blur-xl rounded-full animate-glow"
                      style={{ background: colors.glow }}
                    />
                  </div>
                  {/* Wick */}
                  <div className="w-0.5 h-4 bg-charcoal/70 -mt-1" />
                  {/* Candle body */}
                  <div
                    className="w-24 h-64 rounded-sm shadow-lg mt-0"
                    style={{ background: `linear-gradient(180deg, ${colors.body} 0%, rgba(220,210,200,0.8) 100%)` }}
                  />
                  <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-20 text-center">
                    <p className="font-serif text-[9px] text-charcoal/50 tracking-[0.4em]">SHOCHI</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Description */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMood.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-center lg:text-left"
            >
              <p className="text-xs font-medium tracking-[0.4em] uppercase text-gold mb-4">
                {activeMood.label} Mood
              </p>
              <h3 className="font-serif text-3xl md:text-5xl font-medium text-charcoal mb-6">
                {activeMood.label}
              </h3>
              <p className="text-charcoal/70 text-lg leading-relaxed mb-8">{activeMood.description}</p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                {activeMood.productSlugs && activeMood.productSlugs.length > 0 ? (
                  <Link
                    href={`/product/${activeMood.productSlugs[0]}`}
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-charcoal text-ivory text-sm font-medium tracking-wider rounded-full hover:bg-charcoal/80 transition-all"
                  >
                    Shop {activeMood.label} Scent
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                ) : (
                  <Link
                    href="/shop"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-charcoal text-ivory text-sm font-medium tracking-wider rounded-full hover:bg-charcoal/80 transition-all"
                  >
                    Explore Collection
                  </Link>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}