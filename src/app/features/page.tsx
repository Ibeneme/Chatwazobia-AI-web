import { PageHead } from '@/components/blocks/page-head';
import { FeatureCatalog } from '@/components/sections/features/feature-catalog';
import { TwoWayFlow } from '@/components/sections/features/two-way-flow';
import { CtaSection } from '@/components/sections/shared/cta-section';
import type { Metadata } from '@/lib/seo/metadata';

export const metadata: Metadata = {
  title: 'Features',
  description: 'Translated chats, voice notes and calls, live captions, scheduled calls, Aunty Sabi AI, an image studio and games.',
  card: { eyebrow: 'Features', heading: 'Everything you need to talk across languages.' },
};

export default function FeaturesPage() {
  return (
    <>
      <PageHead kicker="Platform" title="Features" lead="Everything you need to talk across languages." />
      <FeatureCatalog />
      <TwoWayFlow />
      <CtaSection />
    </>
  );
}
