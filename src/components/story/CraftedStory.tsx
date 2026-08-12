'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { storySteps } from '@/lib/data/storySteps';
import { useReducedMotion } from '@/providers/ReducedMotionProvider';

gsap.registerPlugin(ScrollTrigger);

export function CraftedStory() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Stagger animate each step card on scroll
      gsap.fromTo(
        '.story-step-card',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.15,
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
    <section ref={sectionRef} className="py-24 md:py-32 px-6 bg-ivory" aria-labelledby="story-heading">
      <div className="mx-auto max-w-7xl">
        <header className="mb-16 text-center">
          <motion.p
            className="text-xs font-medium tracking-[0.4em] uppercase text-gold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            The Process
          </motion.p>
          <motion.h2
            id="story-heading"
            className="font-serif text-4xl md:text-6xl font-medium tracking-tight text-charcoal"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            CRAFTED WITH <br /><span className="text-gold">INTENTION.</span>
          </motion.h2>
        </header>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {storySteps.map((step, idx) => (
            <div key={step.id} className="story-step-card">
              {/* Procedural candle scene card */}
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg mb-5 group">
                {/* Background gradient */}
                <div className="absolute inset-0" style={{ background: step.gradient }} />

                {/* Glow */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: `radial-gradient(ellipse 50% 60% at 50% 35%, ${step.accent}66 0%, transparent 70%)`,
                  }}
                />

                {/* Candle visual */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex flex-col items-center">
                    {/* Flame (only on last step "LIGHT") */}
                    {step.id === 'light' && (
                      <div className="relative mb-0.5">
                        <div
                          className="animate-flame w-3 h-7 rounded-full"
                          style={{
                            background: 'radial-gradient(ellipse at 50% 80%, #FFFFFF 0%, #FFE066 35%, rgba(255,140,0,0.8) 70%, transparent 100%)',
                          }}
                        />
                        <div className="absolute inset-0 blur-lg rounded-full" style={{ background: 'rgba(201,168,76,0.6)' }} />
                      </div>
                    )}
                    <div className="w-px h-4 bg-charcoal/60" />
                    <div
                      className="w-14 h-36 rounded-sm shadow-lg relative"
                      style={{ background: 'linear-gradient(180deg, #FFFFF0 0%, #F5F0E1 60%, rgba(215,205,190,0.9) 100%)' }}
                    >
                      {/* Step indicator on candle */}
                      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex flex-col items-center">
                        <p className="font-serif text-[9px] text-charcoal/40 tracking-[0.3em]">{step.number}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step number badge */}
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-3 py-1 text-[9px] font-semibold tracking-[0.3em] uppercase bg-charcoal/80 text-ivory rounded-full backdrop-blur-sm">
                    {step.number}
                  </span>
                </div>
              </div>

              {/* Text */}
              <div className="px-1">
                <h3 className="font-serif text-2xl font-medium text-charcoal mb-2">{step.title}</h3>
                <p className="text-charcoal/60 text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}