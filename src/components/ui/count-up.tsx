import { animate, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';

import { EASE } from '@/lib/motion';

/** Counts from 0 to `to` the first time it scrolls into view. */
export function CountUp({
  to,
  prefix = '',
  suffix = '',
  duration = 1.6,
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const final = `${prefix}${to.toLocaleString('en-US')}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    if (reduce) {
      el.textContent = final;
      return;
    }
    const controls = animate(0, to, {
      duration,
      ease: EASE,
      onUpdate: (value) => {
        el.textContent = `${prefix}${Math.round(value).toLocaleString('en-US')}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, to, prefix, suffix, duration, reduce, final]);

  // The final value is rendered on the server, so prerendered HTML and crawlers see the real number.
  return <span ref={ref}>{final}</span>;
}
