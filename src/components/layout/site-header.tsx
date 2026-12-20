import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';

import { BrandMark } from '@/components/ui/brand-mark';
import { buttonVariants } from '@/components/ui/button';
import { CONTAINER } from '@/components/ui/container';
import { SITE } from '@/config/site';
import { cn } from '@/lib/cn';
import { EASE } from '@/lib/motion';

import { DesktopNav, MobileTabBar } from './desktop-nav';
import { MenuToggle } from './menu-toggle';
import { MobileMenu } from './mobile-menu';

const MENU_ID = 'mobile-menu';

/** Floating glass header, always pinned to the top; turns to glass once you scroll. */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { scrollY } = useScroll();
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useMotionValueEvent(scrollY, 'change', (y) => {
    setScrolled(y > 12);
  });

  // While the menu is open: lock page scroll, and Escape closes it.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // Close the menu once the window is wide enough for the desktop links (Tailwind's lg).
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 64rem)');
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const glass = scrolled || open;

  return (
    <>
      <motion.header
        className="pointer-events-none fixed inset-x-0 top-0 z-40 pt-3 transition-[translate,opacity] duration-500 ease-out-expo will-change-transform [html[data-tour]_&]:-translate-y-[130%] [html[data-tour]_&]:opacity-0 [html[data-tour]_&_*]:pointer-events-none"
        initial={{ y: '-100%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <div
          className={cn(
            CONTAINER.wide,
            'pointer-events-auto relative flex h-[58px] items-center justify-between gap-4 rounded-full border pr-2 pl-3 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ease-out-expo sm:h-[62px]',
            glass
              ? 'border-line bg-[#121212cc] shadow-[0_18px_40px_-24px_#000] backdrop-blur-[18px] backdrop-saturate-160'
              : 'border-transparent bg-transparent',
          )}
        >
          <Link
            to="/"
            aria-label={`${SITE.name} home`}
            className="group/brand inline-flex items-center gap-2.5 text-lg font-semibold tracking-[-0.02em] no-underline"
          >
            <BrandMark />
            <span>{SITE.shortName}</span>
          </Link>

          <DesktopNav />

          <div className="flex items-center gap-2">
            <Link to="/download" className={buttonVariants({ size: 'sm', className: 'max-[480px]:hidden' })}>
              Get the app
              <ArrowUpRight size={15} aria-hidden />
            </Link>
            <MenuToggle ref={toggleRef} open={open} onToggle={() => setOpen((v) => !v)} controls={MENU_ID} />
          </div>
        </div>
      </motion.header>

      <MobileMenu id={MENU_ID} open={open} />
      <MobileTabBar />
    </>
  );
}
