import { AnimatedNumber } from '@/components/ui/animated-number';
import { LiveDot } from '@/components/ui/live-dot';
import { useLive } from '@/lib/hooks/use-live';

import { MatchBoard } from './match-board';
import { useMatchGame } from './use-match-game';

export function MatchPreview() {
  const { ref, inView, reduce } = useLive(0.4);
  const game = useMatchGame(inView && !reduce);

  return (
    <div ref={ref} className="flex w-full flex-col gap-2.5">
      <div className="flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-1.5 text-muted">
          <LiveDot /> Level {game.level}
        </span>
        <span className="font-mono tabular-nums">
          <AnimatedNumber value={game.score} /> <span className="text-muted">· {game.moves} moves</span>
        </span>
      </div>
      <MatchBoard game={game} />
    </div>
  );
}
