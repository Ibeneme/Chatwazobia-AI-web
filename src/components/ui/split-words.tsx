import { motion } from 'framer-motion';
import { Fragment } from 'react';

import { EASE } from '@/lib/motion';

/** Words rise into place one by one. Put the full text in the parent's aria-label. */
export function SplitWords({ text, delay = 0 }: { text: string; delay?: number }) {
  const words = text.split(' ');
  return (
    <>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span aria-hidden className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-top">
            <motion.span
              className="inline-block origin-bottom-left will-change-transform"
              initial={{ y: '110%', rotate: 4 }}
              animate={{ y: '0%', rotate: 0 }}
              transition={{ duration: 0.9, delay: delay + i * 0.07, ease: EASE }}
            >
              {word}
            </motion.span>
          </span>
          {/* The space sits between the boxes; inside an inline-block it would collapse. */}
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </>
  );
}
