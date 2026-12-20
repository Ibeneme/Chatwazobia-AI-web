import { motion } from 'framer-motion';
import { Gamepad2, Languages, MonitorUp, Phone, Radar, ShieldAlert, Sparkles, type LucideIcon } from 'lucide-react';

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

const STATS = [
  { value: '300+', label: 'Languages and dialects' },
  { value: '6', label: 'Faces in a group call grid' },
  { value: '5', label: 'Emergency contacts, one tap' },
  { value: '8', label: 'Free games' },
];

function FloatCard({ item, index }: { item: Floater; index: number }) {
  const Icon = item.icon;
  const left = item.side === 'left';
  return (
    <motion.a
      href={item.href}
      className={cn(
        'group/float absolute z-10 hidden w-[220px] items-center gap-3 rounded-2xl border border-line bg-[#0d0d0de6] p-2.5 text-left no-underline backdrop-blur-md transition-[border-color,translate] duration-300 hover:-translate-y-0.5 hover:border-line-strong lg:flex',
        left ? 'right-[calc(50%+190px)]' : 'left-[calc(50%+190px)]',
      )}
      style={{ top: item.top }}
      initial={{ opacity: 0, x: left ? 40 : -40, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{
        opacity: { delay: 0.9 + index * 0.1, duration: 0.5 },
        x: { delay: 0.9 + index * 0.1, duration: 0.7, ease: EASE },
        scale: { delay: 0.9 + index * 0.1, duration: 0.7, ease: EASE },
      }}
    >
      <span className="relative grid size-9 shrink-0 place-items-center rounded-xl border border-line bg-white/[0.04] text-white">
        <Icon size={16} />
        <span className="absolute -top-0.5 -right-0.5 size-2 rounded-full border-2 border-[#0d0d0d] bg-signal" />
      </span>
      <span className="leading-tight">
        <span className="block text-[13.5px] font-medium text-white">{item.title}</span>
        <span className="block text-[12px] text-muted">{item.text}</span>
      </span>
    </motion.a>
  );
}

function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-1">
      <span className="absolute top-[52%] left-1/2 size-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#14d1631a,transparent_62%)]" />
      <span className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/15 to-transparent" />
    </div>
  );
}

/** Home hero: centred headline, store buttons, and the app's home screen among its features. */
export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-8 pb-[clamp(40px,5vw,72px)] sm:pt-[clamp(40px,5vw,72px)]">
      <HeroBackdrop />

      <div className={cn(CONTAINER.wide, 'flex flex-col items-center text-center')}>
        <motion.p
          className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.03] py-1.5 pr-4 pl-1.5 text-[14px]"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
        >
          <span className="rounded-full bg-white px-2.5 py-0.5 text-[11.5px] font-semibold text-black">New</span>
          <GreetingMorph />
        </motion.p>

        <h1 aria-label="Talk to anyone. In any language." className="mb-6 text-[clamp(44px,7vw,92px)] leading-[0.98] font-semibold tracking-[-0.05em]">
          <span className="block">
            <SplitWords text="Talk to anyone." delay={0.1} />
          </span>
          <span className="block text-[#8C8C8C]">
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

        <motion.dl
          className="mt-16 grid w-full max-w-[920px] grid-cols-2 overflow-hidden rounded-2xl border border-line sm:grid-cols-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          {STATS.map((stat, index) => (
            <div key={stat.label} className={cn('flex flex-col gap-1 bg-[#070707] px-5 py-5 text-left', index > 0 && 'border-line sm:border-l', index % 2 === 1 && 'border-l', index > 1 && 'border-t sm:border-t-0')}>
              <dt className="order-2 text-[13px] text-muted">{stat.label}</dt>
              <dd className="order-1 m-0 text-[28px] font-semibold tracking-[-0.03em] tabular-nums">{stat.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
