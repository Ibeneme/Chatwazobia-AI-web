import { PageHead } from '@/components/blocks/page-head';
import { AboutStats, AboutStory } from '@/components/sections/about/about-sections';
import { CtaSection } from '@/components/sections/shared/cta-section';
import type { Metadata } from '@/lib/seo/metadata';

export const metadata: Metadata = {
  title: 'About',
  description: 'ChatWazobia AI helps people talk across languages, starting with the languages of Nigeria and Africa.',
  card: { eyebrow: 'About', heading: 'No language should stop a conversation.' },
};

export default function AboutPage() {
  return (
    <>
      <PageHead
        narrow
        kicker="Our Story"
        title="About"
        lead="Nigeria alone speaks over 500 languages. Africa speaks around 2,000. We think none of them should stop a conversation."
      />
      <AboutStats />
      <AboutStory />
      <CtaSection />
    </>
  );
}
