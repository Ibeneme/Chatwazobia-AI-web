import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

import { AyoPreview } from '@/components/showcases/ayo-preview';
import { MatchPreview } from '@/components/showcases/cowrie-match/match-preview';
import { DanfoPreview } from '@/components/showcases/danfo/danfo-preview';
import { PuzzlePreview } from '@/components/showcases/pattern-puzzle-preview';
import { WhotPreview } from '@/components/showcases/whot/whot-preview';
import { Container } from '@/components/ui/container';
import { LiveDot } from '@/components/ui/live-dot';
import { Section } from '@/components/ui/section';
import { GAMES, type GameId } from '@/data/games';
import { cn } from '@/lib/cn';
import { cardItem, SOFT_SPRING, staggerContainer } from '@/lib/motion';
import { trackPointer } from '@/lib/pointer';
import { LAYOUT, SPOTLIGHT, TYPE } from '@/lib/styles';

const PREVIEWS: Record<GameId, () => ReactNode> = {
  ayo: () => <AyoPreview />,
  'danfo-rush': () => <DanfoPreview />,
  whot: () => <WhotPreview />,
  'pattern-puzzles': () => <PuzzlePreview />,
  'market-match': () => <MatchPreview />,
};

const BADGE = 'absolute top-3.5 z-1 rounded-full border border-line bg-bg/90 px-2.5 py-1 font-mono text-white';

/** One card per game, each running a live, self-playing demo. */
export function GameCards() {
  return (
    <Section>
      <Container>
        <motion.div className={LAYOUT.grid3} variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.05 }}>
          {GAMES.map((game, idx) => (
            <motion.article
              key={game.id}
              id={game.id}
              variants={cardItem}
              whileHover={{ y: -6 }}
              transition={SOFT_SPRING}
              onPointerMove={trackPointer}
              className={cn(
                SPOTLIGHT,
                'flex scroll-mt-28 flex-col overflow-hidden rounded-[28px] border border-line bg-panel transition-colors duration-300 hover:border-signal/50',
              )}
            >
              <div className="relative z-1 flex min-h-[360px] items-center border-b border-line bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,#14d1631a,transparent_70%),var(--color-panel-2)] px-5 pt-14 pb-6">
                <span className={cn(BADGE, 'left-3.5 text-xs')}>{String(idx + 1).padStart(2, '0')}</span>
                <span className={cn(BADGE, 'right-3.5 inline-flex items-center gap-1.5 text-[11px]')}>
                  <LiveDot /> LIVE DEMO
                </span>
                {PREVIEWS[game.id]()}
              </div>
              <div className="relative z-1 p-[22px]">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <h2 className="m-0 text-[22px]">{game.title}</h2>
                  <span className="rounded-full bg-signal px-2.5 py-0.5 font-mono text-[11px] font-semibold text-black">FREE</span>
                </div>
                <p className={cn(TYPE.muted, 'm-0')}>{game.text}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
