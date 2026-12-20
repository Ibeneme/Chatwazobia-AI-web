import { AnimatePresence, motion } from 'framer-motion';
import { CheckCheck, Languages, Mic, Phone, Plus, Reply, Send, Video } from 'lucide-react';
import { useState } from 'react';

import { AppAvatar, AppPhone } from '@/components/showcases/app/phone';
import { cn } from '@/lib/cn';
import { useLive } from '@/lib/hooks/use-live';
import { useLoop } from '@/lib/hooks/use-loop';
import { SPRING } from '@/lib/motion';

/* A conversation as the app draws it: pale background, white bubbles for them, black for you.
   Plays: a message arrives in Igbo and is translated, you reply, you hold their message and
   react with a heart, then swipe to reply to it. */

const REACTIONS = ['❤️', '😂', '👍', '😮', '🙏'];
const FLAGS = [
  { flag: '🇬🇧', label: 'English' },
  { flag: '🇳🇬', label: 'Igbo' },
  { flag: '🇳🇬', label: 'Yoruba' },
  { flag: '🇳🇬', label: 'Hausa' },
  { flag: '🇫🇷', label: 'French' },
];

type Step = {
  messages: number;
  translated: boolean;
  draft: string;
  holding: boolean;
  reaction: boolean;
  swiping: boolean;
  quoting: boolean;
  peer: 'Online' | 'typing…';
};

const START: Step = { messages: 0, translated: false, draft: '', holding: false, reaction: false, swiping: false, quoting: false, peer: 'Online' };

const BUBBLE = 'max-w-[78%] rounded-[18px] px-3 py-2 text-[12.5px] font-medium leading-snug';

export function ChatPhone() {
  const { ref, inView, reduce } = useLive(0.3);
  const [step, setStep] = useState<Step>(reduce ? { ...START, messages: 4, translated: true, reaction: true } : START);
  const set = (patch: Partial<Step>) => setStep((value) => ({ ...value, ...patch }));

  useLoop(inView && !reduce, async (wait) => {
    setStep(START);
    await wait(700);
    set({ peer: 'typing…' });
    await wait(1200);
    set({ peer: 'Online', messages: 1 });
    await wait(1100);
    set({ translated: true });
    await wait(1600);
    for (const letter of 'Yes! I am at the gate') {
      setStep((value) => ({ ...value, draft: value.draft + letter }));
      await wait(55);
    }
    await wait(300);
    set({ draft: '', messages: 2 });
    await wait(900);
    set({ peer: 'typing…' });
    await wait(1000);
    set({ peer: 'Online', messages: 3 });
    await wait(1200);
    set({ holding: true });
    await wait(1400);
    set({ holding: false, reaction: true });
    await wait(1300);
    set({ swiping: true });
    await wait(700);
    set({ swiping: false, quoting: true });
    await wait(500);
    for (const letter of 'Coming now') {
      setStep((value) => ({ ...value, draft: value.draft + letter }));
      await wait(60);
    }
    await wait(300);
    set({ draft: '', quoting: false, messages: 4 });
    await wait(2600);
  });

  return (
    <div ref={ref}>
      <AppPhone light label="A chat where an Igbo message is translated, reacted to with a heart and replied to">
        <div className="flex items-center gap-2.5 border-b border-black/8 bg-[#F2F2F2] px-3.5 pt-1 pb-2.5">
          <span className="text-[20px] leading-none">‹</span>
          <AppAvatar name="Chidi Eze" size={34} />
          <span className="flex-1 leading-tight">
            <span className="block text-[14px] font-bold">Chidi Eze</span>
            <AnimatePresence mode="wait">
              <motion.span key={step.peer} className="block text-[11px] text-[#8C8C8C]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                {step.peer}
              </motion.span>
            </AnimatePresence>
          </span>
          <Phone size={17} />
          <Video size={18} />
        </div>

        <div className="flex gap-1.5 overflow-hidden px-3 py-2">
          <span className="flex shrink-0 items-center gap-1 rounded-full bg-black px-2.5 py-1 text-[10.5px] font-semibold text-white">
            <Languages size={11} /> Translate to
          </span>
          {FLAGS.map((item, index) => (
            <span
              key={item.label}
              className={cn(
                'flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[10.5px] font-semibold',
                index === 0 ? 'border-black bg-white' : 'border-black/10 bg-[#E5E5E5]',
              )}
            >
              {item.flag} {item.label}
            </span>
          ))}
        </div>

        <div className="relative flex flex-1 flex-col justify-end gap-2.5 overflow-hidden px-3 pb-2">
          <AnimatePresence initial={false}>
            {step.messages >= 1 && (
              <motion.div key="m1" layout initial={{ opacity: 0, y: 16, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={SPRING} className="flex flex-col items-start gap-1" style={{ originX: 0 }}>
                <div className={cn(BUBBLE, 'rounded-bl-md bg-white')}>
                  Kedu? Ị bịarutela n'ọnụ ụzọ ámá?
                  <AnimatePresence>
                    {step.translated && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-1.5 border-t border-black/10 pt-1.5 text-[#4a4a4a]">
                        How are you? Have you reached the gate?
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <span className={cn('flex items-center gap-1 rounded-full px-2 py-[3px] text-[10px] font-semibold transition-colors duration-300', step.translated ? 'bg-black text-white' : 'bg-[#E5E5E5] text-black')}>
                  🇳🇬 Igbo → 🇬🇧 English
                </span>
              </motion.div>
            )}
            {step.messages >= 2 && (
              <motion.div key="m2" layout initial={{ opacity: 0, y: 16, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={SPRING} className="flex flex-col items-end" style={{ originX: 1 }}>
                <div className={cn(BUBBLE, 'rounded-br-md bg-black text-white')}>Yes! I am at the gate</div>
                <span className="mt-0.5 flex items-center gap-1 text-[9.5px] text-[#8C8C8C]">
                  9:41 <CheckCheck size={11} />
                </span>
              </motion.div>
            )}
            {step.messages >= 3 && (
              <motion.div key="m3" layout initial={{ opacity: 0, y: 16, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={SPRING} className="relative flex flex-col items-start" style={{ originX: 0 }}>
                <motion.span className="absolute top-2 -left-1 grid size-6 place-items-center rounded-full bg-black/8" animate={{ opacity: step.swiping ? 1 : 0, scale: step.swiping ? 1 : 0.4 }}>
                  <Reply size={12} />
                </motion.span>
                <motion.div
                  className={cn(BUBBLE, 'relative z-10 rounded-bl-md bg-white')}
                  animate={{ x: step.swiping ? 34 : 0, scale: step.holding ? 1.04 : 1 }}
                  transition={SPRING}
                >
                  Ọ dị mma! I'm waving at you 👋
                </motion.div>
                <AnimatePresence>
                  {step.reaction && (
                    <motion.span
                      initial={{ scale: 0, y: -6 }}
                      animate={{ scale: 1, y: 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 14 }}
                      className="relative z-20 -mt-2 ml-3 rounded-full border-2 border-[#F2F2F2] bg-[#25C26E] px-1.5 py-0.5 text-[11px]"
                    >
                      ❤️
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
            {step.messages >= 4 && (
              <motion.div key="m4" layout initial={{ opacity: 0, y: 16, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={SPRING} className="flex flex-col items-end" style={{ originX: 1 }}>
                <div className={cn(BUBBLE, 'rounded-br-md bg-black text-white')}>
                  <span className="mb-1 block rounded-lg border-l-2 border-white/60 bg-white/12 px-2 py-1 text-[10.5px] text-white/75">Ọ dị mma! I'm waving at you 👋</span>
                  Coming now
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {step.holding && (
              <motion.div className="absolute inset-0 z-0 bg-black/25" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            )}
          </AnimatePresence>
          <AnimatePresence>
            {step.holding && (
              <motion.div
                className="absolute bottom-[86px] left-3 z-30 flex items-center gap-1 rounded-full bg-white px-2 py-1.5 shadow-[0_8px_24px_#0003]"
                initial={{ opacity: 0, scale: 0.6, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={SPRING}
              >
                {REACTIONS.map((emoji, index) => (
                  <motion.span
                    key={emoji}
                    className={cn('grid size-8 place-items-center rounded-full text-[18px]', index === 0 && 'bg-[#E5E5E5]')}
                    initial={{ scale: 0 }}
                    animate={{ scale: index === 0 ? [1, 1.3, 1.15] : 1 }}
                    transition={{ delay: index * 0.04, duration: 0.5 }}
                  >
                    {emoji}
                  </motion.span>
                ))}
                <span className="grid size-8 place-items-center rounded-full bg-[#E5E5E5]">
                  <Plus size={14} />
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mx-3 mb-6">
          <AnimatePresence>
            {step.quoting && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mb-1.5 overflow-hidden rounded-xl border-l-2 border-black bg-[#E5E5E5] px-2.5 py-1.5 text-[10.5px]">
                <span className="block font-bold">Chidi Eze</span>
                Ọ dị mma! I'm waving at you 👋
              </motion.div>
            )}
          </AnimatePresence>
          <div className="flex items-center gap-2">
            <span className="grid size-9 place-items-center rounded-full bg-[#E5E5E5]">
              <Plus size={16} />
            </span>
            <span className="flex h-9 flex-1 items-center rounded-full bg-[#E5E5E5] px-3.5 text-[12px]">
              {step.draft ? (
                <>
                  {step.draft}
                  <span className="ml-px h-3.5 w-px animate-caret bg-black" />
                </>
              ) : (
                <span className="text-[#8C8C8C]">Message</span>
              )}
            </span>
            <span className="grid size-9 place-items-center rounded-full bg-black text-white">{step.draft ? <Send size={15} /> : <Mic size={15} />}</span>
          </div>
        </div>
      </AppPhone>
    </div>
  );
}
