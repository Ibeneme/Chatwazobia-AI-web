import { motion } from 'framer-motion';
import { Gamepad2, Home, Languages, LayoutGrid, MessageCircleQuestion } from 'lucide-react';
import { useState, type ComponentType } from 'react';
import { NavLink, useLocation } from 'react-router';

import { cn } from '@/lib/cn';
import { SPRING } from '@/lib/motion';

/** The pages in the tab bar, in order, with the icon each one shows. */
export const TABS: { to: string; label: string; icon: ComponentType<{ size?: number; strokeWidth?: number }> }[] = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/features', label: 'Features', icon: LayoutGrid },
  { to: '/languages', label: 'Languages', icon: Languages },
  { to: '/games', label: 'Games', icon: Gamepad2 },
  { to: '/faq', label: 'FAQ', icon: MessageCircleQuestion },
];

/** Which tab the current address belongs to. */
export function useActiveTab() {
  const { pathname } = useLocation();
  if (pathname === '/') return '/';
  return TABS.find((tab) => tab.to !== '/' && pathname.startsWith(tab.to))?.to ?? null;
}

/**
 * Centre navigation drawn like the app's floating tab bar: a dark pill, the current page in a
 * white pill with its icon and name, the others as icons with their names beside them.
 */
export function DesktopNav() {
  const active = useActiveTab();
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <nav
      aria-label="Main"
      onMouseLeave={() => setHovered(null)}
      className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 rounded-full border border-line bg-[#141414e6] p-1 backdrop-blur-md lg:flex"
    >
      {TABS.map(({ to, label, icon: Icon }) => {
        const on = active === to;
        return (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            onMouseEnter={() => setHovered(to)}
            onFocus={() => setHovered(to)}
            onBlur={() => setHovered(null)}
            className={cn(
              'relative flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[14px] font-semibold no-underline transition-colors duration-200 focus-visible:outline-offset-0',
              on ? 'text-black' : 'text-muted hover:text-white',
            )}
          >
            {on && <motion.span layoutId="tab-pill" transition={SPRING} className="absolute inset-0 z-0 rounded-full bg-white" />}
            {!on && hovered === to && <motion.span layoutId="tab-hover" transition={SPRING} className="absolute inset-0 z-0 rounded-full bg-white/8" />}
            <span className="relative z-1">
              <Icon size={16} strokeWidth={2.2} />
            </span>
            <span className="relative z-1">{label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}

/**
 * On phones: the same tab bar floats at the bottom of the screen, as in the app. Only the
 * current page shows its name; the rest are icons.
 */
export function MobileTabBar() {
  const active = useActiveTab();
  return (
    <nav aria-label="Pages" className="fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 lg:hidden">
      <div className="flex items-center gap-0.5 rounded-full border border-line bg-[#141414f0] p-1.5 shadow-[0_20px_40px_-18px_#000] backdrop-blur-md">
        {TABS.map(({ to, label, icon: Icon }) => {
          const on = active === to;
          return (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              aria-label={label}
              className={cn('relative flex h-11 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-semibold no-underline', on ? 'text-black' : 'text-white')}
            >
              {on && <motion.span layoutId="mobile-tab-pill" transition={SPRING} className="absolute inset-0 z-0 rounded-full bg-white" />}
              <span className="relative z-1">
                <Icon size={18} strokeWidth={2.2} />
              </span>
              {on ? (
                <motion.span className="relative z-1" initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: 'auto' }}>
                  {label}
                </motion.span>
              ) : null}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
