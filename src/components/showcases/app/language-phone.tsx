import { AnimatePresence, motion } from 'framer-motion';
import { Check, Info, Search, Star } from 'lucide-react';
import { useState } from 'react';

import { AppHeader, AppPhone } from '@/components/showcases/app/phone';
import { cn } from '@/lib/cn';
import { useLive } from '@/lib/hooks/use-live';
import { useLoop } from '@/lib/hooks/use-loop';
import { SPRING } from '@/lib/motion';

/* "Translate to": pick a region and its languages come first (Nigeria puts Igbo, Hausa and
   Yoruba on top), swipe a language left to favourite it or open its details, and read about it
   in a bottom sheet. */

const REGIONS = ['🌍 All', '🇳🇬 Nigeria', '🇬🇭 Ghana', '🇿🇦 South Africa', '🇨🇲 Cameroon'];
const ALL = ['Afrikaans', 'Akan', 'Amharic', 'Arabic', 'Bambara', 'Chinese'];
const NIGERIA = ['Igbo', 'Hausa', 'Yoruba', 'Edo', 'Efik', 'Esan', 'Fulfulde', 'Ijaw'];
const PEOPLE = ['Chinua Achebe', 'Nnamdi Azikiwe', 'Chimamanda Ngozi Adichie', 'Ngozi Okonjo-Iweala', 'Flavour'];

type Phase = 'all' | 'nigeria' | 'swipe' | 'favourite' | 'sheet';

export function LanguagePhone() {
  const { ref, inView, reduce } = useLive(0.3);
  const [phase, setPhase] = useState<Phase>(reduce ? 'nigeria' : 'all');

  useLoop(inView && !reduce, async (wait) => {
    setPhase('all');
    await wait(1600);
    setPhase('nigeria');
    await wait(1800);
    setPhase('swipe');
    await wait(1500);
    setPhase('favourite');
    await wait(1200);
    setPhase('sheet');
    await wait(4200);
  });

  const nigeria = phase !== 'all';
  const list = nigeria ? NIGERIA : ALL;
  const favourite = phase === 'favourite' || phase === 'sheet';

  return (
    <div ref={ref}>
      <AppPhone label="The Translate to list filtered to Nigeria, with a swipe to favourite Igbo and its details sheet">
        <AppHeader title="Translate to" />
        <div className="mx-4 mb-2.5 flex h-9 items-center gap-2 rounded-full bg-[#141414] px-3.5 text-[12px] text-[#8C8C8C]">
          <Search size={14} /> Search 300+ languages
        </div>
        <div className="mb-2 flex gap-1.5 overflow-hidden px-4">
          {REGIONS.map((region, index) => (
            <span key={region} className={cn('shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors duration-300', (index === 1) === nigeria ? 'border-white bg-white text-black' : 'border-white/20 bg-[#2B2B2B]')}>
              {region}
            </span>
          ))}
        </div>
        {favourite ? <span className="px-4 pb-1 font-mono text-[9.5px] tracking-wider text-[#8C8C8C]">FAVOURITES</span> : null}

        <div className="flex flex-col px-4">
          <AnimatePresence initial={false} mode="popLayout">
            {list.map((language, index) => (
              <motion.div key={language} layout initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ ...SPRING, delay: index * 0.03 }} className="relative overflow-hidden border-b border-white/8">
                {index === 0 && nigeria ? (
                  <div className="absolute inset-y-0 right-0 flex">
                    <span className="flex w-[64px] flex-col items-center justify-center gap-0.5 bg-[#2B2B2B] text-[9.5px] font-semibold">
                      <Star size={14} fill={favourite ? '#fff' : 'none'} /> {favourite ? 'Unfavourite' : 'Favourite'}
                    </span>
                    <span className="flex w-[64px] flex-col items-center justify-center gap-0.5 bg-white text-[9.5px] font-semibold text-black">
                      <Info size={14} /> Details
                    </span>
                  </div>
                ) : null}
                <motion.div
                  className={cn('relative flex items-center gap-2 py-2.5 text-[13.5px] font-medium', index === 0 && nigeria ? 'bg-white px-3 text-black' : 'bg-black')}
                  animate={{ x: index === 0 && (phase === 'swipe' || phase === 'favourite') ? -128 : 0 }}
                  transition={SPRING}
                >
                  {index === 0 && favourite ? <Star size={13} fill="#000" /> : null}
                  <span className="flex-1">{language}</span>
                  {index === 0 && nigeria ? <Check size={15} /> : null}
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {phase === 'sheet' && (
            <>
              <motion.div className="absolute inset-0 z-30 bg-black/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
              <motion.div className="absolute inset-x-0 bottom-0 z-40 h-[66%] rounded-t-[28px] border-t border-white/12 bg-[#141414] px-4 pt-2.5" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', stiffness: 260, damping: 30 }}>
                <span className="mx-auto mb-3 block h-1 w-10 rounded-full bg-white/30" />
                <span className="block text-[20px] font-bold">Igbo</span>
                <span className="mb-2 block font-mono text-[9.5px] tracking-wider text-[#8C8C8C]">SPOKEN IN</span>
                <div className="mb-1.5 flex flex-wrap gap-1">
                  {['Anambra', 'Enugu', 'Imo', 'Abia', 'Ebonyi', 'Delta'].map((state, index) => (
                    <motion.span key={state} className="rounded-full bg-[#2B2B2B] px-2 py-0.5 text-[10.5px]" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 + index * 0.05 }}>
                      {state}
                    </motion.span>
                  ))}
                </div>
                <span className="mb-3 block text-[11px] text-[#BDBDBD]">About 45 million speakers</span>
                <span className="mb-1.5 block font-mono text-[9.5px] tracking-wider text-[#8C8C8C]">WELL-KNOWN PEOPLE</span>
                {PEOPLE.map((person, index) => (
                  <motion.span key={person} className="flex items-center gap-2 py-1 text-[12px]" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + index * 0.08 }}>
                    <span className="grid size-5 place-items-center rounded-full bg-white text-[10px] font-bold text-black">{index + 1}</span>
                    {person}
                  </motion.span>
                ))}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </AppPhone>
    </div>
  );
}
