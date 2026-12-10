import { AnimatePresence, motion } from 'framer-motion';
import { useRef, useState, type ReactNode } from 'react';

import { AnimatedNumber } from '@/components/ui/animated-number';
import { LiveDot } from '@/components/ui/live-dot';
import { cn } from '@/lib/cn';
import { useLive } from '@/lib/hooks/use-live';
import { useLoop } from '@/lib/hooks/use-loop';
import { EASE, SPRING } from '@/lib/motion';

import { Car, DanfoBus, Keke, NairaCoin, Okada, Pothole } from './danfo-art';

/*
 * Danfo Rush: a self-driving yellow danfo weaves through Lagos traffic, dodging okadas, kekes,
 * cars and potholes and picking up naira, while the conductor calls out the stops.
 */

type Kind = 'okada' | 'car' | 'keke' | 'pothole' | 'coin';
type Thing = { id: number; lane: number; kind: Kind; born: number; color: string };

const LANES = 3;
const TRAVEL_MS = 2600;
const SPAWN_MS = 640;
const RUN_MS = 32000;
/** Fraction of the trip when a thing is level with the bus. */
const BUS_ZONE: [number, number] = [0.68, 0.92];
/** Start steering away this early. */
const DANGER: [number, number] = [0.4, 0.96];

const CAR_COLOURS = ['#2563eb', '#e5e7eb', '#7c3aed', '#0f766e', '#be123c'];

/** What the conductor (and the odd passenger) shouts. */
const CALLS = [
  'Oshodi! Oshodi!',
  'Obalende! Enter with your change o!',
  'CMS straight! No stop!',
  'Wọlé! Wọlé! One chance remain!',
  'Ojuelegba! Ojuelegba!',
  'Driver, owa o! (I’m getting down)',
  'Shift small, make person siddon!',
];

const WIDTH: Record<Kind, string> = { car: 'w-[19%]', okada: 'w-[10%]', keke: 'w-[15%]', pothole: 'w-[16%]', coin: 'w-[9%]' };

function art(thing: Thing): ReactNode {
  switch (thing.kind) {
    case 'car':
      return <Car color={thing.color} />;
    case 'okada':
      return <Okada />;
    case 'keke':
      return <Keke />;
    case 'pothole':
      return <Pothole />;
    case 'coin':
      return <NairaCoin />;
  }
}

const laneCentre = (lane: number) => `${(lane + 0.5) * (100 / LANES)}%`;
const progress = (thing: Thing, now: number) => (now - thing.born) / TRAVEL_MS;

function pickKind(): Kind {
  const roll = Math.random();
  if (roll < 0.32) return 'coin';
  if (roll < 0.52) return 'okada';
  if (roll < 0.7) return 'car';
  if (roll < 0.85) return 'keke';
  return 'pothole';
}

export function DanfoPreview() {
  const { ref, active } = useLive(0.4);
  const [things, setThings] = useState<Thing[]>([]);
  const [lane, setLane] = useState(1);
  const [tilt, setTilt] = useState(0);
  const [naira, setNaira] = useState(0);
  const [metres, setMetres] = useState(0);
  const [call, setCall] = useState<{ id: number; text: string } | null>(null);
  const [pop, setPop] = useState<{ id: number; lane: number } | null>(null);
  const [finished, setFinished] = useState(false);
  const seq = useRef(0);

  useLoop(active, async (wait) => {
    let list: Thing[] = [];
    let busLane = 1;
    let cash = 0;
    let lastSpawn = 0;
    let lastCall = 0;
    const start = Date.now();
    setThings([]);
    setLane(1);
    setNaira(0);
    setMetres(0);
    setFinished(false);

    while (Date.now() - start < RUN_MS) {
      const now = Date.now();

      // Spawn. Never let the blockers cover all three lanes at once.
      if (now - lastSpawn > SPAWN_MS) {
        let kind = pickKind();
        const laneNo = Math.floor(Math.random() * LANES);
        if (kind !== 'coin') {
          const soon = new Set(list.filter((t) => t.kind !== 'coin' && progress(t, now) < 0.6).map((t) => t.lane));
          soon.add(laneNo);
          if (soon.size >= LANES) kind = 'coin';
        }
        seq.current += 1;
        list.push({
          id: seq.current,
          lane: laneNo,
          kind,
          born: now,
          color: CAR_COLOURS[seq.current % CAR_COLOURS.length]!,
        });
        lastSpawn = now;
      }

      // Pick up naira in the bus's lane; drop anything that has left the road.
      list = list.filter((t) => {
        const p = progress(t, now);
        if (t.kind === 'coin' && t.lane === busLane && p >= BUS_ZONE[0] && p <= BUS_ZONE[1]) {
          cash += 50;
          seq.current += 1;
          setPop({ id: seq.current, lane: busLane });
          return false;
        }
        return p < 1.05;
      });

      // Steer: get out of danger first, otherwise drift towards a coin.
      const danger = (l: number) =>
        list.some((t) => t.kind !== 'coin' && t.lane === l && progress(t, now) >= DANGER[0] && progress(t, now) <= DANGER[1]);
      let target = busLane;
      if (danger(busLane)) {
        const options = [busLane - 1, busLane + 1, busLane - 2, busLane + 2].filter((l) => l >= 0 && l < LANES && !danger(l));
        if (options[0] !== undefined) target = options[0];
      } else {
        const coin = list.find(
          (t) =>
            t.kind === 'coin' && Math.abs(t.lane - busLane) === 1 && progress(t, now) > 0.3 && progress(t, now) < 0.62 && !danger(t.lane),
        );
        if (coin) target = coin.lane;
      }
      if (target !== busLane) {
        setTilt(target > busLane ? 10 : -10);
        busLane = target;
      } else setTilt(0);

      if (now - lastCall > 3200) {
        seq.current += 1;
        setCall({ id: seq.current, text: CALLS[Math.floor(Math.random() * CALLS.length)]! });
        lastCall = now;
      }

      setThings([...list]);
      setLane(busLane);
      setNaira(cash);
      setMetres(Math.round((now - start) / 22));
      await wait(110);
    }

    setFinished(true);
    seq.current += 1;
    setCall({ id: seq.current, text: 'Last stop! Everybody come down!' });
    await wait(2400);
    setCall(null);
  });

  return (
    <div ref={ref} className="flex w-full flex-col gap-3">
      <div className="flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-1.5 text-muted">
          <LiveDot /> Ikorodu → CMS
        </span>
        <span className="font-mono tabular-nums">
          ₦<AnimatedNumber value={naira} /> <span className="text-muted">· {(metres / 1000).toFixed(1)} km</span>
        </span>
      </div>

      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border-2 border-[#3f3f46] bg-[#27272a] shadow-[inset_0_0_40px_#000a]">
        {/* kerbs */}
        <div
          aria-hidden
          className={cn(
            'absolute inset-y-0 left-0 w-[5%] bg-[repeating-linear-gradient(to_bottom,#facc15_0_20px,#111_20px_40px)] [background-size:100%_40px]',
            active && 'animate-road',
          )}
        />
        <div
          aria-hidden
          className={cn(
            'absolute inset-y-0 right-0 w-[5%] bg-[repeating-linear-gradient(to_bottom,#facc15_0_20px,#111_20px_40px)] [background-size:100%_40px]',
            active && 'animate-road',
          )}
        />

        {/* road between the kerbs */}
        <div className="absolute inset-y-0 right-[5%] left-[5%]">
          {[1, 2].map((divider) => (
            <span
              key={divider}
              aria-hidden
              className={cn(
                'absolute inset-y-0 w-[3px] -translate-x-1/2 bg-[repeating-linear-gradient(to_bottom,#ffffffb0_0_18px,transparent_18px_40px)] [background-size:3px_40px]',
                active && 'animate-road',
              )}
              style={{ left: `${(divider * 100) / LANES}%` }}
            />
          ))}

          {/* traffic */}
          <AnimatePresence>
            {things.map((thing) => (
              <motion.div
                key={thing.id}
                aria-hidden
                className={cn('absolute -translate-x-1/2', WIDTH[thing.kind])}
                style={{ left: laneCentre(thing.lane) }}
                initial={{ top: '-15%' }}
                animate={{ top: '110%' }}
                exit={{ opacity: 0, scale: 0.4, transition: { duration: 0.2 } }}
                transition={{ duration: TRAVEL_MS / 1000, ease: 'linear' }}
              >
                {art(thing)}
              </motion.div>
            ))}
          </AnimatePresence>

          {/* +₦50 */}
          <AnimatePresence>
            {pop && (
              <motion.span
                key={pop.id}
                className="pointer-events-none absolute bottom-[30%] z-3 -translate-x-1/2 rounded-full bg-yellow-300 px-2 py-0.5 font-mono text-[11px] font-bold text-yellow-950"
                style={{ left: laneCentre(pop.lane) }}
                initial={{ opacity: 0, y: 8, scale: 0.8 }}
                animate={{ opacity: [0, 1, 1, 0], y: [8, -6, -16, -26], scale: [0.8, 1.1, 1, 1] }}
                transition={{ duration: 0.9, ease: EASE }}
              >
                +₦50
              </motion.span>
            )}
          </AnimatePresence>

          {/* the danfo */}
          <motion.div
            className="absolute bottom-[5%] z-2 w-[20%] -translate-x-1/2"
            animate={{ left: laneCentre(lane), rotate: tilt }}
            transition={SPRING}
          >
            <DanfoBus />
          </motion.div>

          {/* conductor */}
          <AnimatePresence mode="wait">
            {call && (
              <motion.div
                key={call.id}
                className="absolute bottom-[25%] z-4 max-w-[78%] -translate-x-1/2 rounded-2xl rounded-bl-sm bg-white px-3 py-1.5 text-[12px] leading-snug font-semibold text-black shadow-[0_8px_20px_-8px_#000]"
                style={{ left: `clamp(32%, ${laneCentre(lane)}, 68%)` }}
                initial={{ opacity: 0, y: 8, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.9 }}
                transition={SPRING}
              >
                <span className="mr-1 font-mono text-[9px] tracking-wider text-neutral-500 uppercase">Conductor</span>
                {call.text}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {finished && (
            <motion.div
              className="absolute inset-0 z-5 grid place-items-center bg-black/55 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="rounded-2xl border border-white/15 bg-[#18181b] px-5 py-3 text-center"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={SPRING}
              >
                <strong className="block text-base font-semibold">Trip complete</strong>
                <span className="font-mono text-xs text-yellow-300">₦{naira.toLocaleString('en-US')} collected</span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
