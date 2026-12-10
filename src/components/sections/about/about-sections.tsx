import { motion } from 'framer-motion';

import { Container } from '@/components/ui/container';
import { CountUp } from '@/components/ui/count-up';
import { Reveal } from '@/components/ui/reveal';
import { Section } from '@/components/ui/section';
import { SITE } from '@/config/site';
import { LANGUAGES } from '@/data/languages';
import { cn } from '@/lib/cn';
import { cardItem, staggerContainer } from '@/lib/motion';
import { trackPointer } from '@/lib/pointer';
import { SPOTLIGHT } from '@/lib/styles';

const STAT = 'rounded-[18px] border border-line bg-panel p-[22px]';
const STAT_NUMBER = 'mb-1.5 block text-[clamp(30px,4vw,42px)] font-semibold leading-[1.1] tracking-[-0.03em] tabular-nums';

/** Three counting numbers: languages in Nigeria, in Africa, and in the app. */
export function AboutStats() {
  const stats = [
    { value: <CountUp to={500} suffix="+" />, label: 'Languages spoken in Nigeria' },
    { value: <CountUp to={2000} prefix="~" />, label: 'Languages across Africa' },
    { value: <CountUp to={LANGUAGES.length} />, label: `Supported in ${SITE.name}` },
  ];
  return (
    <Section spacing="tight">
      <Container size="narrow">
        <motion.div
          className="grid grid-cols-1 gap-3 sm:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          {stats.map((stat) => (
            <motion.div key={stat.label} variants={cardItem} className={STAT}>
              <strong className={STAT_NUMBER}>{stat.value}</strong>
              <span className="text-sm text-muted">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}

/** The short story of the name and the mission. */
export function AboutStory() {
  return (
    <Section spacing="flush">
      <Reveal>
        <Container size="narrow">
          <div
            onPointerMove={trackPointer}
            className={cn(
              SPOTLIGHT,
              'rounded-3xl border border-line bg-panel p-[clamp(28px,4vw,48px)] *:relative *:z-1 [&_p]:mb-[18px] [&_p]:text-[17px] [&_p]:leading-[1.75] [&_p]:text-ink [&_p:last-child]:mb-0',
            )}
          >
            <p>
              {SITE.name} is a messaging and calling app with translation at its core. “Wazobia” joins the Yoruba, Hausa and Igbo words for
              “come”.
            </p>
            <p>
              We started with the languages of home and now support {LANGUAGES.length}. Chat, call, ask Aunty Sabi, make pictures or play
              Ayo, all in your own language.
            </p>
            <p>
              Say hello at{' '}
              <a
                href={`mailto:${SITE.email}`}
                className="font-medium text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
              >
                {SITE.email}
              </a>
              .
            </p>
          </div>
        </Container>
      </Reveal>
    </Section>
  );
}
