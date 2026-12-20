import { useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';

import { cn } from '@/lib/cn';

/** Hello in the languages people use most in the app. */
export const GREETINGS = [
  { word: 'Welcome', language: 'English' },
  { word: 'Ẹ káàbọ̀', language: 'Yoruba' },
  { word: 'Nnọọ', language: 'Igbo' },
  { word: 'Barka da zuwa', language: 'Hausa' },
  { word: 'You don land', language: 'Pidgin' },
  { word: 'Karibu', language: 'Swahili' },
  { word: 'Siyakwamukela', language: 'Zulu' },
  { word: 'Bienvenue', language: 'French' },
];

const GLYPHS = 'abcdefghijklmnopqrstuvwxyzẹọịụ';

/**
 * A word that turns into the next language's greeting: letters scramble, then settle one by
 * one from the left, like a translation arriving. Shows the first word still under reduced motion.
 */
export function GreetingMorph({ className, interval = 2600 }: { className?: string; interval?: number }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(GREETINGS[0]!.word);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setIndex((value) => (value + 1) % GREETINGS.length), interval);
    return () => clearInterval(id);
  }, [interval, reduce]);

  useEffect(() => {
    if (reduce) return;
    const target = GREETINGS[index]!.word;
    let frame = 0;
    const total = target.length + 8;
    const id = setInterval(() => {
      frame += 1;
      const settled = Math.max(0, frame - 6);
      setText(
        target
          .split('')
          .map((char, at) => (at < settled || char === ' ' ? char : GLYPHS[(at * 7 + frame * 3) % GLYPHS.length]!))
          .join(''),
      );
      if (frame >= total) {
        setText(target);
        clearInterval(id);
      }
    }, 34);
    return () => clearInterval(id);
  }, [index, reduce]);

  const current = GREETINGS[index]!;
  return (
    <span className={cn('inline-flex items-baseline gap-2', className)} aria-live="off">
      <span className="font-semibold text-white tabular-nums">{text}</span>
      <span className="font-mono text-[11px] tracking-[0.08em] text-signal uppercase">{current.language}</span>
    </span>
  );
}
