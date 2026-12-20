import { motion } from 'framer-motion';
import { Languages, ShieldAlert } from 'lucide-react';

import { LivePairTicker } from '@/components/blocks/live-pair-ticker';
import { StoreButtons } from '@/components/blocks/store-buttons';
import { Waitlist } from '@/components/blocks/waitlist';
import { HomePhone } from '@/components/showcases/app/home-phone';
import { CONTAINER } from '@/components/ui/container';
import { CountUp } from '@/components/ui/count-up';
import { GreetingMorph } from '@/components/ui/greeting-morph';
import { SplitWords } from '@/components/ui/split-words';
import { Tilt } from '@/components/ui/tilt';
import { LANGUAGES } from '@/data/languages';
import { cn } from '@/lib/cn';
import { EASE, fadeUp } from '@/lib/motion';
import { TYPE } from '@/lib/styles';

const FLOAT_BADGE =
  'pointer-events-none absolute z-2 hidden items-center gap-2 whitespace-nowrap rounded-full border border-line-strong bg-panel/85 px-[15px] py-[9px] text-[12.5px] font-medium backdrop-blur-md sm:inline-flex [&_svg]:text-signal';

const METRICS =
  'mt-[34px] grid grid-cols-3 gap-2.5 border-t border-line pt-[22px] sm:gap-4 [&>div]:relative [&>div]:pl-3.5 [&>div]:before:absolute [&>div]:before:top-1.5 [&>div]:before:bottom-1.5 [&>div]:before:left-0 [&>div]:before:w-px [&>div]:before:bg-linear-to-b [&>div]:before:from-white/40 [&>div]:before:to-transparent [&_strong]:block [&_strong]:text-lg [&_strong]:font-semibold [&_strong]:tracking-[-0.02em] [&_strong]:tabular-nums sm:[&_strong]:text-[22px] [&_div>span]:text-[13px] [&_div>span]:text-muted';

function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-1">
      <span className="absolute -top-[260px] -right-[120px] size-[640px] animate-drift-a rounded-full bg-[radial-gradient(circle,#ffffff17,transparent_65%)] will-change-transform" />
      <span className="absolute -bottom-[260px] -left-[160px] size-[520px] animate-drift-b rounded-full bg-[radial-gradient(circle,#ffffff0f,transparent_65%)] will-change-transform" />
      <span className="absolute top-[30%] right-[30%] size-[360px] animate-drift-c rounded-full bg-[radial-gradient(circle,#14d1631f,transparent_65%)] will-change-transform" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_70%_65%_at_65%_40%,#000_20%,transparent_75%)] [background-size:56px_56px]" />
    </div>
  );
}

function HeroStage() {
  return (
    <motion.div
      className="relative py-6"
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1, delay: 0.2, ease: EASE }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-[4%] inset-y-[8%] animate-breathe rounded-full bg-[radial-gradient(circle,#14d16333,transparent_62%)]"
      />
      <Tilt>
        <HomePhone />
      </Tilt>
      <motion.div
        aria-hidden
        className={cn(FLOAT_BADGE, 'top-[16%] left-[2%] lg:-left-[4%]')}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
        transition={{
          opacity: { delay: 1, duration: 0.6 },
          x: { delay: 1, duration: 0.6, ease: EASE },
          y: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
        }}
      >
        <Languages size={14} />
        Igbo → English
      </motion.div>
      <motion.div
        aria-hidden
        className={cn(FLOAT_BADGE, 'right-[2%] bottom-[14%] lg:-right-[4%]')}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1.2, duration: 0.6 },
          x: { delay: 1.2, duration: 0.6, ease: EASE },
          y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
        }}
      >
        <ShieldAlert size={14} />
        Emergency contacts · one tap
      </motion.div>
    </motion.div>
  );
}

/** Home hero: live ticker, headline, store buttons, metrics and the animated chat phone. */
export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-9 pb-[clamp(52px,6vw,84px)] sm:pt-[clamp(48px,6vw,84px)]">
      <HeroBackdrop />

      <div className={cn(CONTAINER.wide, 'grid grid-cols-1 items-center gap-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-[clamp(32px,5vw,64px)]')}>
        <div>
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0}>
            <LivePairTicker />
          </motion.div>

          <motion.p className="mb-3 text-[clamp(18px,2vw,22px)]" variants={fadeUp} initial="hidden" animate="visible" custom={0.05}>
            <GreetingMorph />
          </motion.p>

          <h1
            aria-label="Talk to anyone. In any language."
            className="mb-[22px] text-[clamp(44px,5.6vw,76px)] leading-none tracking-[-0.04em]"
          >
            <span className="block">
              <SplitWords text="Talk to anyone." delay={0.1} />
            </span>
            <span className="block text-[#7a7a7a]">
              <SplitWords text="In any language." delay={0.32} />
            </span>
          </h1>

          <motion.p className={TYPE.lead} variants={fadeUp} initial="hidden" animate="visible" custom={0.55}>
            Chats, calls, group calls and screen sharing, translated as you go. Plus emergency contacts, TapConnect, Studio, Uncle Sabi and games. <strong>300+ languages and dialects</strong>, from Yoruba to Zulu.
          </motion.p>

          <motion.div className="mt-[26px] flex flex-col gap-2" variants={fadeUp} initial="hidden" animate="visible" custom={0.68}>
            <StoreButtons />
            <Waitlist />
          </motion.div>

          <motion.div className={METRICS} variants={fadeUp} initial="hidden" animate="visible" custom={0.8}>
            <div>
              <strong>
                <CountUp to={LANGUAGES.length} suffix="+" />
              </strong>
              <span>Languages</span>
            </div>
            <div>
              <strong>Real-time</strong>
              <span>Voice &amp; Chat</span>
            </div>
            <div>
              <strong>100% Free</strong>
              <span>Built-in Games</span>
            </div>
          </motion.div>
        </div>

        <HeroStage />
      </div>
    </section>
  );
}
