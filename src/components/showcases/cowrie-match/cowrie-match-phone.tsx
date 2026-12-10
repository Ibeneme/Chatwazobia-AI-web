import { AnimatePresence, motion } from 'framer-motion';
import { Play, RotateCcw } from 'lucide-react';

import { cn } from '@/lib/cn';
import { useLive } from '@/lib/hooks/use-live';
import { PHONE_FRAME } from '@/lib/styles';

import { MatchBoard } from './match-board';
import { MatchHud } from './match-hud';
import { useMatchGame } from './use-match-game';

export function CowrieMatchShowcase() {
  const { ref, inView, reduce } = useLive(0.3);
  const game = useMatchGame(inView && !reduce);

  return (
    <div
      ref={ref}
      className={cn(
        PHONE_FRAME,
        'w-[min(400px,100%)] gap-4 rounded-[40px] bg-[radial-gradient(ellipse_90%_40%_at_50%_0%,#ffffff0a,transparent_70%),#100d0b] px-4 pt-5 pb-5',
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Play size={18} fill="currentColor" className="rotate-180" aria-hidden />
          <div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.strong
                key={game.level}
                className="block text-[22px] leading-[1.1] font-semibold"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
              >
                Level {game.level}
              </motion.strong>
            </AnimatePresence>
            <span className="text-sm text-muted">Cowrie Match</span>
          </div>
        </div>
        <span className="grid size-11 place-items-center rounded-full bg-[#211d1a]">
          <RotateCcw size={17} aria-hidden />
        </span>
      </div>

      <MatchHud game={game} />
      <MatchBoard game={game} />
    </div>
  );
}

/** Compact board for the Games page card. */
