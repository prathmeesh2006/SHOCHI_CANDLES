'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types';
import { useCartStore } from '@/lib/hooks/useCartStore';
import { useAnalytics } from '@/providers/AnalyticsProvider';
import { useCursor } from '@/providers/CursorProvider';
import { cn } from '@/lib/utils/cn';

// Procedural product gradient fallback by slug
const productGradients: Record<string, { bg: string; glow: string }> = {
  'sandalwood':     { bg: 'linear-gradient(160deg, #8B6F47 0%, #4A3728 100%)', glow: 'rgba(139,111,71,0.5)' },
  'vanilla-amber':  { bg: 'linear-gradient(160deg, #C9A84C 0%, #8B6B00 100%)', glow: 'rgba(201,168,76,0.5)' },
  'midnight-oud':   { bg: 'linear-gradient(160deg, #2A1808 0%, #0A0A0A 100%)', glow: 'rgba(80,40,10,0.5)' },
  'rose-noir':      { bg: 'linear-gradient(160deg, #8B3A52 0%, #4A1828 100%)', glow: 'rgba(139,58,82,0.5)' },
  'citrus-bloom':   { bg: 'linear-gradient(160deg, #D4A820 0%, #A07800 100%)', glow: 'rgba(212,168,32,0.5)' },
  'cashmere-woods': { bg: 'linear-gradient(160deg, #C0A080 0%, #7A6050 100%)', glow: 'rgba(192,160,128,0.5)' },
};

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const [cartState, setCartState] = useState<'idle' | 'adding' | 'added'>('idle');
  const [imageError, setImageError] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const { addItem } = useCartStore();
  const { track } = useAnalytics();
  const { setMode } = useCursor();

  const gradients = productGradients[product.slug] ?? { bg: 'linear-gradient(160deg, #1A1A1A 0%, #3A2810 100%)', glow: 'rgba(201,168,76,0.4)' };

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (cartState !== 'idle') return;
    setCartState('adding');
    track({ name: 'add_to_cart', payload: { productId: product.id, name: product.name, price: product.price } });
    addItem({
      id: `${product.id}-${product.sizes[0].id}`,
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.images[0],
    });
    await new Promise((r) => setTimeout(r, 600));
    setCartState('added');
    await new Promise((r) => setTimeout(r, 1200));
    setCartState('idle');
  };

  // Magnetic tilt effect
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const onMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const rotateX = -(y / rect.height) * 8;
      const rotateY = (x / rect.width) * 8;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02,1.02,1.02)`;
    };
    const onLeave = () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
    };
    card.addEventListener('mousemove', onMove);
    card.addEventListener('mouseleave', onLeave);
    return () => {
      card.removeEventListener('mousemove', onMove);
      card.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  const showRealImage = product.images[0] && !imageError;

  return (
    <Link href={`/product/${product.slug}`} className="block">
      <div
        ref={cardRef}
        className="group relative overflow-hidden rounded-2xl bg-cream/20 transition-shadow duration-500 hover:shadow-2xl cursor-pointer"
        style={{ transition: 'transform 0.15s ease, box-shadow 0.5s ease' }}
        onMouseEnter={() => {
          setHovered(true);
          setMode('view');
        }}
        onMouseLeave={() => {
          setHovered(false);
          setMode('default');
        }}
      >
        {/* Product visual */}
        <div className="relative aspect-[3/4] overflow-hidden rounded-xl">
          {showRealImage ? (
            /* Real product image */
            <>
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                onError={() => setImageError(true)}
              />
              {/* Overlay on hover */}
              <motion.div
                className="absolute inset-0 bg-charcoal/20"
                animate={{ opacity: hovered ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              />
            </>
          ) : (
            /* Procedural candle fallback */
            <>
              <div className="absolute inset-0" style={{ background: gradients.bg }} />
              <AnimatePresence>
                {hovered && (
                  <motion.div
                    className="absolute inset-0"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{
                      background: `radial-gradient(ellipse 60% 60% at 50% 35%, ${gradients.glow} 0%, transparent 70%)`,
                    }}
                  />
                )}
              </AnimatePresence>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative flex flex-col items-center">
                  <AnimatePresence>
                    {hovered && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        className="relative mb-0.5"
                      >
                        <div
                          className="animate-flame w-3 h-7 rounded-full"
                          style={{
                            background: 'radial-gradient(ellipse at 50% 80%, #FFFFFF 0%, #FFE066 35%, rgba(255,150,0,0.8) 70%, transparent 100%)',
                          }}
                        />
                        <div className="absolute inset-0 blur-md rounded-full" style={{ background: 'rgba(201,168,76,0.6)' }} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <div className="w-px h-3 bg-charcoal/60" />
                  <div
                    className="w-16 h-40 rounded-sm shadow-lg"
                    style={{ background: 'linear-gradient(180deg, #FFFFF0 0%, #F5F0E1 50%, rgba(220,210,200,0.8) 100%)' }}
                  />
                  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-14 text-center">
                    <p className="font-serif text-[7px] text-charcoal/50 tracking-[0.3em]">SHOCHI</p>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* VIEW label on hover */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ opacity: hovered ? 1 : 0 }}
          >
            <span
              className="px-4 py-2 border border-ivory/60 text-ivory text-xs font-medium tracking-[0.3em] rounded-full backdrop-blur-sm"
              style={{ background: 'rgba(26,26,26,0.4)' }}
            >
              VIEW
            </span>
          </motion.div>
        </div>

        {/* Info */}
        <div className="p-5 text-center">
          <p className="text-[10px] font-medium tracking-[0.3em] uppercase text-gold mb-1.5">
            {product.fragranceNotes.join(' · ')}
          </p>
          <h3 className="font-serif text-xl font-medium text-charcoal mb-1">{product.name}</h3>
          <p className="text-beige text-sm mb-4">from ${product.sizes[0].price.toFixed(2)}</p>

          {/* Add to cart */}
          <AnimatePresence mode="wait">
            {cartState === 'idle' && (
              <motion.button
                key="idle"
                onClick={handleAddToCart}
                className="w-full px-6 py-3 bg-charcoal text-ivory text-xs font-medium tracking-[0.2em] rounded-full hover:bg-charcoal/80 transition-colors"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                whileTap={{ scale: 0.97 }}
              >
                ADD TO CART
              </motion.button>
            )}
            {cartState === 'adding' && (
              <motion.button
                key="adding"
                disabled
                className="w-full px-6 py-3 bg-charcoal text-ivory text-xs font-medium tracking-[0.2em] rounded-full cursor-wait"
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
              >
                <svg className="mx-auto h-4 w-4 animate-spin" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              </motion.button>
            )}
            {cartState === 'added' && (
              <motion.button
                key="added"
                disabled
                className="w-full px-6 py-3 bg-gold text-charcoal text-xs font-medium tracking-[0.2em] rounded-full"
                initial={{ scale: 0.92 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.92 }}
              >
                ADDED ✓
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Link>
  );
}