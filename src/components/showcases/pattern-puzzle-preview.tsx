import { AnimatePresence, motion } from 'framer-motion';
import { useRef, useState, type CSSProperties } from 'react';

import { LiveDot } from '@/components/ui/live-dot';
import { useLive } from '@/lib/hooks/use-live';
import { useLoop } from '@/lib/hooks/use-loop';
import { EASE, SPRING } from '@/lib/motion';

/* ------------------------- PATTERN PUZZLE (3×3) -------------------------- */
const BLANK = 8;
const SOLVED_TILES = [0, 1, 2, 3, 4, 5, 6, 7, BLANK];
const PROVERBS = [
  'Until the lion learns to write, every story will glorify the hunter.',
  'If you want to go fast, go alone. If you want to go far, go together.',
];

const KENTE: CSSProperties = {
  backgroundImage: [
    'radial-gradient(circle at 50% 50%, #fef3c7 0 8%, #111 8% 11%, #dc2626 11% 17%, #111 17% 20%, transparent 20%)',
    'repeating-linear-gradient(90deg, transparent 0 13px, rgba(0,0,0,.55) 13px 16px)',
    'repeating-linear-gradient(0deg, transparent 0 22px, rgba(255,255,255,.18) 22px 24px)',
    'linear-gradient(90deg, rgba(0,0,0,.28) 0 33.33%, transparent 33.33% 66.66%, rgba(255,255,255,.14) 66.66%)',
    'linear-gradient(0deg, #15803d 0 33.33%, #f59e0b 33.33% 66.66%, #b91c1c 66.66%)',
  ].join(','),
  backgroundSize: '300% 300%',
};

const puzzleNeighbours = (i: number) => {
  const r = Math.floor(i / 3);
  const c = i % 3;
  const out: number[] = [];
  if (r > 0) out.push(i - 3);
  if (r < 2) out.push(i + 3);
  if (c > 0) out.push(i - 1);
  if (c < 2) out.push(i + 1);
  return out;
};

export function PuzzlePreview() {
  const { ref, inView, reduce } = useLive(0.4);
  const [tiles, setTiles] = useState<number[]>(SOLVED_TILES);
  const tilesRef = useRef(tiles);
  const [moves, setMoves] = useState(0);
  const [phase, setPhase] = useState<'shuffle' | 'solve' | 'done'>('done');
  const [proverbIdx, setProverbIdx] = useState(0);
  const [showProverb, setShowProverb] = useState(false);

  useLoop(inView && !reduce, async (wait) => {
    const t = tilesRef.current.slice();
    const commit = () => {
      tilesRef.current = t.slice();
      setTiles(t.slice());
    };
    const slide = (a: number, b: number) => {
      const tmp = t[a]!;
      t[a] = t[b]!;
      t[b] = tmp;
    };

    setShowProverb(false);
    setPhase('shuffle');
    setMoves(0);
    await wait(500);

    const history: number[] = [];
    let prev = -1;
    for (let k = 0; k < 10; k += 1) {
      const blank = t.indexOf(BLANK);
      const options = puzzleNeighbours(blank).filter((n) => n !== prev);
      const next = options[Math.floor(Math.random() * options.length)]!;
      slide(blank, next);
      history.push(blank);
      prev = blank;
      commit();
      await wait(120);
    }

    setPhase('solve');
    await wait(700);
    for (let k = history.length - 1; k >= 0; k -= 1) {
      slide(t.indexOf(BLANK), history[k]!);
      setMoves(history.length - k);
      commit();
      await wait(430);
    }

    setPhase('done');
    setProverbIdx((p) => (p + 1) % PROVERBS.length);
    await wait(350);
    setShowProverb(true);
    await wait(2800);
  });

  return (
    <div ref={ref} className="flex w-full flex-col gap-3">
      <div className="flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-1.5 text-muted">
          <LiveDot />
          {phase === 'shuffle' ? 'Shuffling…' : phase === 'solve' ? 'Solving' : 'Solved'}
        </span>
        <span className="font-mono text-muted tabular-nums">Moves {moves}</span>
      </div>
      <div className="relative mx-auto aspect-square w-[86%] rounded-2xl bg-[#1a1410] p-1.5 ring-1 ring-white/10">
        <div className="grid size-full grid-cols-3 grid-rows-3 gap-1">
          {tiles.map((id) =>
            id === BLANK ? (
              <motion.span key="blank" layout transition={SPRING} className="rounded-lg bg-black/40" />
            ) : (
              <motion.span
                key={id}
                layout
                transition={SPRING}
                className="rounded-lg shadow-[inset_0_0_0_1px_#0006,0_2px_6px_-2px_#000]"
                style={{
                  ...KENTE,
                  backgroundPosition: `${(id % 3) * 50}% ${Math.floor(id / 3) * 50}%`,
                }}
              />
            ),
          )}
        </div>
        <AnimatePresence>
          {showProverb && (
            <motion.div
              className="absolute inset-0 grid place-items-center rounded-2xl bg-black/55 p-5 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.p
                className="m-0 text-center text-sm leading-snug font-medium text-white"
                initial={{ y: 10, opacity: 0, filter: 'blur(4px)' }}
                animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                “{PROVERBS[proverbIdx]}”
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
