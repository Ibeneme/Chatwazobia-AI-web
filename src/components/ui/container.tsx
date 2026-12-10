import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';

export const CONTAINER = {
  wide: 'mx-auto w-[min(1160px,calc(100%_-_40px))]',
  narrow: 'mx-auto w-[min(780px,calc(100%_-_40px))]',
} as const;

/** Centred page-width wrapper. */
export function Container({
  size = 'wide',
  className,
  children,
}: {
  size?: keyof typeof CONTAINER;
  className?: string;
  children: ReactNode;
}) {
  return <div className={cn(CONTAINER[size], className)}>{children}</div>;
}
