import { motion } from 'framer-motion';
import { useState } from 'react';
import { NavLink, useLocation } from 'react-router';

import { MAIN_NAV } from '@/data/navigation';
import { cn } from '@/lib/cn';
import { SPRING } from '@/lib/motion';

/** Centre links with a pill that follows the hovered link and rests on the current page. */
export function DesktopNav() {
  const { pathname } = useLocation();
  const [hovered, setHovered] = useState<string | null>(null);
  const activeTo = MAIN_NAV.find((item) => item.to && pathname.startsWith(item.to))?.to ?? null;
  const pillTarget = hovered ?? activeTo;

  return (
    <nav
      aria-label="Main"
      onMouseLeave={() => setHovered(null)}
      className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 p-1 lg:flex"
    >
      {MAIN_NAV.map(({ to = '/', label }) => (
        <NavLink
          key={to}
          to={to}
          onMouseEnter={() => setHovered(to)}
          onFocus={() => setHovered(to)}
          onBlur={() => setHovered(null)}
          className={({ isActive }) =>
            cn(
              'relative rounded-full px-4 py-2 text-[14.5px] font-medium no-underline transition-colors duration-200 focus-visible:outline-offset-0',
              isActive ? 'text-white' : 'text-muted hover:text-white',
            )
          }
        >
          {({ isActive }) => (
            <>
              {pillTarget === to && (
                <motion.span
                  layoutId="nav-pill"
                  transition={SPRING}
                  className="absolute inset-0 z-0 rounded-full border border-white/8 bg-white/7"
                />
              )}
              <span className="relative z-1">{label}</span>
              {isActive && (
                <motion.span
                  layoutId="nav-dot"
                  transition={SPRING}
                  className="absolute bottom-0.5 left-1/2 z-1 -ml-0.5 size-1 rounded-full bg-signal"
                />
              )}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
