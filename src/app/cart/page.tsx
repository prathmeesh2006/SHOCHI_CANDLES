'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useCartStore } from '@/lib/hooks/useCartStore';

export default function CartPage() {
  const { items, removeItem, updateQuantity, total, count, clearCart } = useCartStore();

  return (
    <div className="min-h-screen bg-ivory">
      {/* Header */}
      <div className="relative pt-28 pb-16 px-6 overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg, #1A1A1A 0%, #2A1808 80%, #FFFFF0 100%)' }} />
        <div className="relative z-10 mx-auto max-w-7xl">
          <p className="text-xs font-medium tracking-[0.4em] uppercase text-gold mb-4">Review</p>
          <h1 className="font-serif text-5xl md:text-7xl font-medium text-ivory leading-tight">
            YOUR <span className="text-gold">CART</span>
          </h1>
          {count > 0 && (
            <p className="mt-3 text-beige/70 text-lg">{count} item{count !== 1 ? 's' : ''}</p>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-12">
        {items.length === 0 ? (
          <div className="text-center py-24">
            <div className="flex flex-col items-center mb-8">
              {/* Empty cart candle */}
              <div className="relative flex flex-col items-center opacity-30">
                <div className="w-px h-3 bg-charcoal/60" />
                <div className="w-16 h-36 rounded-sm" style={{ background: 'linear-gradient(180deg, #FFFFF0 0%, #F5F0E1 100%)' }} />
              </div>
            </div>
            <p className="font-serif text-3xl text-charcoal mb-3">Your cart is empty</p>
            <p className="text-beige text-lg mb-8">Light up your collection with a signature scent.</p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-10 py-4 bg-charcoal text-ivory text-sm font-medium tracking-wider rounded-full hover:bg-charcoal/80 transition-colors"
            >
              Start Shopping
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        ) : (
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Cart items */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-serif text-2xl font-medium text-charcoal">Items</h2>
                <button
                  onClick={clearCart}
                  className="text-xs font-medium tracking-wider uppercase text-beige hover:text-gold transition-colors"
                >
                  Clear All
                </button>
              </div>

              <AnimatePresence>
                <div className="space-y-4">
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -40 }}
                      transition={{ duration: 0.3 }}
                      className="flex gap-5 p-5 bg-cream/30 rounded-2xl border border-beige/20"
                    >
                      {/* Product visual */}
                      <div
                        className="w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden flex items-center justify-center"
                        style={{ background: 'linear-gradient(160deg, #2A1808 0%, #1A1A1A 100%)' }}
                      >
                        <div className="flex flex-col items-center">
                          <div className="w-px h-2 bg-charcoal/60" />
                          <div className="w-6 h-10 rounded-sm" style={{ background: 'linear-gradient(180deg, #FFFFF0 0%, #F5F0E1 100%)' }} />
                        </div>
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-serif text-lg font-medium text-charcoal truncate">{item.name}</h3>
                        <p className="text-sm text-beige mt-0.5">${item.price.toFixed(2)}</p>

                        <div className="flex items-center gap-3 mt-3">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 rounded-full border border-beige/50 text-charcoal hover:bg-beige/30 flex items-center justify-center text-sm transition-colors"
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>
                          <span className="w-8 text-center font-medium text-charcoal">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 rounded-full border border-beige/50 text-charcoal hover:bg-beige/30 flex items-center justify-center text-sm transition-colors"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Subtotal + remove */}
                      <div className="flex flex-col items-end justify-between">
                        <p className="font-serif text-lg font-medium text-charcoal">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-xs font-medium text-beige hover:text-gold transition-colors tracking-wider"
                        >
                          Remove
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </AnimatePresence>
            </div>

            {/* Order summary */}
            <div className="lg:sticky lg:top-28 h-fit">
              <div className="p-8 bg-charcoal rounded-2xl text-ivory">
                <h2 className="font-serif text-2xl font-medium mb-6">Order Summary</h2>

                <div className="space-y-3 mb-6 pb-6 border-b border-beige/20">
                  {items.map(item => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-beige/70 truncate max-w-[180px]">{item.name} ×{item.quantity}</span>
                      <span className="text-beige/90">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between mb-3 text-sm">
                  <span className="text-beige/70">Shipping</span>
                  <span className="text-beige/90">{total >= 75 ? 'FREE' : '$8.95'}</span>
                </div>

                {total < 75 && (
                  <p className="text-xs text-gold mb-4">
                    Add ${(75 - total).toFixed(2)} more for free shipping
                  </p>
                )}

                <div className="flex justify-between mb-8 pt-4 border-t border-beige/20">
                  <span className="font-medium">Total</span>
                  <span className="font-serif text-2xl">${(total + (total >= 75 ? 0 : 8.95)).toFixed(2)}</span>
                </div>

                <button className="w-full py-4 bg-gold text-charcoal font-medium tracking-[0.2em] text-sm rounded-full hover:bg-champagne transition-colors mb-3">
                  CHECKOUT
                </button>
                <Link
                  href="/shop"
                  className="block w-full py-3 border border-beige/20 text-beige text-sm font-medium tracking-[0.2em] rounded-full hover:border-beige/40 transition-colors text-center"
                >
                  CONTINUE SHOPPING
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}