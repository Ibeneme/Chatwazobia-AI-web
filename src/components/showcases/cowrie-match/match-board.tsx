import { AnimatePresence, motion } from 'framer-motion';
import { Pointer, Star } from 'lucide-react';

import { cn } from '@/lib/cn';
import { EASE, SPRING } from '@/lib/motion';

import { COLS, ROWS } from './engine';
import { TokenArt } from './token-art';
import type { MatchGame } from './use-match-game';

const cellCenter = (idx: number) => ({
  x: `${(((idx % COLS) + 0.5) / COLS) * 100}%`,
  y: `${((Math.floor(idx / COLS) + 0.5) / ROWS) * 100}%`,
});

export function MatchBoard({ game }: { game: MatchGame }) {
  const { board, selected, hint, matched, pop, banner } = game;
  const from = hint ? cellCenter(hint.from) : null;
  const to = hint ? cellCenter(hint.to) : null;

  return (
    <div className="relative overflow-hidden rounded-2xl border-2 border-[#b8682c] bg-[#15100c] p-1.5 shadow-[0_0_28px_-8px_#b8682c88]">
      {/* checker cells */}
      <div aria-hidden className="grid grid-cols-8 gap-0.5">
        {Array.from({ length: COLS * ROWS }, (_, idx) => (
          <span
            key={idx}
            className={cn(
              'aspect-square rounded-[5px]',
              (Math.floor(idx / COLS) + (idx % COLS)) % 2 === 0 ? 'bg-[#35281d]' : 'bg-[#1f1813]',
            )}
          />
        ))}
      </div>

      {/* tokens */}
      <div aria-hidden className="absolute inset-1.5 grid grid-cols-8 grid-rows-8 gap-0.5">
        <AnimatePresence mode="popLayout" initial={false}>
          {board.map((token, idx) => {
            const isSelected = selected?.includes(idx) ?? false;
            const isMatched = matched.has(idx);
            return (
              <motion.span
                key={token.id}
                layout
                className={cn(
                  'relative grid size-full place-items-center rounded-[5px] before:absolute before:inset-0 before:rounded-[5px] before:border-[1.5px] before:transition-colors before:duration-200',
                  isSelected ? 'before:animate-select before:border-white/85 before:bg-white/10' : 'before:border-transparent',
                )}
                initial={{ y: -48, opacity: 0, scale: 0.6 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ scale: 0, opacity: 0, rotate: 45, transition: { duration: 0.26, ease: EASE } }}
                transition={SPRING}
              >
                <span className={cn('relative block size-[80%]', isMatched && 'animate-match')}>
                  <TokenArt type={token.type} />
                </span>
                {isMatched && (
                  <span className="pointer-events-none absolute inset-0 animate-ring-out-fast rounded-full border-2 border-amber-200/80" />
                )}
              </motion.span>
            );
          })}
        </AnimatePresence>
      </div>

      {/* finger hint */}
      <div aria-hidden className="pointer-events-none absolute inset-1.5 z-3">
        <AnimatePresence>
          {hint && from && to && (
            <motion.span
              key={hint.id}
              className="absolute -mt-1 -ml-1.5 text-white drop-shadow-[0_3px_6px_rgba(0,0,0,0.8)]"
              initial={{ left: from.x, top: from.y, opacity: 0, scale: 0.7 }}
              animate={{
                left: [from.x, from.x, to.x],
                top: [from.y, from.y, to.y],
                opacity: [0, 1, 1],
                scale: [0.7, 1, 0.92],
              }}
              exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
              transition={{ duration: 0.7, times: [0, 0.4, 1], ease: EASE }}
            >
              <Pointer size={24} fill="#ffffff" stroke="#111111" strokeWidth={1.5} />
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* score pop */}
      <AnimatePresence>
        {pop && (
          <motion.span
            key={pop.id}
            className="pointer-events-none absolute top-[42%] left-1/2 z-4 -translate-x-1/2 rounded-full bg-amber-50 px-3 py-[5px] font-mono text-xs font-bold whitespace-nowrap text-stone-900 shadow-[0_6px_20px_-6px_#000]"
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: [0, 1, 1, 0], y: [10, -6, -18, -30], scale: [0.8, 1.06, 1, 1] }}
            transition={{ duration: 1.2, ease: EASE }}
          >
            {pop.text}
          </motion.span>
        )}
      </AnimatePresence>

      {/* level banner */}
      <AnimatePresence>
        {banner && (
          <motion.div
            className="absolute inset-0 z-5 grid place-items-center bg-stone-950/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="flex flex-col items-center gap-1 rounded-[18px] border border-white/18 bg-[#1c1917] px-[26px] py-[18px] text-center"
              initial={{ scale: 0.7, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={SPRING}
            >
              <span className="mb-1 inline-flex gap-1 text-amber-400">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="inline-flex"
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ ...SPRING, delay: 0.15 + i * 0.12 }}
                  >
                    <Star size={18} fill={banner === 'win' || i === 0 ? 'currentColor' : 'none'} />
                  </motion.span>
                ))}
              </span>
              <strong className="text-[17px] font-semibold">{banner === 'win' ? 'Level complete' : 'Out of moves'}</strong>
              <span className="text-xs text-muted">{banner === 'win' ? 'Target reached' : 'Starting a new round'}</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
