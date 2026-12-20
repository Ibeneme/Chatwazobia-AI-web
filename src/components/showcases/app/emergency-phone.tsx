import { AnimatePresence, motion } from 'framer-motion';
import { MessageSquareText, Phone, PhoneOff, Plus, ShieldAlert, Video, X } from 'lucide-react';
import { useState } from 'react';

import { AppAvatar, AppHeader, AppPhone, APP_RED } from '@/components/showcases/app/phone';
import { useLive } from '@/lib/hooks/use-live';
import { useLoop } from '@/lib/hooks/use-loop';
import { SPRING } from '@/lib/motion';

/* Emergency contacts (Settings → Safety): up to five trusted people, each one tap from a chat,
   a call or a video call. Plays: a contact is added, then one tap on Call rings them. */

const CONTACTS = [
  { name: 'Mummy', phone: '+234 803 555 0142' },
  { name: 'Emeka Obi', phone: '+234 806 555 0199' },
  { name: 'Dr. Halima', phone: '+234 809 555 0110' },
];

export function EmergencyPhone() {
  const { ref, inView, reduce } = useLive(0.3);
  const [count, setCount] = useState(reduce ? 3 : 2);
  const [tap, setTap] = useState(false);
  const [calling, setCalling] = useState(false);

  useLoop(inView && !reduce, async (wait) => {
    setCount(2);
    setTap(false);
    setCalling(false);
    await wait(1400);
    setCount(3);
    await wait(1600);
    setTap(true);
    await wait(500);
    setTap(false);
    setCalling(true);
    await wait(3000);
    setCalling(false);
    await wait(1200);
  });

  return (
    <div ref={ref}>
      <AppPhone label="The emergency contacts screen, adding a contact and calling one with a single tap">
        <AppHeader title="Emergency contacts" />
        <div className="mx-4 mb-3 flex items-center gap-3 rounded-2xl bg-[#141414] p-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-full" style={{ backgroundColor: APP_RED }}>
            <ShieldAlert size={18} />
          </span>
          <span className="text-[11px] leading-snug text-[#8C8C8C]">Keep up to 5 people you trust here. One tap starts a chat, a call or a video call.</span>
        </div>

        <div className="flex flex-col gap-2.5 px-4">
          <AnimatePresence initial={false}>
            {CONTACTS.slice(0, count).map((contact, index) => (
              <motion.div key={contact.name} layout initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={SPRING} className="rounded-2xl bg-[#141414] p-3">
                <div className="mb-2.5 flex items-center gap-2.5">
                  <AppAvatar name={contact.name} size={36} />
                  <span className="flex-1 leading-tight">
                    <span className="block text-[13px] font-bold">{contact.name}</span>
                    <span className="block text-[10.5px] text-[#8C8C8C]">{contact.phone}</span>
                  </span>
                  <X size={14} className="text-[#8C8C8C]" />
                </div>
                <div className="flex gap-1.5">
                  <span className="flex flex-1 items-center justify-center gap-1 rounded-full bg-white py-1.5 text-[11px] font-semibold text-black">
                    <MessageSquareText size={12} /> Chat
                  </span>
                  <motion.span className="relative flex flex-1 items-center justify-center gap-1 rounded-full py-1.5 text-[11px] font-semibold" style={{ backgroundColor: APP_RED }} animate={index === 0 && tap ? { scale: 0.9 } : { scale: 1 }}>
                    <Phone size={12} /> Call
                    {index === 0 && tap ? <motion.span className="absolute size-8 rounded-full bg-white/50" initial={{ scale: 0.3, opacity: 1 }} animate={{ scale: 1.6, opacity: 0 }} transition={{ duration: 0.5 }} /> : null}
                  </motion.span>
                  <span className="flex flex-1 items-center justify-center gap-1 rounded-full bg-[#2B2B2B] py-1.5 text-[11px] font-semibold">
                    <Video size={12} /> Video
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          <span className="flex items-center justify-center gap-1.5 rounded-2xl bg-white py-3 text-[12.5px] font-bold text-black">
            <Plus size={15} /> Add emergency contact
          </span>
        </div>

        <AnimatePresence>
          {calling && (
            <motion.div className="absolute inset-0 z-40 flex flex-col items-center bg-black pt-24" initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
              <span className="relative grid place-items-center">
                <span className="absolute size-[104px] animate-ring-out-fast rounded-full border-2 border-[#E5383B]" />
                <AppAvatar name="Mummy" size={104} />
              </span>
              <span className="mt-5 text-[22px] font-bold">Mummy</span>
              <span className="text-[12.5px] text-[#BDBDBD]">Calling…</span>
              <span className="mt-auto mb-16 grid size-14 place-items-center rounded-full" style={{ backgroundColor: APP_RED }}>
                <PhoneOff size={22} />
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </AppPhone>
    </div>
  );
}
