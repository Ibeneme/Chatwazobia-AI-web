import { AnimatePresence, motion } from 'framer-motion';
import { Download, ImageIcon, Mic, Sparkles } from 'lucide-react';
import { useState } from 'react';

import { AppHeader, AppPhone } from '@/components/showcases/app/phone';
import { cn } from '@/lib/cn';
import { useLive } from '@/lib/hooks/use-live';
import { useLoop } from '@/lib/hooks/use-loop';

/* Studio: describe a picture, it is made with AI. Plays: the prompt is typed, a shimmer while it
   works, four pictures fade in, one is picked. The pictures are drawn in CSS, not real output. */

const PROMPT = 'A danfo bus at sunset on Third Mainland Bridge';

const ART = [
  'bg-[linear-gradient(160deg,#ffb347_0%,#ff6a3d_40%,#3a1c4a_100%)]',
  'bg-[linear-gradient(180deg,#f6d365_0%,#fda085_45%,#2b2b52_100%)]',
  'bg-[linear-gradient(150deg,#ff9a56_0%,#c2416b_50%,#1b1b3a_100%)]',
  'bg-[linear-gradient(170deg,#ffd27f_0%,#ff7e5f_50%,#33244d_100%)]',
];

function Bus() {
  return (
    <span className="absolute bottom-[22%] left-[18%] h-[22%] w-[52%] rounded-[6px] bg-[#f4c430] shadow-[inset_0_-4px_0_#1a1a1a]">
      <span className="absolute top-[18%] left-[8%] h-[30%] w-[84%] rounded-sm bg-[#1a1a1a]/70" />
      <span className="absolute -bottom-1.5 left-[14%] size-3 rounded-full bg-[#111]" />
      <span className="absolute right-[14%] -bottom-1.5 size-3 rounded-full bg-[#111]" />
    </span>
  );
}

type Phase = 'typing' | 'making' | 'done';

export function StudioPhone() {
  const { ref, inView, reduce } = useLive(0.3);
  const [text, setText] = useState(reduce ? PROMPT : '');
  const [phase, setPhase] = useState<Phase>(reduce ? 'done' : 'typing');
  const [picked, setPicked] = useState<number | null>(null);

  useLoop(inView && !reduce, async (wait) => {
    setText('');
    setPhase('typing');
    setPicked(null);
    await wait(500);
    for (let index = 1; index <= PROMPT.length; index++) {
      setText(PROMPT.slice(0, index));
      await wait(40);
    }
    await wait(400);
    setPhase('making');
    await wait(2200);
    setPhase('done');
    await wait(1600);
    setPicked(1);
    await wait(2600);
  });

  return (
    <div ref={ref}>
      <AppPhone label="Studio turning a written description into four pictures">
        <AppHeader title="Studio" />
        <div className="mx-4 flex gap-1.5">
          {['Picture', 'Voice', 'Video'].map((tab, index) => (
            <span key={tab} className={cn('flex-1 rounded-full py-1.5 text-center text-[11.5px] font-semibold', index === 0 ? 'bg-white text-black' : 'bg-[#141414] text-[#8C8C8C]')}>
              {tab}
            </span>
          ))}
        </div>

        <div className="mx-4 mt-3 rounded-2xl bg-[#141414] p-3">
          <span className="mb-1 block font-mono text-[9.5px] tracking-wider text-[#8C8C8C]">DESCRIBE IT</span>
          <span className="block min-h-[38px] text-[13px] font-medium">
            {text}
            {phase === 'typing' ? <span className="ml-px inline-block h-3.5 w-px animate-caret bg-white align-middle" /> : null}
          </span>
          <div className="mt-2 flex items-center gap-2">
            <ImageIcon size={15} className="text-[#8C8C8C]" />
            <Mic size={15} className="text-[#8C8C8C]" />
            <span className="ml-auto flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-black">
              <Sparkles size={12} /> Make
            </span>
          </div>
        </div>

        <div className="mx-4 mt-3 grid flex-1 grid-cols-2 gap-2 pb-7">
          {ART.map((art, index) => (
            <div key={art} className="relative overflow-hidden rounded-2xl bg-[#141414]">
              <AnimatePresence>
                {phase === 'making' && <motion.span className="absolute inset-0 animate-sheen bg-[linear-gradient(110deg,transparent_30%,#ffffff1f_50%,transparent_70%)] bg-[length:200%_100%]" exit={{ opacity: 0 }} />}
              </AnimatePresence>
              <AnimatePresence>
                {phase === 'done' && (
                  <motion.div className={cn('absolute inset-0', art)} initial={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} transition={{ duration: 0.7, delay: index * 0.15 }}>
                    <span className="absolute top-[20%] right-[18%] size-8 rounded-full bg-[#ffe9a8]/90" />
                    <span className="absolute inset-x-0 bottom-[18%] h-[6%] bg-[#1a1a1a]/80" />
                    <Bus />
                  </motion.div>
                )}
              </AnimatePresence>
              {picked === index ? (
                <motion.span className="absolute inset-0 rounded-2xl ring-2 ring-white ring-inset" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <span className="absolute right-2 bottom-2 grid size-7 place-items-center rounded-full bg-white text-black">
                    <Download size={13} />
                  </span>
                </motion.span>
              ) : null}
            </div>
          ))}
        </div>
      </AppPhone>
    </div>
  );
}
