import { AnimatePresence, motion } from 'framer-motion';
import { Captions, Maximize2, Mic, MicOff, MonitorUp, PhoneOff, SmilePlus, Video, Volume2 } from 'lucide-react';
import { useEffect, useState } from 'react';

import { AppAvatar, AppPhone, APP_GREEN, APP_RED } from '@/components/showcases/app/phone';
import { cn } from '@/lib/cn';
import { useLive } from '@/lib/hooks/use-live';
import { useLoop } from '@/lib/hooks/use-loop';
import { SPRING } from '@/lib/motion';
import { formatClock } from '@/lib/pointer';

/* One call from start to finish, the way the app behaves: calling, ringing, connected with
   live translated captions, a request to switch to video (the other person approves), floating
   reactions, a request to share the screen, the shared screen full size with a button back to
   the call, then hanging up. */

type Phase = 'calling' | 'ringing' | 'connected' | 'videoAsk' | 'video' | 'shareAsk' | 'share' | 'ended';

const CALL_REACTIONS = ['👏', '❤️', '😂', '😮', '👍'];

const CAPTIONS = [
  { from: 'Ẹ káàárọ̀! Ṣé ẹ ti múra?', to: 'Good morning! Are you ready?' },
  { from: 'Mo fẹ́ fi ìwé náà hàn yín.', to: 'I want to show you the document.' },
];

export function CallPhone() {
  const { ref, inView, reduce } = useLive(0.3);
  const [phase, setPhase] = useState<Phase>(reduce ? 'video' : 'calling');
  const [seconds, setSeconds] = useState(0);
  const [caption, setCaption] = useState(0);
  const [floating, setFloating] = useState<{ id: number; emoji: string; x: number }[]>([]);
  const [muted, setMuted] = useState(false);

  const live = phase !== 'calling' && phase !== 'ringing' && phase !== 'ended';
  useEffect(() => {
    if (!live || !inView) return;
    const id = setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => clearInterval(id);
  }, [live, inView]);

  useLoop(inView && !reduce, async (wait) => {
    setPhase('calling');
    setSeconds(0);
    setCaption(0);
    setMuted(false);
    setFloating([]);
    await wait(1800);
    setPhase('ringing');
    await wait(1800);
    setPhase('connected');
    await wait(2400);
    setCaption(1);
    await wait(1600);
    setMuted(true);
    await wait(900);
    setMuted(false);
    setPhase('videoAsk');
    await wait(2200);
    setPhase('video');
    await wait(700);
    for (let index = 0; index < 7; index++) {
      const emoji = CALL_REACTIONS[index % CALL_REACTIONS.length]!;
      setFloating((list) => [...list.slice(-5), { id: Date.now() + index, emoji, x: 20 + ((index * 37) % 60) }]);
      await wait(260);
    }
    await wait(1400);
    setPhase('shareAsk');
    await wait(2200);
    setPhase('share');
    await wait(3600);
    setPhase('video');
    await wait(1200);
    setPhase('ended');
    await wait(2200);
  });

  const status = phase === 'calling' ? 'Calling…' : phase === 'ringing' ? 'Ringing…' : phase === 'ended' ? `Call ended · ${formatClock(seconds)}` : formatClock(seconds);
  const videoOn = phase === 'video' || phase === 'shareAsk' || phase === 'share';

  return (
    <div ref={ref}>
      <AppPhone label="A call that rings, connects with translated captions, switches to video and shares a screen">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,#ffffff14,transparent_60%)]" />

        <AnimatePresence>
          {videoOn && (
            <motion.div className="absolute inset-0 overflow-hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,#5a5a5a,#1a1a1a_62%,#0a0a0a)]" />
              <div className="absolute top-[24%] left-1/2 size-[120px] -translate-x-1/2 rounded-full bg-[#9a9a9a]/70 blur-[1px]" />
              <div className="absolute top-[46%] left-1/2 h-[260px] w-[230px] -translate-x-1/2 rounded-t-[120px] bg-[#7a7a7a]/60" />
              <motion.div className="absolute top-[54px] right-3 h-[120px] w-[84px] overflow-hidden rounded-2xl border border-white/25 bg-[#2B2B2B]" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={SPRING}>
                <div className="absolute top-5 left-1/2 size-9 -translate-x-1/2 rounded-full bg-[#8C8C8C]" />
                <div className="absolute top-[60px] left-1/2 h-16 w-16 -translate-x-1/2 rounded-t-full bg-[#6b6b6b]" />
                <span className="absolute bottom-1 left-1.5 text-[9px] font-semibold">You</span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className={cn('relative flex flex-col items-center pt-8 transition-all duration-500', videoOn && 'items-start pt-2 pl-4')}>
          {!videoOn && (
            <span className="relative grid place-items-center">
              {(phase === 'calling' || phase === 'ringing') && (
                <>
                  <span className="absolute size-[110px] animate-ring-out rounded-full border-2 border-white/40" />
                  <span className="absolute size-[110px] animate-ring-out-slow rounded-full border border-white/25" />
                </>
              )}
              <AppAvatar name="Tunde Bello" size={110} />
            </span>
          )}
          <span className={cn('font-bold', videoOn ? 'text-[15px]' : 'mt-5 text-[22px]')}>Tunde Bello</span>
          <span className={cn('text-[12.5px] tabular-nums', phase === 'ended' ? 'text-[#E5383B]' : 'text-[#BDBDBD]')}>{status}</span>
        </div>

        <AnimatePresence>
          {(phase === 'connected' || phase === 'videoAsk') && (
            <motion.div className="relative mx-4 mt-8 rounded-2xl border border-white/12 bg-[#141414]/90 p-3" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <span className="mb-1.5 flex items-center gap-1.5 font-mono text-[9.5px] tracking-wider text-[#8C8C8C]">
                <Captions size={12} /> YORUBA → ENGLISH
              </span>
              <AnimatePresence mode="wait">
                <motion.div key={caption} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
                  <span className="block text-[11px] text-[#8C8C8C]">{CAPTIONS[caption]!.from}</span>
                  <span className="block text-[13.5px] font-semibold">{CAPTIONS[caption]!.to}</span>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {phase === 'share' && (
            <motion.div className="absolute inset-x-0 top-[42px] bottom-0 z-10 bg-black" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={SPRING}>
              <div className="flex items-center justify-between px-4 py-2 text-[11px]">
                <span className="flex items-center gap-1.5 font-semibold">
                  <MonitorUp size={13} /> Tunde's screen
                </span>
                <span className="rounded-full bg-white px-2.5 py-1 text-[10.5px] font-semibold text-black">Back to call</span>
              </div>
              <div className="mx-3 rounded-xl bg-white p-3 text-black">
                <span className="block text-[13px] font-bold">Wedding budget</span>
                <span className="mb-2 block text-[10px] text-[#8C8C8C]">Shared live from Tunde's phone</span>
                {[
                  ['Venue', 72],
                  ['Food', 54],
                  ['Aso ebi', 38],
                  ['Music', 26],
                ].map(([label, width]) => (
                  <div key={label as string} className="mb-1.5">
                    <span className="block text-[10px] font-semibold">{label}</span>
                    <motion.span className="block h-2 rounded-full bg-black" initial={{ width: 0 }} animate={{ width: `${width}%` }} transition={{ duration: 0.9, delay: 0.2 }} />
                  </div>
                ))}
              </div>
              <span className="absolute right-3 bottom-24 grid h-[86px] w-[62px] place-items-center rounded-xl border border-white/25 bg-[#2B2B2B]">
                <Maximize2 size={14} />
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
          <AnimatePresence>
            {floating.map((item) => (
              <motion.span
                key={item.id}
                className="absolute bottom-28 text-[26px]"
                style={{ left: `${item.x}%` }}
                initial={{ y: 0, opacity: 0, scale: 0.5 }}
                animate={{ y: -260, opacity: [0, 1, 1, 0], scale: [0.5, 1.2, 1, 0.9] }}
                transition={{ duration: 2.2, ease: 'easeOut' }}
              >
                {item.emoji}
              </motion.span>
            ))}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {(phase === 'videoAsk' || phase === 'shareAsk') && (
            <motion.div className="absolute inset-x-3 top-[38%] z-30 rounded-[22px] border border-white/10 bg-[#141414] p-4" initial={{ opacity: 0, y: 24, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }} transition={SPRING}>
              <span className="mb-2.5 grid size-10 place-items-center rounded-full bg-[#2B2B2B]">{phase === 'videoAsk' ? <Video size={18} /> : <MonitorUp size={18} />}</span>
              <span className="block text-[14px] font-bold">{phase === 'videoAsk' ? 'Tunde wants to turn on video' : 'Tunde wants to share their screen'}</span>
              <span className="mb-3.5 block text-[11.5px] text-[#8C8C8C]">{phase === 'videoAsk' ? 'You will both be on camera.' : 'You will see their screen full size.'}</span>
              <div className="flex gap-2">
                <span className="flex-1 rounded-full bg-[#2B2B2B] py-2 text-center text-[12px] font-semibold">Decline</span>
                <motion.span className="flex-1 rounded-full py-2 text-center text-[12px] font-semibold text-black" style={{ backgroundColor: APP_GREEN }} animate={{ scale: [1, 1, 0.94, 1] }} transition={{ duration: 1.6, times: [0, 0.7, 0.85, 1] }}>
                  Allow
                </motion.span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative z-20 mt-auto mb-7 flex flex-col items-center gap-3">
          {videoOn && phase !== 'share' && (
            <div className="flex gap-1.5 rounded-full bg-black/55 px-2.5 py-1.5 backdrop-blur">
              {CALL_REACTIONS.map((emoji) => (
                <span key={emoji} className="text-[17px]">
                  {emoji}
                </span>
              ))}
            </div>
          )}
          <div className="flex items-center gap-3.5 rounded-full bg-black/50 px-3 py-2 backdrop-blur">
            <span className={cn('grid size-11 place-items-center rounded-full transition-colors', muted ? 'bg-white text-black' : 'bg-white/14')}>{muted ? <MicOff size={18} /> : <Mic size={18} />}</span>
            <span className={cn('grid size-11 place-items-center rounded-full', videoOn ? 'bg-white text-black' : 'bg-white/14')}>
              <Video size={18} />
            </span>
            <span className="grid size-11 place-items-center rounded-full bg-white/14">{videoOn ? <SmilePlus size={18} /> : <Volume2 size={18} />}</span>
            <span className={cn('grid size-11 place-items-center rounded-full', phase === 'share' ? 'bg-white text-black' : 'bg-white/14')}>
              <MonitorUp size={18} />
            </span>
            <motion.span className="grid size-11 place-items-center rounded-full text-white" style={{ backgroundColor: APP_RED }} animate={phase === 'ended' ? { scale: [1, 0.85, 1] } : {}}>
              <PhoneOff size={18} />
            </motion.span>
          </div>
        </div>
      </AppPhone>
    </div>
  );
}
