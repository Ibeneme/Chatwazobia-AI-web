import { useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';

/**
 * For self-playing demos: `active` is true only while the element is on screen and the
 * visitor hasn't asked for reduced motion.
 */
export function useLive<T extends Element = HTMLDivElement>(amount = 0.35) {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { amount });
  const reduce = Boolean(useReducedMotion());
  return { ref, inView, reduce, active: inView && !reduce };
}
