import { AnimatePresence, motion } from 'framer-motion';
import { CircleHelp, Mail, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';

import { FaqList } from '@/components/blocks/faq-list';
import { CONTAINER } from '@/components/ui/container';
import { KICKER } from '@/components/ui/kicker';
import { WipeText } from '@/components/ui/motion-extras';
import { SITE } from '@/config/site';
import { FAQ_TOPICS, FAQS, type FaqTopic } from '@/data/faqs';
import { cn } from '@/lib/cn';
import { useLive } from '@/lib/hooks/use-live';
import { useLoop } from '@/lib/hooks/use-loop';
import { fadeUp, SPRING, staggerContainer } from '@/lib/motion';
import { TYPE } from '@/lib/styles';

/* The FAQ page: a search box and topic chips on the left (sticky on wide screens) with a small
   Uncle Sabi card that answers by itself, and the questions on the right. */

const SABI_LINES = ['How do I add an emergency contact?', 'Settings → Safety → Emergency contacts, then tap Add. You can keep up to five.'];

function SabiCard() {
  const { ref, active, reduce } = useLive(0.4);
  const [step, setStep] = useState(reduce ? 2 : 0);
  useLoop(active, async (wait) => {
    setStep(0);
    await wait(700);
    setStep(1);
    await wait(1300);
    setStep(2);
    await wait(3600);
  });
  return (
    <div ref={ref} className="mt-6 rounded-[24px] border border-line bg-panel p-4">
      <div className="mb-3 flex items-center gap-2.5">
        <img src="/images/app/uncle-sabi.png" alt="" className="size-9 rounded-full" />
        <span className="leading-tight">
          <span className="block text-[14px] font-semibold">Uncle Sabi</span>
          <span className="block text-[12px] text-muted">Answers inside the app, in your language</span>
        </span>
      </div>
      <div className="flex min-h-[116px] flex-col gap-2">
        <AnimatePresence>
          {step >= 1 && (
            <motion.span key="q" className="max-w-[85%] self-end rounded-[16px] rounded-br-md bg-white px-3 py-2 text-[13px] font-medium text-black" initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={SPRING}>
              {SABI_LINES[0]}
            </motion.span>
          )}
          {step >= 2 && (
            <motion.span key="a" className="max-w-[90%] self-start rounded-[16px] rounded-bl-md bg-panel-3 px-3 py-2 text-[13px] leading-snug" initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={SPRING}>
              {SABI_LINES[1]}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function FaqCenter() {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState<FaqTopic | 'all'>('all');

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQS.filter((faq) => (topic === 'all' || faq.topic === topic) && (!q || faq.q.toLowerCase().includes(q) || faq.a.toLowerCase().includes(q)));
  }, [query, topic]);

  return (
    <section className={cn(CONTAINER.wide, 'relative grid grid-cols-1 gap-10 pt-[clamp(56px,7vw,100px)] pb-[clamp(60px,8vw,110px)] lg:grid-cols-[0.8fr_1.2fr]')}>
      <div aria-hidden className="pointer-events-none absolute -inset-x-[10%] -top-10 -z-1 h-[420px] bg-[radial-gradient(ellipse_40%_60%_at_15%_10%,#14d16320,transparent_70%)]" />
      <motion.div className="lg:sticky lg:top-[110px] lg:self-start" variants={staggerContainer} initial="hidden" animate="visible">
        <motion.span variants={fadeUp} className={KICKER}>
          <CircleHelp size={14} aria-hidden /> Support
        </motion.span>
        <h1 className={cn(TYPE.h1, 'mt-1')}>
          <WipeText text="Questions, answered." delay={0.1} />
        </h1>
        <motion.p variants={fadeUp} className={TYPE.lead}>
          Everything about chats, calls, safety, games and AI. Can’t find it? Ask Uncle Sabi in the app or email us.
        </motion.p>
        <motion.div variants={fadeUp}>
          <label className="mt-6 flex items-center gap-2.5 rounded-full border border-line bg-panel py-3 pr-3 pl-[18px] text-muted transition-colors focus-within:border-white/60 focus-within:text-white">
            <Search size={18} aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search questions"
              aria-label="Search questions"
              className="w-full border-none bg-transparent text-white outline-none placeholder:text-neutral-500 [&::-webkit-search-cancel-button]:hidden"
            />
            {query ? (
              <button type="button" aria-label="Clear search" onClick={() => setQuery('')} className="grid size-[26px] shrink-0 cursor-pointer place-items-center rounded-full bg-panel-3 text-white">
                <X size={14} aria-hidden />
              </button>
            ) : null}
          </label>
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
            {FAQ_TOPICS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={topic === item.id}
                onClick={() => setTopic(item.id)}
                className={cn('relative cursor-pointer rounded-full border px-3.5 py-2 text-[13px] font-semibold transition-colors duration-300', topic === item.id ? 'border-white text-black' : 'border-line bg-panel text-white hover:border-line-strong')}
              >
                {topic === item.id ? <motion.span layoutId="faq-topic" className="absolute inset-0 rounded-full bg-white" transition={SPRING} /> : null}
                <span className="relative">{item.label}</span>
              </button>
            ))}
          </div>
          <SabiCard />
          <a href={`mailto:${SITE.email}`} className="mt-4 inline-flex items-center gap-2 text-sm text-muted no-underline transition-colors hover:text-white">
            <Mail size={15} aria-hidden /> {SITE.email}
          </a>
        </motion.div>
      </motion.div>

      <div>
        <AnimatePresence mode="wait">
          {items.length ? (
            <motion.div key={`${topic}-${query}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
              <FaqList items={items} />
            </motion.div>
          ) : (
            <motion.div key="none" className="flex flex-col items-center gap-2 rounded-[20px] border border-dashed border-line-strong px-5 py-14 text-center text-muted" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Search size={22} aria-hidden />
              <strong className="text-lg font-semibold text-white">No question matches “{query.trim()}”</strong>
              <span>Try another word, or pick All.</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
