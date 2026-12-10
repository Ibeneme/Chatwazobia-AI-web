import { AnimatePresence, motion } from 'framer-motion';
import { useRef, useState } from 'react';

import { LiveDot } from '@/components/ui/live-dot';
import { cn } from '@/lib/cn';
import { useLive } from '@/lib/hooks/use-live';
import { useLoop } from '@/lib/hooks/use-loop';
import { SPRING } from '@/lib/motion';

/*
 * Whot: you vs Ada. Match the shape or number on the pile, or play a Whot (20) and call a shape.
 * 1 = Hold on (play again), 2 = Pick two, 14 = General market. Plays itself, shouts included.
 */

type Shape = 'circle' | 'triangle' | 'cross' | 'square' | 'star' | 'whot';
type Card = { id: number; shape: Shape; n: number };
type Player = 0 | 1; // 0 = you (bottom), 1 = Ada (top)

const SHAPES: Exclude<Shape, 'whot'>[] = ['circle', 'triangle', 'cross', 'square', 'star'];
const NUMBERS = [1, 2, 3, 4, 5, 7, 8, 10, 11, 12, 13, 14];
const HAND = 5;
const NAMES = ['You', 'Ada'] as const;

let cardSeq = 0;
function freshDeck(): Card[] {
  const deck: Card[] = [];
  for (const shape of SHAPES) for (const n of NUMBERS) deck.push({ id: ++cardSeq, shape, n });
  for (let i = 0; i < 4; i += 1) deck.push({ id: ++cardSeq, shape: 'whot', n: 20 });
  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j]!, deck[i]!];
  }
  return deck;
}

function ShapeGlyph({ shape, className }: { shape: Shape; className?: string }) {
  const fill = 'currentColor';
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      {shape === 'circle' && <circle cx="12" cy="12" r="9" fill={fill} />}
      {shape === 'triangle' && <path d="M12 3l10 18H2z" fill={fill} />}
      {shape === 'cross' && <path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7z" fill={fill} />}
      {shape === 'square' && <rect x="3.5" y="3.5" width="17" height="17" fill={fill} />}
      {shape === 'star' && <path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z" fill={fill} />}
      {shape === 'whot' && (
        <text x="12" y="16" textAnchor="middle" fontSize="9" fontWeight="800" fill={fill} fontFamily="Lufga, sans-serif">
          WHOT
        </text>
      )}
    </svg>
  );
}

const CARD = 'relative h-[68px] w-[48px] shrink-0 rounded-lg shadow-[0_4px_10px_-4px_#000]';

function CardFace({ card }: { card: Card }) {
  return (
    <div className={cn(CARD, 'border border-[#e7d8c4] bg-[#fff7ed] text-[#8b1d1d]')}>
      <span className="absolute top-1 left-1.5 font-mono text-[10px] leading-none font-bold">{card.n}</span>
      <ShapeGlyph shape={card.shape} className="absolute inset-0 m-auto size-[60%]" />
      <span className="absolute right-1.5 bottom-1 rotate-180 font-mono text-[10px] leading-none font-bold">{card.n}</span>
    </div>
  );
}

function CardBack() {
  return (
    <div
      className={cn(
        CARD,
        'grid place-items-center border border-[#5b1414] bg-[repeating-linear-gradient(45deg,#8b1d1d_0_6px,#7a1818_6px_12px)] text-[9px] font-extrabold tracking-wider text-[#fde2c4]',
      )}
    >
      WHOT
    </div>
  );
}

const canPlay = (card: Card, top: Card, need: Shape | null) =>
  card.shape === 'whot' || (need ? card.shape === need : card.shape === top.shape || card.n === top.n);

export function WhotPreview() {
  const { ref, active } = useLive(0.4);
  const [hands, setHands] = useState<[Card[], Card[]]>([[], []]);
  const [pile, setPile] = useState<{ card: Card; from: Player } | null>(null);
  const [market, setMarket] = useState(0);
  const [turn, setTurn] = useState<Player>(0);
  const [need, setNeed] = useState<Shape | null>(null);
  const [call, setCall] = useState<{ id: number; who: Player; text: string } | null>(null);
  const [winner, setWinner] = useState<Player | null>(null);
  const seq = useRef(0);

  useLoop(active, async (wait) => {
    let deck = freshDeck();
    const draw = (count: number) => {
      const out: Card[] = [];
      for (let i = 0; i < count; i += 1) {
        if (!deck.length) deck = freshDeck();
        out.push(deck.pop()!);
      }
      return out;
    };
    const h: [Card[], Card[]] = [draw(HAND), draw(HAND)];
    const topIdx = deck.findIndex((c) => c.shape !== 'whot' && ![1, 2, 14].includes(c.n));
    let top = deck.splice(Math.max(0, topIdx), 1)[0]!;
    let needShape: Shape | null = null;
    let player: Player = 0;
    let pendingPick = 0;
    const shout = (who: Player, text: string) => {
      seq.current += 1;
      setCall({ id: seq.current, who, text });
    };
    const sync = () => {
      setHands([[...h[0]], [...h[1]]]);
      setMarket(deck.length);
      setNeed(needShape);
      setTurn(player);
    };

    setWinner(null);
    setCall(null);
    setPile({ card: top, from: 1 });
    sync();
    await wait(900);

    for (let moves = 0; moves < 60; moves += 1) {
      const other: Player = player === 0 ? 1 : 0;
      const hand = h[player];

      if (pendingPick) {
        hand.push(...draw(pendingPick));
        shout(player, pendingPick === 2 ? 'Ah! Picking two…' : 'Going to market…');
        pendingPick = 0;
        player = other;
        sync();
        await wait(1100);
        continue;
      }

      const playable = hand.filter((c) => canPlay(c, top, needShape));
      if (!playable.length) {
        hand.push(...draw(1));
        shout(player, 'Market!');
        player = other;
        sync();
        await wait(1000);
        continue;
      }

      // Prefer an attack card, keep Whot for last.
      const card = playable.find((c) => c.n === 2 || c.n === 14) ?? playable.find((c) => c.shape !== 'whot') ?? playable[0]!;
      hand.splice(hand.indexOf(card), 1);
      top = card;
      needShape = null;
      setPile({ card, from: player });

      let again = false;
      if (card.shape === 'whot') {
        const counts = SHAPES.map((s) => [s, hand.filter((c) => c.shape === s).length] as const).sort((a, b) => b[1] - a[1]);
        needShape = counts[0]?.[0] ?? 'circle';
        shout(player, `Whot! I need ${needShape}!`);
      } else if (card.n === 2) {
        pendingPick = 2;
        shout(player, 'Pick two!');
      } else if (card.n === 14) {
        pendingPick = 1;
        shout(player, 'General market!');
      } else if (card.n === 1) {
        again = true;
        shout(player, 'Hold on!');
      }

      if (hand.length === 0) {
        shout(player, 'Check up!');
        sync();
        await wait(500);
        setWinner(player);
        await wait(2400);
        return;
      }
      if (hand.length === 1) shout(player, 'Last card!');

      if (!again) player = other;
      sync();
      await wait(1150);
    }
  });

  const top = pile?.card;

  return (
    <div ref={ref} className="flex w-full flex-col gap-2.5">
      <div className="flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-1.5 text-muted">
          <LiveDot /> {turn === 0 ? 'Your turn' : 'Ada’s turn'}
        </span>
        <span className="font-mono text-muted">
          {need ? (
            <span className="inline-flex items-center gap-1 text-white">
              Need {need} <ShapeGlyph shape={need} className="size-3.5 text-[#f87171]" />
            </span>
          ) : (
            `Market ${market}`
          )}
        </span>
      </div>

      <div className="relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-2xl border border-[#14532d] bg-[radial-gradient(ellipse_at_center,#166534,#0f3d22_75%)] p-3 shadow-[inset_0_0_40px_#0008]">
        {/* Ada's hand */}
        <div className="flex flex-col items-center gap-1">
          <div className="flex justify-center">
            <AnimatePresence initial={false}>
              {hands[1].map((card, i) => (
                <motion.div
                  key={card.id}
                  layout
                  className="-ml-7 first:ml-0"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0, rotate: (i - (hands[1].length - 1) / 2) * -4 }}
                  exit={{ opacity: 0, y: 40 }}
                  transition={SPRING}
                >
                  <CardBack />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          <span className="font-mono text-[10px] text-white/70">Ada · {hands[1].length}</span>
        </div>

        {/* table */}
        <div className="flex items-center justify-center gap-5">
          <div className="relative h-[72px] w-[52px]">
            <div className="absolute top-1 left-1 opacity-60">
              <CardBack />
            </div>
            <div className="absolute top-0 left-0">
              <CardBack />
            </div>
          </div>
          <div className="relative h-[68px] w-[48px]">
            <AnimatePresence>
              {top && pile && (
                <motion.div
                  key={top.id}
                  className="absolute inset-0"
                  initial={{ y: pile.from === 0 ? 110 : -110, rotate: pile.from === 0 ? -20 : 20, opacity: 0.6 }}
                  animate={{ y: 0, rotate: ((top.id % 7) - 3) * 2, opacity: 1 }}
                  exit={{ opacity: 0, transition: { delay: 0.4, duration: 0.2 } }}
                  transition={SPRING}
                >
                  <CardFace card={top} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* your hand */}
        <div className="flex flex-col items-center gap-1">
          <span className="font-mono text-[10px] text-white/70">You · {hands[0].length}</span>
          <div className="flex justify-center">
            <AnimatePresence initial={false}>
              {hands[0].map((card, i) => {
                const playable = turn === 0 && top ? canPlay(card, top, need) : false;
                return (
                  <motion.div
                    key={card.id}
                    layout
                    className="-ml-5 first:ml-0"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: playable ? -8 : 0, rotate: (i - (hands[0].length - 1) / 2) * 4 }}
                    exit={{ opacity: 0, y: -60 }}
                    transition={SPRING}
                  >
                    <CardFace card={card} />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* shouts */}
        <AnimatePresence mode="wait">
          {call && (
            <motion.div
              key={call.id}
              className={cn(
                'absolute left-1/2 z-3 -translate-x-1/2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-bold whitespace-nowrap text-black shadow-[0_8px_20px_-8px_#000]',
                call.who === 1 ? 'top-[28%]' : 'bottom-[28%]',
              )}
              initial={{ opacity: 0, scale: 0.6, y: call.who === 1 ? -8 : 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={SPRING}
            >
              <span className="mr-1.5 font-mono text-[9px] tracking-wider text-neutral-500 uppercase">{NAMES[call.who]}</span>
              {call.text}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {winner !== null && (
            <motion.div
              className="absolute inset-0 z-5 grid place-items-center bg-black/55 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="rounded-2xl border border-white/15 bg-[#0f2918] px-5 py-3 text-center"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={SPRING}
              >
                <strong className="block text-base font-semibold">Check up!</strong>
                <span className="font-mono text-xs text-[#86efac]">{winner === 0 ? 'You win this round' : 'Ada wins this round'}</span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
