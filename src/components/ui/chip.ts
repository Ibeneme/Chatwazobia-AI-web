import { cn } from '@/lib/cn';

const BASE =
  'group/chip inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-[9px] text-sm no-underline transition-[border-color,background-color,color,translate,scale] duration-300 ease-spring hover:-translate-y-0.5 active:scale-97';

const VARIANTS = {
  default: 'border-line bg-panel font-medium text-white hover:border-line-strong hover:bg-panel-2',
  strong:
    'border-white bg-white font-semibold text-black hover:border-neutral-200 hover:bg-neutral-200 [&_svg]:transition-transform hover:[&_svg]:translate-x-0.5 hover:[&_svg]:-translate-y-0.5',
} as const;

/** Pill link styles, e.g. language chips. */
export function chipVariants({ variant = 'default', className }: { variant?: keyof typeof VARIANTS; className?: string } = {}) {
  return cn(BASE, VARIANTS[variant], className);
}
