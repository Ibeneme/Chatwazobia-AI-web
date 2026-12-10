import { cn } from '@/lib/cn';

export const WAVE_BARS = [35, 65, 95, 50, 80, 100, 60, 40, 85, 70, 45, 90, 60, 35, 75, 55, 40, 65];

/** Voice-note style bars that bounce while `live`. */
export function Waveform({
  bars = WAVE_BARS,
  live,
  barClass,
  className,
}: {
  bars?: number[];
  live: boolean;
  barClass: string;
  className?: string;
}) {
  return (
    <div aria-hidden className={cn('flex h-[22px] items-center gap-[2.5px]', className)}>
      {bars.map((height, i) => (
        <span
          key={i}
          className={cn('w-[2.5px] rounded-full will-change-transform', barClass, live && 'animate-wave')}
          style={{ height: `${height}%`, animationDelay: `${i * -0.07}s` }}
        />
      ))}
    </div>
  );
}
