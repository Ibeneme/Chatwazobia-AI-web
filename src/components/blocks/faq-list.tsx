import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useId, useState } from 'react';

import type { Faq } from '@/data/faqs';
import { cn } from '@/lib/cn';
import { cardItem, EASE, SPRING, staggerContainer } from '@/lib/motion';
import { TYPE } from '@/lib/styles';

/** Accordion of questions; the first one starts open. */
export function FaqList({ items }: { items: Faq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <motion.div
      className="flex flex-col gap-2.5"
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      {items.map((faq, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `${baseId}-faq-${idx}`;
        return (
          <motion.div
            key={faq.q}
            variants={cardItem}
            className={cn(
              'overflow-hidden rounded-[22px] border transition-colors duration-300',
              isOpen ? 'border-signal/50 bg-panel-2' : 'border-line bg-panel hover:border-line-strong',
            )}
          >
            <h3 className="m-0 text-[17px] font-medium tracking-normal">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="group/faq grid w-full cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-4 px-[22px] py-5 text-left text-white focus-visible:rounded-[14px] focus-visible:outline-offset-[-4px]"
              >
                <span className={cn('font-mono text-xs transition-colors duration-300', isOpen ? 'text-signal' : 'text-muted')}>
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="leading-snug transition-[translate] duration-300 ease-out-expo group-hover/faq:translate-x-[3px]">
                  {faq.q}
                </span>
                <motion.span
                  className={cn(
                    'inline-grid size-[30px] place-items-center rounded-full border transition-colors duration-300',
                    isOpen ? 'border-signal bg-signal text-black' : 'border-line text-muted',
                  )}
                  animate={{ rotate: isOpen ? 135 : 0 }}
                  transition={SPRING}
                >
                  <Plus size={18} aria-hidden />
                </motion.span>
              </button>
            </h3>
            {/* Answers stay in the HTML when closed, so search engines and in-page search find them. */}
            <motion.div
              id={panelId}
              role="region"
              aria-hidden={!isOpen}
              inert={!isOpen}
              className="overflow-hidden"
              initial={false}
              animate={
                isOpen
                  ? {
                      height: 'auto',
                      opacity: 1,
                      transition: { height: { duration: 0.38, ease: EASE }, opacity: { duration: 0.3, delay: 0.08 } },
                    }
                  : {
                      height: 0,
                      opacity: 0,
                      transition: { height: { duration: 0.3, ease: EASE }, opacity: { duration: 0.15 } },
                    }
              }
            >
              <p className={cn(TYPE.muted, 'm-0 px-[22px] pb-[22px] sm:pl-[54px]')}>{faq.a}</p>
            </motion.div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
