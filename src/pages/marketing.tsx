import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import {
  AnimatePresence,
  MotionConfig,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  CalendarClock,
  Captions,
  Check,
  CheckCheck,
  ChevronDown,
  ChevronLeft,
  Gamepad2,
  Globe,
  ImageIcon,
  Languages,
  MessageCircle,
  Mic,
  MicOff,
  Phone,
  PhoneOff,
  Play,
  Plus,
  Pointer,
  RotateCcw,
  Search,
  Send,
  Sparkles,
  Star,
  Video,
  Volume2,
  X,
} from "lucide-react";
import { Link, useParams } from "react-router";

import { StoreButtons } from "../components/StoreButtons";
import { Waitlist } from "../components/Waitlist";
import { FAQS } from "../data/faqs";
import { LANGUAGES, languageBySlug, slugOf } from "../data/languages";
import { NotFound } from "./NotFound";

/* -------------------------------------------------------------------------- */
/* CLASS HELPERS (plain Tailwind utility strings)                             */
/* -------------------------------------------------------------------------- */
const cn = (...c: (string | false | null | undefined)[]) =>
  c.filter(Boolean).join(" ");

const WRAP = "mx-auto w-[min(1160px,calc(100%_-_40px))]";
const NARROW = "mx-auto w-[min(780px,calc(100%_-_40px))]";
const SECTION = "py-[clamp(60px,8vw,110px)]";
const SECTION_TIGHT = "pt-[clamp(20px,3vw,36px)] pb-[clamp(60px,8vw,110px)]";
const BAND_SUBTLE = "border-y border-line bg-[#0f0f0f]";
const BAND_DARK =
  "border-y border-line bg-[radial-gradient(ellipse_60%_80%_at_15%_50%,#ffffff08,transparent_70%),var(--color-panel)]";

const H1 = "mb-4 text-[clamp(40px,6vw,72px)]";
const H2 = "mb-4 text-[clamp(30px,4vw,48px)]";
const LEAD =
  "max-w-[580px] text-[clamp(17px,2vw,20px)] leading-relaxed text-muted [&_strong]:font-semibold [&_strong]:text-white";
const MUTED = "leading-relaxed text-muted";
const MONO = "font-mono text-xs tracking-[0.03em]";
const KICKER =
  "mb-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/18 bg-white/7 px-3 py-[5px] font-mono text-xs uppercase tracking-[0.08em] text-ink";

/** Pointer-following glow. Pair with onPointerMove={trackPointer}. */
const SPOT =
  "relative overflow-hidden after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:bg-[radial-gradient(420px_circle_at_var(--mx,50%)_var(--my,50%),#ffffff10,transparent_45%)] after:opacity-0 after:transition-opacity after:duration-500 hover:after:opacity-100";

const GRID_BG =
  "pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] [background-size:36px_36px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_30%,transparent_80%)]";

const BTN_BASE =
  "relative isolate inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full border px-6 py-[13px] font-semibold no-underline transition-[background-color,border-color,color,translate,scale] duration-300 ease-spring hover:-translate-y-0.5 active:translate-y-0 active:scale-97 active:duration-75 before:pointer-events-none before:absolute before:inset-0 before:-z-1 before:-translate-x-[120%] hover:before:translate-x-[120%] hover:before:transition-[translate] hover:before:duration-700 hover:before:ease-out-expo [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:translate-x-0.5 hover:[&_svg]:-translate-y-0.5";
const BTN = cn(
  BTN_BASE,
  "border-white bg-white text-black hover:border-neutral-200 hover:bg-neutral-200 before:bg-[linear-gradient(110deg,transparent_30%,#fff_50%,transparent_70%)]",
);
const BTN_GHOST = cn(
  BTN_BASE,
  "border-line-strong bg-transparent text-white hover:border-white hover:bg-panel-2 before:bg-[linear-gradient(110deg,transparent_30%,#ffffff1f_50%,transparent_70%)]",
);

const CHIP_BASE =
  "group/chip inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-[9px] text-sm no-underline transition-[border-color,background-color,color,translate,scale] duration-300 ease-spring hover:-translate-y-0.5 active:scale-97";
const CHIP = cn(
  CHIP_BASE,
  "border-line bg-panel font-medium text-white hover:border-line-strong hover:bg-panel-2",
);
const CHIP_STRONG = cn(
  CHIP_BASE,
  "border-white bg-white font-semibold text-black hover:border-neutral-200 hover:bg-neutral-200 [&_svg]:transition-transform hover:[&_svg]:translate-x-0.5 hover:[&_svg]:-translate-y-0.5",
);

const INLINE_LINK =
  "relative inline-flex items-center gap-1.5 pb-1 text-[15px] font-medium text-white no-underline before:absolute before:inset-x-0 before:bottom-0 before:h-px before:bg-line-strong after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-right after:scale-x-0 after:bg-white after:transition-transform after:duration-500 after:ease-out-expo hover:after:origin-left hover:after:scale-x-100 [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:translate-x-[3px] hover:[&_svg]:-translate-y-[3px]";

const SPLIT =
  "grid grid-cols-1 items-center gap-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-[clamp(32px,6vw,72px)]";
const GRID_3 = "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3";
const CENTER_STORES = "flex w-full justify-center [&_.stores]:justify-center";
const CENTER_WAITLIST =
  "flex w-full justify-center [&_.waitlist]:mx-auto [&_.waitlist]:justify-center";

/* -------------------------------------------------------------------------- */
/* MOTION TOKENS                                                              */
/* -------------------------------------------------------------------------- */
const EASE = [0.22, 1, 0.36, 1] as const;
const SPRING = {
  type: "spring",
  stiffness: 420,
  damping: 34,
  mass: 0.7,
} as const;
const SOFT_SPRING = { type: "spring", stiffness: 260, damping: 30 } as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, delay, ease: EASE },
  }),
};

const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const cardItem: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: EASE },
  },
};

/* -------------------------------------------------------------------------- */
/* DATA                                                                       */
/* -------------------------------------------------------------------------- */
const FEATURES = [
  {
    icon: MessageCircle,
    tag: "CORE",
    title: "Translated chats",
    text: "Write in your language. They read theirs.",
  },
  {
    icon: Mic,
    tag: "AUDIO",
    title: "Voice notes",
    text: "Speak. It’s transcribed and translated.",
  },
  {
    icon: Phone,
    tag: "VOICE",
    title: "Voice calls",
    text: "Clear calls to anyone, anywhere.",
  },
  {
    icon: Video,
    tag: "LIVE",
    title: "Video calls",
    text: "Face to face, in real time.",
  },
  {
    icon: Captions,
    tag: "REAL-TIME",
    title: "Live captions",
    text: "See their words, translated, as they talk.",
  },
  {
    icon: CalendarClock,
    tag: "PLAN",
    title: "Scheduled calls",
    text: "Book a call with any contact. Both get a reminder.",
  },
  {
    icon: Bot,
    tag: "AI",
    title: "Aunty Sabi",
    text: "Your AI helper. Many topics, any language.",
  },
  {
    icon: ImageIcon,
    tag: "CREATE",
    title: "AI Studio",
    text: "Make and edit pictures from a sentence.",
  },
  {
    icon: Gamepad2,
    tag: "PLAY",
    title: "Games",
    text: "Ayo online, Market Match and puzzles.",
  },
];

const SPOTLIGHT = [
  "Yoruba",
  "Igbo",
  "Hausa",
  "Nigerian Pidgin",
  "Swahili",
  "Zulu",
  "Amharic",
  "Twi",
  "Wolof",
  "English",
  "French",
  "Arabic",
];

const LIVE_PAIRS = [
  { from: "Igbo", to: "English", sample: "Kedu ka ị mere? → How are you?" },
  { from: "Hausa", to: "English", sample: "Ina kwana → Good morning" },
  { from: "Yoruba", to: "French", sample: "Ẹ káàrọ̀ → Bonjour" },
  { from: "Swahili", to: "Zulu", sample: "Habari yako → Unjani" },
];

/* -------------------------------------------------------------------------- */
/* HELPERS                                                                    */
/* -------------------------------------------------------------------------- */
type Timer = ReturnType<typeof setTimeout>;
type Wait = (ms: number) => Promise<void>;

/**
 * Runs an async script on repeat while `active` is true. Pausing cancels every
 * pending timer, so nothing fires off-screen or after unmount.
 */
function useLoop(active: boolean, script: (wait: Wait) => Promise<void>) {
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
        const t = setTimeout(() => {
          timers.delete(t);
          if (alive) resolve();
        }, ms);
        timers.add(t);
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

/** Feeds pointer position to CSS (--mx / --my) for the SPOT glow. */
function trackPointer(e: ReactPointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}

function formatClock(total: number) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function Page({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative isolate overflow-x-clip bg-bg text-white">
        <ScrollProgress />
        {children}
      </div>
    </MotionConfig>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });
  return (
    <motion.div
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-linear-to-r from-white/25 to-white"
      style={{ scaleX }}
      aria-hidden
    />
  );
}

function LiveDot({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative size-2 shrink-0 rounded-full bg-signal after:absolute after:inset-0 after:rounded-full after:bg-signal after:animate-ping-soft",
        className,
      )}
    />
  );
}

function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  x = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function SplitWords({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden
          className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-top"
        >
          <motion.span
            className="inline-block origin-bottom-left will-change-transform"
            initial={{ y: "110%", rotate: 4 }}
            animate={{ y: "0%", rotate: 0 }}
            transition={{ duration: 0.9, delay: delay + i * 0.07, ease: EASE }}
          >
            {word}
          </motion.span>{" "}
        </span>
      ))}
    </>
  );
}

function CountUp({
  to,
  suffix = "",
  prefix = "",
  duration = 1.6,
}: {
  to: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const final = `${prefix}${to.toLocaleString()}${suffix}`;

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
      onUpdate: (v) => {
        el.textContent = `${prefix}${Math.round(v).toLocaleString()}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, to, suffix, prefix, duration, reduce, final]);

  return <span ref={ref}>{reduce ? final : `${prefix}0${suffix}`}</span>;
}

function AnimatedNumber({ value }: { value: number }) {
  const mv = useSpring(value, { stiffness: 90, damping: 20 });
  const text = useTransform(mv, (v) => Math.round(v).toLocaleString());
  useEffect(() => {
    mv.set(value);
  }, [mv, value]);
  return <motion.span>{text}</motion.span>;
}

function Tilt({ children, max = 5 }: { children: ReactNode; max?: number }) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [max, -max]), {
    stiffness: 140,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-max, max]), {
    stiffness: 140,
    damping: 18,
  });

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <motion.div
      className="relative z-1 will-change-transform"
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.div>
  );
}

function Waveform({
  bars,
  live,
  barClass,
  className,
}: {
  bars: number[];
  live: boolean;
  barClass: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn("flex h-[22px] items-center gap-[2.5px]", className)}
    >
      {bars.map((h, i) => (
        <span
          key={i}
          className={cn(
            "w-[2.5px] rounded-full will-change-transform",
            barClass,
            live && "animate-wave",
          )}
          style={{ height: `${h}%`, animationDelay: `${i * -0.07}s` }}
        />
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. ANIMATED LIVE CHAT & TRANSLATION PHONE                                  */
/* -------------------------------------------------------------------------- */
const WAVE_BARS = [
  35, 65, 95, 50, 80, 100, 60, 40, 85, 70, 45, 90, 60, 35, 75, 55, 40, 65,
];
const OUT_TEXT = "Good morning Ada";

type PeerState = "online" | "typing" | "recording";

const PEER_LABEL: Record<PeerState, string> = {
  online: "Online",
  typing: "typing…",
  recording: "recording audio…",
};

const PHONE_SHELL =
  "mx-auto flex w-[min(370px,100%)] flex-col overflow-hidden border-[6px] border-neutral-800 shadow-[0_0_0_1px_#ffffff14,0_40px_80px_-30px_#000000cc]";
const MSG_GROUP = "flex max-w-[88%] flex-col gap-[5px]";
const MSG_IN = cn(MSG_GROUP, "self-start");
const MSG_OUT = cn(MSG_GROUP, "items-end self-end");
const BUBBLE =
  "rounded-[18px] px-3.5 py-2.5 text-[13px] font-medium leading-[1.4]";
const BUBBLE_IN = cn(BUBBLE, "rounded-bl-md bg-white text-[#111]");
const BUBBLE_OUT = cn(BUBBLE, "rounded-br-md bg-[#111] text-white");
const VOICE = "flex items-center gap-2 px-2.5 py-2";
const PILL_SM =
  "inline-flex items-center gap-1 rounded-full border px-[9px] py-[3px] font-sans text-[11px] font-medium transition-[background-color,color,border-color,scale] duration-300 ease-out-expo";
const TIME = "inline-flex items-center gap-1 text-[10px] text-neutral-600";
const PLAY = "grid size-[26px] shrink-0 place-items-center rounded-full";
const AA = "rounded-full border px-1.5 py-0.5 text-[10px] font-semibold";
const CIRCLE = "grid size-8 shrink-0 place-items-center rounded-full";

function bubbleMotion(side: "in" | "out") {
  return {
    layout: true,
    initial: { opacity: 0, y: 18, scale: 0.9 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, scale: 0.96, transition: { duration: 0.2 } },
    transition: SPRING,
    style: { originX: side === "in" ? 0 : 1, originY: 1 },
  } as const;
}

function LiveChatShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduce = Boolean(useReducedMotion());

  const [count, setCount] = useState(reduce ? 4 : 0);
  const [peer, setPeer] = useState<PeerState>("online");
  const [showOriginal, setShowOriginal] = useState(false);
  const [draft, setDraft] = useState("");
  const [recording, setRecording] = useState(false);
  const [read, setRead] = useState(reduce);

  useLoop(inView && !reduce, async (wait) => {
    setCount(0);
    setPeer("online");
    setShowOriginal(false);
    setDraft("");
    setRecording(false);
    setRead(false);
    await wait(700);

    setPeer("typing");
    await wait(1300);
    setPeer("online");
    setCount(1);
    await wait(1500);

    setShowOriginal(true);
    await wait(1800);
    setShowOriginal(false);
    await wait(900);

    setPeer("recording");
    await wait(1500);
    setPeer("online");
    setCount(2);
    await wait(1400);

    const chars = Array.from(OUT_TEXT);
    for (let i = 1; i <= chars.length; i += 1) {
      setDraft(chars.slice(0, i).join(""));
      await wait(55 + Math.random() * 55);
    }
    await wait(380);
    setDraft("");
    setCount(3);
    await wait(900);
    setRead(true);
    await wait(700);

    setRecording(true);
    await wait(1900);
    setRecording(false);
    setCount(4);
    await wait(3800);

    setCount(0);
    await wait(600);
  });

  return (
    <div
      ref={ref}
      className={cn(
        PHONE_SHELL,
        "rounded-[42px] bg-linear-to-b from-[#dcdcdc] to-[#cfcfcf] text-[#111]",
      )}
    >
      <div
        aria-hidden
        className="mx-auto mt-2.5 mb-1.5 h-[22px] w-24 rounded-full bg-bg"
      />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-black/8 px-4 pt-2 pb-3">
        <div className="flex items-center gap-2.5">
          <ChevronLeft size={18} aria-hidden />
          <div className="relative grid size-[34px] place-items-center rounded-full bg-linear-135 from-[#3a3a3a] to-[#1a1a1a] text-xs font-semibold text-white">
            AO
            <span className="absolute -right-px -bottom-px size-2.5 rounded-full border-2 border-[#d6d6d6] bg-green-500" />
          </div>
          <div>
            <strong className="block text-sm leading-tight font-semibold">
              Ada Obi
            </strong>
            <span className="block h-[15px] overflow-hidden text-[11px] text-neutral-600">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={peer}
                  className={cn(
                    "block",
                    peer !== "online" && "font-medium text-green-700",
                  )}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.18 }}
                >
                  {PEER_LABEL[peer]}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>
        </div>
        <div className="flex gap-1.5">
          <span
            className={cn(
              CIRCLE,
              "border border-black/7 bg-white/60 text-[#111]",
            )}
          >
            <Phone size={14} aria-hidden />
          </span>
          <span className={cn(CIRCLE, "bg-[#111] text-white")}>
            <Languages size={14} aria-hidden />
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex h-[392px] flex-col gap-3 px-3.5 pt-3.5 pb-4">
        <span className="self-center rounded-full bg-white px-3 py-[3px] text-[11px] font-medium text-neutral-600">
          Today
        </span>

        <div className="relative flex flex-1 flex-col justify-end gap-3 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_18px)]">
          <AnimatePresence initial={false} mode="popLayout">
            {count >= 1 && (
              <motion.div key="m1" className={MSG_IN} {...bubbleMotion("in")}>
                <motion.div layout className={BUBBLE_IN}>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      layout="position"
                      key={showOriginal ? "orig" : "trans"}
                      className="inline-block"
                      initial={{ opacity: 0, y: 6, filter: "blur(3px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -6, filter: "blur(3px)" }}
                      transition={{ duration: 0.22 }}
                    >
                      {showOriginal
                        ? "Ndewo! Kedu ka ị mere taa?"
                        : "Hello! How are you today?"}
                    </motion.span>
                  </AnimatePresence>
                </motion.div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={cn(
                      PILL_SM,
                      "border-black/8 bg-white text-neutral-800",
                    )}
                  >
                    <Languages size={11} aria-hidden />
                    {showOriginal ? "Igbo" : "English"}
                    <ChevronDown size={11} aria-hidden />
                  </span>
                  <button
                    type="button"
                    className={cn(
                      PILL_SM,
                      "cursor-pointer active:scale-95",
                      showOriginal
                        ? "border-[#111] bg-[#111] text-white"
                        : "border-black/8 bg-white text-neutral-800 hover:border-black/25",
                    )}
                    onClick={() => setShowOriginal((v) => !v)}
                  >
                    {showOriginal ? "Show translated" : "Show original"}
                  </button>
                  <span className="grid size-[22px] place-items-center rounded-full bg-[#111] text-white">
                    <Volume2 size={11} aria-hidden />
                  </span>
                </div>
                <span className={TIME}>11:32 AM</span>
              </motion.div>
            )}

            {count >= 2 && (
              <motion.div key="m2" className={MSG_IN} {...bubbleMotion("in")}>
                <div className={cn(BUBBLE_IN, VOICE)}>
                  <span className={cn(PLAY, "bg-[#111] text-white")}>
                    <Play size={11} fill="currentColor" aria-hidden />
                  </span>
                  <Waveform
                    bars={WAVE_BARS}
                    live={inView}
                    barClass="bg-neutral-500"
                  />
                  <span className="font-mono text-[11px]">0:04</span>
                  <span className={cn(AA, "border-black/14")}>Aa</span>
                </div>
                <motion.p
                  className="m-0 overflow-hidden border-l-2 border-black/12 pl-2.5 text-[11.5px] leading-[1.4] text-neutral-700"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  transition={{ delay: 0.5, duration: 0.4, ease: EASE }}
                >
                  “I’m doing well, thanks for asking.”
                </motion.p>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={cn(
                      PILL_SM,
                      "border-black/8 bg-white text-neutral-800",
                    )}
                  >
                    <Languages size={11} aria-hidden />
                    English
                    <ChevronDown size={11} aria-hidden />
                  </span>
                </div>
              </motion.div>
            )}

            {count >= 3 && (
              <motion.div key="m3" className={MSG_OUT} {...bubbleMotion("out")}>
                <div className={BUBBLE_OUT}>{OUT_TEXT}</div>
                <span className={TIME}>
                  11:36 AM
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={read ? "read" : "sent"}
                      className={cn(
                        "inline-flex transition-colors duration-300",
                        read ? "text-green-600" : "text-neutral-500",
                      )}
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.4, opacity: 0 }}
                      transition={SPRING}
                    >
                      {read ? (
                        <CheckCheck size={12} aria-hidden />
                      ) : (
                        <Check size={12} aria-hidden />
                      )}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </motion.div>
            )}

            {count >= 4 && (
              <motion.div key="m4" className={MSG_OUT} {...bubbleMotion("out")}>
                <div className={cn(BUBBLE_OUT, VOICE)}>
                  <span className={cn(PLAY, "bg-white text-[#111]")}>
                    <Play size={11} fill="currentColor" aria-hidden />
                  </span>
                  <Waveform
                    bars={WAVE_BARS.slice(0, 14)}
                    live={inView}
                    barClass="bg-neutral-400"
                  />
                  <span className="font-mono text-[11px]">0:07</span>
                  <span className={cn(AA, "border-white/22 text-white")}>
                    Aa
                  </span>
                </div>
                <span className={TIME}>
                  11:38 AM
                  <span className="inline-flex text-green-600">
                    <CheckCheck size={12} aria-hidden />
                  </span>
                  Read
                </span>
              </motion.div>
            )}

            {peer !== "online" && (
              <motion.div
                key="typing"
                className={MSG_IN}
                {...bubbleMotion("in")}
              >
                <div
                  className={cn(
                    BUBBLE_IN,
                    "inline-flex min-h-[38px] items-center gap-1 px-3.5 py-3",
                  )}
                >
                  {peer === "typing" ? (
                    <>
                      <i className="size-1.5 animate-typing rounded-full bg-[#8a8a8a]" />
                      <i className="size-1.5 animate-typing rounded-full bg-[#8a8a8a] [animation-delay:0.15s]" />
                      <i className="size-1.5 animate-typing rounded-full bg-[#8a8a8a] [animation-delay:0.3s]" />
                    </>
                  ) : (
                    <span className="inline-flex animate-blink items-center gap-1.5 text-[11.5px] text-red-700">
                      <Mic size={12} aria-hidden /> recording
                    </span>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Composer */}
      <div className="flex items-center gap-2 bg-[#c4c4c4] px-3 pt-2.5 pb-3.5">
        <motion.div
          layout
          transition={SOFT_SPRING}
          className={cn(
            "flex h-9 min-w-0 flex-1 items-center gap-2 overflow-hidden whitespace-nowrap rounded-full border px-3.5 text-xs transition-colors duration-300",
            recording
              ? "border-red-400/40 bg-red-50 text-red-700"
              : draft
                ? "border-black/20 bg-white text-neutral-500"
                : "border-transparent bg-white text-neutral-500",
          )}
        >
          {recording ? (
            <>
              <span
                aria-hidden
                className="size-2 shrink-0 animate-blink rounded-full bg-rec"
              />
              <span className="text-[11px] font-semibold">Recording</span>
              <Waveform
                bars={WAVE_BARS.slice(0, 16)}
                live={inView}
                className="h-4 gap-0.5"
                barClass="w-0.5 bg-red-400"
              />
            </>
          ) : (
            <>
              <ImageIcon size={15} aria-hidden />
              {draft ? (
                <span className="inline-flex items-center font-medium text-[#111]">
                  {draft}
                  <span
                    aria-hidden
                    className="ml-px inline-block h-3.5 w-[1.5px] animate-caret bg-[#111]"
                  />
                </span>
              ) : (
                <span>Type a message...</span>
              )}
            </>
          )}
        </motion.div>
        <motion.span
          className={cn(
            "relative grid size-9 shrink-0 place-items-center rounded-full text-white transition-colors duration-300",
            recording
              ? "bg-red-600 after:absolute after:inset-0 after:animate-ring-out-fast after:rounded-full after:border-2 after:border-red-600"
              : "bg-[#111]",
          )}
          animate={draft ? { scale: 1.08 } : { scale: 1 }}
          transition={SPRING}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={draft ? "send" : "mic"}
              className="grid place-items-center"
              initial={{ scale: 0.3, opacity: 0, rotate: -40 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.3, opacity: 0, rotate: 40 }}
              transition={{ duration: 0.18 }}
            >
              {draft ? (
                <Send size={14} aria-hidden />
              ) : (
                <Mic size={15} aria-hidden />
              )}
            </motion.span>
          </AnimatePresence>
        </motion.span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. ANIMATED LIVE CALL & CAPTIONS MOCKUP                                    */
/* -------------------------------------------------------------------------- */
type Caption = {
  speaker: "them" | "you";
  orig: string;
  trans: string;
  pair: string;
};

const CALL_CAPTIONS: Caption[] = [
  {
    speaker: "them",
    orig: "Bawo ni, ṣe o ti de ibi ipade?",
    trans: "Hello, have you arrived at the meeting?",
    pair: "YORUBA → ENGLISH",
  },
  {
    speaker: "you",
    orig: "Yes, I just got here two minutes ago.",
    trans: "Bẹ́ẹ̀ni, mo ṣẹ̀ṣẹ̀ dé ní ìṣẹ́jú méjì sẹ́yìn.",
    pair: "ENGLISH → YORUBA",
  },
  {
    speaker: "them",
    orig: "Ẹ jọ̀ọ́, ṣe a lè bẹ̀rẹ̀ ní báyìí?",
    trans: "Please, can we get started right now?",
    pair: "YORUBA → ENGLISH",
  },
];
const CAPTION_MS = 4400;
const CALL_BTN =
  "grid size-[46px] place-items-center rounded-full border transition-[background-color,border-color,translate] duration-300 ease-spring hover:-translate-y-0.5";

function LiveCallShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [captionIdx, setCaptionIdx] = useState(0);
  const [seconds, setSeconds] = useState(258);

  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [inView]);

  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => {
      setCaptionIdx((prev) => (prev + 1) % CALL_CAPTIONS.length);
    }, CAPTION_MS);
    return () => clearInterval(id);
  }, [inView, reduce]);

  const current = CALL_CAPTIONS[captionIdx] ?? CALL_CAPTIONS[0]!;
  const themSpeaking = current.speaker === "them";
  const words = current.trans.split(" ");

  return (
    <div
      ref={ref}
      onPointerMove={trackPointer}
      className={cn(
        SPOT,
        "flex flex-col gap-[22px] rounded-[28px] border border-line-strong bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,#ffffff0d,transparent_70%),#0d0d0d] p-[18px] shadow-[0_40px_80px_-40px_#000] *:relative *:z-1 sm:p-6",
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-panel-2 px-3 py-[5px] font-mono text-[11px]">
          <LiveDot />
          <span className="tabular-nums">{formatClock(seconds)}</span> · HD
          VOICE
        </span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={current.pair}
            className={cn(MONO, "text-muted")}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            {current.pair}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="flex flex-col items-center gap-1.5 pt-3 pb-1 text-center">
        <div className="relative mb-2.5 grid size-[88px] place-items-center">
          {[0, 1, 2].map((ring) => (
            <span
              key={ring}
              className={cn(
                "absolute inset-0 rounded-full border border-neutral-400 opacity-0",
                themSpeaking && inView && "animate-ring-out",
              )}
              style={{ animationDelay: `${ring * 0.8}s` }}
            />
          ))}
          <motion.div
            className={cn(
              "relative z-1 grid size-[68px] place-items-center rounded-full border bg-linear-135 from-[#333] to-[#1c1c1c] text-xl font-semibold transition-colors duration-300",
              themSpeaking ? "border-white/60" : "border-line-strong",
            )}
            animate={{ scale: themSpeaking ? 1.04 : 1 }}
            transition={SOFT_SPRING}
          >
            TO
          </motion.div>
        </div>
        <strong className="font-semibold">Tunde Ogunleye</strong>
        <span className="inline-flex h-5 items-center gap-2 text-[13px] text-muted">
          <span
            aria-hidden
            className="inline-flex h-3 items-end gap-0.5 text-signal"
          >
            {["0s", "-0.3s", "-0.6s", "-0.15s"].map((d) => (
              <i
                key={d}
                className={cn(
                  "h-full w-[2.5px] origin-bottom scale-y-30 rounded-[2px] bg-current",
                  inView && "animate-eq",
                )}
                style={{ animationDelay: d }}
              />
            ))}
          </span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={current.speaker}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
            >
              {themSpeaking ? "Tunde is speaking" : "You are speaking"}
            </motion.span>
          </AnimatePresence>
        </span>
      </div>

      <div className="relative min-h-32 overflow-hidden rounded-[18px] border border-line bg-panel px-[18px] pt-4 pb-5">
        <div className="mb-2.5 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase text-muted">
          <Captions size={14} aria-hidden />
          <span>Live Translated Caption</span>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={captionIdx}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <p className="mb-1.5 text-[13px] text-muted">“{current.orig}”</p>
            <p
              className="m-0 text-[17px] font-medium leading-[1.4] text-white"
              aria-label={current.trans}
            >
              {words.map((word, i) => (
                <span key={`${word}-${i}`} aria-hidden>
                  <motion.span
                    className="inline-block"
                    initial={{ opacity: 0, y: 6, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{
                      delay: 0.25 + i * 0.075,
                      duration: 0.35,
                      ease: EASE,
                    }}
                  >
                    {word}
                  </motion.span>{" "}
                </span>
              ))}
            </p>
          </motion.div>
        </AnimatePresence>
        {!reduce && (
          <span
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-0.5 bg-line"
          >
            <motion.span
              key={captionIdx}
              className="block h-full origin-left bg-linear-to-r from-white/25 to-white"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: inView ? 1 : 0 }}
              transition={{ duration: CAPTION_MS / 1000, ease: "linear" }}
            />
          </span>
        )}
      </div>

      <div className="flex justify-center gap-3">
        <span
          className={cn(
            CALL_BTN,
            "border-line bg-panel-2 text-white hover:border-line-strong",
          )}
        >
          <MicOff size={16} aria-hidden />
        </span>
        <span className={cn(CALL_BTN, "border-white bg-white text-black")}>
          <Captions size={16} aria-hidden />
        </span>
        <span
          className={cn(
            CALL_BTN,
            "border-line bg-panel-2 text-white hover:border-line-strong",
          )}
        >
          <Video size={16} aria-hidden />
        </span>
        <span
          className={cn(
            CALL_BTN,
            "border-red-500 bg-red-600 text-white hover:border-red-400 hover:bg-red-500",
          )}
        >
          <PhoneOff size={16} aria-hidden />
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. LIVE GAMES: COWRIE MATCH (8×8), AYO, PATTERN PUZZLE                     */
/* -------------------------------------------------------------------------- */
type TokenType = "cowrie" | "chalk" | "kola" | "leaf";
type Token = { id: number; type: TokenType };

const COLS = 8;
const ROWS = 8;
const TARGET = 9030;
const PER_TOKEN = 150;
const START_MOVES = 25;
const STAR_MARKS = [0.5, 0.75, 1];
const TOKEN_TYPES: TokenType[] = ["cowrie", "chalk", "kola", "leaf"];
const EMPTY_SET: ReadonlySet<number> = new Set();

const TOKEN_CODE: Record<string, TokenType> = {
  C: "cowrie",
  W: "chalk",
  K: "kola",
  L: "leaf",
};

/** The exact opening board from the app screenshot. */
const INITIAL_BOARD: TokenType[] = [
  "CWKCKCLW",
  "LWKLCWLW",
  "KKCWCCKK",
  "LLKKLLWK",
  "CKCWKWLL",
  "KKLCWCKW",
  "WCKLLKWK",
  "WCWLWKWK",
].flatMap((row) => row.split("").map((ch) => TOKEN_CODE[ch] ?? "cowrie"));

let tokenSeq = 0;
const makeToken = (type: TokenType): Token => ({ id: ++tokenSeq, type });
const randomType = (): TokenType =>
  TOKEN_TYPES[Math.floor(Math.random() * TOKEN_TYPES.length)] ?? "cowrie";

function findMatches(board: Token[]): Set<number> {
  const hits = new Set<number>();
  const typeAt = (r: number, c: number) => board[r * COLS + c]?.type;

  for (let r = 0; r < ROWS; r += 1) {
    let run = 1;
    for (let c = 1; c <= COLS; c += 1) {
      if (c < COLS && typeAt(r, c) === typeAt(r, c - 1)) run += 1;
      else {
        if (run >= 3)
          for (let k = c - run; k < c; k += 1) hits.add(r * COLS + k);
        run = 1;
      }
    }
  }
  for (let c = 0; c < COLS; c += 1) {
    let run = 1;
    for (let r = 1; r <= ROWS; r += 1) {
      if (r < ROWS && typeAt(r, c) === typeAt(r - 1, c)) run += 1;
      else {
        if (run >= 3)
          for (let k = r - run; k < r; k += 1) hits.add(k * COLS + c);
        run = 1;
      }
    }
  }
  return hits;
}

function swapped(board: Token[], a: number, b: number): Token[] {
  const next = board.slice();
  const ta = next[a];
  const tb = next[b];
  if (!ta || !tb) return next;
  next[a] = tb;
  next[b] = ta;
  return next;
}

function findMove(board: Token[]): [number, number] | null {
  const moves: [number, number][] = [];
  for (let i = 0; i < board.length; i += 1) {
    if (i % COLS < COLS - 1) moves.push([i, i + 1]);
    if (i + COLS < board.length) moves.push([i, i + COLS]);
  }
  for (let i = moves.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [moves[i], moves[j]] = [moves[j]!, moves[i]!];
  }
  for (const [a, b] of moves) {
    if (findMatches(swapped(board, a, b)).size > 0) return [a, b];
  }
  return null;
}

/** Removes cleared tokens, drops the rest with gravity, refills from the top. */
function collapse(board: Token[], cleared: ReadonlySet<number>): Token[] {
  const next: Token[] = new Array(board.length);
  for (let c = 0; c < COLS; c += 1) {
    const keep: Token[] = [];
    for (let r = ROWS - 1; r >= 0; r -= 1) {
      const t = board[r * COLS + c];
      if (t && !cleared.has(r * COLS + c)) keep.push(t);
    }
    for (let r = ROWS - 1, k = 0; r >= 0; r -= 1, k += 1) {
      next[r * COLS + c] = keep[k] ?? makeToken(randomType());
    }
  }
  return next;
}

/** Hand-drawn token art (no gradients/ids, so any number can mount safely). */
function TokenArt({ type }: { type: TokenType }) {
  const svg = "size-full drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)]";
  switch (type) {
    case "cowrie":
      return (
        <svg viewBox="0 0 40 40" className={svg} aria-hidden>
          <ellipse cx="20" cy="20.5" rx="12.5" ry="16.5" fill="#cdb98f" />
          <ellipse cx="20" cy="19.5" rx="11.6" ry="15.6" fill="#f1e6cc" />
          <ellipse
            cx="15.2"
            cy="12"
            rx="3.2"
            ry="5.4"
            fill="#fffaf0"
            opacity="0.85"
          />
          <path
            d="M20.2 6.5C18.6 13 18.6 26 20.2 33.5"
            stroke="#a48a5c"
            strokeWidth="1.7"
            fill="none"
            strokeLinecap="round"
          />
          {[11, 14.5, 18, 21.5, 25, 28.5].map((y) => (
            <path
              key={y}
              d={`M17.2 ${y}h1.7M20.9 ${y}h1.7`}
              stroke="#b59a6a"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          ))}
        </svg>
      );
    case "chalk":
      return (
        <svg viewBox="0 0 40 40" className={svg} aria-hidden>
          <path
            d="M20 6c8 0 14 5.5 14 13.5S28.5 34 20 34 6 28 6 20.5 12 6 20 6Z"
            fill="#cbc5bd"
          />
          <path
            d="M20 6.6c7.6 0 13 5 13 12.8S27.8 32.6 20 32.6 7 27.2 7 20 12.4 6.6 20 6.6Z"
            fill="#f3f1ee"
          />
          <ellipse cx="14.5" cy="13" rx="4" ry="3" fill="#ffffff" />
          {[
            [16, 22],
            [23, 16.5],
            [25.5, 24.5],
            [19.5, 27.5],
            [27.5, 19.5],
            [13, 18],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="0.95" fill="#b4ada4" />
          ))}
        </svg>
      );
    case "kola":
      return (
        <svg viewBox="0 0 40 40" className={svg} aria-hidden>
          <path
            d="M20 6.5c7.8 0 13.5 5.8 13.5 13.7 0 7.6-6 13.3-13.5 13.3S6.5 27.8 6.5 20.2C6.5 12.3 12.2 6.5 20 6.5Z"
            fill="#991b1b"
          />
          <path
            d="M20 6.5c7.2 0 12.5 5.5 12.5 13 0 7-5.4 12.4-12.5 12.4S7.5 26.5 7.5 19.5C7.5 12 12.8 6.5 20 6.5Z"
            fill="#dc2626"
          />
          <path
            d="M21.5 8c-3.2 5-3.2 18 0 24"
            stroke="#8f1515"
            strokeWidth="1.6"
            fill="none"
            opacity="0.8"
            strokeLinecap="round"
          />
          <ellipse
            cx="14"
            cy="13"
            rx="3.6"
            ry="4.6"
            fill="#fca5a5"
            opacity="0.75"
          />
        </svg>
      );
    case "leaf":
      return (
        <svg viewBox="0 0 40 40" className={svg} aria-hidden>
          <path
            d="M20 4c8 6 11 13 10 19-1 6-5 10.5-10 13-5-2.5-9-7-10-13-1-6 2-13 10-19Z"
            fill="#166534"
          />
          <path
            d="M20 5.5c7 5.6 9.6 12 8.7 17.4-.9 5.4-4.4 9.4-8.7 11.7-4.3-2.3-7.8-6.3-8.7-11.7C10.4 17.5 13 11.1 20 5.5Z"
            fill="#22a447"
          />
          <path
            d="M20 8.5v25"
            stroke="#bbf7d0"
            strokeWidth="1.2"
            opacity="0.85"
          />
          <path
            d="M20 14l-4.5-3M20 14l4.5-3M20 19.5l-6-3.5M20 19.5l6-3.5M20 25l-5.5-3M20 25l5.5-3"
            stroke="#bbf7d0"
            strokeWidth="1"
            opacity="0.7"
            strokeLinecap="round"
          />
          <path
            d="M15 12c-2 3-3 6-2.5 9"
            stroke="#86efac"
            strokeWidth="1.4"
            opacity="0.5"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

/** Self-playing match-3 session: hint → swap → match → cascade → score. */
function useMatchGame(active: boolean) {
  const [board, setBoard] = useState<Token[]>(() =>
    INITIAL_BOARD.map(makeToken),
  );
  const boardRef = useRef(board);
  const scoreRef = useRef(0);
  const movesRef = useRef(START_MOVES);
  const seqRef = useRef(0);

  const [selected, setSelected] = useState<[number, number] | null>(null);
  const [hint, setHint] = useState<{
    id: number;
    from: number;
    to: number;
  } | null>(null);
  const [matched, setMatched] = useState<ReadonlySet<number>>(EMPTY_SET);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(START_MOVES);
  const [level, setLevel] = useState(2);
  const [banner, setBanner] = useState<null | "win" | "lose">(null);
  const [pop, setPop] = useState<{ id: number; text: string } | null>(null);

  useLoop(active, async (wait) => {
    await wait(900);
    let current = boardRef.current;
    const commit = (next: Token[]) => {
      current = next;
      boardRef.current = next;
      setBoard(next);
    };

    const move = findMove(current);
    if (!move) {
      commit(current.map(() => makeToken(randomType())));
      await wait(900);
      return;
    }

    // 1. Finger hint swipes from one token to its neighbour
    seqRef.current += 1;
    setHint({ id: seqRef.current, from: move[0], to: move[1] });
    setSelected(move);
    await wait(700);

    // 2. Swap
    commit(swapped(current, move[0], move[1]));
    setSelected(null);
    movesRef.current -= 1;
    setMoves(movesRef.current);
    await wait(420);
    setHint(null);

    // 3. Match + cascades
    let chain = 0;
    let hits = findMatches(current);
    while (hits.size > 0 && chain < 6) {
      chain += 1;
      const gained = hits.size * PER_TOKEN * chain;
      scoreRef.current += gained;
      setScore(scoreRef.current);
      setMatched(hits);
      seqRef.current += 1;
      setPop({
        id: seqRef.current,
        text:
          chain > 1
            ? `+${gained.toLocaleString()} · ${chain}× combo`
            : `+${gained.toLocaleString()}`,
      });
      await wait(420);
      commit(collapse(current, hits));
      setMatched(EMPTY_SET);
      await wait(620);
      hits = findMatches(current);
    }

    // 4. End of level
    if (scoreRef.current >= TARGET || movesRef.current <= 0) {
      const won = scoreRef.current >= TARGET;
      await wait(300);
      setBanner(won ? "win" : "lose");
      await wait(2300);
      setBanner(null);
      if (won) setLevel((l) => (l >= 9 ? 2 : l + 1));
      scoreRef.current = 0;
      setScore(0);
      movesRef.current = START_MOVES;
      setMoves(START_MOVES);
      await wait(500);
    }
  });

  return { board, selected, hint, matched, score, moves, level, banner, pop };
}

type MatchGame = ReturnType<typeof useMatchGame>;

const cellCenter = (idx: number) => ({
  x: `${(((idx % COLS) + 0.5) / COLS) * 100}%`,
  y: `${((Math.floor(idx / COLS) + 0.5) / ROWS) * 100}%`,
});

function MatchBoard({ game }: { game: MatchGame }) {
  const { board, selected, hint, matched, pop, banner } = game;
  const from = hint ? cellCenter(hint.from) : null;
  const to = hint ? cellCenter(hint.to) : null;

  return (
    <div className="relative overflow-hidden rounded-2xl border-2 border-[#b8682c] bg-[#15100c] p-1.5 shadow-[0_0_28px_-8px_#b8682c88]">
      {/* checker cells */}
      <div aria-hidden className="grid grid-cols-8 gap-0.5">
        {Array.from({ length: COLS * ROWS }, (_, idx) => (
          <span
            key={idx}
            className={cn(
              "aspect-square rounded-[5px]",
              (Math.floor(idx / COLS) + (idx % COLS)) % 2 === 0
                ? "bg-[#35281d]"
                : "bg-[#1f1813]",
            )}
          />
        ))}
      </div>

      {/* tokens */}
      <div
        aria-hidden
        className="absolute inset-1.5 grid grid-cols-8 grid-rows-8 gap-0.5"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {board.map((token, idx) => {
            const isSelected = selected?.includes(idx) ?? false;
            const isMatched = matched.has(idx);
            return (
              <motion.span
                key={token.id}
                layout
                className={cn(
                  "relative grid size-full place-items-center rounded-[5px] before:absolute before:inset-0 before:rounded-[5px] before:border-[1.5px] before:transition-colors before:duration-200",
                  isSelected
                    ? "before:animate-select before:border-white/85 before:bg-white/10"
                    : "before:border-transparent",
                )}
                initial={{ y: -48, opacity: 0, scale: 0.6 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{
                  scale: 0,
                  opacity: 0,
                  rotate: 45,
                  transition: { duration: 0.26, ease: EASE },
                }}
                transition={SPRING}
              >
                <span
                  className={cn(
                    "relative block size-[80%]",
                    isMatched && "animate-match",
                  )}
                >
                  <TokenArt type={token.type} />
                </span>
                {isMatched && (
                  <span className="pointer-events-none absolute inset-0 animate-ring-out-fast rounded-full border-2 border-amber-200/80" />
                )}
              </motion.span>
            );
          })}
        </AnimatePresence>
      </div>

      {/* finger hint */}
      <div aria-hidden className="pointer-events-none absolute inset-1.5 z-3">
        <AnimatePresence>
          {hint && from && to && (
            <motion.span
              key={hint.id}
              className="absolute -mt-1 -ml-1.5 text-white drop-shadow-[0_3px_6px_rgba(0,0,0,0.8)]"
              initial={{ left: from.x, top: from.y, opacity: 0, scale: 0.7 }}
              animate={{
                left: [from.x, from.x, to.x],
                top: [from.y, from.y, to.y],
                opacity: [0, 1, 1],
                scale: [0.7, 1, 0.92],
              }}
              exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
              transition={{ duration: 0.7, times: [0, 0.4, 1], ease: EASE }}
            >
              <Pointer
                size={24}
                fill="#ffffff"
                stroke="#111111"
                strokeWidth={1.5}
              />
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* score pop */}
      <AnimatePresence>
        {pop && (
          <motion.span
            key={pop.id}
            className="pointer-events-none absolute top-[42%] left-1/2 z-4 -translate-x-1/2 whitespace-nowrap rounded-full bg-amber-50 px-3 py-[5px] font-mono text-xs font-bold text-stone-900 shadow-[0_6px_20px_-6px_#000]"
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{
              opacity: [0, 1, 1, 0],
              y: [10, -6, -18, -30],
              scale: [0.8, 1.06, 1, 1],
            }}
            transition={{ duration: 1.2, ease: EASE }}
          >
            {pop.text}
          </motion.span>
        )}
      </AnimatePresence>

      {/* level banner */}
      <AnimatePresence>
        {banner && (
          <motion.div
            className="absolute inset-0 z-5 grid place-items-center bg-stone-950/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="flex flex-col items-center gap-1 rounded-[18px] border border-white/18 bg-[#1c1917] px-[26px] py-[18px] text-center"
              initial={{ scale: 0.7, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={SPRING}
            >
              <span className="mb-1 inline-flex gap-1 text-amber-400">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="inline-flex"
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ ...SPRING, delay: 0.15 + i * 0.12 }}
                  >
                    <Star
                      size={18}
                      fill={
                        banner === "win" || i === 0 ? "currentColor" : "none"
                      }
                    />
                  </motion.span>
                ))}
              </span>
              <strong className="text-[17px] font-semibold">
                {banner === "win" ? "Level complete" : "Out of moves"}
              </strong>
              <span className="text-xs text-muted">
                {banner === "win" ? "Target reached" : "Starting a new round"}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MatchHud({ game }: { game: MatchGame }) {
  const progress = Math.min(1, game.score / TARGET);
  return (
    <div className="grid grid-cols-[1fr_2.3fr] gap-3">
      <div className="flex flex-col items-center justify-center rounded-[20px] border border-white/10 bg-[#1a1613] py-3">
        <motion.strong
          key={game.moves}
          className="block text-[32px] leading-none font-semibold tabular-nums"
          initial={{ scale: 1.3, opacity: 0.4 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={SPRING}
        >
          {game.moves}
        </motion.strong>
        <span className="mt-1.5 text-[13px] text-muted">Moves</span>
      </div>
      <div className="rounded-[20px] border border-white/10 bg-[#1a1613] px-4 py-3">
        <div className="mb-3 flex items-center justify-between">
          <strong className="text-lg font-semibold tabular-nums">
            <AnimatedNumber value={game.score} />
          </strong>
          <span aria-hidden className="inline-flex gap-1">
            {STAR_MARKS.map((mark) => {
              const on = progress >= mark;
              return (
                <motion.span
                  key={mark}
                  className={cn(
                    "inline-flex transition-colors duration-300",
                    on ? "text-amber-400" : "text-neutral-400",
                  )}
                  animate={
                    on
                      ? { scale: [1, 1.5, 1], rotate: [0, 20, 0] }
                      : { scale: 1 }
                  }
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <Star size={15} fill={on ? "currentColor" : "none"} />
                </motion.span>
              );
            })}
          </span>
        </div>
        <div className="relative mb-2 h-2 rounded-full bg-[#2a2420]">
          <motion.div
            className="relative h-full overflow-hidden rounded-full bg-linear-to-r from-amber-500 to-amber-200 after:absolute after:inset-0 after:animate-sheen after:bg-linear-to-r after:from-transparent after:via-white/70 after:to-transparent"
            animate={{ width: `${progress * 100}%` }}
            transition={{ duration: 0.7, ease: EASE }}
          />
          {STAR_MARKS.map((mark) => (
            <span
              key={mark}
              className={cn(
                "absolute -top-[3px] h-3.5 w-0.5 -translate-x-1/2 rounded-full transition-colors duration-300",
                progress >= mark ? "bg-amber-300" : "bg-white",
              )}
              style={{ left: `calc(${mark * 100}% - ${mark === 1 ? 1 : 0}px)` }}
            />
          ))}
        </div>
        <span className="text-[13px] text-muted">
          Target {TARGET.toLocaleString()}
        </span>
      </div>
    </div>
  );
}

/** Full phone mockup, matching the in-app Cowrie Match screen. */
function CowrieMatchShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const game = useMatchGame(inView && !reduce);

  return (
    <div
      ref={ref}
      className={cn(
        PHONE_SHELL,
        "w-[min(400px,100%)] gap-4 rounded-[40px] bg-[radial-gradient(ellipse_90%_40%_at_50%_0%,#ffffff0a,transparent_70%),#100d0b] px-4 pt-5 pb-5",
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Play
            size={18}
            fill="currentColor"
            className="rotate-180"
            aria-hidden
          />
          <div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.strong
                key={game.level}
                className="block text-[22px] leading-[1.1] font-semibold"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
              >
                Level {game.level}
              </motion.strong>
            </AnimatePresence>
            <span className="text-sm text-muted">Cowrie Match</span>
          </div>
        </div>
        <span className="grid size-11 place-items-center rounded-full bg-[#211d1a]">
          <RotateCcw size={17} aria-hidden />
        </span>
      </div>

      <MatchHud game={game} />
      <MatchBoard game={game} />
    </div>
  );
}

/** Compact board for the Games page card. */
function MatchPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const game = useMatchGame(inView && !reduce);

  return (
    <div ref={ref} className="flex w-full flex-col gap-2.5">
      <div className="flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-1.5 text-muted">
          <LiveDot /> Level {game.level}
        </span>
        <span className="font-mono tabular-nums">
          <AnimatedNumber value={game.score} />{" "}
          <span className="text-muted">· {game.moves} moves</span>
        </span>
      </div>
      <MatchBoard game={game} />
    </div>
  );
}

/* ---------------------------- AYO (sowing) ------------------------------- */
const AYO_START = 4;
const AYO_SEED_POS = [
  [41, 41],
  [27, 31],
  [55, 29],
  [58, 52],
  [31, 56],
  [44, 18],
  [18, 45],
  [66, 38],
  [46, 64],
  [25, 20],
  [62, 66],
  [28, 70],
];

function ayoCaptures(board: number[], last: number, player: 0 | 1): number[] {
  const onOpponentSide = (i: number) => (player === 0 ? i >= 6 : i < 6);
  const caps: number[] = [];
  let j = last;
  while (onOpponentSide(j) && (board[j] === 2 || board[j] === 3)) {
    caps.push(j);
    j = (j - 1 + 12) % 12;
  }
  return caps;
}

function ayoSimulate(board: number[], from: number, player: 0 | 1) {
  const next = board.slice();
  let seeds = next[from] ?? 0;
  next[from] = 0;
  let i = from;
  while (seeds > 0) {
    i = (i + 1) % 12;
    if (i === from) continue;
    next[i] = (next[i] ?? 0) + 1;
    seeds -= 1;
  }
  return ayoCaptures(next, i, player).reduce(
    (sum, c) => sum + (next[c] ?? 0),
    0,
  );
}

function AyoPit({
  count,
  picked,
  landing,
  captured,
}: {
  count: number;
  picked: boolean;
  landing: boolean;
  captured: boolean;
}) {
  return (
    <div
      className={cn(
        "relative aspect-square rounded-full bg-[radial-gradient(circle_at_50%_35%,#1a110a,#3b2716_72%)] shadow-[inset_0_3px_7px_#000c] ring-2 transition-[box-shadow,scale] duration-300",
        picked
          ? "scale-105 ring-white"
          : captured
            ? "ring-amber-300"
            : landing
              ? "ring-signal/80"
              : "ring-transparent",
      )}
    >
      <AnimatePresence>
        {Array.from(
          { length: Math.min(count, AYO_SEED_POS.length) },
          (_, k) => {
            const [x, y] = AYO_SEED_POS[k] ?? [40, 40];
            return (
              <motion.span
                key={k}
                className="absolute size-[20%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#fef3c7,#d6b77a_60%,#7c5a2e)] shadow-[0_1px_1px_#0008]"
                style={{ left: `${x}%`, top: `${y}%` }}
                initial={{ scale: 0, y: -10 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0, opacity: 0, transition: { duration: 0.2 } }}
                transition={SPRING}
              />
            );
          },
        )}
      </AnimatePresence>
      <span className="absolute -right-1 -bottom-1 grid size-[18px] place-items-center rounded-full bg-[#1a120b] font-mono text-[9px] text-amber-100 ring-1 ring-white/15">
        {count}
      </span>
    </div>
  );
}

function AyoPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();

  const [pits, setPits] = useState<number[]>(() =>
    Array<number>(12).fill(AYO_START),
  );
  const pitsRef = useRef(pits);
  const turnRef = useRef<0 | 1>(0);
  const [turn, setTurn] = useState<0 | 1>(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [landing, setLanding] = useState<number | null>(null);
  const [captured, setCaptured] = useState<ReadonlySet<number>>(EMPTY_SET);
  const [inHand, setInHand] = useState(0);
  const [scores, setScores] = useState<[number, number]>([0, 0]);

  useLoop(inView && !reduce, async (wait) => {
    await wait(700);
    let board = pitsRef.current.slice();
    const commit = () => {
      pitsRef.current = board.slice();
      setPits(board.slice());
    };
    const player = turnRef.current;
    const own = player === 0 ? [0, 1, 2, 3, 4, 5] : [6, 7, 8, 9, 10, 11];
    const options = own.filter((i) => (board[i] ?? 0) > 0);
    const total = board.reduce((a, b) => a + b, 0);

    if (options.length === 0 || total < 10) {
      board = Array<number>(12).fill(AYO_START);
      commit();
      setScores([0, 0]);
      turnRef.current = 0;
      setTurn(0);
      await wait(1000);
      return;
    }

    // Prefer a capturing move, otherwise any legal pit.
    const caps = options.map((i) => ayoSimulate(board, i, player));
    const best = Math.max(...caps);
    const pool = options.filter((_, k) => caps[k] === best);
    const pick = pool[Math.floor(Math.random() * pool.length)] ?? options[0]!;

    setPicked(pick);
    await wait(500);
    let seeds = board[pick] ?? 0;
    board[pick] = 0;
    setInHand(seeds);
    commit();
    await wait(320);

    let i = pick;
    while (seeds > 0) {
      i = (i + 1) % 12;
      if (i === pick) continue;
      board[i] = (board[i] ?? 0) + 1;
      seeds -= 1;
      setInHand(seeds);
      setLanding(i);
      commit();
      await wait(260);
    }
    setPicked(null);

    const won = ayoCaptures(board, i, player);
    if (won.length > 0) {
      setCaptured(new Set(won));
      await wait(550);
      const gained = won.reduce((sum, c) => sum + (board[c] ?? 0), 0);
      won.forEach((c) => {
        board[c] = 0;
      });
      commit();
      setCaptured(EMPTY_SET);
      setScores(([a, b]) => (player === 0 ? [a + gained, b] : [a, b + gained]));
      await wait(450);
    }
    setLanding(null);

    turnRef.current = player === 0 ? 1 : 0;
    setTurn(turnRef.current);
    await wait(550);
  });

  const top = [11, 10, 9, 8, 7, 6];
  const bottom = [0, 1, 2, 3, 4, 5];
  const pit = (idx: number) => (
    <AyoPit
      key={idx}
      count={pits[idx] ?? 0}
      picked={picked === idx}
      landing={landing === idx}
      captured={captured.has(idx)}
    />
  );

  return (
    <div ref={ref} className="flex w-full flex-col gap-3">
      <div className="flex items-center justify-between text-xs">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 transition-colors duration-300",
            turn === 1 ? "bg-white text-black" : "text-muted",
          )}
        >
          Ada · {scores[1]}
        </span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={inHand > 0 ? "sow" : turn}
            className="font-mono text-[11px] text-muted"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
          >
            {inHand > 0
              ? `Sowing · ${inHand} left`
              : turn === 0
                ? "Your turn"
                : "Ada’s turn"}
          </motion.span>
        </AnimatePresence>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 transition-colors duration-300",
            turn === 0 ? "bg-white text-black" : "text-muted",
          )}
        >
          You · {scores[0]}
        </span>
      </div>
      <div className="rounded-[26px] bg-linear-to-b from-[#9a6431] to-[#5f3b1b] p-3 shadow-[inset_0_2px_0_#ffffff26,0_20px_40px_-20px_#000]">
        <div className="grid grid-cols-6 gap-2">{top.map(pit)}</div>
        <div className="my-2 h-px bg-black/25" />
        <div className="grid grid-cols-6 gap-2">{bottom.map(pit)}</div>
      </div>
    </div>
  );
}

/* ------------------------- PATTERN PUZZLE (3×3) -------------------------- */
const BLANK = 8;
const SOLVED_TILES = [0, 1, 2, 3, 4, 5, 6, 7, BLANK];
const PROVERBS = [
  "Until the lion learns to write, every story will glorify the hunter.",
  "If you want to go fast, go alone. If you want to go far, go together.",
];

const KENTE: CSSProperties = {
  backgroundImage: [
    "radial-gradient(circle at 50% 50%, #fef3c7 0 8%, #111 8% 11%, #dc2626 11% 17%, #111 17% 20%, transparent 20%)",
    "repeating-linear-gradient(90deg, transparent 0 13px, rgba(0,0,0,.55) 13px 16px)",
    "repeating-linear-gradient(0deg, transparent 0 22px, rgba(255,255,255,.18) 22px 24px)",
    "linear-gradient(90deg, rgba(0,0,0,.28) 0 33.33%, transparent 33.33% 66.66%, rgba(255,255,255,.14) 66.66%)",
    "linear-gradient(0deg, #15803d 0 33.33%, #f59e0b 33.33% 66.66%, #b91c1c 66.66%)",
  ].join(","),
  backgroundSize: "300% 300%",
};

const puzzleNeighbours = (i: number) => {
  const r = Math.floor(i / 3);
  const c = i % 3;
  const out: number[] = [];
  if (r > 0) out.push(i - 3);
  if (r < 2) out.push(i + 3);
  if (c > 0) out.push(i - 1);
  if (c < 2) out.push(i + 1);
  return out;
};

function PuzzlePreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [tiles, setTiles] = useState<number[]>(SOLVED_TILES);
  const tilesRef = useRef(tiles);
  const [moves, setMoves] = useState(0);
  const [phase, setPhase] = useState<"shuffle" | "solve" | "done">("done");
  const [proverbIdx, setProverbIdx] = useState(0);
  const [showProverb, setShowProverb] = useState(false);

  useLoop(inView && !reduce, async (wait) => {
    const t = tilesRef.current.slice();
    const commit = () => {
      tilesRef.current = t.slice();
      setTiles(t.slice());
    };
    const slide = (a: number, b: number) => {
      const tmp = t[a]!;
      t[a] = t[b]!;
      t[b] = tmp;
    };

    setShowProverb(false);
    setPhase("shuffle");
    setMoves(0);
    await wait(500);

    const history: number[] = [];
    let prev = -1;
    for (let k = 0; k < 10; k += 1) {
      const blank = t.indexOf(BLANK);
      const options = puzzleNeighbours(blank).filter((n) => n !== prev);
      const next = options[Math.floor(Math.random() * options.length)]!;
      slide(blank, next);
      history.push(blank);
      prev = blank;
      commit();
      await wait(120);
    }

    setPhase("solve");
    await wait(700);
    for (let k = history.length - 1; k >= 0; k -= 1) {
      slide(t.indexOf(BLANK), history[k]!);
      setMoves(history.length - k);
      commit();
      await wait(430);
    }

    setPhase("done");
    setProverbIdx((p) => (p + 1) % PROVERBS.length);
    await wait(350);
    setShowProverb(true);
    await wait(2800);
  });

  return (
    <div ref={ref} className="flex w-full flex-col gap-3">
      <div className="flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-1.5 text-muted">
          <LiveDot />
          {phase === "shuffle"
            ? "Shuffling…"
            : phase === "solve"
              ? "Solving"
              : "Solved"}
        </span>
        <span className="font-mono tabular-nums text-muted">Moves {moves}</span>
      </div>
      <div className="relative mx-auto aspect-square w-[86%] rounded-2xl bg-[#1a1410] p-1.5 ring-1 ring-white/10">
        <div className="grid size-full grid-cols-3 grid-rows-3 gap-1">
          {tiles.map((id) =>
            id === BLANK ? (
              <motion.span
                key="blank"
                layout
                transition={SPRING}
                className="rounded-lg bg-black/40"
              />
            ) : (
              <motion.span
                key={id}
                layout
                transition={SPRING}
                className="rounded-lg shadow-[inset_0_0_0_1px_#0006,0_2px_6px_-2px_#000]"
                style={{
                  ...KENTE,
                  backgroundPosition: `${(id % 3) * 50}% ${Math.floor(id / 3) * 50}%`,
                }}
              />
            ),
          )}
        </div>
        <AnimatePresence>
          {showProverb && (
            <motion.div
              className="absolute inset-0 grid place-items-center rounded-2xl bg-black/55 p-5 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.p
                className="m-0 text-center text-sm leading-snug font-medium text-white"
                initial={{ y: 10, opacity: 0, filter: "blur(4px)" }}
                animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                “{PROVERBS[proverbIdx]}”
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* SHARED UI BLOCKS                                                           */
/* -------------------------------------------------------------------------- */
function LivePairTicker() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % LIVE_PAIRS.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  const current = LIVE_PAIRS[index] ?? LIVE_PAIRS[0]!;

  return (
    <motion.div
      layout
      transition={SOFT_SPRING}
      aria-live="polite"
      className="mb-[22px] inline-flex min-h-9 items-center gap-2.5 overflow-hidden rounded-full border border-line bg-panel/80 py-[7px] pr-4 pl-3.5 text-[13px] backdrop-blur-md"
    >
      <LiveDot />
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={current.sample}
          className="inline-flex flex-wrap items-center gap-2"
          initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          <span className={cn(MONO, "text-muted")}>
            {current.from} → {current.to}
          </span>
          <span aria-hidden className="text-line-strong">
            /
          </span>
          <span>{current.sample}</span>
        </motion.span>
      </AnimatePresence>
    </motion.div>
  );
}

function FeatureGrid({ limit }: { limit?: number }) {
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

  const next = useCallback(() => {
    setActiveIdx((i) => (i + 1) % items.length);
  }, [items.length]);

  const onKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    let target: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight")
      target = (activeIdx + 1) % items.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft")
      target = (activeIdx - 1 + items.length) % items.length;
    else if (e.key === "Home") target = 0;
    else if (e.key === "End") target = items.length - 1;
    if (target === null) return;
    e.preventDefault();
    setActiveIdx(target);
    tabsRef.current[target]?.focus();
  };

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 items-start gap-9 lg:grid-cols-[1.15fr_0.85fr] lg:gap-6"
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null))
          setPaused(false);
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
              onPointerEnter={(e) =>
                e.pointerType === "mouse" && setActiveIdx(idx)
              }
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
                      style={{
                        animationPlayState: autoplay ? "running" : "paused",
                      }}
                      onAnimationEnd={(e) => {
                        if (e.target === e.currentTarget) next();
                      }}
                    />
                  )}
                </motion.span>
              )}
              <span className="relative z-1 grid grid-cols-[26px_34px_1fr] items-center gap-3 sm:grid-cols-[32px_34px_1fr_auto]">
                <span className="font-mono text-xs text-muted transition-colors duration-300 group-aria-selected/row:text-white">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="inline-flex size-[34px] items-center justify-center rounded-[10px] border border-line bg-bg transition-[background-color,color,border-color,scale,rotate] duration-500 ease-spring group-hover/row:scale-106 group-aria-selected/row:-rotate-4 group-aria-selected/row:scale-106 group-aria-selected/row:border-white group-aria-selected/row:bg-white group-aria-selected/row:text-bg">
                  <Icon size={18} strokeWidth={1.8} aria-hidden />
                </span>
                <span className="text-lg font-medium tracking-[-0.015em] transition-[translate] duration-300 ease-out-expo group-aria-selected/row:translate-x-1">
                  {item.title}
                </span>
                <span className="hidden font-mono text-[11px] tracking-[0.05em] text-muted sm:inline">
                  {item.tag}
                </span>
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
          SPOT,
          "flex min-h-[360px] flex-col rounded-3xl border border-line-strong bg-panel p-[22px] sm:p-7 lg:sticky lg:top-24 lg:min-h-[420px]",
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
            initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <div className="mb-[26px] flex items-center justify-between text-muted">
              <span className={MONO}>
                {String(activeIdx + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")}
              </span>
              <span className={cn(KICKER, "mb-0")}>{active.tag}</span>
            </div>

            <div
              aria-hidden
              className="relative mb-[22px] -ml-[18px] grid size-[132px] place-items-center"
            >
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
            <p className="mb-7 max-w-[34ch] text-[17px] leading-relaxed text-muted">
              {active.text}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="relative z-1 mt-auto flex items-center gap-2.5 border-t border-line pt-[18px] text-muted">
          <LiveDot />
          <span className={MONO}>BUILT INTO CHATWAZOBIA AI</span>
          <span aria-hidden className="ml-auto inline-flex gap-[5px]">
            {items.map((item, idx) => (
              <span
                key={item.title}
                className={cn(
                  "h-1.5 rounded-full transition-[width,background-color] duration-500 ease-out-expo",
                  idx === activeIdx ? "w-[18px] bg-white" : "w-1.5 bg-white/18",
                )}
              />
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}

function Marquee({
  items,
  reverse = false,
  className,
}: {
  items: typeof LANGUAGES;
  reverse?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]",
        className,
      )}
    >
      <div
        className={cn(
          "flex w-max *:mr-2.5 group-hover/marquee:[animation-play-state:paused] group-focus-within/marquee:[animation-play-state:paused]",
          reverse ? "animate-marquee-reverse" : "animate-marquee",
        )}
      >
        {[0, 1].map((copy) =>
          items.map((language) => (
            <Link
              key={`${copy}-${language.code}`}
              className={CHIP}
              to={`/languages/${slugOf(language)}`}
              aria-hidden={copy === 1 ? true : undefined}
              tabIndex={copy === 1 ? -1 : undefined}
            >
              <span>{language.nativeName}</span>
              <span className="text-xs text-muted transition-colors group-hover/chip:text-white">
                {language.name}
              </span>
            </Link>
          )),
        )}
      </div>
    </div>
  );
}

function SectionHead({
  kicker,
  title,
  link,
}: {
  kicker: string;
  title: string;
  link?: { to: string; label: string };
}) {
  return (
    <Reveal className="mb-9 flex flex-wrap items-start justify-between gap-5 sm:items-end">
      <div>
        <span className={KICKER}>{kicker}</span>
        <h2 className={cn(H2, "mb-0")}>{title}</h2>
      </div>
      {link && (
        <Link to={link.to} className={INLINE_LINK}>
          {link.label}
          <ArrowUpRight size={16} aria-hidden />
        </Link>
      )}
    </Reveal>
  );
}

function Cta() {
  return (
    <section className={SECTION}>
      <div className={WRAP}>
        <motion.div
          onPointerMove={trackPointer}
          className={cn(
            SPOT,
            "isolate rounded-[28px] border border-line bg-panel px-[clamp(20px,4vw,40px)] py-[clamp(48px,6vw,80px)] text-center",
            "before:pointer-events-none before:absolute before:inset-0 before:z-2 before:animate-border-spin before:rounded-[inherit] before:p-px before:bg-[conic-gradient(from_var(--cw-angle),transparent_0deg,transparent_250deg,#ffffff99_300deg,transparent_340deg)] before:[mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)]",
          )}
          initial={{ opacity: 0, y: 32, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <div aria-hidden className={GRID_BG} />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-[40%] left-1/2 h-4/5 w-[70%] -translate-x-1/2 animate-breathe rounded-full bg-[radial-gradient(circle,#ffffff17,transparent_65%)]"
          />
          <motion.div
            className="relative z-1 mx-auto max-w-[600px]"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
          >
            <motion.span variants={cardItem} className={KICKER}>
              <Sparkles size={14} aria-hidden />
              Early Access
            </motion.span>
            <motion.h2 variants={cardItem} className={H2}>
              Coming soon to iPhone and Android.
            </motion.h2>
            <motion.p
              variants={cardItem}
              className="mx-auto mb-6 max-w-[460px] text-muted"
            >
              Join the waitlist to get first access when ChatWazobia AI
              launches.
            </motion.p>
            <motion.div variants={cardItem} className={CENTER_STORES}>
              <StoreButtons />
            </motion.div>
            <motion.div variants={cardItem} className={CENTER_WAITLIST}>
              <Waitlist />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function FaqList({ items }: { items: { q: string; a: string }[] }) {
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
              "overflow-hidden rounded-2xl border transition-colors duration-300",
              isOpen
                ? "border-line-strong bg-panel-2"
                : "border-line bg-panel hover:border-line-strong",
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="group/faq grid w-full cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-4 px-[22px] py-5 text-left text-[17px] font-medium text-white focus-visible:rounded-[14px] focus-visible:outline-offset-[-4px]"
            >
              <span
                className={cn(
                  "font-mono text-xs transition-colors duration-300",
                  isOpen ? "text-white" : "text-muted",
                )}
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="transition-[translate] duration-300 ease-out-expo group-hover/faq:translate-x-[3px]">
                {faq.q}
              </span>
              <motion.span
                className={cn(
                  "inline-grid size-[30px] place-items-center rounded-full border transition-colors duration-300",
                  isOpen
                    ? "border-white bg-white text-bg"
                    : "border-line text-muted",
                )}
                animate={{ rotate: isOpen ? 135 : 0 }}
                transition={SPRING}
              >
                <Plus size={18} aria-hidden />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  className="overflow-hidden"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{
                    height: "auto",
                    opacity: 1,
                    transition: {
                      height: { duration: 0.38, ease: EASE },
                      opacity: { duration: 0.3, delay: 0.08 },
                    },
                  }}
                  exit={{
                    height: 0,
                    opacity: 0,
                    transition: {
                      height: { duration: 0.3, ease: EASE },
                      opacity: { duration: 0.15 },
                    },
                  }}
                >
                  <motion.p
                    className={cn(
                      MUTED,
                      "m-0 px-[22px] pb-[22px] sm:pl-[54px]",
                    )}
                    initial={{ y: -6 }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    {faq.a}
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </motion.div>
  );
}

function PageHead({
  kicker,
  title,
  lead,
  narrow = false,
  children,
}: {
  kicker: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  narrow?: boolean;
  children?: ReactNode;
}) {
  return (
    <section
      className={cn(
        "relative pt-[clamp(72px,8vw,112px)] pb-6",
        narrow ? NARROW : WRAP,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-[10%] -top-10 -z-1 h-[420px] bg-[radial-gradient(ellipse_50%_60%_at_20%_0%,#ffffff12,transparent_70%),radial-gradient(ellipse_30%_40%_at_80%_10%,#ffffff0a,transparent_70%)]"
      />
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.span variants={fadeUp} className={KICKER}>
          {kicker}
        </motion.span>
        <motion.h1 variants={fadeUp} className={cn(H1, "mt-1")}>
          {title}
        </motion.h1>
        {lead && (
          <motion.p variants={fadeUp} className={LEAD}>
            {lead}
          </motion.p>
        )}
        {children && <motion.div variants={fadeUp}>{children}</motion.div>}
      </motion.div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* PAGES                                                                      */
/* -------------------------------------------------------------------------- */
export function Home() {
  const spotlightLanguages = useMemo(
    () =>
      SPOTLIGHT.map((name) =>
        LANGUAGES.find((item) => item.name === name),
      ).filter((item): item is NonNullable<typeof item> => Boolean(item)),
    [],
  );
  const reversedSpotlight = useMemo(
    () => [...spotlightLanguages].reverse(),
    [spotlightLanguages],
  );

  const FLOAT =
    "pointer-events-none absolute z-2 hidden items-center gap-2 whitespace-nowrap rounded-full border border-line-strong bg-panel/85 px-[15px] py-[9px] text-[12.5px] font-medium backdrop-blur-md sm:inline-flex [&_svg]:text-signal";

  return (
    <Page>
      {/* HERO */}
      <section className="relative isolate overflow-hidden pt-9 pb-[clamp(52px,6vw,84px)] sm:pt-[clamp(48px,6vw,84px)]">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-1">
          <span className="absolute -top-[260px] -right-[120px] size-[640px] animate-drift-a rounded-full bg-[radial-gradient(circle,#ffffff17,transparent_65%)] will-change-transform" />
          <span className="absolute -bottom-[260px] -left-[160px] size-[520px] animate-drift-b rounded-full bg-[radial-gradient(circle,#ffffff0f,transparent_65%)] will-change-transform" />
          <span className="absolute top-[30%] right-[30%] size-[360px] animate-drift-c rounded-full bg-[radial-gradient(circle,#4ade800d,transparent_65%)] will-change-transform" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_65%_at_65%_40%,#000_20%,transparent_75%)]" />
        </div>

        <div
          className={cn(
            WRAP,
            "grid grid-cols-1 items-center gap-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-[clamp(32px,5vw,64px)]",
          )}
        >
          <div>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
            >
              <LivePairTicker />
            </motion.div>

            <h1
              aria-label="Talk to anyone. In any language."
              className="mb-[22px] text-[clamp(44px,6.6vw,84px)] leading-none tracking-[-0.04em]"
            >
              <span className="block">
                <SplitWords text="Talk to anyone." delay={0.1} />
              </span>
              <span className="block text-[#7a7a7a]">
                <SplitWords text="In any language." delay={0.32} />
              </span>
            </h1>

            <motion.p
              className={LEAD}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.55}
            >
              Chats, voice notes and calls, translated as you go.{" "}
              <strong>{LANGUAGES.length} languages</strong>, from Yoruba to
              Zulu.
            </motion.p>

            <motion.div
              className="mt-[26px] flex flex-col gap-2"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.68}
            >
              <StoreButtons />
              <Waitlist />
            </motion.div>

            <motion.div
              className="mt-[34px] grid grid-cols-3 gap-2.5 border-t border-line pt-[22px] sm:gap-4 [&>div]:relative [&>div]:pl-3.5 [&>div]:before:absolute [&>div]:before:top-1.5 [&>div]:before:bottom-1.5 [&>div]:before:left-0 [&>div]:before:w-px [&>div]:before:bg-linear-to-b [&>div]:before:from-white/40 [&>div]:before:to-transparent [&_strong]:block [&_strong]:text-lg [&_strong]:font-semibold [&_strong]:tracking-[-0.02em] [&_strong]:tabular-nums sm:[&_strong]:text-[22px] [&_div>span]:text-[13px] [&_div>span]:text-muted"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.8}
            >
              <div>
                <strong>
                  <CountUp to={LANGUAGES.length} suffix="+" />
                </strong>
                <span>Languages</span>
              </div>
              <div>
                <strong>Real-time</strong>
                <span>Voice &amp; Chat</span>
              </div>
              <div>
                <strong>100% Free</strong>
                <span>Built-in Games</span>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="relative py-6"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: EASE }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-[4%] inset-y-[8%] animate-breathe rounded-full bg-[radial-gradient(circle,#ffffff1a,transparent_62%)]"
            />
            <Tilt>
              <LiveChatShowcase />
            </Tilt>
            <motion.div
              aria-hidden
              className={cn(FLOAT, "top-[16%] left-[2%] lg:-left-[4%]")}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
              transition={{
                opacity: { delay: 1, duration: 0.6 },
                x: { delay: 1, duration: 0.6, ease: EASE },
                y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
              }}
            >
              <Languages size={14} />
              Igbo → English
            </motion.div>
            <motion.div
              aria-hidden
              className={cn(FLOAT, "right-[2%] bottom-[14%] lg:-right-[4%]")}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0, y: [0, 8, 0] }}
              transition={{
                opacity: { delay: 1.2, duration: 0.6 },
                x: { delay: 1.2, duration: 0.6, ease: EASE },
                y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
              }}
            >
              <Mic size={14} />
              Voice note · transcribed
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* LANGUAGE MARQUEE */}
      <section
        aria-label="Languages"
        className={cn("group/marquee overflow-hidden py-[26px]", BAND_SUBTLE)}
      >
        <Marquee items={spotlightLanguages} />
        <Marquee items={reversedSpotlight} reverse className="mt-2.5" />
        <div
          className={cn(
            WRAP,
            "mt-[22px] flex flex-wrap items-center justify-between gap-4 text-sm",
          )}
        >
          <span className={MUTED}>
            Seamless two-way translation across {LANGUAGES.length} African &amp;
            global languages.
          </span>
          <Link className={CHIP_STRONG} to="/languages">
            +{LANGUAGES.length - SPOTLIGHT.length} more languages
            <ArrowUpRight size={15} aria-hidden />
          </Link>
        </div>
      </section>

      {/* FEATURES */}
      <section className={SECTION}>
        <div className={WRAP}>
          <SectionHead
            kicker="01 / Capabilities"
            title="Everything in one app."
            link={{ to: "/features", label: "Explore all features" }}
          />
          <Reveal delay={0.1}>
            <FeatureGrid limit={6} />
          </Reveal>
        </div>
      </section>

      {/* CALLS */}
      <section className={cn(SECTION, BAND_DARK)}>
        <div className={cn(WRAP, SPLIT)}>
          <Reveal x={-32} y={0}>
            <LiveCallShowcase />
          </Reveal>

          <Reveal x={32} y={0} delay={0.1}>
            <span className={KICKER}>02 / Live Calls</span>
            <h2 className={H2}>Calls that translate.</h2>
            <p className={LEAD}>
              Turn on captions and read what they say in your language, live. Or
              schedule the call for later.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5 [&>span]:inline-flex [&>span]:items-center [&>span]:gap-2 [&>span]:rounded-full [&>span]:border [&>span]:border-line [&>span]:bg-bg [&>span]:px-3.5 [&>span]:py-2 [&>span]:text-sm [&>span]:transition-[border-color,translate] [&>span]:duration-300 [&>span]:ease-spring [&>span:hover]:-translate-y-0.5 [&>span:hover]:border-line-strong">
              <span>
                <Captions size={15} aria-hidden /> Live translated captions
              </span>
              <span>
                <CalendarClock size={15} aria-hidden /> Smart reminders
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* GAMES */}
      <section className={SECTION}>
        <div className={cn(WRAP, SPLIT)}>
          <motion.div
            className="lg:order-2"
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <CowrieMatchShowcase />
          </motion.div>

          <Reveal delay={0.1}>
            <span className={KICKER}>03 / Culture &amp; Play</span>
            <h2 className={H2}>Games from home.</h2>
            <p className={LEAD}>
              Play Ayo with a friend online, match cowries and kola nuts, or
              solve pattern puzzles that never end.
            </p>
            <Link to="/games" className={cn(BTN, "mt-5")}>
              See the games
              <ArrowUpRight size={17} aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className={cn(SECTION, BAND_SUBTLE)}>
        <div className={NARROW}>
          <SectionHead
            kicker="04 / FAQ"
            title="Questions"
            link={{ to: "/faq", label: "All questions" }}
          />
          <FaqList items={FAQS.slice(0, 4)} />
        </div>
      </section>

      <Cta />
    </Page>
  );
}

export function Features() {
  return (
    <Page>
      <PageHead
        kicker="Platform"
        title="Features"
        lead="Everything you need to talk across languages."
      />

      <section className={SECTION}>
        <div className={WRAP}>
          <Reveal>
            <FeatureGrid />
          </Reveal>
        </div>
      </section>

      <section className={cn(SECTION, BAND_SUBTLE)}>
        <div className={cn(WRAP, SPLIT)}>
          <Reveal>
            <Tilt>
              <LiveChatShowcase />
            </Tilt>
          </Reveal>
          <Reveal delay={0.1}>
            <span className={KICKER}>Two-Way Flow</span>
            <h2 className={H2}>Both sides, their own language.</h2>
            <p className={LEAD}>
              Pick your language once. Every message, voice note and caption
              arrives in it.
            </p>
          </Reveal>
        </div>
      </section>

      <Cta />
    </Page>
  );
}

export function Games() {
  const games = [
    {
      index: "01",
      title: "Ayo",
      text: "The classic seed game with a Lagos twist. Play the computer or pair up with a friend online.",
      preview: <AyoPreview />,
    },
    {
      index: "02",
      title: "Pattern Puzzles",
      text: "Slide tiles to rebuild kente, adire and bogolan patterns. Each win shows a proverb.",
      preview: <PuzzlePreview />,
    },
    {
      index: "03",
      title: "Market Match",
      text: "Match cowries, leaves, chalk and kola nuts. Endless levels, line-clearing combos.",
      preview: <MatchPreview />,
    },
  ];

  return (
    <Page>
      <PageHead
        kicker="Arcade"
        title="Games"
        lead="African games, free in the app."
      />

      <section className={SECTION}>
        <motion.div
          className={cn(WRAP, GRID_3)}
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {games.map((game) => (
            <motion.article
              key={game.title}
              variants={cardItem}
              whileHover={{ y: -6 }}
              transition={SOFT_SPRING}
              onPointerMove={trackPointer}
              className={cn(
                SPOT,
                "group/game flex flex-col rounded-[20px] border border-line bg-panel transition-colors duration-300 hover:border-line-strong",
              )}
            >
              <div className="relative z-1 flex min-h-[360px] items-center border-b border-line bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,#ffffff0d,transparent_70%),var(--color-panel-2)] px-5 pt-14 pb-6">
                <span className="absolute top-3.5 left-3.5 z-1 rounded-full border border-line bg-bg/90 px-2.5 py-1 font-mono text-xs text-white">
                  {game.index}
                </span>
                <span className="absolute top-3.5 right-3.5 z-1 inline-flex items-center gap-1.5 rounded-full border border-line bg-bg/90 px-2.5 py-1 font-mono text-[11px] text-white">
                  <LiveDot /> LIVE DEMO
                </span>
                {game.preview}
              </div>
              <div className="relative z-1 p-[22px]">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <h2 className="m-0 text-[22px]">{game.title}</h2>
                  <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold text-bg">
                    FREE
                  </span>
                </div>
                <p className={cn(MUTED, "m-0")}>{game.text}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>

      <section className={cn(SECTION, BAND_SUBTLE)}>
        <div className={cn(WRAP, SPLIT)}>
          <Reveal className="lg:order-2">
            <CowrieMatchShowcase />
          </Reveal>
          <Reveal delay={0.1}>
            <span className={KICKER}>Market Match</span>
            <h2 className={H2}>Swap, match, combo.</h2>
            <p className={LEAD}>
              Line up three cowries, kola nuts, chalk or leaves to clear them.
              Chains stack into combos.
            </p>
          </Reveal>
        </div>
      </section>

      <Cta />
    </Page>
  );
}

export function LanguagesPage() {
  const [query, setQuery] = useState("");
  const firstPaint = useRef(true);

  useEffect(() => {
    const id = setTimeout(() => {
      firstPaint.current = false;
    }, 1200);
    return () => clearTimeout(id);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LANGUAGES;
    return LANGUAGES.filter(
      (lang) =>
        lang.name.toLowerCase().includes(q) ||
        lang.nativeName.toLowerCase().includes(q) ||
        lang.code.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <Page>
      <PageHead
        kicker={
          <>
            <Globe size={14} aria-hidden /> Directory
          </>
        }
        title={<>{LANGUAGES.length} languages</>}
        lead="Chat and call between any two of them."
      >
        <div className="mt-[26px] flex max-w-[460px] items-center gap-2.5 rounded-full border border-line bg-panel py-3 pr-3 pl-[18px] text-muted transition-colors duration-300 focus-within:border-white/60 focus-within:bg-panel-2 focus-within:text-white hover:border-line-strong">
          <Search size={18} aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search languages (e.g. Yoruba, Swahili, French)..."
            aria-label="Search supported languages"
            className="w-full border-none bg-transparent text-white outline-none placeholder:text-neutral-500 focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          <AnimatePresence>
            {query && (
              <motion.button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="grid size-[26px] shrink-0 cursor-pointer place-items-center rounded-full bg-panel-3 text-white transition-colors hover:bg-[#3a3a3a]"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={SPRING}
              >
                <X size={14} aria-hidden />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
        <p className={cn(MONO, "mt-3 ml-1.5 text-muted")} aria-live="polite">
          {query
            ? `${filtered.length} of ${LANGUAGES.length} match “${query.trim()}”`
            : `Showing all ${LANGUAGES.length}`}
        </p>
      </PageHead>

      <section className={SECTION_TIGHT}>
        <div className={WRAP}>
          <motion.div
            layout
            className="relative grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >
            <AnimatePresence mode="popLayout" initial={true}>
              {filtered.map((language, i) => (
                <motion.div
                  key={language.code}
                  layout
                  initial={{ opacity: 0, y: 16, scale: 0.97 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: {
                      duration: 0.45,
                      ease: EASE,
                      delay: firstPaint.current ? Math.min(i, 20) * 0.03 : 0,
                    },
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.95,
                    transition: { duration: 0.15 },
                  }}
                  transition={{ layout: SOFT_SPRING }}
                >
                  <Link
                    to={`/languages/${slugOf(language)}`}
                    onPointerMove={trackPointer}
                    className={cn(
                      SPOT,
                      "group/tile flex items-center justify-between rounded-[14px] border border-line bg-panel px-[18px] py-4 text-white no-underline transition-[border-color,background-color,translate,scale] duration-300 ease-spring *:relative *:z-1 hover:-translate-y-0.5 hover:border-line-strong hover:bg-panel-2 active:scale-98",
                    )}
                  >
                    <div>
                      <strong className="block text-[15px] font-semibold">
                        {language.name}
                      </strong>
                      <span className="text-[13px] text-muted">
                        {language.nativeName}
                      </span>
                    </div>
                    <ArrowUpRight
                      size={16}
                      aria-hidden
                      className="text-muted transition-[translate,color] duration-300 group-hover/tile:translate-x-[3px] group-hover/tile:-translate-y-[3px] group-hover/tile:text-white"
                    />
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          <AnimatePresence>
            {filtered.length === 0 && (
              <motion.div
                className="flex flex-col items-center gap-2 rounded-[20px] border border-dashed border-line-strong px-5 py-14 text-center text-muted"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                <Search size={22} aria-hidden />
                <strong className="text-lg font-semibold text-white">
                  No language matches “{query.trim()}”
                </strong>
                <span>
                  Try the English or native name, or the language code.
                </span>
                <button
                  type="button"
                  className={cn(BTN_GHOST, "mt-3")}
                  onClick={() => setQuery("")}
                >
                  Clear search
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <Cta />
    </Page>
  );
}

export function LanguagePage() {
  const { slug = "" } = useParams();
  const language = languageBySlug(slug);
  if (!language) return <NotFound />;

  const others = LANGUAGES.filter((item) => item.code !== language.code).slice(
    0,
    12,
  );

  const cards = [
    {
      icon: MessageCircle,
      title: "Messages",
      text: `Every chat message translated to and from ${language.name}.`,
    },
    {
      icon: Captions,
      title: "Call captions",
      text: `Live captions in ${language.name} during voice and video calls.`,
    },
    {
      icon: Languages,
      title: "Aunty Sabi",
      text: `Ask the AI assistant anything and get answers in ${language.name}.`,
    },
  ];

  return (
    <Page>
      <div key={language.code}>
        <PageHead
          kicker={language.nativeName}
          title={<>Chat and call in {language.name}.</>}
          lead={
            <>
              Write or speak {language.name}. The other person reads and hears
              their own language, and their replies come back in {language.name}
              .
            </>
          }
        >
          <div className="mt-[26px] flex flex-col gap-2">
            <StoreButtons />
          </div>
        </PageHead>

        <section className={SECTION}>
          <motion.div
            className={cn(WRAP, GRID_3)}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {cards.map(({ icon: Icon, title, text }) => (
              <motion.article
                key={title}
                variants={cardItem}
                onPointerMove={trackPointer}
                className={cn(
                  SPOT,
                  "group/card flex flex-col gap-2.5 rounded-[20px] border border-line bg-panel p-[26px] transition-[border-color,background-color,translate] duration-500 ease-spring *:relative *:z-1 hover:-translate-y-1 hover:border-line-strong hover:bg-panel-2",
                )}
              >
                <span className="mb-1.5 inline-flex size-[46px] items-center justify-center rounded-xl border border-line bg-bg text-white transition-[background-color,color,border-color,scale,rotate] duration-500 ease-spring group-hover/card:-rotate-6 group-hover/card:scale-106 group-hover/card:border-white group-hover/card:bg-white group-hover/card:text-bg">
                  <Icon size={20} aria-hidden />
                </span>
                <h3 className="m-0 text-xl">{title}</h3>
                <p className={cn(MUTED, "m-0")}>{text}</p>
              </motion.article>
            ))}
          </motion.div>
        </section>

        <section className={cn(SECTION, BAND_SUBTLE)}>
          <div className={WRAP}>
            <Reveal>
              <h2 className="mb-[18px] text-2xl">
                Also translate {language.name} with
              </h2>
            </Reveal>
            <motion.div
              className="flex flex-wrap gap-2.5"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {others.map((other) => (
                <motion.span
                  key={other.code}
                  variants={cardItem}
                  className="inline-flex"
                >
                  <Link className={CHIP} to={`/languages/${slugOf(other)}`}>
                    {other.name}
                  </Link>
                </motion.span>
              ))}
              <motion.span variants={cardItem} className="inline-flex">
                <Link className={CHIP_STRONG} to="/languages">
                  All languages <ArrowUpRight size={15} aria-hidden />
                </Link>
              </motion.span>
            </motion.div>
          </div>
        </section>
      </div>
    </Page>
  );
}

export function About() {
  const STAT = "rounded-[18px] border border-line bg-panel p-[22px]";
  const STAT_NUM =
    "mb-1.5 block text-[clamp(30px,4vw,42px)] font-semibold leading-[1.1] tracking-[-0.03em] tabular-nums";

  return (
    <Page>
      <PageHead
        narrow
        kicker="Our Story"
        title="About"
        lead="Nigeria alone speaks over 500 languages. Africa speaks around 2,000. We think none of them should stop a conversation."
      />

      <section className={SECTION_TIGHT}>
        <div className={NARROW}>
          <motion.div
            className="grid grid-cols-1 gap-3 sm:grid-cols-3"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
          >
            <motion.div variants={cardItem} className={STAT}>
              <strong className={STAT_NUM}>
                <CountUp to={500} suffix="+" />
              </strong>
              <span className="text-sm text-muted">
                Languages spoken in Nigeria
              </span>
            </motion.div>
            <motion.div variants={cardItem} className={STAT}>
              <strong className={STAT_NUM}>
                <CountUp to={2000} prefix="~" />
              </strong>
              <span className="text-sm text-muted">
                Languages across Africa
              </span>
            </motion.div>
            <motion.div variants={cardItem} className={STAT}>
              <strong className={STAT_NUM}>
                <CountUp to={LANGUAGES.length} />
              </strong>
              <span className="text-sm text-muted">
                Supported in ChatWazobia AI
              </span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className={cn(SECTION, "pt-0")}>
        <Reveal className={NARROW}>
          <div
            onPointerMove={trackPointer}
            className={cn(
              SPOT,
              "rounded-3xl border border-line bg-panel p-[clamp(28px,4vw,48px)] *:relative *:z-1 [&_p]:mb-[18px] [&_p]:text-[17px] [&_p]:leading-[1.75] [&_p]:text-ink [&_p:last-child]:mb-0",
            )}
          >
            <p>
              ChatWazobia AI is a messaging and calling app with translation at
              its core. “Wazobia” joins the Yoruba, Hausa and Igbo words for
              “come”.
            </p>
            <p>
              We started with the languages of home and now support{" "}
              {LANGUAGES.length}. Chat, call, ask Aunty Sabi, make pictures or
              play Ayo, all in your own language.
            </p>
            <p>
              Say hello at{" "}
              <a
                href="mailto:chatwazobia@gmail.com"
                className="font-medium text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
              >
                chatwazobia@gmail.com
              </a>
              .
            </p>
          </div>
        </Reveal>
      </section>
      <Cta />
    </Page>
  );
}

export function Faq() {
  return (
    <Page>
      <PageHead
        narrow
        kicker="Support"
        title="FAQ"
        lead="Answers to common questions about ChatWazobia AI."
      />
      <section className={SECTION_TIGHT}>
        <div className={NARROW}>
          <FaqList items={FAQS} />
        </div>
      </section>
      <Cta />
    </Page>
  );
}

export function Download() {
  return (
    <Page>
      <section className={SECTION}>
        <motion.div
          onPointerMove={trackPointer}
          className={cn(
            NARROW,
            SPOT,
            "flex flex-col items-center rounded-3xl border border-line bg-panel p-[clamp(28px,4vw,48px)] text-center",
          )}
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <div aria-hidden className={GRID_BG} />
          <motion.div
            variants={cardItem}
            className="relative z-1 mb-6 grid size-[92px] animate-float place-items-center rounded-3xl border border-line-strong bg-bg"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute -inset-px animate-ring-out-slow rounded-[inherit] border border-white/35"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute -inset-px animate-ring-out-slow rounded-[inherit] border border-white/35 [animation-delay:1.5s]"
            />
            <img src="/images/logo.png" alt="" width={72} height={72} />
          </motion.div>
          <motion.h1 variants={cardItem} className={cn(H1, "relative z-1")}>
            Get ChatWazobia AI
          </motion.h1>
          <motion.p
            variants={cardItem}
            className={cn(LEAD, "relative z-1 mx-auto")}
          >
            Coming soon to the App Store and Google Play.
          </motion.p>
          <motion.div
            variants={cardItem}
            className={cn(CENTER_STORES, "relative z-1")}
          >
            <StoreButtons />
          </motion.div>
          <motion.div
            variants={cardItem}
            className={cn(CENTER_WAITLIST, "relative z-1")}
          >
            <Waitlist />
          </motion.div>
        </motion.div>
      </section>
    </Page>
  );
}
