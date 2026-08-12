import { Metadata } from 'next';
import { getJournalPosts } from '@/lib/api/journal';

export const metadata: Metadata = {
  title: 'Journal | SHOCHI CANDLES',
  description: 'Stories about fragrance, rituals, and the art of slow living.',
};

export default async function JournalPage() {
  const posts = await getJournalPosts();

  return (
    <div className="min-h-screen bg-ivory">
      {/* Header */}
      <div className="relative pt-28 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg, #1A1A1A 0%, #3A2810 80%, #FFFFF0 100%)' }} />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 50% 60% at 50% 40%, rgba(201,168,76,0.2) 0%, transparent 70%)' }} />
        <div className="relative z-10 mx-auto max-w-7xl text-center">
          <p className="text-xs font-medium tracking-[0.4em] uppercase text-gold mb-4">Stories & Rituals</p>
          <h1 className="font-serif text-5xl md:text-7xl font-medium text-ivory leading-tight">
            THE <span className="text-gold">JOURNAL</span>
          </h1>
          <p className="mt-4 text-beige/80 text-lg max-w-md mx-auto">
            Fragrance, intention, and the art of slow living.
          </p>
        </div>
      </div>

      {/* Posts grid */}
      <div className="mx-auto max-w-7xl px-6 py-16">
        {posts.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-serif text-2xl text-charcoal">No posts yet.</p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <a key={post.slug} href={`/journal/${post.slug}`} className="group block">
                {/* Cover visual */}
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl mb-5 shadow-lg">
                  <div
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(160deg, #2A1808 0%, #1A1A1A 100%)',
                    }}
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: 'radial-gradient(ellipse 60% 60% at 50% 35%, rgba(201,168,76,0.3) 0%, transparent 70%)',
                    }}
                  />
                  {/* Candle visual */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex flex-col items-center">
                      <div className="relative mb-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div
                          className="animate-flame w-2 h-5 rounded-full"
                          style={{ background: 'radial-gradient(ellipse at 50% 80%, #FFFFFF 0%, #FFE066 35%, rgba(255,140,0,0.8) 70%, transparent 100%)' }}
                        />
                      </div>
                      <div className="w-px h-3 bg-charcoal/60" />
                      <div
                        className="w-12 h-28 rounded-sm shadow-lg"
                        style={{ background: 'linear-gradient(180deg, #FFFFF0 0%, #F5F0E1 60%, rgba(215,205,190,0.9) 100%)' }}
                      />
                    </div>
                  </div>
                  {/* Scale on hover */}
                  <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105 origin-center" />
                </div>
                <time className="text-[10px] font-medium tracking-[0.3em] uppercase text-gold block mb-2">
                  {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </time>
                <h2 className="font-serif text-xl font-medium text-charcoal mb-2 group-hover:text-gold transition-colors">
                  {post.title}
                </h2>
                <p className="text-charcoal/60 text-sm leading-relaxed line-clamp-2">{post.excerpt}</p>
                <div className="mt-3 flex items-center gap-1 text-xs font-medium tracking-wider text-charcoal group-hover:text-gold transition-colors">
                  Read More
                  <svg className="w-3 h-3 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}