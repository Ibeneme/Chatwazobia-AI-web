import { CowrieMatchShowcase } from '@/components/showcases/cowrie-match/cowrie-match-phone';
import { Container } from '@/components/ui/container';
import { Kicker } from '@/components/ui/kicker';
import { Reveal } from '@/components/ui/reveal';
import { Section } from '@/components/ui/section';
import { LAYOUT, TYPE } from '@/lib/styles';

/** Full-size Cowrie Match phone with a short explainer. */
export function MarketMatchSpotlight() {
  return (
    <Section tone="subtle">
      <Container className={LAYOUT.split}>
        <Reveal className="lg:order-2">
          <CowrieMatchShowcase />
        </Reveal>
        <Reveal delay={0.1}>
          <Kicker>Market Match</Kicker>
          <h2 className={TYPE.h2}>Swap, match, combo.</h2>
          <p className={TYPE.lead}>Line up three cowries, kola nuts, chalk or leaves to clear them. Chains stack into combos.</p>
        </Reveal>
      </Container>
    </Section>
  );
}
