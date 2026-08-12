'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useReducedMotion } from '@/providers/ReducedMotionProvider';

gsap.registerPlugin(ScrollTrigger);

export function BrandIntro() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Line by line reveal
      gsap.utils.toArray<HTMLElement>('.brand-line').forEach((line, i) => {
        gsap.fromTo(
          line,
          { clipPath: 'inset(0 0 100% 0)', opacity: 0 },
          {
            clipPath: 'inset(0 0 0% 0)',
            opacity: 1,
            duration: 1.2,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: line,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
            delay: i * 0.12,
          }
        );
      });

      // Image entrance
      gsap.fromTo(
        '.brand-visual',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.4,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={sectionRef} className="brand-section relative py-24 md:py-40 px-6 overflow-hidden" aria-labelledby="brand-heading">
      <div className="mx-auto max-w-7xl grid gap-16 lg:grid-cols-2 items-center">
        {/* Text column */}
        <div className="text-center lg:text-left">
          <p className="text-xs font-medium tracking-[0.4em] uppercase text-gold mb-6">The SHOCHI Promise</p>
          <h2 id="brand-heading" className="font-serif text-4xl md:text-6xl lg:text-7xl font-medium leading-tight text-charcoal">
            <span className="brand-line block overflow-hidden">MORE THAN</span>
            <span className="brand-line block mt-2 overflow-hidden">A CANDLE.</span>
            <span className="brand-line block mt-2 text-gold overflow-hidden">IT&apos;S A MOOD.</span>
          </h2>
          <motion.p
            className="mt-8 text-beige text-lg leading-relaxed max-w-md"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Every SHOCHI candle is hand-poured with intention. We source only the finest natural ingredients,
            blending fragrance notes that transform your environment and elevate your everyday rituals.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col sm:flex-row gap-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {[
              { value: '100%', label: 'Natural Soy Wax' },
              { value: '60h+', label: 'Average Burn Time' },
              { value: '12', label: 'Signature Scents' },
            ].map((stat) => (
              <div key={stat.label} className="text-center lg:text-left">
                <p className="font-serif text-3xl font-medium text-charcoal">{stat.value}</p>
                <p className="text-xs tracking-widest uppercase text-beige mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Visual column — real photography */}
        <div className="brand-visual relative aspect-[3/4] overflow-hidden rounded-2xl shadow-2xl">
          {/* Real brand image */}
          <Image
            src="/images/story/brand-intro.jpg"
            alt="SHOCHI candle craftsmanship"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority={false}
          />
          {/* Dark overlay for text legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
          {/* Bottom text */}
          <div className="absolute bottom-8 left-8 right-8">
            <p className="font-serif text-2xl text-ivory/90">Crafted with care.</p>
            <p className="text-sm text-beige/70 mt-1 tracking-wider">Since 2024</p>
          </div>
        </div>

      </div>
    </section>
  );
}