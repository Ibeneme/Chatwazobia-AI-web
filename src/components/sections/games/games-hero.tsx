import { motion } from 'framer-motion';
import { Gamepad2, Trophy } from 'lucide-react';

import { CONTAINER } from '@/components/ui/container';
import { KICKER } from '@/components/ui/kicker';
import { WipeText } from '@/components/ui/motion-extras';
import { GAMES } from '@/data/games';
import { cn } from '@/lib/cn';
import { EASE, fadeUp, staggerContainer } from '@/lib/motion';
import { TYPE } from '@/lib/styles';

/* Games page head, drawn like the app's games hub: the title on the left, floating game pieces
   (a die, a cowrie, a Whot card, Ayo seeds, a danfo) drifting on a green glow on the right. */

function Die() {
  return (
    <span className="grid size-16 grid-cols-3 grid-rows-3 gap-1 rounded-2xl bg-white p-2.5">
      {[0, 2, 4, 6, 8].map((cell) => (
        <span key={cell} className="size-2 rounded-full bg-black" style={{ gridColumn: (cell % 3) + 1, gridRow: Math.floor(cell / 3) + 1 }} />
      ))}
    </span>
  );
}

function WhotCard() {
  return (
    <span className="flex h-24 w-[68px] flex-col justify-between rounded-xl border border-black/10 bg-[#fdf6ec] p-1.5 text-[#8a1c1c]">
      <span className="text-[12px] font-bold">7</span>
      <span className="mx-auto size-7 rotate-45 rounded-sm bg-[#8a1c1c]" />
      <span className="self-end text-[12px] font-bold">7</span>
    </span>
  );
}

function Cowrie() {
  return (
    <span className="relative block h-12 w-9 rounded-[50%] bg-[radial-gradient(circle_at_40%_30%,#fffaf0,#e6d3b3_70%)]">
      <span className="absolute inset-y-2 left-1/2 w-[3px] -translate-x-1/2 rounded-full bg-[#7a5c3a]" />
    </span>
  );
}

function Seeds() {
  return (
    <span className="grid size-[72px] grid-cols-2 place-items-center rounded-full bg-[#3b2615] p-2">
      {[0, 1, 2, 3].map((seed) => (
        <span key={seed} className="size-4 rounded-full bg-[radial-gradient(circle_at_35%_30%,#c9a27a,#6b4423)]" />
      ))}
    </span>
  );
}

function Danfo() {
  return (
    <span className="relative block h-11 w-24 rounded-[10px] bg-[#f4c430]">
      <span className="absolute top-1.5 left-2 h-3.5 w-20 rounded-sm bg-black/70" />
      <span className="absolute inset-x-0 top-[26px] h-[3px] bg-black" />
      <span className="absolute -bottom-2 left-3 size-4 rounded-full border-[3px] border-[#444] bg-black" />
      <span className="absolute right-3 -bottom-2 size-4 rounded-full border-[3px] border-[#444] bg-black" />
    </span>
  );
}

const PIECES = [
  { node: <Die />, x: '14%', y: '12%', r: -12, d: 0 },
  { node: <WhotCard />, x: '62%', y: '6%', r: 14, d: 0.6 },
  { node: <Seeds />, x: '70%', y: '56%', r: 0, d: 1.2 },
  { node: <Cowrie />, x: '22%', y: '64%', r: 24, d: 0.3 },
  { node: <Danfo />, x: '38%', y: '36%', r: -4, d: 0.9 },
];

export function GamesHero() {
  return (
    <section className={cn(CONTAINER.wide, 'relative grid grid-cols-1 items-center gap-6 pt-[clamp(56px,7vw,100px)] pb-4 lg:grid-cols-[1.1fr_0.9fr]')}>
      <motion.div variants={staggerContainer} initial="hidden" animate="visible">
        <motion.span variants={fadeUp} className={KICKER}>
          <Gamepad2 size={14} aria-hidden /> Arcade
        </motion.span>
        <h1 className={cn(TYPE.h1, 'mt-1')}>
          <WipeText text="Games from home." delay={0.1} />
        </h1>
        <motion.p variants={fadeUp} className={TYPE.lead}>
          {GAMES.length + 3} games, all free in the app. Play the computer, pass the phone, or challenge a friend online, then climb the scoreboard.
        </motion.p>
        <motion.div variants={fadeUp} className="mt-6 flex flex-wrap gap-2">
          {['Ayo', 'Ludo', 'Whot', 'Danfo Run', 'Market Match', 'Pattern Puzzles', 'Say It', 'Language Builder'].map((name, index) => (
            <motion.span
              key={name}
              className="rounded-full border border-line bg-panel px-3.5 py-1.5 text-[13px] font-medium"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + index * 0.05, ease: EASE }}
            >
              {name}
            </motion.span>
          ))}
        </motion.div>
        <motion.span variants={fadeUp} className="mt-5 inline-flex items-center gap-2 text-sm text-muted">
          <Trophy size={15} className="text-signal" aria-hidden /> Weekly scoreboard with friends
        </motion.span>
      </motion.div>

      <div aria-hidden className="relative h-[320px] sm:h-[380px]">
        <div className="absolute inset-[10%] animate-breathe rounded-full bg-[radial-gradient(circle,#14d16340,transparent_65%)]" />
        {PIECES.map((piece, index) => (
          <motion.span
            key={index}
            className="absolute"
            style={{ left: piece.x, top: piece.y }}
            initial={{ opacity: 0, scale: 0.4, rotate: piece.r - 40 }}
            animate={{ opacity: 1, scale: 1, rotate: piece.r, y: [0, -14, 0] }}
            transition={{
              opacity: { delay: 0.3 + piece.d * 0.4, duration: 0.5 },
              scale: { delay: 0.3 + piece.d * 0.4, type: 'spring', stiffness: 220, damping: 14 },
              rotate: { delay: 0.3 + piece.d * 0.4, type: 'spring', stiffness: 120, damping: 12 },
              y: { duration: 4 + index * 0.6, repeat: Infinity, ease: 'easeInOut', delay: piece.d },
            }}
          >
            {piece.node}
          </motion.span>
        ))}
      </div>
    </section>
  );
}
