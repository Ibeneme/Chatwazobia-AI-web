import { FaqList } from '@/components/blocks/faq-list';
import { PageHead } from '@/components/blocks/page-head';
import { CtaSection } from '@/components/sections/shared/cta-section';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { FAQS } from '@/data/faqs';
import { faqLd } from '@/lib/seo/json-ld';
import type { Metadata } from '@/lib/seo/metadata';

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Answers about translation, calls, captions, privacy, games and when the app launches.',
  card: { eyebrow: 'FAQ', heading: 'Questions, answered.' },
  jsonLd: [faqLd(FAQS)],
};

export default function FaqPage() {
  return (
    <>
      <PageHead narrow kicker="Support" title="FAQ" lead="Answers to common questions about ChatWazobia AI." />
      <Section spacing="tight">
        <Container size="narrow">
          <FaqList items={FAQS} />
        </Container>
      </Section>
      <CtaSection />
    </>
  );
}
