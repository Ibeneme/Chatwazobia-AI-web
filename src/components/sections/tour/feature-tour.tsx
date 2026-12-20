import { AnimatePresence, motion, useInView } from 'framer-motion';
import { Check, Gamepad2, Languages, MessageSquareText, Phone, Radar, ShieldAlert, Sparkles, Users, Bot } from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react';

import { CallPhone } from '@/components/showcases/app/call-phone';
import { ChatPhone } from '@/components/showcases/app/chat-phone';
import { EmergencyPhone } from '@/components/showcases/app/emergency-phone';
import { GroupCallPhone } from '@/components/showcases/app/group-call-phone';
import { LanguagePhone } from '@/components/showcases/app/language-phone';
import { SabiPhone } from '@/components/showcases/app/sabi-phone';
import { StudioPhone } from '@/components/showcases/app/studio-phone';
import { TapConnectPhone } from '@/components/showcases/app/tapconnect-phone';
import { Container } from '@/components/ui/container';
import { Kicker } from '@/components/ui/kicker';
import { ScrollTilt, WipeText } from '@/components/ui/motion-extras';
import { Reveal } from '@/components/ui/reveal';
import { Section } from '@/components/ui/section';
import { cn } from '@/lib/cn';
import { EASE, SPRING } from '@/lib/motion';
import { TYPE } from '@/lib/styles';

interface Stop {
  id: string;
  nav: string;
  icon: ComponentType<{ size?: number }>;
  kicker: string;
  title: string;
  lead: string;
  points: string[];
  demo: ReactNode;
}

/** Every stop on the tour, in the order the page shows them. Each demo plays itself. */
export const TOUR: Stop[] = [
  {
    id: 'chats',
    nav: 'Chats',
    icon: MessageSquareText,
    kicker: 'Chats',
    title: 'Every message, in your language.',
    lead: 'Messages you receive show the original and a translation. Hold a message to react, swipe it to reply.',
    points: ['Translate a whole chat, or just one message', 'Hold a message for reactions; they show as green bubbles', 'Swipe right on a message to quote it in your reply', 'Typing and read ticks, voice notes, photos and links'],
    demo: <ChatPhone />,
  },
  {
    id: 'languages',
    nav: 'Languages',
    icon: Languages,
    kicker: 'Translate to',
    title: '300+ languages, sorted for you.',
    lead: 'Pick a region and its languages come first. In Nigeria that is Igbo, Hausa and Yoruba, then the rest from A to Z.',
    points: ['Your favourites stay on top, then the ones you use most', 'Swipe a language left to favourite it or see details', 'Details: where it is spoken, its story and well-known speakers', 'Region flags for Nigeria, Ghana, South Africa, Cameroon and more'],
    demo: <LanguagePhone />,
  },
  {
    id: 'calls',
    nav: 'Calls',
    icon: Phone,
    kicker: 'Calls',
    title: 'Calls that translate as you talk.',
    lead: 'Voice and video calls with live captions. Switching to video or sharing a screen always asks the other person first.',
    points: ['Live translated captions while you speak', 'Ask to turn on video; they allow or decline', 'Share your screen; they see it full size, with a way back to the call', 'Five quick reactions float up the screen', 'Hang up and it stops ringing on their side at once'],
    demo: <CallPhone />,
  },
  {
    id: 'group-calls',
    nav: 'Group calls',
    icon: Users,
    kicker: 'Group calls',
    title: 'The whole family on one call.',
    lead: 'Up to six faces in a grid. A green edge shows who is talking, and anyone can share their screen.',
    points: ['Grid of six, more people in a tray', 'Reactions pop on the person who sent them', 'Add people while the call is going', 'Anyone on the call can share their screen'],
    demo: <GroupCallPhone />,
  },
  {
    id: 'emergency',
    nav: 'Emergency',
    icon: ShieldAlert,
    kicker: 'Emergency contacts',
    title: 'Your people, one tap away.',
    lead: 'Keep up to five people you trust in Settings, under Safety. One tap starts a chat, a call or a video call.',
    points: ['Up to five trusted contacts', 'Chat, call or video in one tap', 'Remove someone at any time; they are not told'],
    demo: <EmergencyPhone />,
  },
  {
    id: 'tapconnect',
    nav: 'TapConnect',
    icon: Radar,
    kicker: 'TapConnect',
    title: 'Hold your phones close. Swap details.',
    lead: 'Meet someone? TapConnect finds them nearby and swaps contact cards, including your professional profile.',
    points: ['Finds people nearby who have it open', 'Saves their number, email and profile', 'Share a digital business card'],
    demo: <TapConnectPhone />,
  },
  {
    id: 'studio',
    nav: 'Studio',
    icon: Sparkles,
    kicker: 'Studio',
    title: 'Describe it. Studio makes it.',
    lead: 'Write or say what you want and Studio makes pictures and voices with AI. Save the ones you like.',
    points: ['Pictures from a sentence', 'Voices in African languages', 'Finished work waits for you on the home screen'],
    demo: <StudioPhone />,
  },
  {
    id: 'sabi',
    nav: 'Uncle Sabi',
    icon: Bot,
    kicker: 'Uncle Sabi',
    title: 'Ask Uncle Sabi anything.',
    lead: 'An AI helper who speaks your language. Ask for a word, a translation, a message to send, or help using the app.',
    points: ['Type or speak your question', 'Answers in the language you asked in', 'Writes wishes, messages and replies for you'],
    demo: <SabiPhone />,
  },
];

const NAV_CHIP =
  'inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-medium no-underline transition-[border-color,background-color,color] duration-300';
const NAV_IDLE = 'border-transparent text-muted hover:text-white';
const NAV_ON = 'border-white bg-white text-black';

/** A row of chips that jump to each demo. Scrolls sideways on small screens. */
export function TourNav({ active }: { active?: string }) {
  return (
    <nav aria-label="App tour" className="sticky top-[74px] z-30 border-y border-line bg-bg/80 backdrop-blur-xl transition-[top] duration-500 ease-out-expo sm:top-[78px] [html[data-tour]_&]:top-0">
      <div className="mx-auto flex w-[min(1160px,calc(100%_-_24px))] gap-2 overflow-x-auto py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {TOUR.map((stop) => {
          const Icon = stop.icon;
          return (
            <a key={stop.id} href={`#${stop.id}`} className={cn(NAV_CHIP, active === stop.id ? NAV_ON : NAV_IDLE)}>
              <Icon size={14} />
              {stop.nav}
            </a>
          );
        })}
        <a href="#games" className={cn(NAV_CHIP, NAV_IDLE)}>
          <Gamepad2 size={14} />
          Games
        </a>
      </div>
    </nav>
  );
}

/** One feature on the left of the tour. Reports itself as current while it fills the middle of the screen. */
function TourStep({ stop, index, onActive, active }: { stop: Stop; index: number; onActive: (index: number) => void; active: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' });
  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <div ref={ref} id={stop.id} className="flex scroll-mt-[150px] flex-col justify-center py-[clamp(48px,7vw,90px)] lg:min-h-[82vh] lg:py-0">
      <div className="mb-8 lg:hidden">
        <ScrollTilt>{stop.demo}</ScrollTilt>
      </div>
      <Reveal>
        <Kicker className={cn('transition-colors duration-500', active && 'lg:border-signal/60 lg:text-signal')}>
          {String(index + 1).padStart(2, '0')} / {stop.kicker}
        </Kicker>
        <h2 className={cn(TYPE.h2, 'transition-opacity duration-500', !active && 'lg:opacity-40')}>
          <WipeText text={stop.title} />
        </h2>
        <p className={TYPE.lead}>{stop.lead}</p>
        <ul className="mt-7 flex flex-col border-t border-line">
          {stop.points.map((point) => (
            <li key={point} className="flex items-start gap-3 border-b border-line py-3 text-[15px] text-ink">
              <Check size={16} strokeWidth={2.4} className="mt-0.5 shrink-0 text-signal" />
              {point}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}

/**
 * The whole tour. Wide screens: the features scroll by on the left while one phone stays put on
 * the right and changes to the current feature's demo, with a rail of numbered dots. Phones and
 * tablets: each feature shows its own phone above its text.
 */
export function FeatureTour() {
  const [active, setActive] = useState(0);
  const onActive = useCallback((index: number) => setActive(index), []);
  const current = TOUR[active]!;
  const wrapRef = useRef<HTMLDivElement>(null);
  // While the tour covers the top of the screen, the site header slides away and the tour bar takes its place.
  const covering = useInView(wrapRef, { margin: '0px 0px -98% 0px' });
  useEffect(() => {
    const root = document.documentElement;
    if (covering) root.dataset.tour = 'on';
    else delete root.dataset.tour;
    return () => {
      delete root.dataset.tour;
    };
  }, [covering]);

  return (
    <div ref={wrapRef}>
      <TourNav active={TOUR[active]?.id} />
      <Section spacing="flush">
        <Container className="grid grid-cols-1 gap-x-[clamp(32px,6vw,80px)] lg:grid-cols-[1fr_1fr]">
          <div>
            {TOUR.map((stop, index) => (
              <TourStep key={stop.id} stop={stop} index={index} onActive={onActive} active={index === active} />
            ))}
          </div>
          <div className="relative hidden lg:block">
            <div className="sticky top-[140px] flex h-[calc(100vh-170px)] items-center justify-center">
              <div aria-hidden className="pointer-events-none absolute inset-[10%] rounded-full bg-[radial-gradient(circle,#14d1631c,transparent_62%)]" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  className="relative w-[300px]"
                  initial={{ opacity: 0, y: 40, rotateY: -18, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, rotateY: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -30, rotateY: 14, scale: 0.96 }}
                  transition={{ duration: 0.55, ease: EASE }}
                  style={{ transformPerspective: 1400 }}
                >
                  {current.demo}
                </motion.div>
              </AnimatePresence>
              <ol aria-hidden className="absolute top-1/2 right-0 flex -translate-y-1/2 flex-col gap-2">
                {TOUR.map((stop, index) => (
                  <li key={stop.id}>
                    <a href={`#${stop.id}`} className="flex items-center justify-end gap-2 no-underline">
                      <motion.span className="h-[6px] rounded-full" animate={{ width: index === active ? 22 : 6, backgroundColor: index === active ? '#14d163' : '#ffffff40' }} transition={SPRING} />
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
