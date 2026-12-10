import { FeatureTabs } from '@/components/blocks/feature-tabs';
import { SectionHead } from '@/components/blocks/section-head';
import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/ui/reveal';
import { Section } from '@/components/ui/section';

/** "01 / Capabilities": the first six features as auto-playing tabs. */
export function Capabilities() {
  return (
    <Section>
      <Container>
        <SectionHead kicker="01 / Capabilities" title="Everything in one app." link={{ to: '/features', label: 'Explore all features' }} />
        <Reveal delay={0.1}>
          <FeatureTabs limit={6} />
        </Reveal>
      </Container>
    </Section>
  );
}
