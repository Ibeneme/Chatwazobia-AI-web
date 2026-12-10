import { useEffect, useRef } from 'react';

type Timer = ReturnType<typeof setTimeout>;
export type Wait = (ms: number) => Promise<void>;

/**
 * Runs an async script on repeat while `active` is true. Pausing (going off-screen, unmounting)
 * cancels every pending timer, so nothing fires off-screen or after unmount.
 */
export function useLoop(active: boolean, script: (wait: Wait) => Promise<void>) {
  const scriptRef = useRef(script);
  useEffect(() => {
    scriptRef.current = script;
  });

  useEffect(() => {
    if (!active) return;
    let alive = true;
    const timers = new Set<Timer>();
    const wait: Wait = (ms) =>
      new Promise((resolve) => {
        const timer = setTimeout(() => {
          timers.delete(timer);
          if (alive) resolve();
        }, ms);
        timers.add(timer);
      });

    void (async () => {
      while (alive) await scriptRef.current(wait);
    })();

    return () => {
      alive = false;
      timers.forEach(clearTimeout);
      timers.clear();
    };
  }, [active]);
}
