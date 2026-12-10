import { AnimatePresence, motion } from 'framer-motion';
import { useRef, useState } from 'react';

import { cn } from '@/lib/cn';
import { useLive } from '@/lib/hooks/use-live';
import { useLoop } from '@/lib/hooks/use-loop';
import { SPRING } from '@/lib/motion';

const EMPTY_SET: ReadonlySet<number> = new Set();

/* ---------------------------- AYO (sowing) ------------------------------- */
const AYO_START = 4;
const AYO_SEED_POS = [
  [41, 41],
  [27, 31],
  [55, 29],
  [58, 52],
  [31, 56],
  [44, 18],
  [18, 45],
  [66, 38],
  [46, 64],
  [25, 20],
  [62, 66],
  [28, 70],
];

function ayoCaptures(board: number[], last: number, player: 0 | 1): number[] {
  const onOpponentSide = (i: number) => (player === 0 ? i >= 6 : i < 6);
  const caps: number[] = [];
  let j = last;
  while (onOpponentSide(j) && (board[j] === 2 || board[j] === 3)) {
    caps.push(j);
    j = (j - 1 + 12) % 12;
  }
  return caps;
}

function ayoSimulate(board: number[], from: number, player: 0 | 1) {
  const next = board.slice();
  let seeds = next[from] ?? 0;
  next[from] = 0;
  let i = from;
  while (seeds > 0) {
    i = (i + 1) % 12;
    if (i === from) continue;
    next[i] = (next[i] ?? 0) + 1;
    seeds -= 1;
  }
  return ayoCaptures(next, i, player).reduce((sum, c) => sum + (next[c] ?? 0), 0);
}

function AyoPit({ count, picked, landing, captured }: { count: number; picked: boolean; landing: boolean; captured: boolean }) {
  return (
    <div
      className={cn(
        'relative aspect-square rounded-full bg-[radial-gradient(circle_at_50%_35%,#1a110a,#3b2716_72%)] shadow-[inset_0_3px_7px_#000c] ring-2 transition-[box-shadow,scale] duration-300',
        picked ? 'scale-105 ring-white' : captured ? 'ring-amber-300' : landing ? 'ring-signal/80' : 'ring-transparent',
      )}
    >
      <AnimatePresence>
        {Array.from({ length: Math.min(count, AYO_SEED_POS.length) }, (_, k) => {
          const [x, y] = AYO_SEED_POS[k] ?? [40, 40];
          return (
            <motion.span
              key={k}
              className="absolute size-[20%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#fef3c7,#d6b77a_60%,#7c5a2e)] shadow-[0_1px_1px_#0008]"
              style={{ left: `${x}%`, top: `${y}%` }}
              initial={{ scale: 0, y: -10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0, opacity: 0, transition: { duration: 0.2 } }}
              transition={SPRING}
            />
          );
        })}
      </AnimatePresence>
      <span className="absolute -right-1 -bottom-1 grid size-[18px] place-items-center rounded-full bg-[#1a120b] font-mono text-[9px] text-amber-100 ring-1 ring-white/15">
        {count}
      </span>
    </div>
  );
}

export function AyoPreview() {
  const { ref, inView, reduce } = useLive(0.4);

  const [pits, setPits] = useState<number[]>(() => Array<number>(12).fill(AYO_START));
  const pitsRef = useRef(pits);
  const turnRef = useRef<0 | 1>(0);
  const [turn, setTurn] = useState<0 | 1>(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [landing, setLanding] = useState<number | null>(null);
  const [captured, setCaptured] = useState<ReadonlySet<number>>(EMPTY_SET);
  const [inHand, setInHand] = useState(0);
  const [scores, setScores] = useState<[number, number]>([0, 0]);

  useLoop(inView && !reduce, async (wait) => {
    await wait(700);
    let board = pitsRef.current.slice();
    const commit = () => {
      pitsRef.current = board.slice();
      setPits(board.slice());
    };
    const player = turnRef.current;
    const own = player === 0 ? [0, 1, 2, 3, 4, 5] : [6, 7, 8, 9, 10, 11];
    const options = own.filter((i) => (board[i] ?? 0) > 0);
    const total = board.reduce((a, b) => a + b, 0);

    if (options.length === 0 || total < 10) {
      board = Array<number>(12).fill(AYO_START);
      commit();
      setScores([0, 0]);
      turnRef.current = 0;
      setTurn(0);
      await wait(1000);
      return;
    }

    // Prefer a capturing move, otherwise any legal pit.
    const caps = options.map((i) => ayoSimulate(board, i, player));
    const best = Math.max(...caps);
    const pool = options.filter((_, k) => caps[k] === best);
    const pick = pool[Math.floor(Math.random() * pool.length)] ?? options[0]!;

    setPicked(pick);
    await wait(500);
    let seeds = board[pick] ?? 0;
    board[pick] = 0;
    setInHand(seeds);
    commit();
    await wait(320);

    let i = pick;
    while (seeds > 0) {
      i = (i + 1) % 12;
      if (i === pick) continue;
      board[i] = (board[i] ?? 0) + 1;
      seeds -= 1;
      setInHand(seeds);
      setLanding(i);
      commit();
      await wait(260);
    }
    setPicked(null);

    const won = ayoCaptures(board, i, player);
    if (won.length > 0) {
      setCaptured(new Set(won));
      await wait(550);
      const gained = won.reduce((sum, c) => sum + (board[c] ?? 0), 0);
      won.forEach((c) => {
        board[c] = 0;
      });
      commit();
      setCaptured(EMPTY_SET);
      setScores(([a, b]) => (player === 0 ? [a + gained, b] : [a, b + gained]));
      await wait(450);
    }
    setLanding(null);

    turnRef.current = player === 0 ? 1 : 0;
    setTurn(turnRef.current);
    await wait(550);
  });

  const top = [11, 10, 9, 8, 7, 6];
  const bottom = [0, 1, 2, 3, 4, 5];
  const pit = (idx: number) => (
    <AyoPit key={idx} count={pits[idx] ?? 0} picked={picked === idx} landing={landing === idx} captured={captured.has(idx)} />
  );

  return (
    <div ref={ref} className="flex w-full flex-col gap-3">
      <div className="flex items-center justify-between text-xs">
        <span
          className={cn(
            'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 transition-colors duration-300',
            turn === 1 ? 'bg-white text-black' : 'text-muted',
          )}
        >
          Ada · {scores[1]}
        </span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={inHand > 0 ? 'sow' : turn}
            className="font-mono text-[11px] text-muted"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
          >
            {inHand > 0 ? `Sowing · ${inHand} left` : turn === 0 ? 'Your turn' : 'Ada’s turn'}
          </motion.span>
        </AnimatePresence>
        <span
          className={cn(
            'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 transition-colors duration-300',
            turn === 0 ? 'bg-white text-black' : 'text-muted',
          )}
        >
          You · {scores[0]}
        </span>
      </div>
      <div className="rounded-[26px] bg-linear-to-b from-[#9a6431] to-[#5f3b1b] p-3 shadow-[inset_0_2px_0_#ffffff26,0_20px_40px_-20px_#000]">
        <div className="grid grid-cols-6 gap-2">{top.map(pit)}</div>
        <div className="my-2 h-px bg-black/25" />
        <div className="grid grid-cols-6 gap-2">{bottom.map(pit)}</div>
      </div>
    </div>
  );
}
