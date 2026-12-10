import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';

export const KICKER =
  'mb-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/18 bg-white/7 px-3 py-[5px] font-mono text-xs uppercase tracking-[0.08em] text-ink';

/** Small mono label above a heading: "01 / Capabilities". */
export function Kicker({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn(KICKER, className)}>{children}</span>;
}
