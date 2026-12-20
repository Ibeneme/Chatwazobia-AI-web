import { FaqCenter } from '@/components/sections/faq/faq-center';
import { CtaSection } from '@/components/sections/shared/cta-section';
import { FAQS } from '@/data/faqs';
import { faqLd } from '@/lib/seo/json-ld';
import type { Metadata } from '@/lib/seo/metadata';

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Answers about translation, reactions, calls, screen sharing, emergency contacts, TapConnect, games, Uncle Sabi and when the app launches.',
  card: { eyebrow: 'FAQ', heading: 'Questions, answered.' },
  jsonLd: [faqLd(FAQS)],
};

export default function FaqPage() {
  return (
    <>
      <FaqCenter />
      <CtaSection />
    </>
  );
}
