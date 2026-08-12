'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { useAnalytics } from '@/providers/AnalyticsProvider';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils/cn';

const schema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

type FormData = z.infer<typeof schema>;

export function NewsletterForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const { track } = useAnalytics();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setStatus('submitting');
    try {
      await new Promise((r) => setTimeout(r, 1000));
      track({ name: 'newsletter_signup', payload: { email: data.email } });
      setStatus('success');
      reset();
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <section className="relative py-24 md:py-40 px-6 overflow-hidden" aria-labelledby="newsletter-heading">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(160deg, #1A1A1A 0%, #2A1808 60%, #1A1A1A 100%)' }}
        aria-hidden="true"
      />
      {/* Glow */}
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 50% 70% at 50% 50%, rgba(201,168,76,0.3) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      {/* CSS Candle Flame */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/4 pointer-events-none" aria-hidden="true">
        <div className="relative flex flex-col items-center">
          <div
            className="animate-flame w-4 h-10 rounded-full"
            style={{ background: 'radial-gradient(ellipse at 50% 80%, #FFFFFF 0%, #FFE066 35%, rgba(255,140,0,0.8) 70%, transparent 100%)' }}
          />
          <div className="absolute inset-0 blur-2xl" style={{ background: 'rgba(201,168,76,0.5)' }} />
        </div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full animate-float"
            style={{
              background: `rgba(201,168,76,${0.15 + (i % 4) * 0.1})`,
              left: `${15 + (i * 9.5) % 70}%`,
              top: `${20 + (i * 7.3) % 60}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + (i % 3)}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-xl text-center">
        <motion.p
          className="text-xs font-medium tracking-[0.4em] uppercase text-gold mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Join the Community
        </motion.p>
        <motion.h2
          id="newsletter-heading"
          className="font-serif text-4xl md:text-6xl font-medium tracking-tight text-ivory"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          STAY IN THE <br /><span className="text-gold">GLOW.</span>
        </motion.h2>

        <motion.p
          className="mt-6 text-beige/70 text-lg leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          New collections, exclusive rituals, and early access — delivered to your inbox.
        </motion.p>

        <motion.div
          className="mt-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="py-6 px-8 bg-gold/10 border border-gold/30 rounded-2xl text-gold font-serif text-xl"
              >
                ✨ You&apos;re in. Welcome to the glow.
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col sm:flex-row gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="relative flex-1">
                  <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                  <input
                    {...register('email')}
                    id="newsletter-email"
                    type="email"
                    placeholder="your@email.com"
                    className={cn(
                      'w-full px-6 py-4 bg-white/8 backdrop-blur-sm border rounded-full text-ivory placeholder-beige/40 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition-all text-sm',
                      errors.email ? 'border-red-400' : 'border-beige/20 hover:border-beige/40'
                    )}
                    aria-invalid={errors.email ? 'true' : 'false'}
                    disabled={status === 'submitting'}
                  />
                  {errors.email && (
                    <p className="absolute -bottom-6 left-6 text-xs text-red-400 mt-1">
                      {errors.email.message}
                    </p>
                  )}
                </div>
                <Button
                  type="submit"
                  size="lg"
                  variant="primary"
                  loading={status === 'submitting'}
                  className="rounded-full bg-gold text-charcoal hover:bg-champagne whitespace-nowrap text-sm tracking-wider"
                >
                  JOIN SHOCHI
                </Button>
              </motion.form>
            )}
          </AnimatePresence>
          {status === 'error' && (
            <p className="mt-3 text-sm text-red-400">Something went wrong. Please try again.</p>
          )}
        </motion.div>
      </div>
    </section>
  );
}