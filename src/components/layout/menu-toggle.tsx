import type { Ref } from 'react';

import { cn } from '@/lib/cn';

const LINE = 'absolute inset-x-0 h-[1.5px] rounded-[2px] bg-current transition-[top,rotate] duration-300 ease-out-expo';

/** Two-line menu button that turns into an X. */
export function MenuToggle({
  ref,
  open,
  onToggle,
  controls,
}: {
  ref?: Ref<HTMLButtonElement>;
  open: boolean;
  onToggle: () => void;
  controls: string;
}) {
  return (
    <button
      ref={ref}
      type="button"
      aria-label={open ? 'Close menu' : 'Open menu'}
      aria-expanded={open}
      aria-controls={controls}
      onClick={onToggle}
      className="grid size-[42px] cursor-pointer place-items-center rounded-full border border-line bg-panel text-white transition-[background-color,border-color,scale] duration-300 ease-spring hover:border-line-strong hover:bg-panel-2 active:scale-92 lg:hidden"
    >
      <span aria-hidden className="relative block h-3 w-[18px]">
        <span className={cn(LINE, open ? 'top-[5.25px] rotate-45' : 'top-0.5')} />
        <span className={cn(LINE, open ? 'top-[5.25px] -rotate-45' : 'top-[9px]')} />
      </span>
    </button>
  );
}
