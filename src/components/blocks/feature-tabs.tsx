import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { useCallback, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';

import { KICKER } from '@/components/ui/kicker';
import { LiveDot } from '@/components/ui/live-dot';
import { FEATURES } from '@/data/features';
import { cn } from '@/lib/cn';
import { EASE, SOFT_SPRING, SPRING } from '@/lib/motion';
import { trackPointer } from '@/lib/pointer';
import { SPOTLIGHT, TYPE } from '@/lib/styles';

/**
 * Feature list on the left, detail card on the right. Moves through the features on its own,
 * pausing on hover or keyboard focus. Arrow keys, Home and End move between tabs.
 */
export function FeatureTabs({ limit }: { limit?: number }) {
  const items = useMemo(() => FEATURES.slice(0, limit), [limit]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const baseId = useId();

  const active = items[activeIdx] ?? items[0]!;
  const ActiveIcon = active.icon;
  const autoplay = inView && !paused && !reduce;

  const next = useCallback(() => setActiveIdx((i) => (i + 1) % items.length), [items.length]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let target: number | null = null;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') target = (activeIdx + 1) % items.length;
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') target = (activeIdx - 1 + items.length) % items.length;
    else if (event.key === 'Home') target = 0;
    else if (event.key === 'End') target = items.length - 1;
    if (target === null) return;
    event.preventDefault();
    setActiveIdx(target);
    tabsRef.current[target]?.focus();
  };

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 items-start gap-9 lg:grid-cols-[1.15fr_0.85fr] lg:gap-6"
      onPointerEnter={(event) => event.pointerType === 'mouse' && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <div
        role="tablist"
        aria-label="App features"
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
        className="flex flex-col border-t border-line"
      >
        {items.map((item, idx) => {
          const Icon = item.icon;
          const isActive = idx === activeIdx;
          return (
            <button
              key={item.title}
              ref={(el) => {
                tabsRef.current[idx] = el;
              }}
              id={`${baseId}-tab-${idx}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`${baseId}-panel`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveIdx(idx)}
              onPointerEnter={(event) => event.pointerType === 'mouse' && setActiveIdx(idx)}
              className="group/row relative w-full cursor-pointer border-b border-line px-4 py-[18px] text-left text-muted transition-colors duration-300 hover:text-neutral-200 focus-visible:rounded-[14px] focus-visible:outline-offset-[-2px] aria-selected:text-white"
            >
              {isActive && (
                <motion.span
                  layoutId={`${baseId}-active-bg`}
                  transition={SOFT_SPRING}
                  className="absolute inset-x-0 inset-y-1 z-0 overflow-hidden rounded-[14px] border border-line-strong bg-linear-to-r from-panel-2 to-panel"
                >
                  {!reduce && (
                    <span
                      className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 animate-progress bg-linear-to-r from-white/20 to-white"
                      style={{ animationPlayState: autoplay ? 'running' : 'paused' }}
                      onAnimationEnd={(event) => {
                        if (event.target === event.currentTarget) next();
                      }}
                    />
                  )}
                </motion.span>
              )}
              <span className="relative z-1 grid grid-cols-[26px_34px_1fr] items-center gap-3 sm:grid-cols-[32px_34px_1fr_auto]">
                <span className="font-mono text-xs text-muted transition-colors duration-300 group-aria-selected/row:text-white">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="inline-flex size-[34px] items-center justify-center rounded-[10px] border border-line bg-bg transition-[background-color,color,border-color,scale,rotate] duration-500 ease-spring group-hover/row:scale-106 group-aria-selected/row:scale-106 group-aria-selected/row:-rotate-4 group-aria-selected/row:border-white group-aria-selected/row:bg-white group-aria-selected/row:text-bg">
                  <Icon size={18} strokeWidth={1.8} aria-hidden />
                </span>
                <span className="text-lg font-medium tracking-[-0.015em] transition-[translate] duration-300 ease-out-expo group-aria-selected/row:translate-x-1">
                  {item.title}
                </span>
                <span className="hidden font-mono text-[11px] tracking-[0.05em] text-muted sm:inline">{item.tag}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${activeIdx}`}
        onPointerMove={trackPointer}
        className={cn(
          SPOTLIGHT,
          'flex min-h-[360px] flex-col rounded-3xl border border-line-strong bg-panel p-[22px] sm:p-7 lg:sticky lg:top-24 lg:min-h-[420px]',
        )}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -top-[30%] -right-[20%] size-80 animate-breathe rounded-full bg-[radial-gradient(circle,#ffffff14,transparent_65%)]"
        />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.title}
            className="relative z-1 flex flex-1 flex-col"
            initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <div className="mb-[26px] flex items-center justify-between text-muted">
              <span className={TYPE.mono}>
                {String(activeIdx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
              <span className={cn(KICKER, 'mb-0')}>{active.tag}</span>
            </div>

            <div aria-hidden className="relative mb-[22px] -ml-[18px] grid size-[132px] place-items-center">
              <span className="absolute inset-0 animate-orbit rounded-full border border-dashed border-white/15">
                <i className="absolute -top-[3px] left-1/2 -ml-[3px] size-1.5 rounded-full bg-white" />
              </span>
              <span className="absolute inset-5 animate-orbit-reverse rounded-full border border-white/8">
                <i className="absolute -top-[3px] left-1/2 -ml-[3px] size-1.5 rounded-full bg-signal" />
              </span>
              <motion.div
                className="relative z-1 grid size-[68px] place-items-center rounded-[20px] border border-line-strong bg-linear-145 from-[#232323] to-bg text-white"
                initial={{ scale: 0.6, rotate: -14 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ ...SPRING, delay: 0.05 }}
              >
                <ActiveIcon size={34} strokeWidth={1.6} />
              </motion.div>
            </div>

            <h3 className="mb-3 text-[clamp(26px,3vw,34px)]">{active.title}</h3>
            <p className="mb-7 max-w-[34ch] text-[17px] leading-relaxed text-muted">{active.text}</p>
          </motion.div>
        </AnimatePresence>

        <div className="relative z-1 mt-auto flex items-center gap-2.5 border-t border-line pt-[18px] text-muted">
          <LiveDot />
          <span className={TYPE.mono}>BUILT INTO CHATWAZOBIA AI</span>
          <span aria-hidden className="ml-auto inline-flex gap-[5px]">
            {items.map((item, idx) => (
              <span
                key={item.title}
                className={cn(
                  'h-1.5 rounded-full transition-[width,background-color] duration-500 ease-out-expo',
                  idx === activeIdx ? 'w-[18px] bg-white' : 'w-1.5 bg-white/18',
                )}
              />
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}
