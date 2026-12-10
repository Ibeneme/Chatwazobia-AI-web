import { cn } from '@/lib/cn';

const BASE =
  'relative isolate inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full border font-semibold no-underline transition-[background-color,border-color,color,translate,scale] duration-300 ease-spring hover:-translate-y-0.5 active:translate-y-0 active:scale-97 active:duration-75 disabled:pointer-events-none disabled:opacity-60 before:pointer-events-none before:absolute before:inset-0 before:-z-1 before:-translate-x-[120%] hover:before:translate-x-[120%] hover:before:transition-[translate] hover:before:duration-700 hover:before:ease-out-expo [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:translate-x-0.5 hover:[&_svg]:-translate-y-0.5';

const VARIANTS = {
  solid:
    'border-white bg-white text-black hover:border-neutral-200 hover:bg-neutral-200 before:bg-[linear-gradient(110deg,transparent_30%,#fff_50%,transparent_70%)]',
  ghost:
    'border-line-strong bg-transparent text-white hover:border-white hover:bg-panel-2 before:bg-[linear-gradient(110deg,transparent_30%,#ffffff1f_50%,transparent_70%)]',
} as const;

const SIZES = {
  md: 'px-6 py-[13px]',
  sm: 'px-[18px] py-2.5 text-sm',
} as const;

export interface ButtonVariantProps {
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  className?: string;
}

/** Button styles for <button>, <a> and <Link>: `className={buttonVariants({ variant: 'ghost' })}`. */
export function buttonVariants({ variant = 'solid', size = 'md', className }: ButtonVariantProps = {}) {
  return cn(BASE, VARIANTS[variant], SIZES[size], className);
}
