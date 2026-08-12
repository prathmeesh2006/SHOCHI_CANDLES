'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const faqs = [
  { q: 'How long do SHOCHI candles burn?', a: 'Our candles burn for 55–70 hours depending on the size and fragrance. Trim the wick to 1/4 inch before each burn for best results.' },
  { q: 'Are SHOCHI candles vegan and cruelty-free?', a: 'Yes. All SHOCHI candles use 100% natural soy wax, lead-free cotton wicks, and are never tested on animals.' },
  { q: 'Do you ship internationally?', a: 'Currently we ship within the UK and USA. International shipping is coming soon.' },
  { q: 'Can I return a product?', a: 'We accept returns within 30 days for unopened products. Please contact us at hello@shochi.com.' },
  { q: 'How should I care for my candle?', a: 'Burn for at least 2 hours on first use, trim the wick before each burn, and keep away from drafts.' },
];

export default function ContactPage() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    await new Promise(r => setTimeout(r, 1200));
    setFormState('success');
  };

  return (
    <div className="min-h-screen bg-ivory">
      {/* Hero */}
      <div className="relative pt-28 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg, #1A1A1A 0%, #2A1808 80%, #FFFFF0 100%)' }} />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 50% 60% at 50% 40%, rgba(201,168,76,0.2) 0%, transparent 70%)' }} />
        <div className="relative z-10 mx-auto max-w-7xl text-center">
          <p className="text-xs font-medium tracking-[0.4em] uppercase text-gold mb-4">Get in Touch</p>
          <h1 className="font-serif text-5xl md:text-7xl font-medium text-ivory leading-tight">
            SAY <span className="text-gold">HELLO</span>
          </h1>
          <p className="mt-4 text-beige/80 text-lg max-w-md mx-auto">
            We&apos;d love to hear from you. Let&apos;s light a conversation.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-16 lg:grid-cols-2">
        {/* Contact form */}
        <div>
          <h2 className="font-serif text-3xl font-medium text-charcoal mb-8">Send a Message</h2>
          {formState === 'success' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-8 bg-gold/10 border border-gold/30 rounded-2xl text-center"
            >
              <p className="font-serif text-2xl text-charcoal mb-2">✨ Message received</p>
              <p className="text-charcoal/60">We&apos;ll get back to you within 24 hours.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium tracking-[0.2em] uppercase text-beige mb-2">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={e => setForm({...form, name: e.target.value})}
                  required
                  placeholder="Your name"
                  className="w-full px-5 py-4 bg-cream/50 border border-beige/40 rounded-xl text-charcoal placeholder:text-beige/50 focus:outline-none focus:border-gold transition-colors"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium tracking-[0.2em] uppercase text-beige mb-2">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={e => setForm({...form, email: e.target.value})}
                  required
                  placeholder="your@email.com"
                  className="w-full px-5 py-4 bg-cream/50 border border-beige/40 rounded-xl text-charcoal placeholder:text-beige/50 focus:outline-none focus:border-gold transition-colors"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium tracking-[0.2em] uppercase text-beige mb-2">Message</label>
                <textarea
                  id="contact-message"
                  value={form.message}
                  onChange={e => setForm({...form, message: e.target.value})}
                  required
                  placeholder="Tell us about yourself or ask anything..."
                  rows={6}
                  className="w-full px-5 py-4 bg-cream/50 border border-beige/40 rounded-xl text-charcoal placeholder:text-beige/50 focus:outline-none focus:border-gold transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={formState === 'submitting'}
                className="w-full py-4 bg-charcoal text-ivory text-sm font-medium tracking-[0.2em] rounded-full hover:bg-charcoal/80 transition-colors disabled:opacity-60"
              >
                {formState === 'submitting' ? 'SENDING...' : 'SEND MESSAGE'}
              </button>
            </form>
          )}

          {/* Direct contacts */}
          <div className="mt-12 space-y-4">
            <a href="mailto:hello@shochi.com" className="flex items-center gap-3 text-charcoal hover:text-gold transition-colors">
              <span className="w-8 h-8 rounded-full bg-cream flex items-center justify-center">✉</span>
              <span className="text-sm">hello@shochi.com</span>
            </a>
            <div className="flex gap-6">
              {['Instagram', 'Pinterest', 'YouTube'].map(social => (
                <a key={social} href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                  className="text-sm text-beige hover:text-gold transition-colors">
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div>
          <h2 className="font-serif text-3xl font-medium text-charcoal mb-8">Frequently Asked</h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="border border-beige/30 rounded-xl overflow-hidden"
              >
                <button
                  className="w-full text-left px-6 py-4 flex items-center justify-between gap-4 hover:bg-cream/30 transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}
                >
                  <span className="font-medium text-charcoal text-sm">{faq.q}</span>
                  <span className={`text-gold transition-transform duration-300 flex-shrink-0 ${openFaq === i ? 'rotate-45' : ''}`}>✦</span>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: openFaq === i ? 'auto' : 0, opacity: openFaq === i ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-4 text-sm text-charcoal/60 leading-relaxed">{faq.a}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}