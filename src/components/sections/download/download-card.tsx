import { motion } from 'framer-motion';

import { StoreButtons } from '@/components/blocks/store-buttons';
import { Waitlist } from '@/components/blocks/waitlist';
import { CONTAINER } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { SITE } from '@/config/site';
import { cn } from '@/lib/cn';
import { cardItem, staggerContainer } from '@/lib/motion';
import { trackPointer } from '@/lib/pointer';
import { GRID_BACKDROP, SPOTLIGHT, TYPE } from '@/lib/styles';

const RING = 'pointer-events-none absolute -inset-px animate-ring-out-slow rounded-[inherit] border border-white/35';

/** Floating logo, store buttons and the waitlist. */
export function DownloadCard() {
  return (
    <Section>
      <motion.div
        onPointerMove={trackPointer}
        className={cn(
          CONTAINER.narrow,
          SPOTLIGHT,
          'flex flex-col items-center rounded-3xl border border-line bg-panel p-[clamp(28px,4vw,48px)] text-center',
        )}
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <div aria-hidden className={GRID_BACKDROP} />
        <motion.div
          variants={cardItem}
          className="relative z-1 mb-6 grid size-[92px] animate-float place-items-center rounded-3xl border border-line-strong bg-bg"
        >
          <span aria-hidden className={RING} />
          <span aria-hidden className={cn(RING, '[animation-delay:1.5s]')} />
          <img src="/images/logo.png" alt="" width={72} height={72} />
        </motion.div>
        <motion.h1 variants={cardItem} className={cn(TYPE.h1, 'relative z-1')}>
          Get {SITE.name}
        </motion.h1>
        <motion.p variants={cardItem} className={cn(TYPE.lead, 'relative z-1 mx-auto')}>
          Coming soon to the App Store and Google Play.
        </motion.p>
        <motion.div variants={cardItem} className="relative z-1 w-full">
          <StoreButtons align="center" />
        </motion.div>
        <motion.div variants={cardItem} className="relative z-1 w-full">
          <Waitlist align="center" />
        </motion.div>
      </motion.div>
    </Section>
  );
}
