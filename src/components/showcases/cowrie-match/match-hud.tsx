import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

import { AnimatedNumber } from '@/components/ui/animated-number';
import { cn } from '@/lib/cn';
import { EASE, SPRING } from '@/lib/motion';

import { STAR_MARKS, TARGET } from './engine';
import type { MatchGame } from './use-match-game';

export function MatchHud({ game }: { game: MatchGame }) {
  const progress = Math.min(1, game.score / TARGET);
  return (
    <div className="grid grid-cols-[1fr_2.3fr] gap-3">
      <div className="flex flex-col items-center justify-center rounded-[20px] border border-white/10 bg-[#1a1613] py-3">
        <motion.strong
          key={game.moves}
          className="block text-[32px] leading-none font-semibold tabular-nums"
          initial={{ scale: 1.3, opacity: 0.4 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={SPRING}
        >
          {game.moves}
        </motion.strong>
        <span className="mt-1.5 text-[13px] text-muted">Moves</span>
      </div>
      <div className="rounded-[20px] border border-white/10 bg-[#1a1613] px-4 py-3">
        <div className="mb-3 flex items-center justify-between">
          <strong className="text-lg font-semibold tabular-nums">
            <AnimatedNumber value={game.score} />
          </strong>
          <span aria-hidden className="inline-flex gap-1">
            {STAR_MARKS.map((mark) => {
              const on = progress >= mark;
              return (
                <motion.span
                  key={mark}
                  className={cn('inline-flex transition-colors duration-300', on ? 'text-amber-400' : 'text-neutral-400')}
                  animate={on ? { scale: [1, 1.5, 1], rotate: [0, 20, 0] } : { scale: 1 }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <Star size={15} fill={on ? 'currentColor' : 'none'} />
                </motion.span>
              );
            })}
          </span>
        </div>
        <div className="relative mb-2 h-2 rounded-full bg-[#2a2420]">
          <motion.div
            className="relative h-full overflow-hidden rounded-full bg-linear-to-r from-amber-500 to-amber-200 after:absolute after:inset-0 after:animate-sheen after:bg-linear-to-r after:from-transparent after:via-white/70 after:to-transparent"
            animate={{ width: `${progress * 100}%` }}
            transition={{ duration: 0.7, ease: EASE }}
          />
          {STAR_MARKS.map((mark) => (
            <span
              key={mark}
              className={cn(
                'absolute -top-[3px] h-3.5 w-0.5 -translate-x-1/2 rounded-full transition-colors duration-300',
                progress >= mark ? 'bg-amber-300' : 'bg-white',
              )}
              style={{ left: `calc(${mark * 100}% - ${mark === 1 ? 1 : 0}px)` }}
            />
          ))}
        </div>
        <span className="text-[13px] text-muted">Target {TARGET.toLocaleString()}</span>
      </div>
    </div>
  );
}

/** Full phone mockup, matching the in-app Cowrie Match screen. */
