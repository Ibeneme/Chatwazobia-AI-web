import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

import { LiveDot } from '@/components/ui/live-dot';
import { LIVE_PAIRS } from '@/data/languages';
import { cn } from '@/lib/cn';
import { EASE, SOFT_SPRING } from '@/lib/motion';
import { TYPE } from '@/lib/styles';

/** Pill that cycles through sample translations. */
export function LivePairTicker() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((prev) => (prev + 1) % LIVE_PAIRS.length), 3200);
    return () => clearInterval(id);
  }, []);

  const current = LIVE_PAIRS[index] ?? LIVE_PAIRS[0]!;

  return (
    <motion.div
      layout
      transition={SOFT_SPRING}
      aria-live="polite"
      className="mb-[22px] inline-flex min-h-9 items-center gap-2.5 overflow-hidden rounded-full border border-line bg-panel/80 py-[7px] pr-4 pl-3.5 text-[13px] backdrop-blur-md"
    >
      <LiveDot />
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={current.sample}
          className="inline-flex flex-wrap items-center gap-2"
          initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          <span className={cn(TYPE.mono, 'text-muted')}>
            {current.from} → {current.to}
          </span>
          <span aria-hidden className="text-line-strong">
            /
          </span>
          <span>{current.sample}</span>
        </motion.span>
      </AnimatePresence>
    </motion.div>
  );
}
