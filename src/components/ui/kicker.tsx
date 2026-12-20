import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';

/** Small label above a heading: a green dot, then quiet uppercase text. */
export const KICKER =
  "mb-4 inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.16em] text-muted before:size-1.5 before:shrink-0 before:rounded-full before:bg-signal before:content-[''] [&_svg]:hidden";

/** Small mono label above a heading: "01 / Capabilities". */
export function Kicker({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn(KICKER, className)}>{children}</span>;
}
