import { Metadata } from 'next';
import { getJournalPost, getJournalPosts } from '@/lib/api/journal';
import { notFound } from 'next/navigation';
import Link from 'next/link';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getJournalPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const post = await getJournalPost(resolvedParams.slug);
  if (!post) return { title: 'Post Not Found' };
  return {
    title: `${post.title} | SHOCHI CANDLES`,
    description: post.excerpt,
  };
}

export default async function JournalPostPage({ params }: Props) {
  const resolvedParams = await params;
  const post = await getJournalPost(resolvedParams.slug);
  if (!post) notFound();

  return (
    <div className="min-h-screen bg-ivory">
      {/* Cover image / hero */}
      <div className="relative h-[60vh] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(160deg, #1A1A1A 0%, #2A1808 100%)' }}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 60% 70% at 50% 50%, rgba(201,168,76,0.25) 0%, transparent 70%)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ivory via-transparent to-transparent" />

        {/* Candle visual */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex flex-col items-center">
            <div className="relative mb-0.5">
              <div
                className="animate-flame w-4 h-9 rounded-full"
                style={{ background: 'radial-gradient(ellipse at 50% 80%, #FFFFFF 0%, #FFE066 35%, rgba(255,140,0,0.8) 70%, transparent 100%)' }}
              />
              <div className="absolute inset-0 blur-xl rounded-full animate-glow" style={{ background: 'rgba(201,168,76,0.6)' }} />
            </div>
            <div className="w-px h-5 bg-charcoal/60" />
            <div className="w-20 h-48 rounded-sm shadow-lg" style={{ background: 'linear-gradient(180deg, #FFFFF0 0%, #F5F0E1 60%, rgba(215,205,190,0.9) 100%)' }} />
          </div>
        </div>

        {/* Header content */}
        <div className="absolute bottom-12 left-0 right-0 px-6">
          <div className="mx-auto max-w-3xl">
            <Link
              href="/journal"
              className="inline-flex items-center gap-2 text-sm font-medium text-beige/80 hover:text-gold transition-colors mb-4"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Journal
            </Link>
          </div>
        </div>
      </div>

      {/* Article content */}
      <article className="px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <header className="mb-12">
            <time className="text-[10px] font-medium tracking-[0.4em] uppercase text-gold block mb-4">
              {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </time>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-charcoal mb-6 leading-tight">
              {post.title}
            </h1>
            <p className="text-xl text-charcoal/70 leading-relaxed border-l-2 border-gold pl-6">
              {post.excerpt}
            </p>
          </header>

          {/* Render raw MDX as simple text paragraphs */}
          <div className="prose-shochi">
            {post.content.split('\n\n').map((paragraph, i) => {
              const trimmed = paragraph.trim();
              if (!trimmed) return null;
              // Render headings
              if (trimmed.startsWith('## ')) {
                return <h2 key={i} className="font-serif text-2xl font-medium text-charcoal mt-10 mb-4">{trimmed.replace('## ', '')}</h2>;
              }
              if (trimmed.startsWith('# ')) {
                return <h1 key={i} className="font-serif text-3xl font-medium text-charcoal mt-10 mb-4">{trimmed.replace('# ', '')}</h1>;
              }
              // Render blockquotes
              if (trimmed.startsWith('> ')) {
                return (
                  <blockquote key={i} className="border-l-2 border-gold pl-6 my-8">
                    <p className="font-serif text-xl text-charcoal/80 italic">{trimmed.replace('> ', '')}</p>
                  </blockquote>
                );
              }
              // Render bullet lists
              if (trimmed.startsWith('- ')) {
                const items = trimmed.split('\n').filter(l => l.startsWith('- '));
                return (
                  <ul key={i} className="my-6 space-y-2 list-none">
                    {items.map((item, j) => (
                      <li key={j} className="flex items-start gap-3 text-charcoal/70 leading-relaxed">
                        <span className="text-gold mt-1.5 flex-shrink-0">✦</span>
                        <span dangerouslySetInnerHTML={{ __html: item.replace('- ', '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                      </li>
                    ))}
                  </ul>
                );
              }
              // Regular paragraph
              if (!trimmed.startsWith('---') && !trimmed.startsWith('slug:') && !trimmed.startsWith('title:') && !trimmed.startsWith('date:') && !trimmed.startsWith('excerpt:') && !trimmed.startsWith('coverImage:')) {
                return <p key={i} className="text-charcoal/70 leading-[1.9] text-lg mb-6">{trimmed}</p>;
              }
              return null;
            })}
          </div>

          {/* Footer */}
          <div className="mt-16 pt-8 border-t border-beige/30 flex items-center justify-between flex-wrap gap-4">
            <Link
              href="/journal"
              className="inline-flex items-center gap-2 text-sm font-medium tracking-wider text-charcoal hover:text-gold transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              All Articles
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-6 py-3 bg-charcoal text-ivory text-sm font-medium tracking-wider rounded-full hover:bg-charcoal/80 transition-colors"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}