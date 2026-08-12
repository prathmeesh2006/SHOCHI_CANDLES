import { Metadata } from 'next';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { products } from '@/lib/data/products';

export const metadata: Metadata = {
  title: 'Collections | SHOCHI CANDLES',
  description: 'Explore our curated candle collections — Signature, Seasonal, and Limited Edition.',
};

const collections = [
  {
    id: 'signature',
    name: 'Signature Collection',
    description: 'Our most beloved scents — crafted to define the SHOCHI experience. Timeless, luxurious, unforgettable.',
    href: '/collections/signature',
    productCount: products.filter(p => p.category === 'signature').length,
    gradient: 'linear-gradient(160deg, #2A1808 0%, #1A1A1A 100%)',
    glow: 'rgba(201,168,76,0.35)',
  },
  {
    id: 'energy',
    name: 'Energy Collection',
    description: 'Bright, invigorating scents to awaken your senses and spark creative momentum.',
    href: '/shop',
    productCount: products.filter(p => p.category === 'energy').length,
    gradient: 'linear-gradient(160deg, #D4A820 0%, #8A6800 100%)',
    glow: 'rgba(212,168,32,0.35)',
  },
  {
    id: 'comfort',
    name: 'Comfort Collection',
    description: 'Warm, enveloping fragrances that wrap you in softness like a cashmere embrace.',
    href: '/shop',
    productCount: products.filter(p => p.category === 'comfort').length,
    gradient: 'linear-gradient(160deg, #C0A080 0%, #7A6050 100%)',
    glow: 'rgba(192,160,128,0.35)',
  },
];

export default function CollectionsPage() {
  return (
    <div className="min-h-screen bg-ivory">
      {/* Header */}
      <div className="relative pt-28 pb-20 px-6">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #1A1A1A 0%, #FFFFF0 100%)' }} />
        <div className="relative z-10 mx-auto max-w-7xl text-center">
          <p className="text-xs font-medium tracking-[0.4em] uppercase text-gold mb-4">Curated Experiences</p>
          <h1 className="font-serif text-5xl md:text-7xl font-medium text-ivory leading-tight">
            COLLECTIONS
          </h1>
          <p className="mt-4 text-beige/80 text-lg max-w-md mx-auto">
            Every collection tells a different story. Find yours.
          </p>
        </div>
      </div>

      {/* Collections grid */}
      <div className="mx-auto max-w-7xl px-6 pb-24 -mt-8">
        <div className="grid gap-6 md:grid-cols-3">
          {collections.map((col, i) => (
            <Link key={col.id} href={col.href} className="group block">
              <div
                className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                {/* Background */}
                <div className="absolute inset-0" style={{ background: col.gradient }} />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `radial-gradient(ellipse 60% 60% at 50% 35%, ${col.glow} 0%, transparent 70%)` }}
                />

                {/* Candle visual */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex flex-col items-center">
                    <div className="relative mb-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div
                        className="animate-flame w-3 h-7 rounded-full"
                        style={{ background: 'radial-gradient(ellipse at 50% 80%, #FFFFFF 0%, #FFE066 35%, rgba(255,150,0,0.8) 70%, transparent 100%)' }}
                      />
                    </div>
                    <div className="w-px h-4 bg-charcoal/60" />
                    <div
                      className="w-20 h-52 rounded-sm shadow-lg"
                      style={{ background: 'linear-gradient(180deg, #FFFFF0 0%, #F5F0E1 60%, rgba(220,210,200,0.9) 100%)' }}
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-black/70 to-transparent">
                  <p className="text-[10px] font-medium tracking-[0.3em] uppercase text-gold mb-2">
                    {col.productCount} Scent{col.productCount !== 1 ? 's' : ''}
                  </p>
                  <h2 className="font-serif text-2xl font-medium text-ivory mb-2">{col.name}</h2>
                  <p className="text-beige/70 text-sm leading-relaxed line-clamp-2">{col.description}</p>
                  <div className="mt-4 flex items-center gap-2 text-gold text-xs tracking-widest uppercase">
                    Explore
                    <svg className="w-3 h-3 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}