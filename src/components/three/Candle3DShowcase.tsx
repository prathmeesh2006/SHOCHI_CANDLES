'use client';

import dynamic from 'next/dynamic';
import { Suspense } from 'react';

const Candle3DShowcaseInner = dynamic(
  () => import('./Candle3DShowcaseInner').then((mod) => mod.Candle3DShowcaseInner),
  { ssr: false, loading: () => <div className="aspect-square bg-cream/30 rounded-2xl" aria-hidden="true" /> }
);

export function Candle3DShowcase() {
  return (
    <section className="py-24 md:py-40 px-6" aria-labelledby="3d-heading">
      <div className="mx-auto max-w-7xl">
        <header className="text-center mb-16">
          <h2 id="3d-heading" className="font-serif text-4xl md:text-6xl font-medium tracking-tight text-charcoal">
            3D CANDLE <br /><span className="text-gold">SHOWCASE</span>
          </h2>
          <p className="mt-4 text-cream/90 text-lg max-w-xl mx-auto">Drag to rotate. Experience the craftsmanship from every angle.</p>
        </header>
        <div className="max-w-xl mx-auto aspect-square">
          <Suspense fallback={<div className="aspect-square bg-cream/30 rounded-2xl flex items-center justify-center text-beige">Loading 3D…</div>}>
            <Candle3DShowcaseInner />
          </Suspense>
        </div>
      </div>
    </section>
  );
}