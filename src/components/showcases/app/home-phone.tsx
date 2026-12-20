import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Gamepad2, Home, MessageSquareText, Phone, Settings, Sparkles } from 'lucide-react';
import { useState } from 'react';

import { AppAvatar, AppPhone, APP_GREEN } from '@/components/showcases/app/phone';
import { useLive } from '@/lib/hooks/use-live';
import { useLoop } from '@/lib/hooks/use-loop';
import { SOFT_SPRING } from '@/lib/motion';

/* The app's home screen: greeting, guide button, the turning feature wheel, a banner that
   changes with the wheel, page dots and the floating tab bar. Turns by itself while on screen. */

const TILES = [
  { label: 'Chat', icon: MessageSquareText, banner: ['Translated chats', 'Read every message in your language'] },
  { label: 'Call', icon: Phone, banner: ['Calls with captions', 'Voice, video and screen sharing'] },
  { label: 'Studio', icon: Sparkles, banner: ['Studio', 'Make pictures and voices with AI'] },
  { label: 'Games', icon: Gamepad2, banner: ['Games are here!', 'Danfo Run, Ludo, Whot, Ayo and word games'] },
] as const;

const RADIUS = 104;

export function HomePhone() {
  const { ref, inView, reduce } = useLive(0.3);
  const [turn, setTurn] = useState(0);

  useLoop(inView && !reduce, async (wait) => {
    await wait(2600);
    setTurn((value) => value + 1);
  });

  const active = ((turn % TILES.length) + TILES.length) % TILES.length;
  const tile = TILES[active]!;

  return (
    <div ref={ref}>
      <AppPhone label="The ChatWazobia home screen with its turning feature wheel">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,#14D16333,transparent_55%)]" />
        <div className="relative flex items-center gap-2.5 px-4 pt-2">
          <span className="relative">
            <AppAvatar name="Ada Obi" size={40} />
            <span className="absolute inset-0 animate-ring-out rounded-full border-2 border-[#14D163]" />
          </span>
          <span className="flex-1 leading-tight">
            <span className="block text-[11px] text-[#8C8C8C]">Good morning</span>
            <span className="block text-[16px] font-bold">Ada Obi</span>
          </span>
          <span className="relative grid size-10 place-items-center rounded-full border border-white/15 bg-white/7">
            <BookOpen size={16} />
            <span className="absolute top-0.5 right-0.5 size-2.5 rounded-full border-2 border-black bg-white" />
          </span>
        </div>

        <div className="relative mt-3 flex flex-1 items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.span
              key={tile.label}
              className="absolute top-1 text-[14px] font-semibold"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
            >
              {tile.label}
            </motion.span>
          </AnimatePresence>
          <div className="relative size-[250px]">
            <div className="absolute inset-[22px] rounded-full border-2" style={{ borderColor: APP_GREEN }} />
            <div className="absolute inset-[60px] rounded-full bg-[radial-gradient(circle,#14D16340,transparent_70%)]" />
            <motion.div className="absolute inset-0" animate={{ rotate: -turn * 90 }} transition={SOFT_SPRING}>
              {TILES.map((item, index) => {
                const angle = (index * 90 - 90) * (Math.PI / 180);
                const Icon = item.icon;
                const on = index === active;
                return (
                  <motion.span
                    key={item.label}
                    className="absolute grid size-[62px] place-items-center rounded-[20px] border border-white/15 bg-[#141414]"
                    style={{ left: 125 + Math.cos(angle) * RADIUS - 31, top: 125 + Math.sin(angle) * RADIUS - 31 }}
                    animate={{ rotate: turn * 90, scale: on ? 1.12 : 0.9, opacity: on ? 1 : 0.75 }}
                    transition={SOFT_SPRING}
                  >
                    {on ? <span className="absolute inset-0 rounded-[20px] shadow-[0_0_34px_6px_#14D16366]" /> : null}
                    <Icon size={on ? 26 : 22} color={on ? '#DAD6CF' : APP_GREEN} />
                  </motion.span>
                );
              })}
            </motion.div>
          </div>
        </div>

        <div className="relative mx-3.5 mb-2 h-[78px] overflow-hidden rounded-[22px] border border-white/12 bg-[#141414]">
          <AnimatePresence mode="wait">
            <motion.div
              key={tile.label}
              className="absolute inset-0 flex items-center gap-3 px-4"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35 }}
            >
              <span className="flex-1">
                <span className="block text-[15px] font-bold">{tile.banner[0]}</span>
                <span className="block text-[11px] leading-snug text-[#8C8C8C]">{tile.banner[1]}</span>
              </span>
              {tile.label === 'Games' ? (
                <img src="/images/app/gamepad.png" alt="" className="h-[74px] w-auto translate-y-2" />
              ) : (
                <img src="/images/app/sparkles.png" alt="" className="size-12" />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mb-2 flex justify-center gap-1.5">
          {TILES.map((item, index) => (
            <motion.span
              key={item.label}
              className="h-[5px] rounded-full"
              animate={{ width: index === active ? 16 : 5, backgroundColor: index === active ? '#FFFFFF' : '#8C8C8C80' }}
            />
          ))}
        </div>

        <div className="mx-auto mb-5 flex items-center gap-1 rounded-full border border-white/12 bg-[#141414] p-1.5">
          <span className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[12px] font-semibold text-black">
            <Home size={14} /> Home
          </span>
          <span className="grid size-9 place-items-center">
            <Settings size={16} />
          </span>
          <span className="flex items-center gap-1.5 pr-3 text-[12px] font-semibold">
            <img src="/images/app/uncle-sabi.png" alt="" className="size-7 rounded-full" />
            Uncle Sabi
          </span>
        </div>
      </AppPhone>
    </div>
  );
}
