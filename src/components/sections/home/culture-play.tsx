import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';

import { CowrieMatchShowcase } from '@/components/showcases/cowrie-match/cowrie-match-phone';
import { buttonVariants } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Kicker } from '@/components/ui/kicker';
import { Reveal } from '@/components/ui/reveal';
import { Section } from '@/components/ui/section';
import { EASE } from '@/lib/motion';
import { LAYOUT, TYPE } from '@/lib/styles';

/** "03 / Culture & Play": the self-playing Cowrie Match phone. */
export function CulturePlay() {
  return (
    <Section>
      <Container className={LAYOUT.split}>
        <motion.div
          className="lg:order-2"
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <CowrieMatchShowcase />
        </motion.div>

        <Reveal delay={0.1}>
          <Kicker>03 / Culture &amp; Play</Kicker>
          <h2 className={TYPE.h2}>Games from home.</h2>
          <p className={TYPE.lead}>
            Play Ayo with a friend online, race a danfo through Lagos traffic, shout “Last card!” in Whot, match cowries and kola nuts, or
            solve pattern puzzles that never end.
          </p>
          <Link to="/games" className={buttonVariants({ className: 'mt-5' })}>
            See the games
            <ArrowUpRight size={17} aria-hidden />
          </Link>
        </Reveal>
      </Container>
    </Section>
  );
}
