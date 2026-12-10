import { AnimatePresence, motion } from 'framer-motion';
import { Captions, MicOff, PhoneOff, Video } from 'lucide-react';
import { useEffect, useState } from 'react';

import { LiveDot } from '@/components/ui/live-dot';
import { cn } from '@/lib/cn';
import { useLive } from '@/lib/hooks/use-live';
import { EASE, SOFT_SPRING } from '@/lib/motion';
import { formatClock, trackPointer } from '@/lib/pointer';
import { SPOTLIGHT, TYPE } from '@/lib/styles';

/* A call in progress with live translated captions that switch speaker every few seconds. */

type Caption = {
  speaker: 'them' | 'you';
  orig: string;
  trans: string;
  pair: string;
};

const CALL_CAPTIONS: Caption[] = [
  {
    speaker: 'them',
    orig: 'Bawo ni, ṣe o ti de ibi ipade?',
    trans: 'Hello, have you arrived at the meeting?',
    pair: 'YORUBA → ENGLISH',
  },
  {
    speaker: 'you',
    orig: 'Yes, I just got here two minutes ago.',
    trans: 'Bẹ́ẹ̀ni, mo ṣẹ̀ṣẹ̀ dé ní ìṣẹ́jú méjì sẹ́yìn.',
    pair: 'ENGLISH → YORUBA',
  },
  {
    speaker: 'them',
    orig: 'Ẹ jọ̀ọ́, ṣe a lè bẹ̀rẹ̀ ní báyìí?',
    trans: 'Please, can we get started right now?',
    pair: 'YORUBA → ENGLISH',
  },
];
const CAPTION_MS = 4400;
const CALL_BTN =
  'grid size-[46px] place-items-center rounded-full border transition-[background-color,border-color,translate] duration-300 ease-spring hover:-translate-y-0.5';

export function LiveCallShowcase() {
  const { ref, inView, reduce } = useLive(0.3);
  const [captionIdx, setCaptionIdx] = useState(0);
  const [seconds, setSeconds] = useState(258);

  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [inView]);

  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => {
      setCaptionIdx((prev) => (prev + 1) % CALL_CAPTIONS.length);
    }, CAPTION_MS);
    return () => clearInterval(id);
  }, [inView, reduce]);

  const current = CALL_CAPTIONS[captionIdx] ?? CALL_CAPTIONS[0]!;
  const themSpeaking = current.speaker === 'them';
  const words = current.trans.split(' ');

  return (
    <div
      ref={ref}
      onPointerMove={trackPointer}
      className={cn(
        SPOTLIGHT,
        'flex flex-col gap-[22px] rounded-[28px] border border-line-strong bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,#ffffff0d,transparent_70%),#0d0d0d] p-[18px] shadow-[0_40px_80px_-40px_#000] *:relative *:z-1 sm:p-6',
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-panel-2 px-3 py-[5px] font-mono text-[11px]">
          <LiveDot />
          <span className="tabular-nums">{formatClock(seconds)}</span> · HD VOICE
        </span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={current.pair}
            className={cn(TYPE.mono, 'text-muted')}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            {current.pair}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="flex flex-col items-center gap-1.5 pt-3 pb-1 text-center">
        <div className="relative mb-2.5 grid size-[88px] place-items-center">
          {[0, 1, 2].map((ring) => (
            <span
              key={ring}
              className={cn(
                'absolute inset-0 rounded-full border border-neutral-400 opacity-0',
                themSpeaking && inView && 'animate-ring-out',
              )}
              style={{ animationDelay: `${ring * 0.8}s` }}
            />
          ))}
          <motion.div
            className={cn(
              'relative z-1 grid size-[68px] place-items-center rounded-full border bg-linear-135 from-[#333] to-[#1c1c1c] text-xl font-semibold transition-colors duration-300',
              themSpeaking ? 'border-white/60' : 'border-line-strong',
            )}
            animate={{ scale: themSpeaking ? 1.04 : 1 }}
            transition={SOFT_SPRING}
          >
            TO
          </motion.div>
        </div>
        <strong className="font-semibold">Tunde Ogunleye</strong>
        <span className="inline-flex h-5 items-center gap-2 text-[13px] text-muted">
          <span aria-hidden className="inline-flex h-3 items-end gap-0.5 text-signal">
            {['0s', '-0.3s', '-0.6s', '-0.15s'].map((d) => (
              <i
                key={d}
                className={cn('h-full w-[2.5px] origin-bottom scale-y-30 rounded-[2px] bg-current', inView && 'animate-eq')}
                style={{ animationDelay: d }}
              />
            ))}
          </span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={current.speaker}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
            >
              {themSpeaking ? 'Tunde is speaking' : 'You are speaking'}
            </motion.span>
          </AnimatePresence>
        </span>
      </div>

      <div className="relative min-h-32 overflow-hidden rounded-[18px] border border-line bg-panel px-[18px] pt-4 pb-5">
        <div className="mb-2.5 inline-flex items-center gap-1.5 font-mono text-[11px] text-muted uppercase">
          <Captions size={14} aria-hidden />
          <span>Live Translated Caption</span>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={captionIdx}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <p className="mb-1.5 text-[13px] text-muted">“{current.orig}”</p>
            <p className="m-0 text-[17px] leading-[1.4] font-medium text-white" aria-label={current.trans}>
              {words.map((word, i) => (
                <span key={`${word}-${i}`} aria-hidden>
                  <motion.span
                    className="inline-block"
                    initial={{ opacity: 0, y: 6, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ delay: 0.25 + i * 0.075, duration: 0.35, ease: EASE }}
                  >
                    {word}
                  </motion.span>{' '}
                </span>
              ))}
            </p>
          </motion.div>
        </AnimatePresence>
        {!reduce && (
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-line">
            <motion.span
              key={captionIdx}
              className="block h-full origin-left bg-linear-to-r from-white/25 to-white"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: inView ? 1 : 0 }}
              transition={{ duration: CAPTION_MS / 1000, ease: 'linear' }}
            />
          </span>
        )}
      </div>

      <div className="flex justify-center gap-3">
        <span className={cn(CALL_BTN, 'border-line bg-panel-2 text-white hover:border-line-strong')}>
          <MicOff size={16} aria-hidden />
        </span>
        <span className={cn(CALL_BTN, 'border-white bg-white text-black')}>
          <Captions size={16} aria-hidden />
        </span>
        <span className={cn(CALL_BTN, 'border-line bg-panel-2 text-white hover:border-line-strong')}>
          <Video size={16} aria-hidden />
        </span>
        <span className={cn(CALL_BTN, 'border-red-500 bg-red-600 text-white hover:border-red-400 hover:bg-red-500')}>
          <PhoneOff size={16} aria-hidden />
        </span>
      </div>
    </div>
  );
}
