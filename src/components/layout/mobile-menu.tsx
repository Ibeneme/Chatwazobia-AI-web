import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import { Link, NavLink } from 'react-router';

import { buttonVariants } from '@/components/ui/button';
import { SITE } from '@/config/site';
import { MOBILE_NAV } from '@/data/navigation';
import { cn } from '@/lib/cn';
import { EASE } from '@/lib/motion';

const list: Variants = {
  hidden: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

/** Full-screen menu for small screens, with big numbered links. */
export function MobileMenu({ id, open }: { id: string; open: boolean }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id={id}
          className="fixed inset-0 z-35 flex overflow-y-auto bg-bg/95 px-5 pt-[104px] pb-7 backdrop-blur-xl lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.25 } }}
          exit={{ opacity: 0, transition: { duration: 0.25, delay: 0.12 } }}
        >
          <motion.nav
            aria-label="Mobile"
            className="mx-auto flex w-full max-w-[1160px] flex-1 flex-col"
            variants={list}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            {MOBILE_NAV.map(({ to = '/', label }, idx) => (
              <motion.div key={to} variants={item}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    cn(
                      'group/sl flex items-center gap-4 border-b border-line px-1 py-4 text-[clamp(30px,8vw,44px)] leading-[1.1] font-semibold tracking-[-0.03em] no-underline transition-colors duration-200',
                      isActive ? 'text-white' : 'text-muted hover:text-white',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="min-w-[22px] font-mono text-xs font-normal tracking-[0.03em] text-muted">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      {label}
                      <ArrowUpRight
                        size={22}
                        aria-hidden
                        className={cn(
                          'ml-auto transition-[opacity,translate] duration-300 group-hover/sl:translate-x-[3px] group-hover/sl:-translate-y-[3px] group-hover/sl:opacity-100',
                          isActive ? 'translate-x-[3px] -translate-y-[3px] opacity-100' : 'opacity-35',
                        )}
                      />
                    </>
                  )}
                </NavLink>
              </motion.div>
            ))}

            <motion.div variants={item} className="mt-auto flex flex-col items-stretch gap-4 pt-8">
              <Link to="/download" className={buttonVariants()}>
                Get the app
                <ArrowUpRight size={17} aria-hidden />
              </Link>
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center justify-center gap-2 text-[15px] text-muted no-underline transition-colors hover:text-white"
              >
                <Mail size={15} aria-hidden />
                {SITE.email}
              </a>
            </motion.div>
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
