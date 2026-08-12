import { Metadata } from 'next';
import { CraftedStory } from '@/components/story/CraftedStory';
import { IngredientsQuality } from '@/components/quality/IngredientsQuality';

export const metadata: Metadata = {
  title: 'Our Story | SHOCHI CANDLES',
  description: 'Discover the story behind SHOCHI Candles — handcrafted with intention.',
};

export default function OurStoryPage() {
  return (
    <div className="min-h-screen bg-ivory">
      {/* Hero */}
      <div className="relative pt-28 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg, #1A1A1A 0%, #3A2810 60%, #FFFFF0 100%)' }} />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 50% 60% at 50% 40%, rgba(201,168,76,0.25) 0%, transparent 70%)' }} />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <p className="text-xs font-medium tracking-[0.4em] uppercase text-gold mb-4">The SHOCHI Story</p>
          <h1 className="font-serif text-5xl md:text-7xl font-medium text-ivory leading-tight">
            BORN FROM<br /><span className="text-gold">PASSION.</span>
          </h1>
          <p className="mt-6 text-beige/80 text-xl leading-relaxed max-w-2xl mx-auto">
            Every SHOCHI candle begins with a single question: what feeling do we want to create?
            From there, a journey of scent, craft, and intention unfolds.
          </p>
        </div>
      </div>

      {/* Story sections */}
      <CraftedStory />
      <IngredientsQuality />

      {/* Values */}
      <section className="py-24 px-6 bg-charcoal">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-serif text-4xl md:text-5xl font-medium text-ivory text-center mb-16">
            Our <span className="text-gold">Values</span>
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: '🌿',
                title: 'Sustainability',
                desc: 'We use 100% natural soy wax, lead-free cotton wicks, and recyclable glass containers. Every choice is made with the planet in mind.',
              },
              {
                icon: '🤲',
                title: 'Craftsmanship',
                desc: 'Each candle is hand-poured in small batches by our team of artisans. We believe in quality over quantity, always.',
              },
              {
                icon: '✨',
                title: 'Intentionality',
                desc: 'Our fragrances are crafted to create specific emotional experiences. We believe scent is one of the most powerful mood tools available.',
              },
            ].map((val) => (
              <div key={val.title} className="text-center p-8 rounded-2xl border border-beige/10 hover:border-gold/30 transition-colors">
                <p className="text-4xl mb-4">{val.icon}</p>
                <h3 className="font-serif text-xl font-medium text-ivory mb-3">{val.title}</h3>
                <p className="text-beige/60 text-sm leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}