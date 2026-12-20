import { motion } from 'framer-motion';
import { BookOpen, Home, Settings } from 'lucide-react';
import { useCallback, useState } from 'react';

import { HomeWheel, WHEEL_FEATURES } from '@/components/showcases/app/home-wheel';
import { AppAvatar, AppPhone, APP_GREEN } from '@/components/showcases/app/phone';
import { useLive } from '@/lib/hooks/use-live';

/* The app's home screen, animated as the app animates it (app/(tabs)/index.tsx): the top bar,
   the wheel and the games banner arrive one after another; the avatar pulses; the wheel turns
   by itself (and by drag, arrows or a click); the banner's light sweeps across it, its green
   edge breathes and the gamepad floats; the page dot stretches into a pill. */

const ENTER = { type: 'spring', stiffness: 140, damping: 16, mass: 0.9 } as const;
const WHEEL_WIDTH = 254;

function PulsingAvatar({ run }: { run: boolean }) {
  return (
    <span className="relative grid place-items-center">
      {run ? (
        <motion.span
          className="absolute size-[46px] rounded-full border-2"
          style={{ borderColor: APP_GREEN }}
          animate={{ opacity: [0, 0.7, 0], scale: [1, 1.8] }}
          transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 0.6, ease: 'linear', opacity: { times: [0, 0.2, 1], duration: 2.2, repeat: Infinity, repeatDelay: 0.6 } }}
        />
      ) : null}
      <AppAvatar name="Ada Obi" size={46} />
    </span>
  );
}

function GamesBanner({ run }: { run: boolean }) {
  return (
    <div className="relative flex h-[96px] items-center overflow-hidden rounded-[24px] bg-[#FFFFFF1F] pl-5">
      <motion.span
        className="pointer-events-none absolute -top-10 -right-[50px] size-[170px] rounded-full"
        style={{ background: `radial-gradient(circle, ${APP_GREEN}8c 0%, ${APP_GREEN}26 60%, transparent 100%)` }}
        animate={run ? { opacity: [0.45, 0.95] } : { opacity: 0.7 }}
        transition={{ duration: 3, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
      />
      {run ? (
        <motion.span
          className="pointer-events-none absolute -top-10 left-0 h-[180px] w-[46px] bg-white/8"
          style={{ rotate: 18 }}
          initial={{ x: -80 }}
          animate={{ x: [-80, 330] }}
          transition={{ duration: 1.1, delay: 0.9, repeat: Infinity, repeatDelay: 2.6, ease: 'linear' }}
        />
      ) : null}
      <span className="relative flex w-[62%] flex-col gap-1.5">
        <span className="text-[15px] leading-tight font-bold">Games are here!</span>
        <span className="text-[9.5px] leading-snug text-[#8C8C8C]">Danfo Run, Ludo, Whot, Ayo and word games</span>
      </span>
      <motion.img
        src="/images/app/gamepad.png"
        alt=""
        className="absolute -top-2 -right-1 h-[112px] w-[80px] object-contain"
        animate={run ? { y: [3, -5], rotate: [-5, 5] } : { y: 0, rotate: 0 }}
        transition={{ duration: 2.4, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
      />
      <motion.span
        className="pointer-events-none absolute inset-0 rounded-[24px] border"
        style={{ borderColor: APP_GREEN }}
        animate={run ? { opacity: [0.15, 0.55] } : { opacity: 0.3 }}
        transition={{ duration: 3, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
      />
    </div>
  );
}

export function HomePhone() {
  const { ref, inView, reduce } = useLive(0.3);
  const run = inView && !reduce;
  const [page, setPage] = useState(0);
  const onChange = useCallback((index: number) => setPage(index), []);
  const shown = inView || reduce;

  const rise = (from: number, delay: number) => ({
    initial: reduce ? false : ({ opacity: 0, y: from } as const),
    animate: shown ? { opacity: 1, y: 0 } : undefined,
    transition: { ...ENTER, delay },
  });

  return (
    <div ref={ref} className="text-left">
      <AppPhone label="The ChatWazobia home screen: a green wheel of Chat, Call, Studio and Games that turns by itself">
        <img src="/images/app/home-bg.png" alt="" className="pointer-events-none absolute inset-0 size-full object-cover" />
        <div className="relative flex flex-1 flex-col items-center px-4 pb-[86px]">
          <motion.div className="mt-2.5 flex w-full items-center gap-2.5" {...rise(-18, 0)}>
            <PulsingAvatar run={run} />
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block truncate text-[11px] text-[#8C8C8C]">Good morning</span>
              <span className="block truncate text-[15px] font-bold">Ada Obi</span>
            </span>
            <span className="relative grid size-[46px] place-items-center rounded-full border border-white/20 bg-[#141414d9]">
              <BookOpen size={20} />
              <span className="absolute top-0.5 right-0.5 size-[11px] rounded-full border-2 border-black bg-white" />
            </span>
          </motion.div>

          <motion.div
            className="flex flex-1 items-center justify-center"
            initial={reduce ? false : { opacity: 0, scale: 0.86 }}
            animate={shown ? { opacity: 1, scale: 1 } : undefined}
            transition={{ ...ENTER, delay: 0.12 }}
          >
            <HomeWheel width={WHEEL_WIDTH} run={run} onChange={onChange} autoTurn />
          </motion.div>

          <motion.div className="w-full" {...rise(40, 0.24)}>
            <GamesBanner run={run} />
          </motion.div>

          <motion.div className="mt-3.5 flex gap-[5px]" {...rise(10, 0.36)}>
            {WHEEL_FEATURES.map((feature, index) => (
              <motion.span
                key={feature.key}
                className="h-[5px] rounded-full"
                animate={{ width: index === page ? 16 : 5, backgroundColor: index === page ? '#FFFFFF' : '#8C8C8C80' }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              />
            ))}
          </motion.div>
        </div>

        <div className="absolute inset-x-0 bottom-5 flex justify-center">
          <div className="flex items-center gap-1 rounded-full border border-white/20 bg-[#141414d9] p-1.5 backdrop-blur">
            <span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-black">
              <Home size={14} /> Home
            </span>
            <span className="grid size-9 place-items-center">
              <Settings size={16} />
            </span>
            <span className="flex items-center gap-1.5 pr-3 text-[11px] font-semibold">
              <img src="/images/app/uncle-sabi.png" alt="" className="size-7 rounded-full" />
              Uncle Sabi
            </span>
          </div>
        </div>
      </AppPhone>
    </div>
  );
}
