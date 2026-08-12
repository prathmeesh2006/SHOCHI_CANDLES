'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '@/lib/hooks/useCartStore';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils/cn';
import Link from 'next/link';

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, total, count } = useCartStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/40 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            aria-hidden="true"
          />
          <motion.aside
            className="fixed right-0 top-0 h-full w-full max-w-md bg-ivory z-50 shadow-2xl flex flex-col"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            role="dialog"
            aria-label="Shopping cart"
          >
            <div className="flex items-center justify-between p-6 border-b border-beige/30">
              <h2 className="font-serif text-2xl font-medium text-charcoal">Your Cart</h2>
              <button
                onClick={closeCart}
                className="text-charcoal hover:text-gold transition-colors"
                aria-label="Close cart"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="text-center text-cream/70 py-12">
                  <p className="font-serif text-xl mb-2">Your cart is empty</p>
                  <Link href="/shop">
                    <Button variant="secondary" className="mt-4">Continue Shopping</Button>
                  </Link>
                </div>
              ) : (
                <>
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      {/* Product visual */}
                      <div
                        className="w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden flex items-center justify-center bg-charcoal/90"
                      >
                        <div className="flex flex-col items-center">
                          <div className="w-px h-2 bg-beige/60" />
                          <div
                            className="w-7 h-11 rounded-sm"
                            style={{ background: 'linear-gradient(180deg, #FFFFF0 0%, #F5F0E1 100%)' }}
                          />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-charcoal truncate">{item.name}</h3>
                        <p className="text-sm text-beige">${item.price.toFixed(2)} each</p>

                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 rounded-full border border-beige/50 text-charcoal hover:bg-beige/50 flex items-center justify-center"
                            aria-label="Decrease quantity"
                          >
                            -
                          </button>
                          <span className="w-10 text-center text-charcoal">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 rounded-full border border-beige/50 text-charcoal hover:bg-beige/50 flex items-center justify-center"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="ml-auto text-cream/70 hover:text-gold transition-colors text-sm"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                  <div className="border-t border-beige/30 pt-4">
                    <div className="flex justify-between text-charcoal font-medium mb-4">
                      <span>Subtotal</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                    <Button className="w-full" size="lg" onClick={() => { /* checkout */ }}>
                      Proceed to Checkout
                    </Button>
                    <Button className="w-full mt-3" variant="secondary" onClick={closeCart}>
                      Continue Shopping
                    </Button>
                  </div>
                </>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}