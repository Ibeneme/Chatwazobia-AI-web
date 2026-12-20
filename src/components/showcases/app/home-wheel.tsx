import { animate, motion, useMotionValue, useTransform, type MotionValue } from 'framer-motion';
import { CircleArrowLeft, CircleArrowRight, Languages, MessageSquareText, Phone, Shirt, Smartphone } from 'lucide-react';
import { useEffect, useRef, useState, type PointerEvent } from 'react';

/* A web copy of the app's home wheel (src/components/home/HomeWheel.tsx in the app), with the
   same sizes, springs and loops: the selected feature sits in a tile at the top of a green ring
   and the others glow around it; arrows, a drag or a click on a glow turn the wheel so each
   feature rides the ring to the top while its icon stays upright. Comets race round the ring,
   the selected tile breathes with a light sweep, pops in with a spinning icon and sends out a
   ripple on each change, glows bob, sparks rise from the haze and the arrows nudge. */

const GREEN = '#14D163';
const ICON = '#DAD6CF';
const TILE = '#141414';
const TILE_EDGE = '#FFFFFF24';
const GLOW_TILE = '#1B1B1B';

export const WHEEL_FEATURES = [
  { key: 'chat', label: 'Chat' },
  { key: 'calls', label: 'Call' },
  { key: 'studio', label: 'Studio' },
  { key: 'games', label: 'Games' },
] as const;
export type WheelFeature = (typeof WHEEL_FEATURES)[number]['key'];

const COUNT = WHEEL_FEATURES.length;
const STEP = 360 / COUNT;
const DRAG_DEG_PER_PX = 0.42;
const SPRING = { type: 'spring', stiffness: 120, damping: 14, mass: 1 } as const;
const POP = { type: 'spring', stiffness: 220, damping: 11, mass: 0.9 } as const;
const PARTICLES = 10;

function FeatureIcon({ feature, size }: { feature: WheelFeature; size: number }) {
  switch (feature) {
    case 'chat':
      return <MessageSquareText size={size} color={TILE} fill={ICON} strokeWidth={1.6} />;
    case 'calls':
      return (
        <span className="relative grid place-items-center">
          <Smartphone size={size} color={TILE} fill={ICON} strokeWidth={1.4} />
          <span className="absolute inset-0 grid place-items-center">
            <Phone size={size * 0.34} color={TILE} fill={TILE} strokeWidth={1.6} />
          </span>
        </span>
      );
    case 'studio':
      return <Shirt size={size} color={TILE} fill={ICON} strokeWidth={1.4} />;
    case 'games':
      return <Languages size={size * 0.9} color={ICON} strokeWidth={2.2} />;
  }
}

/** Soft green bloom, a rounded square whose gradient fades to nothing at its edge. */
function Glow({ size, id }: { size: number; id: string }) {
  return (
    <svg width={size} height={size} aria-hidden>
      <defs>
        <radialGradient id={id} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor={GREEN} stopOpacity={1} />
          <stop offset="0.45" stopColor={GREEN} stopOpacity={0.85} />
          <stop offset="0.75" stopColor={GREEN} stopOpacity={0.25} />
          <stop offset="1" stopColor={GREEN} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={0} y={0} width={size} height={size} rx={size * 0.3} fill={`url(#${id})`} />
    </svg>
  );
}

/** A bright arc with a round head that races round the ring. Turned by its parent. */
function CometArc({ ring, length, width, opacity, id }: { ring: number; length: number; width: number; opacity: number; id: string }) {
  const r = ring / 2 - 1;
  const circumference = 2 * Math.PI * r;
  return (
    <svg width={ring} height={ring} aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={GREEN} stopOpacity={0} />
          <stop offset="1" stopColor={GREEN} stopOpacity={opacity} />
        </linearGradient>
      </defs>
      <circle cx={ring / 2} cy={ring / 2} r={r} stroke={`url(#${id})`} strokeWidth={width} strokeLinecap="round" fill="none" strokeDasharray={`${circumference * length} ${circumference}`} />
      <circle cx={ring / 2 + r} cy={ring / 2} r={width * 1.3} fill={GREEN} opacity={opacity} />
    </svg>
  );
}

function Particles({ width, height, run }: { width: number; height: number; run: boolean }) {
  const seeds = Array.from({ length: PARTICLES }, (_, i) => ({
    x: width * (0.18 + ((i * 37) % 64) / 100),
    size: 2 + (i % 3),
    rise: height * (0.35 + ((i * 13) % 30) / 100),
    duration: (3200 + ((i * 577) % 2600)) / 1000,
    delay: ((i * 430) % 3000) / 1000,
  }));
  if (!run) return null;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {seeds.map((seed, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full"
          style={{ left: seed.x, bottom: height * 0.12, width: seed.size, height: seed.size, backgroundColor: GREEN }}
          initial={{ opacity: 0 }}
          animate={{
            y: [0, -seed.rise],
            x: [0, seed.size * 3, -seed.size * 2],
            opacity: [0, 0.9, 0.5, 0],
            scale: [0.6, 1.2, 0.4],
          }}
          transition={{ duration: seed.duration, delay: seed.delay, repeat: Infinity, repeatDelay: seed.delay, ease: 'linear', opacity: { times: [0, 0.15, 0.7, 1], duration: seed.duration, delay: seed.delay, repeat: Infinity, repeatDelay: seed.delay } }}
        />
      ))}
    </div>
  );
}

/** Piecewise-linear lookup, the same as React Native's interpolate with clamping. */
function lookup(value: number, input: number[], output: number[]) {
  for (let i = 1; i < input.length; i++) {
    if (value <= input[i]!) {
      const a = input[i - 1]!;
      const b = input[i]!;
      const t = b === a ? 0 : (value - a) / (b - a);
      return output[i - 1]! + (output[i]! - output[i - 1]!) * t;
    }
  }
  return output[output.length - 1]!;
}

function Slot({
  feature,
  label,
  index,
  rotation,
  selected,
  turns,
  firstRun,
  run,
  radius,
  tile,
  glow,
  onPick,
}: {
  feature: WheelFeature;
  label: string;
  index: number;
  rotation: MotionValue<number>;
  selected: boolean;
  turns: number;
  firstRun: boolean;
  run: boolean;
  radius: number;
  tile: number;
  glow: number;
  onPick: () => void;
}) {
  const angle = (index * STEP * Math.PI) / 180;
  const x = radius + radius * Math.sin(angle);
  const y = radius - radius * Math.cos(angle);
  const box = tile + 40;

  // Where this feature is on the dial: 0 is the top, 90 the right, and so on.
  const position = useTransform(rotation, (r) => (((r + index * STEP) % 360) + 360) % 360);
  const focus = useTransform(position, (p) => lookup(p, [0, 40, 320, 360], [1, 0, 0, 1]));
  const bloom = useTransform(position, (p) => lookup(p, [0, 45, 90, 180, 270, 315, 360], [0, 1, 1, 0.4, 1, 1, 0]));
  const labelOpacity = useTransform(position, (p) => lookup(p, [0, 55, 90, 125, 235, 270, 305, 360], [0, 0, 1, 0, 0, 1, 0, 0]));
  const labelY = useTransform(labelOpacity, [0, 1], [6, 0]);
  const focusScale = useTransform(focus, [0, 1], [0.6, 1]);
  const haloIdle = useTransform(focus, [0, 1], [0, 0.35]);
  const unspin = useTransform(rotation, (r) => -r);
  const pop = selected && !firstRun && run;

  return (
    <motion.div className="absolute grid place-items-center" style={{ left: x - box / 2, top: y - box / 2, width: box, height: box, rotate: unspin }}>
      <button type="button" aria-label={selected ? `${label}, selected` : `Turn to ${label}`} onClick={onPick} className="relative grid size-full cursor-pointer place-items-center border-0 bg-transparent p-0">
        {/* Out-of-focus bloom, bobbing gently. */}
        <motion.span className="absolute grid place-items-center" style={{ opacity: bloom }}>
          <motion.span
            className="grid place-items-center overflow-hidden"
            style={{ width: glow * 1.25, height: glow * 1.25, borderRadius: glow * 0.36, backgroundColor: GLOW_TILE }}
            animate={run ? { y: index % 2 ? [-4, 4] : [4, -4] } : { y: 0 }}
            transition={{ duration: 2.6, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
          >
            <Glow size={glow * 1.25} id={`bloom-${feature}`} />
          </motion.span>
        </motion.span>

        {/* Halo behind the focused tile: breathes while selected. */}
        <motion.span className="absolute grid place-items-center" style={{ scale: focusScale, opacity: selected ? undefined : haloIdle }}>
          <motion.span
            className="grid place-items-center"
            animate={selected && run ? { opacity: [0.35, 0.8] } : { opacity: selected ? 0.6 : 1 }}
            transition={{ duration: 1.8, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
          >
            <Glow size={tile * 1.55} id={`halo-${feature}`} />
          </motion.span>
        </motion.span>

        {/* The tile: pops in when it arrives, then breathes. */}
        <motion.span className="absolute" style={{ opacity: focus, scale: focusScale }}>
          <motion.span key={pop ? turns : 'still'} className="block" initial={pop ? { scale: 0.7 } : false} animate={{ scale: 1 }} transition={POP}>
            <motion.span
              className="relative grid place-items-center overflow-hidden border"
              style={{ width: tile, height: tile, borderRadius: tile * 0.26, backgroundColor: TILE, borderColor: TILE_EDGE }}
              animate={selected && run ? { scale: [1, 1.04] } : { scale: 1 }}
              transition={{ duration: 1.8, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
            >
              <span className="absolute inset-0" style={{ background: `linear-gradient(to bottom, transparent 45%, ${GREEN}47 100%)` }} />
              {selected && run ? (
                <motion.span
                  className="absolute"
                  style={{ width: tile * 0.35, height: tile * 1.6, backgroundColor: 'rgba(255,255,255,0.10)', rotate: 20 }}
                  animate={{ x: [-tile, tile] }}
                  transition={{ duration: 1.8, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
                />
              ) : null}
              <motion.span key={pop ? `icon-${turns}` : 'icon'} className="relative grid place-items-center" initial={pop ? { rotate: -120, scale: 0.3 } : false} animate={{ rotate: 0, scale: 1 }} transition={POP}>
                <FeatureIcon feature={feature} size={tile * 0.46} />
              </motion.span>
            </motion.span>
          </motion.span>
        </motion.span>

        <motion.span className="absolute right-[-20px] left-[-20px] text-center text-[10.5px] font-medium text-[#8C8C8C]" style={{ top: box / 2 + glow * 0.75, opacity: labelOpacity, y: labelY }}>
          {label}
        </motion.span>
      </button>
    </motion.div>
  );
}

export function HomeWheel({ width, run, onChange, autoTurn }: { width: number; run: boolean; onChange?: (index: number) => void; autoTurn: boolean }) {
  const ring = Math.min(width * 0.72, 290);
  const radius = ring / 2;
  const tile = Math.round(ring * 0.33);
  const glow = Math.round(ring * 0.2);
  const height = ring + tile / 2 + 34;
  const centerY = tile / 2 + radius;

  const [turns, setTurns] = useState(0);
  const turnsRef = useRef(0);
  const rotation = useMotionValue(0);
  const [firstRun, setFirstRun] = useState(true);
  const lastTouch = useRef(0);
  const drag = useRef<{ x: number; lastX: number; lastT: number; v: number } | null>(null);
  const selected = ((-turns % COUNT) + COUNT) % COUNT;
  const current = WHEEL_FEATURES[selected]!;

  useEffect(() => {
    turnsRef.current = turns;
    const controls = animate(rotation, turns * STEP, SPRING);
    onChange?.(selected);
    return () => controls.stop();
  }, [turns, selected, rotation, onChange]);

  // Like tapping the right arrow every few seconds, until someone turns it themselves.
  useEffect(() => {
    if (!autoTurn || !run) return;
    const id = setInterval(() => {
      if (Date.now() - lastTouch.current < 6000) return;
      setFirstRun(false);
      setTurns((value) => value - 1);
    }, 3200);
    return () => clearInterval(id);
  }, [autoTurn, run]);

  const turn = (delta: number) => {
    lastTouch.current = Date.now();
    setFirstRun(false);
    setTurns((value) => value + delta);
  };
  const bringToTop = (index: number) => {
    if (index === selected) return;
    const offset = (((index - selected) % COUNT) + COUNT) % COUNT;
    turn(offset === 3 ? 1 : -offset);
  };

  // Follows the pointer, then settles on the nearest feature; a fast flick carries further.
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('[data-arrow]')) return;
    drag.current = { x: event.clientX, lastX: event.clientX, lastT: performance.now(), v: 0 };
    rotation.stop();
    lastTouch.current = Date.now();
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state) return;
    const now = performance.now();
    state.v = (event.clientX - state.lastX) / Math.max(1, now - state.lastT);
    state.lastX = event.clientX;
    state.lastT = now;
    const dx = event.clientX - state.x;
    if (Math.abs(dx) > 10) event.currentTarget.setPointerCapture(event.pointerId);
    rotation.set(turnsRef.current * STEP + dx * DRAG_DEG_PER_PX);
  };
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    drag.current = null;
    if (!state) return;
    const dx = event.clientX - state.x;
    if (Math.abs(dx) <= 10) return;
    let delta = Math.round((dx * DRAG_DEG_PER_PX) / STEP);
    if (delta === 0 && Math.abs(dx) > 40) delta = Math.sign(dx);
    if (Math.abs(state.v) > 0.9) delta += Math.sign(state.v);
    delta = Math.max(-2, Math.min(2, delta));
    if (delta === 0) animate(rotation, turnsRef.current * STEP, SPRING);
    else turn(delta);
  };

  const ringFrame = { left: width / 2 - radius, top: centerY - radius, width: ring, height: ring };

  return (
    <div className="relative flex touch-pan-y flex-col items-center select-none" style={{ width, height: height + 40 }} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}>
      <div className="flex h-5 items-center">
        <motion.span key={current.key} className="text-[13px] font-medium text-white" initial={firstRun ? false : { opacity: 0, y: 10, scale: 0.85 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.42, ease: 'backOut' }}>
          {current.label}
        </motion.span>
      </div>

      <div className="relative mt-2.5" style={{ width, height }}>
        {/* Breathing haze under the ring. */}
        <motion.svg width={width} height={height} className="pointer-events-none absolute inset-0" aria-hidden animate={run ? { opacity: [0.65, 1] } : { opacity: 0.8 }} transition={{ duration: 3.4, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}>
          <defs>
            <radialGradient id="wheel-haze" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor={GREEN} stopOpacity={0.24} />
              <stop offset="0.6" stopColor={GREEN} stopOpacity={0.08} />
              <stop offset="1" stopColor={GREEN} stopOpacity={0} />
            </radialGradient>
          </defs>
          <ellipse cx={width / 2} cy={centerY + radius * 0.55} rx={radius * 1.05} ry={radius * 0.7} fill="url(#wheel-haze)" />
        </motion.svg>

        <Particles width={width} height={height} run={run} />

        {/* The green ring, bright at the top and fading down, with a dotted inner ring. */}
        <svg width={width} height={height} className="pointer-events-none absolute inset-0" aria-hidden>
          <defs>
            <linearGradient id="wheel-ring" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={GREEN} stopOpacity={0.95} />
              <stop offset="0.55" stopColor={GREEN} stopOpacity={0.45} />
              <stop offset="1" stopColor={GREEN} stopOpacity={0.12} />
            </linearGradient>
          </defs>
          <circle cx={width / 2} cy={centerY} r={radius} stroke="url(#wheel-ring)" strokeWidth={1.6} fill="none" />
          <circle cx={width / 2} cy={centerY} r={radius - 10} stroke={GREEN} strokeOpacity={0.12} strokeWidth={1} strokeDasharray="2 7" fill="none" />
        </svg>

        {run ? (
          <>
            <motion.div className="pointer-events-none absolute" style={ringFrame} animate={{ rotate: 360 }} transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}>
              <CometArc ring={ring} length={0.22} width={2.4} opacity={0.95} id="comet-a" />
            </motion.div>
            <motion.div className="pointer-events-none absolute" style={ringFrame} animate={{ rotate: -360 }} transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}>
              <CometArc ring={ring} length={0.12} width={1.6} opacity={0.55} id="comet-b" />
            </motion.div>
          </>
        ) : null}

        {/* Ripple from the top slot whenever a new feature arrives. */}
        {!firstRun && run ? (
          <motion.span
            key={`ripple-${turns}`}
            className="pointer-events-none absolute border-[1.5px]"
            style={{ left: width / 2 - tile / 2, top: centerY - radius - tile / 2, width: tile, height: tile, borderRadius: tile * 0.3, borderColor: GREEN }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: [0, 0.8, 0], scale: 1.9 }}
            transition={{ duration: 0.9, ease: [0.33, 1, 0.68, 1], opacity: { times: [0, 0.1, 1], duration: 0.9 } }}
          />
        ) : null}

        {/* The turning part. */}
        <motion.div className="absolute" style={{ ...ringFrame, rotate: rotation }}>
          {WHEEL_FEATURES.map((feature, index) => (
            <Slot
              key={feature.key}
              feature={feature.key}
              label={feature.label}
              index={index}
              rotation={rotation}
              selected={index === selected}
              turns={turns}
              firstRun={firstRun}
              run={run}
              radius={radius}
              tile={tile}
              glow={glow}
              onPick={() => bringToTop(index)}
            />
          ))}
        </motion.div>

        {(['left', 'right'] as const).map((side) => {
          const dir = side === 'left' ? -1 : 1;
          const Icon = side === 'left' ? CircleArrowLeft : CircleArrowRight;
          return (
            <motion.button
              key={side}
              type="button"
              data-arrow
              aria-label={side === 'left' ? 'Previous feature' : 'Next feature'}
              onClick={() => turn(side === 'left' ? 1 : -1)}
              className="absolute grid size-7 cursor-pointer place-items-center border-0 bg-transparent p-0"
              style={{ top: tile / 2 - 14, [side]: 8 }}
              whileTap={{ scale: 0.78 }}
              animate={run ? { x: [0, 0, 4 * dir, 0] } : { x: 0 }}
              transition={{ x: { duration: 5.2, repeat: Infinity, times: [0, 0.85, 0.92, 1], ease: 'linear' } }}
            >
              <Icon size={28} color="#8C8C8C" strokeWidth={1.4} />
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
