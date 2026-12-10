import { Capabilities } from '@/components/sections/home/capabilities';
import { CulturePlay } from '@/components/sections/home/culture-play';
import { FaqTeaser } from '@/components/sections/home/faq-teaser';
import { Hero } from '@/components/sections/home/hero';
import { LanguageBand } from '@/components/sections/home/language-band';
import { LiveCalls } from '@/components/sections/home/live-calls';
import { CtaSection } from '@/components/sections/shared/cta-section';
import { SITE } from '@/config/site';
import { appLd, organizationLd, websiteLd } from '@/lib/seo/json-ld';
import type { Metadata } from '@/lib/seo/metadata';

export const metadata: Metadata = {
  title: `${SITE.name}: chat and call in any language`,
  absoluteTitle: true,
  description: SITE.description,
  keywords: ['translation app', 'Yoruba translator', 'Igbo translator', 'Hausa translator', 'Pidgin', 'translated calls', 'live captions'],
  card: { eyebrow: 'Chat · Calls · Captions', heading: 'Talk to anyone.\nIn any language.', subheading: SITE.description },
  jsonLd: [organizationLd(), websiteLd(), appLd()],
  priority: 1,
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <LanguageBand />
      <Capabilities />
      <LiveCalls />
      <CulturePlay />
      <FaqTeaser />
      <CtaSection />
    </>
  );
}
