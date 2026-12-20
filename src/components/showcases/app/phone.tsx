import { BatteryFull, Signal, Wifi } from 'lucide-react';
import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';

/** The app's green: home screen glow, TapConnect, toggles. */
export const APP_GREEN = '#14D163';
/** The app's danger red: hang up, emergency, decline. */
export const APP_RED = '#E5383B';

/**
 * An iPhone-shaped frame drawn like the ChatWazobia app: pure black, hairline edges, Lufga.
 * `light` gives the pale chat background the app uses inside a conversation.
 */
export function AppPhone({
  children,
  light = false,
  className,
  label,
}: {
  children: ReactNode;
  light?: boolean;
  className?: string;
  /** Accessible description of what the demo shows. */
  label: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        'relative mx-auto aspect-[9/19.2] w-[min(300px,100%)] overflow-hidden rounded-[48px] border-[7px] border-neutral-800 shadow-[0_0_0_1px_#ffffff14,0_50px_90px_-40px_#000]',
        light ? 'bg-[#F2F2F2] text-black' : 'bg-black text-white',
        className,
      )}
    >
      <StatusBar light={light} />
      <div aria-hidden className="absolute top-2.5 left-1/2 z-30 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-black" />
      <div aria-hidden className="absolute inset-0 flex flex-col pt-[42px]">
        {children}
      </div>
      <div aria-hidden className={cn('absolute bottom-1.5 left-1/2 z-30 h-[4px] w-[110px] -translate-x-1/2 rounded-full', light ? 'bg-black/70' : 'bg-white/70')} />
    </div>
  );
}

function StatusBar({ light }: { light: boolean }) {
  return (
    <div
      aria-hidden
      className={cn('absolute inset-x-0 top-0 z-20 flex h-[42px] items-center justify-between px-7 text-[12px] font-semibold', light ? 'text-black' : 'text-white')}
    >
      <span>9:41</span>
      <span className="flex items-center gap-1">
        <Signal size={12} strokeWidth={2.5} />
        <Wifi size={12} strokeWidth={2.5} />
        <BatteryFull size={15} strokeWidth={2} />
      </span>
    </div>
  );
}

/** Round initials avatar, grey like the app's. */
export function AppAvatar({ name, size = 40, ring = false, className }: { name: string; size?: number; ring?: boolean; className?: string }) {
  const initials = name
    .split(' ')
    .map((part) => part[0] ?? '')
    .join('')
    .slice(0, 2)
    .toUpperCase();
  return (
    <span
      className={cn(
        'relative grid shrink-0 place-items-center rounded-full bg-[#2B2B2B] font-semibold text-white',
        ring && 'ring-2 ring-[#14D163] ring-offset-2 ring-offset-black',
        className,
      )}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.34) }}
    >
      {initials}
    </span>
  );
}

/** Screen title row: back chevron, title, optional right-hand action. */
export function AppHeader({ title, right, light = false }: { title: string; right?: ReactNode; light?: boolean }) {
  return (
    <div className={cn('flex items-center gap-3 px-4 pt-1 pb-3', light ? 'text-black' : 'text-white')}>
      <span className="text-[18px] leading-none">‹</span>
      <span className="flex-1 truncate text-[17px] font-bold">{title}</span>
      {right}
    </div>
  );
}
