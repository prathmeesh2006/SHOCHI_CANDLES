'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import { useReducedMotion } from '@/providers/ReducedMotionProvider';

gsap.registerPlugin(ScrollTrigger);

export function CinematicVideo() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    const glow = glowRef.current;
    if (!section || !glow) return;

    const ctx = gsap.context(() => {
      // Parallax glow
      gsap.to(glow, {
        scale: 1.3,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={sectionRef} className="video-section relative overflow-hidden min-h-[70vh]" aria-labelledby="video-heading">
      {/* Cinematic gradient background — fallback when no real video exists */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(160deg, #0A0A0A 0%, #1A1208 40%, #1A0A00 100%)' }}
        aria-hidden="true"
      />

      {/* Animated warm glow (simulates candlelight) */}
      <div
        ref={glowRef}
        className="absolute inset-0 will-change-transform"
        style={{
          background: 'radial-gradient(ellipse 60% 70% at 50% 50%, rgba(201,168,76,0.35) 0%, rgba(180,100,30,0.15) 40%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Smoke particles (CSS) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full blur-xl animate-smoke"
            style={{
              width: `${80 + i * 30}px`,
              height: `${80 + i * 30}px`,
              left: `${30 + i * 8}%`,
              top: `${60 - i * 5}%`,
              background: 'rgba(255,255,255,0.04)',
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${4 + i * 1.2}s`,
            }}
          />
        ))}
      </div>

      {/* Light rays (CSS) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div
          className="absolute -top-20 left-1/2 -translate-x-1/2 w-1 h-[120%]"
          style={{
            background: 'linear-gradient(to bottom, rgba(201,168,76,0.4) 0%, rgba(201,168,76,0.1) 40%, transparent 80%)',
            transform: 'translateX(-50%) rotate(-5deg)',
          }}
        />
        <div
          className="absolute -top-20 left-1/2 -translate-x-1/2 w-1 h-[120%]"
          style={{
            background: 'linear-gradient(to bottom, rgba(201,168,76,0.3) 0%, rgba(201,168,76,0.05) 40%, transparent 80%)',
            transform: 'translateX(-50%) rotate(5deg)',
          }}
        />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full animate-float"
            style={{
              background: `rgba(201,168,76,${0.2 + (i % 4) * 0.1})`,
              left: `${10 + (i * 7.5) % 80}%`,
              top: `${30 + (i * 5.3) % 50}%`,
              animationDelay: `${i * 0.4}s`,
              animationDuration: `${3 + (i % 3) * 1.5}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[70vh] px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <p className="text-xs font-medium tracking-[0.4em] uppercase text-gold mb-6">
            The SHOCHI Experience
          </p>
          <h2 id="video-heading" className="font-serif text-4xl md:text-6xl lg:text-7xl font-medium tracking-tight text-ivory leading-[1.1]">
            CREATE YOUR<br /><span className="text-gold">OWN ATMOSPHERE.</span>
          </h2>
          <p className="mt-6 max-w-lg mx-auto text-lg text-beige/70 leading-relaxed">
            Every flame tells a story. Every scent creates a memory. Craft the perfect ambiance for any moment.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center px-10 py-4 bg-gold text-charcoal text-sm font-semibold tracking-wider rounded-full hover:bg-champagne transition-all hover:scale-105"
            >
              SHOP NOW
            </Link>
            <Link
              href="/our-story"
              className="inline-flex items-center justify-center px-10 py-4 border border-ivory/30 text-ivory text-sm font-medium tracking-wider rounded-full hover:border-gold hover:text-gold transition-all"
            >
              OUR STORY
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Real video slot — uncomment when video asset is ready */}
      {/* <video
        className="absolute inset-0 w-full h-full object-cover opacity-50"
        autoPlay muted loop playsInline
        poster="/images/hero/video-poster.jpg"
      >
        <source src="/videos/shochi-atmosphere.mp4" type="video/mp4" />
      </video> */}
    </section>
  );
}