import { CalendarClock, Captions } from 'lucide-react';

import { LiveCallShowcase } from '@/components/showcases/live-call-panel';
import { Container } from '@/components/ui/container';
import { Kicker } from '@/components/ui/kicker';
import { Reveal } from '@/components/ui/reveal';
import { Section } from '@/components/ui/section';
import { LAYOUT, TYPE } from '@/lib/styles';

const PILL =
  'inline-flex items-center gap-2 rounded-full border border-line bg-bg px-3.5 py-2 text-sm transition-[border-color,translate] duration-300 ease-spring hover:-translate-y-0.5 hover:border-line-strong';

/** "02 / Live Calls": the live caption call panel. */
export function LiveCalls() {
  return (
    <Section tone="dark">
      <Container className={LAYOUT.split}>
        <Reveal x={-32} y={0}>
          <LiveCallShowcase />
        </Reveal>

        <Reveal x={32} y={0} delay={0.1}>
          <Kicker>02 / Live Calls</Kicker>
          <h2 className={TYPE.h2}>Calls that translate.</h2>
          <p className={TYPE.lead}>Turn on captions and read what they say in your language, live. Or schedule the call for later.</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <span className={PILL}>
              <Captions size={15} aria-hidden /> Live translated captions
            </span>
            <span className={PILL}>
              <CalendarClock size={15} aria-hidden /> Smart reminders
            </span>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
