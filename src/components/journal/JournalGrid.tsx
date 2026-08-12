'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { JournalPost } from '@/types';

interface JournalGridProps {
  posts: JournalPost[];
}

export function JournalGrid({ posts }: JournalGridProps) {
  return (
    <section className="py-24 md:py-40 px-6" aria-labelledby="journal-heading">
      <div className="mx-auto max-w-7xl">
        <header className="flex items-end justify-between mb-16">
          <div>
            <h2 id="journal-heading" className="font-serif text-4xl md:text-6xl font-medium tracking-tight text-charcoal">
              THE <br /><span className="text-gold">JOURNAL</span>
            </h2>
          </div>
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-sm font-medium tracking-wider text-charcoal hover:text-gold transition-colors"
          >
            View All
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </header>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {posts.map((post, i) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <Link href={`/journal/${post.slug}`} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl mb-4">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
                    sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 23vw"
                  />
                </div>
                <time className="text-xs font-medium tracking-widest uppercase text-gold block mb-2">{new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</time>
                <h3 className="font-serif text-lg font-medium text-charcoal mb-2 group-hover:text-gold transition-colors">{post.title}</h3>
                <p className="text-cream/90 text-sm leading-relaxed line-clamp-2">{post.excerpt}</p>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}