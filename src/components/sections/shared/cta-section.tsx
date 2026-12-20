import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

import { StoreButtons } from '@/components/blocks/store-buttons';
import { Waitlist } from '@/components/blocks/waitlist';
import { Container } from '@/components/ui/container';
import { KICKER } from '@/components/ui/kicker';
import { Section } from '@/components/ui/section';
import { cn } from '@/lib/cn';
import { cardItem, EASE, staggerContainer } from '@/lib/motion';
import { trackPointer } from '@/lib/pointer';
import { GRID_BACKDROP, SPOTLIGHT, TYPE } from '@/lib/styles';

const BORDER_LIGHT =
  'before:pointer-events-none before:absolute before:inset-0 before:z-2 before:animate-border-spin before:rounded-[inherit] before:p-px before:bg-[conic-gradient(from_var(--cw-angle),transparent_0deg,transparent_250deg,#14d16399_300deg,transparent_340deg)] before:[mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)]';

/** "Coming soon" card with store buttons and the waitlist, at the end of most pages. */
export function CtaSection() {
  return (
    <Section>
      <Container>
        <motion.div
          onPointerMove={trackPointer}
          className={cn(
            SPOTLIGHT,
            BORDER_LIGHT,
            'isolate rounded-[32px] border border-line bg-[#0a0a0a] px-[clamp(20px,4vw,40px)] py-[clamp(48px,6vw,80px)] text-center',
          )}
          initial={{ opacity: 0, y: 32, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <div aria-hidden className={GRID_BACKDROP} />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-[40%] left-1/2 h-4/5 w-[70%] -translate-x-1/2 animate-breathe rounded-full bg-[radial-gradient(circle,#14d16326,transparent_65%)]"
          />
          <motion.div
            className="relative z-1 mx-auto max-w-[600px]"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
          >
            <motion.span variants={cardItem} className={KICKER}>
              <Sparkles size={14} aria-hidden />
              Early Access
            </motion.span>
            <motion.h2 variants={cardItem} className={TYPE.h2}>
              Coming soon to iPhone and Android.
            </motion.h2>
            <motion.p variants={cardItem} className="mx-auto mb-6 max-w-[460px] text-muted">
              Join the waitlist to get first access when ChatWazobia AI launches.
            </motion.p>
            <motion.div variants={cardItem}>
              <StoreButtons align="center" />
            </motion.div>
            <motion.div variants={cardItem}>
              <Waitlist align="center" />
            </motion.div>
          </motion.div>
        </motion.div>
      </Container>
    </Section>
  );
}
