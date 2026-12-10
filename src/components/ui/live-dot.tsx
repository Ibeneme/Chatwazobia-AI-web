import { cn } from '@/lib/cn';

/** Green "live" dot with a soft ping. */
export function LiveDot({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        'relative size-2 shrink-0 rounded-full bg-signal after:absolute after:inset-0 after:animate-ping-soft after:rounded-full after:bg-signal',
        className,
      )}
    />
  );
}
