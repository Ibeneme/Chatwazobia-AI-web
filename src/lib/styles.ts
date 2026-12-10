/**
 * Shared Tailwind class strings for things that repeat across many components.
 * Keep them as full literal strings so Tailwind can find every class.
 */

export const TYPE = {
  h1: 'mb-4 text-[clamp(40px,6vw,72px)]',
  h2: 'mb-4 text-[clamp(30px,4vw,48px)]',
  lead: 'max-w-[580px] text-[clamp(17px,2vw,20px)] leading-relaxed text-muted [&_strong]:font-semibold [&_strong]:text-white',
  muted: 'leading-relaxed text-muted',
  mono: 'font-mono text-xs tracking-[0.03em]',
} as const;

export const LAYOUT = {
  split: 'grid grid-cols-1 items-center gap-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-[clamp(32px,6vw,72px)]',
  grid3: 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3',
} as const;

/** Pointer-following glow. Pair with `onPointerMove={trackPointer}`. */
export const SPOTLIGHT =
  'relative overflow-hidden after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:bg-[radial-gradient(420px_circle_at_var(--mx,50%)_var(--my,50%),#ffffff10,transparent_45%)] after:opacity-0 after:transition-opacity after:duration-500 hover:after:opacity-100';

/** Faint square grid that fades out towards the edges. */
export const GRID_BACKDROP =
  'pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] [background-size:36px_36px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_30%,transparent_80%)]';

/** Base for the 400px-ish phone frames used by the showcases. */
export const PHONE_FRAME =
  'mx-auto flex w-[min(370px,100%)] flex-col overflow-hidden border-[6px] border-neutral-800 shadow-[0_0_0_1px_#ffffff14,0_40px_80px_-30px_#000000cc]';
