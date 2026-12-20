import { motion } from 'framer-motion';
import { Gamepad2, Languages, MonitorUp, Phone, Radar, ShieldAlert, Sparkles, type LucideIcon } from 'lucide-react';

import { LivePairTicker } from '@/components/blocks/live-pair-ticker';
import { StoreButtons } from '@/components/blocks/store-buttons';
import { Waitlist } from '@/components/blocks/waitlist';
import { HomePhone } from '@/components/showcases/app/home-phone';
import { CONTAINER } from '@/components/ui/container';
import { GreetingMorph } from '@/components/ui/greeting-morph';
import { SplitWords } from '@/components/ui/split-words';
import { cn } from '@/lib/cn';
import { EASE, fadeUp } from '@/lib/motion';
import { TYPE } from '@/lib/styles';

/* Home hero, centred: greeting, headline and buttons on top, then the app's home screen in the
   middle with the features floating around it on cards that link to their demo below. */

interface Floater {
  icon: LucideIcon;
  title: string;
  text: string;
  href: string;
  side: 'left' | 'right';
  top: string;
}

const FLOATERS: Floater[] = [
  { icon: Languages, title: 'Igbo → English', text: 'Every message translated', href: '#chats', side: 'left', top: '6%' },
  { icon: Phone, title: 'Live captions', text: 'Calls that translate', href: '#calls', side: 'left', top: '38%' },
  { icon: ShieldAlert, title: 'Emergency contacts', text: 'One tap to call', href: '#emergency', side: 'left', top: '70%' },
  { icon: MonitorUp, title: 'Screen sharing', text: 'They allow it first', href: '#group-calls', side: 'right', top: '6%' },
  { icon: Radar, title: 'TapConnect', text: 'Swap details nearby', href: '#tapconnect', side: 'right', top: '38%' },
  { icon: Sparkles, title: 'Studio', text: 'Pictures from a sentence', href: '#studio', side: 'right', top: '70%' },
];

function FloatCard({ item, index }: { item: Floater; index: number }) {
  const Icon = item.icon;
  const left = item.side === 'left';
  return (
    <motion.a
      href={item.href}
      className={cn(
        'group/float absolute z-10 hidden w-[230px] items-center gap-3 text-left rounded-[20px] border border-line bg-[#141414e6] p-3 no-underline backdrop-blur-md transition-colors hover:border-signal/60 lg:flex',
        left ? 'right-[calc(50%+190px)]' : 'left-[calc(50%+190px)]',
      )}
      style={{ top: item.top }}
      initial={{ opacity: 0, x: left ? 40 : -40, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1, y: [0, index % 2 ? 8 : -8, 0] }}
      transition={{
        opacity: { delay: 0.9 + index * 0.1, duration: 0.5 },
        x: { delay: 0.9 + index * 0.1, duration: 0.7, ease: EASE },
        scale: { delay: 0.9 + index * 0.1, duration: 0.7, ease: EASE },
        y: { duration: 5 + index * 0.4, repeat: Infinity, ease: 'easeInOut' },
      }}
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-signal text-black transition-transform duration-300 group-hover/float:scale-110">
        <Icon size={18} />
      </span>
      <span className="leading-tight">
        <span className="block text-[14px] font-semibold text-white">{item.title}</span>
        <span className="block text-[12.5px] text-muted">{item.text}</span>
      </span>
    </motion.a>
  );
}

function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-1">
      <span className="absolute top-[38%] left-1/2 size-[900px] -translate-x-1/2 animate-breathe rounded-full bg-[radial-gradient(circle,#14d16326,transparent_60%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_60%_55%_at_50%_30%,#000_20%,transparent_75%)] [background-size:56px_56px]" />
    </div>
  );
}

/** Home hero: centred headline, store buttons, and the app's home screen among its features. */
export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-8 pb-[clamp(40px,5vw,72px)] sm:pt-[clamp(40px,5vw,72px)]">
      <HeroBackdrop />

      <div className={cn(CONTAINER.wide, 'flex flex-col items-center text-center')}>
        <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0}>
          <LivePairTicker />
        </motion.div>

        <motion.p className="mb-3 text-[clamp(18px,2vw,22px)]" variants={fadeUp} initial="hidden" animate="visible" custom={0.05}>
          <GreetingMorph />
        </motion.p>

        <h1 aria-label="Talk to anyone. In any language." className="mb-[22px] text-[clamp(46px,7vw,96px)] leading-[0.95] tracking-[-0.045em]">
          <span className="block">
            <SplitWords text="Talk to anyone." delay={0.1} />
          </span>
          <span className="block text-signal">
            <SplitWords text="In any language." delay={0.32} />
          </span>
        </h1>

        <motion.p className={cn(TYPE.lead, 'mx-auto')} variants={fadeUp} initial="hidden" animate="visible" custom={0.55}>
          Chats, calls, group calls and screen sharing, translated as you go. Plus emergency contacts, TapConnect, Studio, Uncle Sabi and games.{' '}
          <strong>300+ languages and dialects</strong>, from Yoruba to Zulu.
        </motion.p>

        <motion.div className="mt-[26px] flex flex-col items-center gap-2" variants={fadeUp} initial="hidden" animate="visible" custom={0.68}>
          <StoreButtons align="center" />
          <Waitlist align="center" />
        </motion.div>

        <motion.div
          className="relative mt-12 w-full"
          initial={{ opacity: 0, y: 60, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.35, ease: EASE }}
        >
          {FLOATERS.map((item, index) => (
            <FloatCard key={item.title} item={item} index={index} />
          ))}
          <HomePhone />
          <div className="mt-6 flex flex-wrap justify-center gap-2 lg:hidden">
            {FLOATERS.map((item) => (
              <a key={item.title} href={item.href} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-panel px-3 py-1.5 text-[12.5px] font-medium text-white no-underline">
                <item.icon size={13} className="text-signal" /> {item.title}
              </a>
            ))}
            <a href="#games" className="inline-flex items-center gap-1.5 rounded-full border border-line bg-panel px-3 py-1.5 text-[12.5px] font-medium text-white no-underline">
              <Gamepad2 size={13} className="text-signal" /> Games
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
