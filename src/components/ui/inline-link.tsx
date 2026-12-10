import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';

const INLINE_LINK =
  'relative inline-flex items-center gap-1.5 pb-1 text-[15px] font-medium text-white no-underline before:absolute before:inset-x-0 before:bottom-0 before:h-px before:bg-line-strong after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-right after:scale-x-0 after:bg-white after:transition-transform after:duration-500 after:ease-out-expo hover:after:origin-left hover:after:scale-x-100 [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:translate-x-[3px] hover:[&_svg]:-translate-y-[3px]';

/** Underlined text link with an arrow, for "See all" style links. */
export function InlineLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className={INLINE_LINK}>
      {children}
      <ArrowUpRight size={16} aria-hidden />
    </Link>
  );
}
