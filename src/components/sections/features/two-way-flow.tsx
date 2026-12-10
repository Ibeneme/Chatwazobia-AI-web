import { LiveChatShowcase } from '@/components/showcases/live-chat-phone';
import { Container } from '@/components/ui/container';
import { Kicker } from '@/components/ui/kicker';
import { Reveal } from '@/components/ui/reveal';
import { Section } from '@/components/ui/section';
import { Tilt } from '@/components/ui/tilt';
import { LAYOUT, TYPE } from '@/lib/styles';

/** The chat phone with a short explainer: both people use their own language. */
export function TwoWayFlow() {
  return (
    <Section tone="subtle">
      <Container className={LAYOUT.split}>
        <Reveal>
          <Tilt>
            <LiveChatShowcase />
          </Tilt>
        </Reveal>
        <Reveal delay={0.1}>
          <Kicker>Two-Way Flow</Kicker>
          <h2 className={TYPE.h2}>Both sides, their own language.</h2>
          <p className={TYPE.lead}>Pick your language once. Every message, voice note and caption arrives in it.</p>
        </Reveal>
      </Container>
    </Section>
  );
}
