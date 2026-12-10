import { FaqList } from '@/components/blocks/faq-list';
import { SectionHead } from '@/components/blocks/section-head';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { FAQS } from '@/data/faqs';

/** "04 / FAQ": the first four questions. */
export function FaqTeaser() {
  return (
    <Section tone="subtle">
      <Container size="narrow">
        <SectionHead kicker="04 / FAQ" title="Questions" link={{ to: '/faq', label: 'All questions' }} />
        <FaqList items={FAQS.slice(0, 4)} />
      </Container>
    </Section>
  );
}
