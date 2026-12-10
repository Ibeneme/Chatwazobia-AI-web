import { FeatureTabs } from '@/components/blocks/feature-tabs';
import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/ui/reveal';
import { Section } from '@/components/ui/section';

/** Every feature as auto-playing tabs. */
export function FeatureCatalog() {
  return (
    <Section>
      <Container>
        <Reveal>
          <FeatureTabs />
        </Reveal>
      </Container>
    </Section>
  );
}
