import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

import { CONTAINER } from '@/components/ui/container';
import { KICKER } from '@/components/ui/kicker';
import { WipeText } from '@/components/ui/motion-extras';
import { cn } from '@/lib/cn';
import { fadeUp, staggerContainer } from '@/lib/motion';
import { TYPE } from '@/lib/styles';

/** The intro block at the top of inner pages: kicker, h1, lead and optional extras. */
export function PageHead({
  kicker,
  title,
  lead,
  narrow = false,
  children,
}: {
  kicker: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  narrow?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className={cn('relative pt-[clamp(72px,8vw,112px)] pb-6', narrow ? CONTAINER.narrow : CONTAINER.wide)}>
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-[10%] -top-10 -z-1 h-[420px] bg-[radial-gradient(ellipse_50%_60%_at_20%_0%,#ffffff12,transparent_70%),radial-gradient(ellipse_30%_40%_at_80%_10%,#ffffff0a,transparent_70%)]"
      />
      <motion.div variants={staggerContainer} initial="hidden" animate="visible">
        <motion.span variants={fadeUp} className={KICKER}>
          {kicker}
        </motion.span>
        <h1 className={cn(TYPE.h1, 'mt-1')}>{typeof title === 'string' ? <WipeText text={title} delay={0.1} /> : title}</h1>
        {lead && (
          <motion.p variants={fadeUp} className={TYPE.lead}>
            {lead}
          </motion.p>
        )}
        {children && <motion.div variants={fadeUp}>{children}</motion.div>}
      </motion.div>
    </section>
  );
}
