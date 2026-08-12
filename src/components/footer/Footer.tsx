'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const footerLinks = {
  shop: [
    { href: '/shop', label: 'Shop All' },
    { href: '/collections', label: 'Collections' },
    { href: '/collections/signature', label: 'Signature' },
    { href: '/our-story', label: 'Our Story' },
    { href: '/journal', label: 'Journal' },
    { href: '/contact', label: 'Contact' },
  ],
  support: [
    { href: '/contact', label: 'FAQ' },
    { href: '/contact', label: 'Shipping' },
    { href: '/contact', label: 'Returns' },
    { href: '/contact', label: 'Privacy Policy' },
    { href: '/contact', label: 'Terms of Service' },
  ],
  social: [
    { href: 'https://instagram.com', label: 'Instagram', aria: 'Instagram' },
    { href: 'https://pinterest.com', label: 'Pinterest', aria: 'Pinterest' },
    { href: 'https://youtube.com', label: 'YouTube', aria: 'YouTube' },
  ],
};

export function Footer() {
  return (
    <footer className="bg-charcoal text-ivory py-16 md:py-24 px-6" role="contentinfo">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-4 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="font-serif text-3xl font-medium tracking-wide flex items-center gap-2" aria-label="SHOCHI CANDLES home">
              SHOCHI
              <span className="text-gold animate-flicker">✦</span>
            </Link>
            <p className="mt-4 text-beige/70 text-base max-w-xs leading-relaxed">
              Handcrafted luxury candles designed to turn ordinary spaces into extraordinary experiences.
            </p>
            {/* Social */}
            <div className="mt-8">
              <h3 className="font-medium tracking-[0.3em] uppercase text-[10px] text-beige/50 mb-4">Follow</h3>
              <ul className="flex gap-4">
                {footerLinks.social.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.aria}
                      className="text-beige/60 hover:text-gold transition-colors text-sm"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Explore Links */}
          <nav aria-label="Shop links">
            <h3 className="font-medium tracking-[0.3em] uppercase text-[10px] text-beige/50 mb-4">Explore</h3>
            <ul className="space-y-3">
              {footerLinks.shop.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-beige/70 hover:text-gold transition-colors text-sm">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Support Links */}
          <nav aria-label="Support links">
            <h3 className="font-medium tracking-[0.3em] uppercase text-[10px] text-beige/50 mb-4">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-beige/70 hover:text-gold transition-colors text-sm">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Newsletter mini */}
        <div className="border-t border-beige/10 pt-12 grid gap-6 md:grid-cols-2 items-center">
          <div>
            <p className="font-serif text-xl text-ivory/90">Stay in the glow.</p>
            <p className="text-sm text-beige/50 mt-1">Subscribe for exclusive offers and rituals.</p>
          </div>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex gap-2 max-w-sm md:ml-auto"
          >
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 bg-white/5 border border-beige/20 rounded-full px-5 py-3 text-sm text-ivory placeholder:text-beige/30 focus:outline-none focus:border-gold transition-colors"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-gold text-charcoal text-sm font-medium tracking-wider rounded-full hover:bg-champagne transition-colors whitespace-nowrap"
            >
              Join
            </button>
          </form>
        </div>

        <div className="mt-8 border-t border-beige/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-beige/40 text-xs tracking-wider">
          <p>© {new Date().getFullYear()} SHOCHI CANDLES. All rights reserved.</p>
          <p>Handcrafted with intention.</p>
        </div>
      </div>
    </footer>
  );
}