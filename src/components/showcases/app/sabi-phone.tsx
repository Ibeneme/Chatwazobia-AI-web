import { AnimatePresence, motion } from 'framer-motion';
import { Mic, Send } from 'lucide-react';
import { useState } from 'react';

import { AppPhone } from '@/components/showcases/app/phone';
import { useLive } from '@/lib/hooks/use-live';
import { useLoop } from '@/lib/hooks/use-loop';
import { SPRING } from '@/lib/motion';

/* Uncle Sabi, the AI helper: ask anything in any language and get an answer in yours. */

const TURNS = [
  { me: true, text: 'Uncle Sabi, how do I say "thank you" in Hausa?' },
  { me: false, text: 'You say "Na gode". To be extra polite: "Na gode sosai", meaning thank you very much.' },
  { me: true, text: 'Write a short birthday wish for my mum in Yoruba' },
  { me: false, text: 'Ẹ kú ọjọ́ ìbí, Màmá mi! Ọlọ́run á fi ẹ̀mí gígùn àti ayọ̀ kẹ́ yín.' },
];

export function SabiPhone() {
  const { ref, inView, reduce } = useLive(0.3);
  const [shown, setShown] = useState(reduce ? TURNS.length : 0);
  const [thinking, setThinking] = useState(false);

  useLoop(inView && !reduce, async (wait) => {
    setShown(0);
    await wait(600);
    for (let index = 0; index < TURNS.length; index++) {
      if (!TURNS[index]!.me) {
        setThinking(true);
        await wait(1300);
        setThinking(false);
      }
      setShown(index + 1);
      await wait(TURNS[index]!.me ? 700 : 2000);
    }
    await wait(2000);
  });

  return (
    <div ref={ref}>
      <AppPhone label="Uncle Sabi answering questions about Hausa and writing a Yoruba birthday wish">
        <div className="flex flex-col items-center pt-2 pb-3">
          <img src="/images/app/uncle-sabi.png" alt="" className="size-16 rounded-full" />
          <span className="mt-1.5 text-[16px] font-bold">Uncle Sabi</span>
          <span className="text-[11px] text-[#8C8C8C]">Ask me anything, in any language</span>
        </div>
        <div className="flex flex-1 flex-col justify-end gap-2.5 overflow-hidden px-3.5 pb-2">
          <AnimatePresence initial={false}>
            {TURNS.slice(0, shown).map((turn) => (
              <motion.div
                key={turn.text}
                layout
                initial={{ opacity: 0, y: 14, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={SPRING}
                className={turn.me ? 'max-w-[80%] self-end rounded-[18px] rounded-br-md bg-white px-3 py-2 text-[12.5px] font-medium text-black' : 'max-w-[86%] self-start rounded-[18px] rounded-bl-md bg-[#1F1F1F] px-3 py-2 text-[12.5px] leading-snug'}
              >
                {turn.text}
              </motion.div>
            ))}
            {thinking && (
              <motion.div key="dots" className="flex gap-1 self-start rounded-[18px] bg-[#1F1F1F] px-3.5 py-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                {[0, 1, 2].map((dot) => (
                  <motion.span key={dot} className="size-1.5 rounded-full bg-white" animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: dot * 0.15 }} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="mx-3 mb-7 flex items-center gap-2">
          <span className="flex h-10 flex-1 items-center rounded-full bg-[#141414] px-4 text-[12px] text-[#8C8C8C]">Ask Uncle Sabi</span>
          <span className="grid size-10 place-items-center rounded-full bg-[#141414]">
            <Mic size={16} />
          </span>
          <span className="grid size-10 place-items-center rounded-full bg-white text-black">
            <Send size={15} />
          </span>
        </div>
      </AppPhone>
    </div>
  );
}
