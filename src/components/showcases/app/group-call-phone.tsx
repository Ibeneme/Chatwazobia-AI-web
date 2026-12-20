import { AnimatePresence, motion } from 'framer-motion';
import { Mic, MicOff, MonitorUp, PhoneOff, SmilePlus, UserPlus, Video } from 'lucide-react';
import { useState } from 'react';

import { AppAvatar, AppPhone, APP_GREEN, APP_RED } from '@/components/showcases/app/phone';
import { cn } from '@/lib/cn';
import { useLive } from '@/lib/hooks/use-live';
import { useLoop } from '@/lib/hooks/use-loop';
import { SPRING } from '@/lib/motion';

/* A group call: up to six people in a grid, a green edge on whoever is talking, reactions that
   pop on a person's tile, someone joining, and anyone sharing their screen. */

const PEOPLE = [
  { name: 'Ada Obi', muted: false },
  { name: 'Musa Bala', muted: true },
  { name: 'Kemi Ade', muted: false },
  { name: 'Chidi Eze', muted: false },
  { name: 'Zainab Umar', muted: true },
  { name: 'Femi Ola', muted: false },
];

export function GroupCallPhone() {
  const { ref, inView, reduce } = useLive(0.3);
  const [count, setCount] = useState(reduce ? 6 : 5);
  const [speaker, setSpeaker] = useState(0);
  const [reaction, setReaction] = useState<{ at: number; emoji: string } | null>(null);
  const [sharing, setSharing] = useState(false);

  useLoop(inView && !reduce, async (wait) => {
    setCount(5);
    setSharing(false);
    setReaction(null);
    for (const at of [0, 2, 3]) {
      setSpeaker(at);
      await wait(1100);
    }
    setReaction({ at: 1, emoji: '😂' });
    await wait(1300);
    setReaction(null);
    setCount(6);
    await wait(1400);
    setReaction({ at: 5, emoji: '👏' });
    setSpeaker(5);
    await wait(1300);
    setReaction(null);
    setSharing(true);
    setSpeaker(2);
    await wait(3400);
    setSharing(false);
    await wait(900);
  });

  return (
    <div ref={ref}>
      <AppPhone label="A group call with six people, reactions on tiles and a shared screen">
        <div className="flex items-center justify-between px-4 pb-2">
          <span>
            <span className="block text-[14px] font-bold">Family meeting</span>
            <span className="block text-[11px] text-[#8C8C8C]">{count} people · 12:04</span>
          </span>
          <span className="grid size-9 place-items-center rounded-full bg-white/10">
            <UserPlus size={16} />
          </span>
        </div>

        <div className="relative flex-1 px-2.5">
          <AnimatePresence>
            {sharing && (
              <motion.div className="absolute inset-x-2.5 top-0 z-10 h-[56%] overflow-hidden rounded-2xl bg-white p-3 text-black" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.85 }} transition={SPRING}>
                <span className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold text-[#8C8C8C]">
                  <MonitorUp size={11} /> Kemi is sharing
                </span>
                <span className="block text-[14px] font-bold">Trip to Calabar</span>
                <div className="mt-2 grid grid-cols-3 gap-1.5">
                  {['Day 1', 'Day 2', 'Day 3'].map((day, index) => (
                    <motion.span key={day} className="rounded-lg bg-[#F2F2F2] p-1.5 text-[10px]" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + index * 0.12 }}>
                      <span className="block font-bold">{day}</span>
                      {['Obudu', 'Carnival', 'Marina'][index]}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <motion.div layout className={cn('grid grid-cols-2 gap-2', sharing && 'pt-[calc(56%+8px)] [&>*]:h-[64px]')}>
            <AnimatePresence initial={false}>
              {PEOPLE.slice(0, count).map((person, index) => (
                <motion.div
                  key={person.name}
                  layout
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  transition={SPRING}
                  className="relative grid h-[118px] place-items-center overflow-hidden rounded-2xl bg-[#1F1F1F]"
                  style={{ boxShadow: index === speaker ? `inset 0 0 0 2px ${APP_GREEN}` : 'inset 0 0 0 1px #ffffff14' }}
                >
                  <AppAvatar name={person.name} size={sharing ? 30 : 46} />
                  <span className="absolute bottom-1.5 left-2 flex items-center gap-1 text-[9.5px] font-semibold">
                    {person.muted ? <MicOff size={10} /> : <Mic size={10} />}
                    {person.name.split(' ')[0]}
                  </span>
                  {index === 5 && count === 6 && !sharing ? (
                    <motion.span className="absolute top-1.5 right-1.5 rounded-full bg-white px-1.5 py-0.5 text-[8.5px] font-bold text-black" initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ delay: 1.2 }}>
                      Joined
                    </motion.span>
                  ) : null}
                  <AnimatePresence>
                    {reaction?.at === index && (
                      <motion.span className="absolute text-[34px]" initial={{ scale: 0, y: 10 }} animate={{ scale: [0, 1.4, 1], y: -6 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.5 }}>
                        {reaction.emoji}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        <div className="mt-2 mb-7 flex justify-center">
          <div className="flex items-center gap-3 rounded-full bg-[#141414] px-3 py-2">
            <span className="grid size-10 place-items-center rounded-full bg-white/14">
              <Mic size={17} />
            </span>
            <span className="grid size-10 place-items-center rounded-full bg-white/14">
              <Video size={17} />
            </span>
            <span className="grid size-10 place-items-center rounded-full bg-white/14">
              <SmilePlus size={17} />
            </span>
            <span className={cn('grid size-10 place-items-center rounded-full', sharing ? 'bg-white text-black' : 'bg-white/14')}>
              <MonitorUp size={17} />
            </span>
            <span className="grid size-10 place-items-center rounded-full" style={{ backgroundColor: APP_RED }}>
              <PhoneOff size={17} />
            </span>
          </div>
        </div>
      </AppPhone>
    </div>
  );
}
