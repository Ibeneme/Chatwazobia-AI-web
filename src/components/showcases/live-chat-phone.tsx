import { AnimatePresence, motion } from 'framer-motion';
import { Check, CheckCheck, ChevronDown, ChevronLeft, ImageIcon, Languages, Mic, Phone, Play, Send, Volume2 } from 'lucide-react';
import { useState } from 'react';

import { WAVE_BARS, Waveform } from '@/components/ui/waveform';
import { cn } from '@/lib/cn';
import { useLive } from '@/lib/hooks/use-live';
import { useLoop } from '@/lib/hooks/use-loop';
import { EASE, SOFT_SPRING, SPRING } from '@/lib/motion';
import { PHONE_FRAME } from '@/lib/styles';

/* Self-playing chat: Ada types in Igbo, the message arrives translated, she sends a voice note,
   you reply by text and voice. Plays only while on screen. */

const OUT_TEXT = 'Good morning Ada';

type PeerState = 'online' | 'typing' | 'recording';

const PEER_LABEL: Record<PeerState, string> = {
  online: 'Online',
  typing: 'typing…',
  recording: 'recording audio…',
};

const MSG_GROUP = 'flex max-w-[88%] flex-col gap-[5px]';
const MSG_IN = cn(MSG_GROUP, 'self-start');
const MSG_OUT = cn(MSG_GROUP, 'items-end self-end');
const BUBBLE = 'rounded-[18px] px-3.5 py-2.5 text-[13px] font-medium leading-[1.4]';
const BUBBLE_IN = cn(BUBBLE, 'rounded-bl-md bg-white text-[#111]');
const BUBBLE_OUT = cn(BUBBLE, 'rounded-br-md bg-[#111] text-white');
const VOICE = 'flex items-center gap-2 px-2.5 py-2';
const PILL_SM =
  'inline-flex items-center gap-1 rounded-full border px-[9px] py-[3px] font-sans text-[11px] font-medium transition-[background-color,color,border-color,scale] duration-300 ease-out-expo';
const TIME = 'inline-flex items-center gap-1 text-[10px] text-neutral-600';
const PLAY = 'grid size-[26px] shrink-0 place-items-center rounded-full';
const AA = 'rounded-full border px-1.5 py-0.5 text-[10px] font-semibold';
const CIRCLE = 'grid size-8 shrink-0 place-items-center rounded-full';

function bubbleMotion(side: 'in' | 'out') {
  return {
    layout: true,
    initial: { opacity: 0, y: 18, scale: 0.9 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, scale: 0.96, transition: { duration: 0.2 } },
    transition: SPRING,
    style: { originX: side === 'in' ? 0 : 1, originY: 1 },
  } as const;
}

export function LiveChatShowcase() {
  const { ref, inView, reduce } = useLive(0.35);

  const [count, setCount] = useState(reduce ? 4 : 0);
  const [peer, setPeer] = useState<PeerState>('online');
  const [showOriginal, setShowOriginal] = useState(false);
  const [draft, setDraft] = useState('');
  const [recording, setRecording] = useState(false);
  const [read, setRead] = useState(reduce);

  useLoop(inView && !reduce, async (wait) => {
    setCount(0);
    setPeer('online');
    setShowOriginal(false);
    setDraft('');
    setRecording(false);
    setRead(false);
    await wait(700);

    setPeer('typing');
    await wait(1300);
    setPeer('online');
    setCount(1);
    await wait(1500);

    setShowOriginal(true);
    await wait(1800);
    setShowOriginal(false);
    await wait(900);

    setPeer('recording');
    await wait(1500);
    setPeer('online');
    setCount(2);
    await wait(1400);

    const chars = Array.from(OUT_TEXT);
    for (let i = 1; i <= chars.length; i += 1) {
      setDraft(chars.slice(0, i).join(''));
      await wait(55 + Math.random() * 55);
    }
    await wait(380);
    setDraft('');
    setCount(3);
    await wait(900);
    setRead(true);
    await wait(700);

    setRecording(true);
    await wait(1900);
    setRecording(false);
    setCount(4);
    await wait(3800);

    setCount(0);
    await wait(600);
  });

  return (
    <div ref={ref} className={cn(PHONE_FRAME, 'rounded-[42px] bg-linear-to-b from-[#dcdcdc] to-[#cfcfcf] text-[#111]')}>
      <div aria-hidden className="mx-auto mt-2.5 mb-1.5 h-[22px] w-24 rounded-full bg-bg" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-black/8 px-4 pt-2 pb-3">
        <div className="flex items-center gap-2.5">
          <ChevronLeft size={18} aria-hidden />
          <div className="relative grid size-[34px] place-items-center rounded-full bg-linear-135 from-[#3a3a3a] to-[#1a1a1a] text-xs font-semibold text-white">
            AO
            <span className="absolute -right-px -bottom-px size-2.5 rounded-full border-2 border-[#d6d6d6] bg-green-500" />
          </div>
          <div>
            <strong className="block text-sm leading-tight font-semibold">Ada Obi</strong>
            <span className="block h-[15px] overflow-hidden text-[11px] text-neutral-600">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={peer}
                  className={cn('block', peer !== 'online' && 'font-medium text-green-700')}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.18 }}
                >
                  {PEER_LABEL[peer]}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>
        </div>
        <div className="flex gap-1.5">
          <span className={cn(CIRCLE, 'border border-black/7 bg-white/60 text-[#111]')}>
            <Phone size={14} aria-hidden />
          </span>
          <span className={cn(CIRCLE, 'bg-[#111] text-white')}>
            <Languages size={14} aria-hidden />
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex h-[392px] flex-col gap-3 px-3.5 pt-3.5 pb-4">
        <span className="self-center rounded-full bg-white px-3 py-[3px] text-[11px] font-medium text-neutral-600">Today</span>

        <div className="relative flex flex-1 flex-col justify-end gap-3 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_18px)]">
          <AnimatePresence initial={false} mode="popLayout">
            {count >= 1 && (
              <motion.div key="m1" className={MSG_IN} {...bubbleMotion('in')}>
                <motion.div layout className={BUBBLE_IN}>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      layout="position"
                      key={showOriginal ? 'orig' : 'trans'}
                      className="inline-block"
                      initial={{ opacity: 0, y: 6, filter: 'blur(3px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, y: -6, filter: 'blur(3px)' }}
                      transition={{ duration: 0.22 }}
                    >
                      {showOriginal ? 'Ndewo! Kedu ka ị mere taa?' : 'Hello! How are you today?'}
                    </motion.span>
                  </AnimatePresence>
                </motion.div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className={cn(PILL_SM, 'border-black/8 bg-white text-neutral-800')}>
                    <Languages size={11} aria-hidden />
                    {showOriginal ? 'Igbo' : 'English'}
                    <ChevronDown size={11} aria-hidden />
                  </span>
                  <button
                    type="button"
                    className={cn(
                      PILL_SM,
                      'cursor-pointer active:scale-95',
                      showOriginal
                        ? 'border-[#111] bg-[#111] text-white'
                        : 'border-black/8 bg-white text-neutral-800 hover:border-black/25',
                    )}
                    onClick={() => setShowOriginal((v) => !v)}
                  >
                    {showOriginal ? 'Show translated' : 'Show original'}
                  </button>
                  <span className="grid size-[22px] place-items-center rounded-full bg-[#111] text-white">
                    <Volume2 size={11} aria-hidden />
                  </span>
                </div>
                <span className={TIME}>11:32 AM</span>
              </motion.div>
            )}

            {count >= 2 && (
              <motion.div key="m2" className={MSG_IN} {...bubbleMotion('in')}>
                <div className={cn(BUBBLE_IN, VOICE)}>
                  <span className={cn(PLAY, 'bg-[#111] text-white')}>
                    <Play size={11} fill="currentColor" aria-hidden />
                  </span>
                  <Waveform bars={WAVE_BARS} live={inView} barClass="bg-neutral-500" />
                  <span className="font-mono text-[11px]">0:04</span>
                  <span className={cn(AA, 'border-black/14')}>Aa</span>
                </div>
                <motion.p
                  className="m-0 overflow-hidden border-l-2 border-black/12 pl-2.5 text-[11.5px] leading-[1.4] text-neutral-700"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  transition={{ delay: 0.5, duration: 0.4, ease: EASE }}
                >
                  “I’m doing well, thanks for asking.”
                </motion.p>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className={cn(PILL_SM, 'border-black/8 bg-white text-neutral-800')}>
                    <Languages size={11} aria-hidden />
                    English
                    <ChevronDown size={11} aria-hidden />
                  </span>
                </div>
              </motion.div>
            )}

            {count >= 3 && (
              <motion.div key="m3" className={MSG_OUT} {...bubbleMotion('out')}>
                <div className={BUBBLE_OUT}>{OUT_TEXT}</div>
                <span className={TIME}>
                  11:36 AM
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={read ? 'read' : 'sent'}
                      className={cn('inline-flex transition-colors duration-300', read ? 'text-green-600' : 'text-neutral-500')}
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.4, opacity: 0 }}
                      transition={SPRING}
                    >
                      {read ? <CheckCheck size={12} aria-hidden /> : <Check size={12} aria-hidden />}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </motion.div>
            )}

            {count >= 4 && (
              <motion.div key="m4" className={MSG_OUT} {...bubbleMotion('out')}>
                <div className={cn(BUBBLE_OUT, VOICE)}>
                  <span className={cn(PLAY, 'bg-white text-[#111]')}>
                    <Play size={11} fill="currentColor" aria-hidden />
                  </span>
                  <Waveform bars={WAVE_BARS.slice(0, 14)} live={inView} barClass="bg-neutral-400" />
                  <span className="font-mono text-[11px]">0:07</span>
                  <span className={cn(AA, 'border-white/22 text-white')}>Aa</span>
                </div>
                <span className={TIME}>
                  11:38 AM
                  <span className="inline-flex text-green-600">
                    <CheckCheck size={12} aria-hidden />
                  </span>
                  Read
                </span>
              </motion.div>
            )}

            {peer !== 'online' && (
              <motion.div key="typing" className={MSG_IN} {...bubbleMotion('in')}>
                <div className={cn(BUBBLE_IN, 'inline-flex min-h-[38px] items-center gap-1 px-3.5 py-3')}>
                  {peer === 'typing' ? (
                    <>
                      <i className="size-1.5 animate-typing rounded-full bg-[#8a8a8a]" />
                      <i className="size-1.5 animate-typing rounded-full bg-[#8a8a8a] [animation-delay:0.15s]" />
                      <i className="size-1.5 animate-typing rounded-full bg-[#8a8a8a] [animation-delay:0.3s]" />
                    </>
                  ) : (
                    <span className="inline-flex animate-blink items-center gap-1.5 text-[11.5px] text-red-700">
                      <Mic size={12} aria-hidden /> recording
                    </span>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Composer */}
      <div className="flex items-center gap-2 bg-[#c4c4c4] px-3 pt-2.5 pb-3.5">
        <motion.div
          layout
          transition={SOFT_SPRING}
          className={cn(
            'flex h-9 min-w-0 flex-1 items-center gap-2 overflow-hidden rounded-full border px-3.5 text-xs whitespace-nowrap transition-colors duration-300',
            recording
              ? 'border-red-400/40 bg-red-50 text-red-700'
              : draft
                ? 'border-black/20 bg-white text-neutral-500'
                : 'border-transparent bg-white text-neutral-500',
          )}
        >
          {recording ? (
            <>
              <span aria-hidden className="size-2 shrink-0 animate-blink rounded-full bg-rec" />
              <span className="text-[11px] font-semibold">Recording</span>
              <Waveform bars={WAVE_BARS.slice(0, 16)} live={inView} className="h-4 gap-0.5" barClass="w-0.5 bg-red-400" />
            </>
          ) : (
            <>
              <ImageIcon size={15} aria-hidden />
              {draft ? (
                <span className="inline-flex items-center font-medium text-[#111]">
                  {draft}
                  <span aria-hidden className="ml-px inline-block h-3.5 w-[1.5px] animate-caret bg-[#111]" />
                </span>
              ) : (
                <span>Type a message...</span>
              )}
            </>
          )}
        </motion.div>
        <motion.span
          className={cn(
            'relative grid size-9 shrink-0 place-items-center rounded-full text-white transition-colors duration-300',
            recording
              ? 'bg-red-600 after:absolute after:inset-0 after:animate-ring-out-fast after:rounded-full after:border-2 after:border-red-600'
              : 'bg-[#111]',
          )}
          animate={draft ? { scale: 1.08 } : { scale: 1 }}
          transition={SPRING}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={draft ? 'send' : 'mic'}
              className="grid place-items-center"
              initial={{ scale: 0.3, opacity: 0, rotate: -40 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.3, opacity: 0, rotate: 40 }}
              transition={{ duration: 0.18 }}
            >
              {draft ? <Send size={14} aria-hidden /> : <Mic size={15} aria-hidden />}
            </motion.span>
          </AnimatePresence>
        </motion.span>
      </div>
    </div>
  );
}
