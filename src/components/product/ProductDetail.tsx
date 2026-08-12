'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types';
import { useCartStore } from '@/lib/hooks/useCartStore';
import { useAnalytics } from '@/providers/AnalyticsProvider';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils/cn';

// Product-specific gradient palettes
const productGradients: Record<string, string> = {
  'sandalwood':     'linear-gradient(160deg, #8B6F47 0%, #4A3728 100%)',
  'vanilla-amber':  'linear-gradient(160deg, #C9A84C 0%, #7A5800 100%)',
  'midnight-oud':   'linear-gradient(160deg, #2A1808 0%, #0A0A0A 100%)',
  'rose-noir':      'linear-gradient(160deg, #8B3A52 0%, #3C1020 100%)',
  'citrus-bloom':   'linear-gradient(160deg, #D4A820 0%, #8A6800 100%)',
  'cashmere-woods': 'linear-gradient(160deg, #C0A080 0%, #7A6050 100%)',
};

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [lightOn, setLightOn] = useState(false);
  const [cartState, setCartState] = useState<'idle' | 'adding' | 'added'>('idle');
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [imageError, setImageError] = useState(false);
  const { addItem } = useCartStore();
  const { track } = useAnalytics();

  const bgGradient = productGradients[product.slug] ?? 'linear-gradient(160deg, #1A1A1A 0%, #3A2810 100%)';
  const currentImage = product.images[selectedImageIdx];
  const showRealImage = currentImage && !imageError;

  const handleAddToCart = async () => {
    if (cartState !== 'idle') return;
    setCartState('adding');
    track({ name: 'add_to_cart', payload: { productId: product.id, name: product.name, price: selectedSize.price } });
    addItem({
      id: `${product.id}-${selectedSize.id}`,
      productId: product.id,
      name: `${product.name} (${selectedSize.label})`,
      price: selectedSize.price,
      quantity: 1,
      image: product.images[0],
    });
    await new Promise((r) => setTimeout(r, 600));
    setCartState('added');
    await new Promise((r) => setTimeout(r, 1500));
    setCartState('idle');
  };

  const toggleLight = () => {
    setLightOn(!lightOn);
    if (!lightOn) {
      track({ name: 'light_candle', payload: { productId: product.id } });
    }
  };

  return (
    <div className="pt-28 pb-16 px-6 min-h-screen">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl mb-8">
        <nav className="flex items-center gap-2 text-xs text-beige tracking-widest uppercase" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-gold transition-colors">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-gold transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-charcoal">{product.name}</span>
        </nav>
      </div>

      <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-2 items-start">
        {/* Gallery */}
        <div className="sticky top-28">
          {/* Main visual */}
          <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl mb-4">
            {/* Background gradient always shown */}
            <div className="absolute inset-0" style={{ background: bgGradient }} />

            {/* Real image when available */}
            {showRealImage && (
              <Image
                src={currentImage}
                alt={`${product.name} - view ${selectedImageIdx + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                onError={() => setImageError(true)}
                priority
              />
            )}

            {/* Dark overlay for candle effect layering */}
            {showRealImage && lightOn && (
              <div className="absolute inset-0 bg-charcoal/30" />
            )}

            {/* Dynamic glow when lit */}
            <AnimatePresence>
              {lightOn && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0"
                  style={{
                    background: 'radial-gradient(ellipse 60% 70% at 50% 35%, rgba(201,168,76,0.5) 0%, transparent 70%)',
                  }}
                />
              )}
            </AnimatePresence>

            {/* Procedural candle scene — shown when no real image OR always for flame */}
            {(!showRealImage || lightOn) && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative flex flex-col items-center">
                  {/* Flame — only when lit */}
                  <AnimatePresence>
                    {lightOn && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0, y: 10 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                        className="relative mb-0.5"
                      >
                        <div
                          className="animate-flame w-6 h-12 rounded-full"
                          style={{
                            background: 'radial-gradient(ellipse at 50% 80%, #FFFFFF 0%, #FFE066 30%, rgba(255,140,0,0.8) 65%, transparent 100%)',
                          }}
                        />
                        <div
                          className="absolute inset-0 blur-xl rounded-full animate-glow"
                          style={{ background: 'rgba(201,168,76,0.7)' }}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Wick + body — only if no real image */}
                  {!showRealImage && (
                    <>
                      <div className={cn('w-0.5 h-5 bg-charcoal/70', lightOn ? '-mt-1' : 'mt-0')} />
                      <div
                        className="w-32 h-72 rounded-sm shadow-lg relative overflow-hidden"
                        style={{
                          background: 'linear-gradient(180deg, #FFFFF0 0%, #F5F0E1 60%, rgba(220,210,200,0.9) 100%)',
                        }}
                      >
                        <div className="absolute inset-x-0 bottom-16 flex flex-col items-center px-4">
                          <div className="w-full border-t border-b border-beige/30 py-3 text-center">
                            <p className="font-serif text-xs text-charcoal/50 tracking-[0.4em]">SHOCHI</p>
                            <p className="font-serif text-[10px] text-charcoal/40 tracking-[0.2em] mt-1">{product.name}</p>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Smoke when lit */}
            {lightOn && (
              <div className="absolute top-[22%] left-1/2 -translate-x-1/2 w-8 pointer-events-none">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-3 h-3 rounded-full blur-md animate-smoke"
                    style={{
                      background: 'rgba(255,255,255,0.15)',
                      left: `${i * 8}px`,
                      animationDelay: `${i * 1.2}s`,
                    }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Thumbnail gallery */}
          <div className="flex gap-3">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => { setSelectedImageIdx(idx); setImageError(false); }}
                className={cn(
                  'flex-1 h-20 rounded-xl overflow-hidden border-2 transition-all relative',
                  selectedImageIdx === idx ? 'border-gold' : 'border-transparent hover:border-beige/50'
                )}
                aria-label={`View image ${idx + 1}`}
              >
                <div
                  className="w-full h-full"
                  style={{ background: bgGradient }}
                />
                <Image
                  src={img}
                  alt={`${product.name} thumbnail ${idx + 1}`}
                  fill
                  className="object-cover"
                  sizes="120px"
                  onError={() => {}}
                />
              </button>
            ))}
          </div>

          {/* Light Candle Button */}
          <motion.button
            onClick={toggleLight}
            className={cn(
              'mt-6 w-full px-6 py-4 font-medium tracking-wider rounded-full flex items-center justify-center gap-3 transition-all',
              lightOn
                ? 'bg-gold text-charcoal hover:bg-champagne'
                : 'bg-charcoal text-ivory hover:bg-charcoal/80'
            )}
            whileTap={{ scale: 0.98 }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              {lightOn
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
              }
            </svg>
            {lightOn ? '✦ BLOW OUT' : '✦ LIGHT THE CANDLE'}
          </motion.button>
        </div>

        {/* Product Info */}
        <div className="pt-4">
          <p className="text-[10px] font-medium tracking-[0.4em] uppercase text-gold mb-3">
            {product.fragranceNotes.join(' · ')}
          </p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-charcoal mb-4 leading-tight">
            {product.name}
          </h1>
          <p className="text-charcoal/70 text-lg leading-relaxed mb-6">{product.description}</p>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-8">
            <span className="font-serif text-4xl font-medium text-charcoal">${selectedSize.price.toFixed(2)}</span>
            <span className="text-beige text-sm">{selectedSize.label}</span>
          </div>

          {/* Details grid */}
          <div className="grid grid-cols-2 gap-4 mb-8 p-5 bg-cream/50 rounded-2xl border border-beige/30">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-beige mb-1">Burn Time</p>
              <p className="font-serif text-lg text-charcoal">{product.burnTime}</p>
            </div>
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-beige mb-1">Wax</p>
              <p className="font-serif text-lg text-charcoal">{product.waxType}</p>
            </div>
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-beige mb-1">Category</p>
              <p className="font-serif text-lg text-charcoal capitalize">{product.category}</p>
            </div>
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-beige mb-1">In Stock</p>
              <p className="font-serif text-lg text-charcoal">{product.stock} left</p>
            </div>
          </div>

          {/* Fragrance notes */}
          <div className="mb-8">
            <p className="text-xs font-medium tracking-[0.3em] uppercase text-beige mb-3">Fragrance Notes</p>
            <div className="flex flex-wrap gap-2">
              {product.fragranceNotes.map((note) => (
                <span
                  key={note}
                  className="px-4 py-2 bg-cream/80 border border-beige/40 rounded-full text-sm text-charcoal"
                >
                  {note}
                </span>
              ))}
            </div>
          </div>

          {/* Size selector */}
          <div className="mb-8">
            <p className="text-xs font-medium tracking-[0.3em] uppercase text-beige mb-3">Select Size</p>
            <div className="flex gap-3">
              {product.sizes.map((size) => (
                <button
                  key={size.id}
                  onClick={() => setSelectedSize(size)}
                  className={cn(
                    'flex-1 py-3 px-4 rounded-xl border-2 text-sm transition-all',
                    selectedSize.id === size.id
                      ? 'border-charcoal bg-charcoal text-ivory'
                      : 'border-beige/40 text-charcoal hover:border-charcoal'
                  )}
                >
                  <p className="font-medium">{size.label}</p>
                  <p className="text-xs mt-0.5 opacity-70">${size.price}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Add to cart */}
          <AnimatePresence mode="wait">
            {cartState === 'idle' && (
              <motion.button
                key="idle"
                onClick={handleAddToCart}
                className="w-full py-5 bg-charcoal text-ivory text-sm font-medium tracking-[0.2em] rounded-full hover:bg-charcoal/80 transition-colors mb-3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                whileTap={{ scale: 0.98 }}
              >
                ADD TO CART — ${selectedSize.price.toFixed(2)}
              </motion.button>
            )}
            {cartState === 'adding' && (
              <motion.button
                key="adding"
                disabled
                className="w-full py-5 bg-charcoal text-ivory text-sm font-medium tracking-[0.2em] rounded-full cursor-wait mb-3"
                initial={{ scale: 0.97 }}
                animate={{ scale: 1 }}
              >
                <svg className="mx-auto h-5 w-5 animate-spin" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              </motion.button>
            )}
            {cartState === 'added' && (
              <motion.button
                key="added"
                disabled
                className="w-full py-5 bg-gold text-charcoal text-sm font-semibold tracking-[0.2em] rounded-full mb-3"
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
              >
                ✓ ADDED TO CART
              </motion.button>
            )}
          </AnimatePresence>

          <Link
            href="/shop"
            className="block w-full py-4 border border-beige/40 text-charcoal text-sm font-medium tracking-[0.2em] rounded-full hover:border-charcoal transition-colors text-center"
          >
            CONTINUE SHOPPING
          </Link>

          {/* Trust badges */}
          <div className="mt-8 grid grid-cols-3 gap-4 pt-8 border-t border-beige/30">
            {[
              { icon: '🌿', label: 'Natural Soy Wax' },
              { icon: '🚚', label: 'Free Shipping $75+' },
              { icon: '↩', label: 'Easy Returns' },
            ].map((badge) => (
              <div key={badge.label} className="text-center">
                <p className="text-xl mb-1">{badge.icon}</p>
                <p className="text-xs text-beige tracking-wider">{badge.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}