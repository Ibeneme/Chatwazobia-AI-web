import { PageHead } from '@/components/blocks/page-head';
import { FeatureCatalog } from '@/components/sections/features/feature-catalog';
import { TwoWayFlow } from '@/components/sections/features/two-way-flow';
import { CtaSection } from '@/components/sections/shared/cta-section';
import { FeatureTour } from '@/components/sections/tour/feature-tour';
import type { Metadata } from '@/lib/seo/metadata';

export const metadata: Metadata = {
  title: 'Features',
  description: 'Translated chats and reactions, calls with captions, group calls and screen sharing, emergency contacts, TapConnect, Studio, Uncle Sabi and games.',
  card: { eyebrow: 'Features', heading: 'Everything you need to talk across languages.' },
};

export default function FeaturesPage() {
  return (
    <>
      <PageHead kicker="Platform" title="Features" lead="Everything you need to talk across languages." />
      <FeatureTour />
      <FeatureCatalog />
      <TwoWayFlow />
      <CtaSection />
    </>
  );
}
