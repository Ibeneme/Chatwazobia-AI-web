import { AnimatePresence, motion } from 'framer-motion';
import { Check, Radar } from 'lucide-react';
import { useState } from 'react';

import { AppAvatar, AppPhone, APP_GREEN } from '@/components/showcases/app/phone';
import { useLive } from '@/lib/hooks/use-live';
import { useLoop } from '@/lib/hooks/use-loop';
import { SPRING } from '@/lib/motion';

/* TapConnect: hold two phones close and swap contact details. Plays: searching with a green
   radar, a person nearby appears, you connect, a tick bursts and their card is saved. */

type Phase = 'search' | 'found' | 'done';

export function TapConnectPhone() {
  const { ref, inView, reduce } = useLive(0.3);
  const [phase, setPhase] = useState<Phase>(reduce ? 'done' : 'search');

  useLoop(inView && !reduce, async (wait) => {
    setPhase('search');
    await wait(2600);
    setPhase('found');
    await wait(2200);
    setPhase('done');
    await wait(3000);
  });

  return (
    <div ref={ref}>
      <AppPhone label="TapConnect finding a person nearby and swapping contact details">
        <div className="mx-3 mt-1 rounded-[26px] bg-white p-4 text-black">
          <span className="mb-2 grid size-10 place-items-center rounded-full" style={{ backgroundColor: APP_GREEN }}>
            <Radar size={18} color="#fff" />
          </span>
          <span className="block text-[18px] font-bold">TapConnect</span>
          <span className="block text-[11.5px] text-[#555]">Swap contact details with people nearby. Hold your phones close.</span>
        </div>

        <div className="relative flex flex-1 items-center justify-center">
          {[0, 0.8, 1.6].map((delay) => (
            <motion.span
              key={delay}
              className="absolute size-[90px] rounded-full border-2"
              style={{ borderColor: APP_GREEN }}
              animate={phase === 'search' ? { scale: [1, 2.6], opacity: [0.7, 0] } : { scale: 1, opacity: 0 }}
              transition={{ duration: 2.4, repeat: phase === 'search' ? Infinity : 0, delay, ease: 'easeOut' }}
            />
          ))}
          <AnimatePresence mode="wait">
            {phase === 'done' ? (
              <motion.span key="done" className="relative grid size-[96px] place-items-center rounded-full" style={{ backgroundColor: APP_GREEN }} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 12 }}>
                {Array.from({ length: 10 }, (_, index) => {
                  const angle = (index / 10) * Math.PI * 2;
                  return (
                    <motion.span
                      key={index}
                      className="absolute size-2 rounded-full"
                      style={{ backgroundColor: APP_GREEN }}
                      initial={{ x: 0, y: 0, opacity: 1 }}
                      animate={{ x: Math.cos(angle) * 80, y: Math.sin(angle) * 80, opacity: 0 }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                    />
                  );
                })}
                <Check size={44} color="#fff" strokeWidth={3} />
              </motion.span>
            ) : (
              <motion.span key="me" className="relative" exit={{ scale: 0 }}>
                <AppAvatar name="Ada Obi" size={90} />
              </motion.span>
            )}
          </AnimatePresence>
          <AnimatePresence>
            {phase === 'found' && (
              <motion.span className="absolute top-[12%] right-[14%]" initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ x: -70, y: 80, scale: 0.3, opacity: 0 }} transition={SPRING}>
                <AppAvatar name="Kemi Ade" size={54} ring />
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div className="mx-3 mb-7 min-h-[132px]">
          <AnimatePresence mode="wait">
            {phase === 'search' && (
              <motion.span key="s" className="block text-center text-[13px] text-[#8C8C8C]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                Looking for people nearby…
              </motion.span>
            )}
            {phase === 'found' && (
              <motion.div key="f" className="rounded-2xl bg-[#141414] p-3.5" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={SPRING}>
                <span className="mb-3 flex items-center gap-2.5">
                  <AppAvatar name="Kemi Ade" size={38} />
                  <span className="leading-tight">
                    <span className="block text-[13.5px] font-bold">Kemi Ade</span>
                    <span className="block text-[11px] text-[#8C8C8C]">Product designer · nearby</span>
                  </span>
                </span>
                <motion.span className="block rounded-full py-2.5 text-center text-[12.5px] font-bold text-black" style={{ backgroundColor: APP_GREEN }} animate={{ scale: [1, 1, 0.94, 1] }} transition={{ duration: 1.8, times: [0, 0.75, 0.88, 1] }}>
                  Connect
                </motion.span>
              </motion.div>
            )}
            {phase === 'done' && (
              <motion.div key="d" className="rounded-2xl bg-white p-3.5 text-black" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={SPRING}>
                <span className="block text-[11px] font-semibold" style={{ color: '#0a9e48' }}>
                  Contact saved
                </span>
                <span className="block text-[15px] font-bold">Kemi Ade</span>
                <span className="block text-[11.5px] text-[#555]">+234 802 555 0177 · kemi@studio.ng</span>
                <span className="mt-2 inline-block rounded-full bg-[#F2F2F2] px-2.5 py-1 text-[10.5px] font-semibold">Professional profile</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </AppPhone>
    </div>
  );
}
