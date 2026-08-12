'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartContext } from '@/providers/CartProvider';
import { useCartStore } from '@/lib/hooks/useCartStore';
import { useCursor } from '@/providers/CursorProvider';
import { cn } from '@/lib/utils/cn';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop' },
  { href: '/collections', label: 'Collections' },
  { href: '/our-story', label: 'Our Story' },
  { href: '/journal', label: 'Journal' },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { toggleCart } = useCartContext();
  const count = useCartStore((s) => s.count);
  const { setMode } = useCursor();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-40 transition-all duration-500',
        scrolled
          ? 'bg-ivory/95 backdrop-blur-md border-b border-beige/30 shadow-sm'
          : 'bg-transparent'
      )}
    >
      <nav
        className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between"
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          href="/"
          className={cn(
            'font-serif text-2xl font-medium tracking-wide transition-colors',
            scrolled ? 'text-charcoal' : 'text-ivory'
          )}
          aria-label="SHOCHI CANDLES home"
        >
          SHOCHI
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'text-sm font-medium tracking-[0.12em] transition-colors relative group',
                pathname === link.href
                  ? scrolled ? 'text-gold' : 'text-gold'
                  : scrolled
                  ? 'text-charcoal hover:text-gold'
                  : 'text-ivory/80 hover:text-ivory'
              )}
              onMouseEnter={() => setMode('explore')}
              onMouseLeave={() => setMode('default')}
            >
              {link.label}
              <span
                className={cn(
                  'absolute -bottom-1 left-0 h-px bg-gold transition-all duration-300',
                  pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                )}
              />
            </Link>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-4">
          {/* Cart button */}
          <button
            onClick={toggleCart}
            className={cn(
              'relative p-2 transition-colors',
              scrolled ? 'text-charcoal hover:text-gold' : 'text-ivory/80 hover:text-ivory'
            )}
            onMouseEnter={() => setMode('view')}
            onMouseLeave={() => setMode('default')}
            aria-label={`Cart, ${count} item${count !== 1 ? 's' : ''}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            {count > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-4 h-4 bg-gold text-charcoal text-[9px] font-bold rounded-full flex items-center justify-center"
              >
                {count > 9 ? '9+' : count}
              </motion.span>
            )}
          </button>

          {/* Hamburger button */}
          <button
            className="md:hidden p-2 flex flex-col justify-center items-center w-10 h-10 gap-1.5"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
          >
            <motion.span
              className={cn('block w-6 h-0.5 origin-center transition-colors', scrolled ? 'bg-charcoal' : 'bg-ivory')}
              animate={mobileOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
            />
            <motion.span
              className={cn('block w-6 h-0.5 transition-colors', scrolled ? 'bg-charcoal' : 'bg-ivory')}
              animate={mobileOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            />
            <motion.span
              className={cn('block w-6 h-0.5 origin-center transition-colors', scrolled ? 'bg-charcoal' : 'bg-ivory')}
              animate={mobileOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="md:hidden bg-ivory/98 backdrop-blur-md border-t border-beige/30 overflow-hidden"
          >
            <div className="px-6 py-6 space-y-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      'block py-3 text-lg font-medium border-b border-beige/20 transition-colors',
                      pathname === link.href ? 'text-gold' : 'text-charcoal hover:text-gold'
                    )}
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.06 }}
                className="pt-4"
              >
                <button
                  onClick={() => { toggleCart(); setMobileOpen(false); }}
                  className="w-full py-4 bg-charcoal text-ivory text-sm font-medium tracking-wider rounded-full hover:bg-charcoal/80 transition-colors"
                >
                  View Cart {count > 0 && `(${count})`}
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}