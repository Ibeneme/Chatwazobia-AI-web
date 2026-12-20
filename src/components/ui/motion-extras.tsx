import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router';

import { cn } from '@/lib/cn';
import { EASE } from '@/lib/motion';

/**
 * A thin green line that sweeps across the top of the screen each time the page changes,
 * like the app's progress bars. Nothing shows on the first load.
 */
export function RouteSweep() {
  const { pathname } = useLocation();
  const [run, setRun] = useState(0);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setRun((value) => value + 1);
  }, [pathname]);

  if (run === 0) return null;
  return (
    <motion.span
      key={run}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[70] h-[2px] w-full origin-left bg-signal shadow-[0_0_12px_#14d163]"
      initial={{ scaleX: 0, opacity: 1 }}
      animate={{ scaleX: 1, opacity: [1, 1, 0] }}
      transition={{ duration: 0.9, ease: EASE, opacity: { times: [0, 0.7, 1], duration: 0.9 } }}
    />
  );
}

/** Fades and lifts the page in when the route changes. Keyed by path so each page enters. */
export function PageEnter({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const reduce = useReducedMotion();
  const first = useRef(true);
  useEffect(() => {
    first.current = false;
  }, []);
  return (
    <motion.div
      key={pathname}
      initial={first.current || reduce ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Tilts a phone a little as it scrolls through the screen: leaning back as it arrives,
 * upright in the middle, leaning forward as it leaves.
 */
export function ScrollTilt({ children, className, flip = false }: { children: ReactNode; className?: string; flip?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const rotateX = useTransform(smooth, [0, 0.5, 1], [14, 0, -10]);
  const rotateY = useTransform(smooth, [0, 0.5, 1], flip ? [10, 0, -6] : [-10, 0, 6]);
  const scale = useTransform(smooth, [0, 0.5, 1], [0.92, 1, 0.96]);

  return (
    <div ref={ref} className={cn('[perspective:1400px]', className)}>
      <motion.div style={reduce ? undefined : { rotateX, rotateY, scale, transformStyle: 'preserve-3d' }}>{children}</motion.div>
    </div>
  );
}

/**
 * A heading whose words wipe up from behind a line, one after another, when it scrolls in.
 * The outer line is what is watched: the words start hidden below their own clip, where the
 * browser would never see them come into view.
 */
export function WipeText({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const words = text.split(' ');
  return (
    <motion.span className={className} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.3 }} transition={{ staggerChildren: 0.06, delayChildren: delay }}>
      <span className="sr-only">{text}</span>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <motion.span className="inline-block" variants={{ hidden: { y: '105%' }, shown: { y: '0%', transition: { duration: 0.7, ease: EASE } } }}>
              {word}
            </motion.span>
          </span>
          {index < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </motion.span>
  );
}
