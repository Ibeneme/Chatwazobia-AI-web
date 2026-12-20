import { motion } from 'framer-motion';
import { Mic } from 'lucide-react';
import { useState, type ReactNode } from 'react';

import { Container } from '@/components/ui/container';
import { Kicker } from '@/components/ui/kicker';
import { WipeText } from '@/components/ui/motion-extras';
import { Section } from '@/components/ui/section';
import { useLive } from '@/lib/hooks/use-live';
import { useLoop } from '@/lib/hooks/use-loop';
import { cardItem, SPRING, staggerContainer } from '@/lib/motion';
import { TYPE } from '@/lib/styles';

/* The games the cards above don't cover, each with a small self-playing scene:
   Ludo (a rolling die and a counter moving), Say It (a word and a voice wave),
   Language Builder (letters snapping into a word) and Word Orbs in Danfo Run. */

const FACES = [1, 3, 5, 6, 2, 4];
const PIPS: Record<number, number[]> = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };

function LudoScene() {
  const { ref, active } = useLive(0.4);
  const [roll, setRoll] = useState(0);
  useLoop(active, async (wait) => {
    await wait(1400);
    setRoll((value) => value + 1);
  });
  const face = FACES[roll % FACES.length]!;
  return (
    <div ref={ref} className="relative grid h-full place-items-center">
      <div className="grid grid-cols-2 gap-1.5">
        {['#E5383B', '#14D163', '#f4c430', '#3b82f6'].map((color, index) => (
          <span key={color} className="relative grid size-16 place-items-center rounded-xl" style={{ backgroundColor: `${color}33`, boxShadow: `inset 0 0 0 2px ${color}` }}>
            {index === roll % 4 ? <motion.span layoutId="ludo-counter" className="size-5 rounded-full border-2 border-white" style={{ backgroundColor: color }} transition={SPRING} /> : null}
          </span>
        ))}
      </div>
      <motion.span key={roll} className="absolute right-5 bottom-4 grid size-11 grid-cols-3 grid-rows-3 gap-0.5 rounded-lg bg-white p-1.5" initial={{ rotate: -180, scale: 0.6 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 14 }}>
        {(PIPS[face] ?? []).map((cell) => (
          <span key={cell} className="size-1.5 rounded-full bg-black" style={{ gridColumn: (cell % 3) + 1, gridRow: Math.floor(cell / 3) + 1 }} />
        ))}
      </motion.span>
    </div>
  );
}

const SAY = [
  { word: 'Ẹ káàárọ̀', meaning: 'Good morning · Yoruba' },
  { word: 'Daalụ', meaning: 'Thank you · Igbo' },
  { word: 'Sannu', meaning: 'Hello · Hausa' },
];

function SayScene() {
  const { ref, active } = useLive(0.4);
  const [index, setIndex] = useState(0);
  useLoop(active, async (wait) => {
    await wait(2200);
    setIndex((value) => (value + 1) % SAY.length);
  });
  const item = SAY[index]!;
  return (
    <div ref={ref} className="flex h-full flex-col items-center justify-center gap-3">
      <motion.span key={item.word} className="text-[28px] font-bold" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        {item.word}
      </motion.span>
      <span className="text-xs text-muted">{item.meaning}</span>
      <span className="flex h-8 items-center gap-[3px]">
        {Array.from({ length: 18 }, (_, bar) => (
          <motion.span key={bar} className="w-[3px] rounded-full bg-signal" animate={active ? { height: [6, 8 + ((bar * 7) % 22), 6] } : { height: 6 }} transition={{ duration: 0.9, repeat: Infinity, delay: bar * 0.05 }} />
        ))}
      </span>
      <span className="grid size-10 place-items-center rounded-full bg-white text-black">
        <Mic size={16} />
      </span>
    </div>
  );
}

const WORD = 'NNỌỌ';

function BuilderScene() {
  const { ref, active } = useLive(0.4);
  const [placed, setPlaced] = useState(0);
  useLoop(active, async (wait) => {
    setPlaced(0);
    for (let index = 1; index <= WORD.length; index++) {
      await wait(600);
      setPlaced(index);
    }
    await wait(1500);
  });
  return (
    <div ref={ref} className="flex h-full flex-col items-center justify-center gap-5">
      <span className="flex gap-2">
        {WORD.split('').map((letter, index) => (
          <span key={index} className="grid size-11 place-items-center rounded-xl border border-dashed border-line-strong">
            {index < placed ? (
              <motion.span layoutId={`tile-${index}`} className="grid size-11 place-items-center rounded-xl bg-white text-[18px] font-bold text-black" transition={SPRING}>
                {letter}
              </motion.span>
            ) : null}
          </span>
        ))}
      </span>
      <span className="flex gap-2">
        {WORD.split('').map((letter, index) =>
          index >= placed ? (
            <motion.span key={index} layoutId={`tile-${index}`} className="grid size-10 place-items-center rounded-xl bg-panel-3 text-[16px] font-bold" transition={SPRING}>
              {letter}
            </motion.span>
          ) : (
            <span key={index} className="size-10" />
          ),
        )}
      </span>
      <motion.span className="text-xs text-signal" animate={{ opacity: placed === WORD.length ? 1 : 0 }}>
        Welcome · Igbo
      </motion.span>
    </div>
  );
}

function OrbsScene() {
  const { ref, active } = useLive(0.4);
  return (
    <div ref={ref} className="relative h-full overflow-hidden">
      <div className="absolute inset-y-0 left-1/2 w-[46%] -translate-x-1/2 bg-[#2a2a2a]">
        <div className={active ? 'absolute inset-0 animate-road bg-[linear-gradient(to_bottom,#fff_0,#fff_18px,transparent_18px,transparent_40px)] bg-[length:3px_40px] bg-center bg-repeat-y opacity-60' : ''} />
      </div>
      {['Ọ̀rẹ́ · friend', 'Ego · money', 'Ruwa · water'].map((orb, index) => (
        <motion.span
          key={orb}
          className="absolute left-1/2 -translate-x-1/2 rounded-full border border-signal bg-signal/20 px-3 py-1 text-[11px] font-semibold whitespace-nowrap"
          animate={active ? { y: [-40, 260] } : { y: 40 + index * 60 }}
          transition={{ duration: 3, repeat: Infinity, delay: index, ease: 'linear' }}
        >
          {orb}
        </motion.span>
      ))}
      <span className="absolute bottom-4 left-1/2 h-12 w-8 -translate-x-1/2 rounded-md bg-[#f4c430]">
        <span className="absolute inset-x-1 top-1.5 h-3 rounded-sm bg-black/70" />
      </span>
    </div>
  );
}

const MORE: { title: string; text: string; scene: () => ReactNode }[] = [
  { title: 'Ludo', text: 'Roll, race your counters home and knock friends back to the start. Online or on one phone.', scene: () => <LudoScene /> },
  { title: 'Say It', text: 'Hear a word in Yoruba, Igbo, Hausa and more, then say it back to practise.', scene: () => <SayScene /> },
  { title: 'Language Builder', text: 'Snap letters into words in Igbo, Yoruba, Hausa and more.', scene: () => <BuilderScene /> },
  { title: 'Word Orbs', text: 'Inside Danfo Run: drive into the orb with the right meaning and learn as you play.', scene: () => <OrbsScene /> },
];

/** "And there's more": the word games and Ludo, with small live scenes. */
export function MoreGames() {
  return (
    <Section tone="dark">
      <Container>
        <Kicker>More in the app</Kicker>
        <h2 className={TYPE.h2}>
          <WipeText text="Play, and learn a language." />
        </h2>
        <p className={TYPE.lead}>Word games that teach the languages of home, and a Ludo board for the whole family.</p>
        <motion.div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }}>
          {MORE.map((game) => (
            <motion.article key={game.title} variants={cardItem} whileHover={{ y: -6 }} className="flex flex-col overflow-hidden rounded-[26px] border border-line bg-panel transition-colors hover:border-line-strong">
              <div className="h-[230px] border-b border-line bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,#14d16314,transparent_70%),var(--color-panel-2)]">{game.scene()}</div>
              <div className="p-5">
                <div className="mb-1.5 flex items-center justify-between">
                  <h3 className="m-0 text-[19px]">{game.title}</h3>
                  <span className="rounded-full bg-signal px-2.5 py-0.5 font-mono text-[11px] font-semibold text-black">FREE</span>
                </div>
                <p className={TYPE.muted}>{game.text}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
