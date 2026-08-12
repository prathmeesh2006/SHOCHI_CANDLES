import { CinematicHero } from '@/components/hero/CinematicHero';
import { BrandIntro } from '@/components/brand/BrandIntro';
import { MoodSelector } from '@/components/brand/MoodSelector';
import { SignatureCollection } from '@/components/collection/SignatureCollection';
import { Candle3DShowcase } from '@/components/three/Candle3DShowcase';
import { CraftedStory } from '@/components/story/CraftedStory';
import { IngredientsQuality } from '@/components/quality/IngredientsQuality';
import { CinematicVideo } from '@/components/video/CinematicVideo';
import { TestimonialCarousel } from '@/components/testimonial/TestimonialCarousel';
import { JournalGrid } from '@/components/journal/JournalGrid';
import { NewsletterForm } from '@/components/newsletter/NewsletterForm';
import { getJournalPosts } from '@/lib/api/journal';

export default async function HomePage() {
  const posts = await getJournalPosts();

  return (
    <>
      <CinematicHero />
      <BrandIntro />
      <MoodSelector />
      <SignatureCollection />
      <Candle3DShowcase />
      <CraftedStory />
      <IngredientsQuality />
      <CinematicVideo />
      <TestimonialCarousel />
      <JournalGrid posts={posts} />
      <NewsletterForm />
    </>
  );
}