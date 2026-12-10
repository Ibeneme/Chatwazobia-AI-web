import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';

const TONES = {
  plain: '',
  subtle: 'border-y border-line bg-[#0f0f0f]',
  dark: 'border-y border-line bg-[radial-gradient(ellipse_60%_80%_at_15%_50%,#ffffff08,transparent_70%),var(--color-panel)]',
} as const;

const SPACING = {
  normal: 'py-[clamp(60px,8vw,110px)]',
  tight: 'pt-[clamp(20px,3vw,36px)] pb-[clamp(60px,8vw,110px)]',
  flush: 'pt-0 pb-[clamp(60px,8vw,110px)]',
} as const;

/** A full-width page band with consistent vertical rhythm. */
export function Section({
  tone = 'plain',
  spacing = 'normal',
  className,
  label,
  children,
}: {
  tone?: keyof typeof TONES;
  spacing?: keyof typeof SPACING;
  className?: string;
  /** Accessible name, for sections without a visible heading. */
  label?: string;
  children: ReactNode;
}) {
  return (
    <section aria-label={label} className={cn(SPACING[spacing], TONES[tone], className)}>
      {children}
    </section>
  );
}
