'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import { FlameCanvas } from './FlameCanvas';
import { Button } from '@/components/ui/Button';
import { useReducedMotion } from '@/providers/ReducedMotionProvider';

gsap.registerPlugin(ScrollTrigger);

export function CinematicHero() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    const bg = bgRef.current;
    if (!section || !bg) return;

    const ctx = gsap.context(() => {
      // Hero parallax zoom
      gsap.to(bg, {
        scale: 1.18,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    });

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={sectionRef} className="hero-section relative h-screen w-full overflow-hidden" aria-labelledby="hero-title">
      {/* Background gradient — cinematic dark */}
      <div
        ref={bgRef}
        className="absolute inset-0 will-change-transform"
        style={{
          background: 'radial-gradient(ellipse at 50% 60%, #3A2810 0%, #1A1A1A 40%, #0A0A0A 100%)',
        }}
        aria-hidden="true"
      />

      {/* Warm glow from candle position */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 50% 70% at 50% 45%, rgba(201,168,76,0.25) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Dark overlay gradient to bottom */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-charcoal/80"
        aria-hidden="true"
      />

      {/* Grain */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* Flame canvas centered */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10" aria-hidden="true">
        <FlameCanvas className="w-[300px] h-[500px]" />
      </div>

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center h-full px-6 text-center">
        <motion.p
          className="text-xs font-medium tracking-[0.4em] uppercase text-gold mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Handcrafted Luxury
        </motion.p>

        <motion.h1
          id="hero-title"
          className="font-serif text-5xl md:text-7xl lg:text-[96px] font-medium tracking-tight text-ivory leading-[1.05]"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
        >
          LIGHT YOUR<br /><span className="block text-champagne">MOMENT.</span>
        </motion.h1>

        <motion.p
          className="mt-6 max-w-lg text-lg md:text-xl text-cream/80 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          Handcrafted candles designed to turn ordinary spaces into extraordinary experiences.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <Link href="/shop">
            <Button size="lg" variant="primary">EXPLORE COLLECTION</Button>
          </Link>
          <Link href="/our-story">
            <Button size="lg" variant="secondary">DISCOVER SHOCHI</Button>
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <ScrollIndicator />
    </section>
  );
}

function ScrollIndicator() {
  return (
    <motion.div
      className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-cream/60 text-xs tracking-[0.3em] uppercase"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2, duration: 1 }}
      aria-hidden="true"
    >
      <span>Scroll to Discover</span>
      <motion.div
        className="w-px h-12 bg-gradient-to-b from-cream/60 to-transparent"
        animate={{ scaleY: [1, 0.5, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.div>
  );
}