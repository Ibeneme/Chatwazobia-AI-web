import { motion } from 'framer-motion';
import { Check, Gamepad2, Languages, MessageSquareText, Phone, Radar, ShieldAlert, Sparkles, Users, Bot } from 'lucide-react';
import type { ComponentType, ReactNode } from 'react';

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
import { EASE } from '@/lib/motion';
import { LAYOUT, TYPE } from '@/lib/styles';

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
  'inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-panel px-3.5 py-2 text-[13px] font-medium text-white no-underline transition-[border-color,background-color,translate] duration-300 ease-spring hover:-translate-y-0.5 hover:border-line-strong hover:bg-panel-2';

/** A row of chips that jump to each demo. Scrolls sideways on small screens. */
export function TourNav() {
  return (
    <nav aria-label="App tour" className="sticky top-[74px] z-30 border-y border-line bg-bg/85 backdrop-blur-md sm:top-[78px]">
      <div className="mx-auto flex w-[min(1160px,calc(100%_-_24px))] gap-2 overflow-x-auto py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {TOUR.map((stop) => {
          const Icon = stop.icon;
          return (
            <a key={stop.id} href={`#${stop.id}`} className={NAV_CHIP}>
              <Icon size={14} />
              {stop.nav}
            </a>
          );
        })}
        <a href="#games" className={NAV_CHIP}>
          <Gamepad2 size={14} />
          Games
        </a>
      </div>
    </nav>
  );
}

function TourStop({ stop, index }: { stop: Stop; index: number }) {
  const flip = index % 2 === 1;
  return (
    <Section tone={flip ? 'dark' : 'plain'} className="scroll-mt-[140px]">
      <div id={stop.id} className="scroll-mt-[150px]" />
      <Container className={LAYOUT.split}>
        <motion.div
          className={cn('relative', flip && 'lg:order-2')}
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <div aria-hidden className="pointer-events-none absolute inset-x-[10%] inset-y-[12%] animate-breathe rounded-full bg-[radial-gradient(circle,#14d16326,transparent_62%)]" />
          <ScrollTilt flip={flip}>{stop.demo}</ScrollTilt>
        </motion.div>
        <Reveal delay={0.1}>
          <Kicker>
            {String(index + 1).padStart(2, '0')} / {stop.kicker}
          </Kicker>
          <h2 className={TYPE.h2}>
            <WipeText text={stop.title} />
          </h2>
          <p className={TYPE.lead}>{stop.lead}</p>
          <ul className="mt-6 flex flex-col gap-2.5">
            {stop.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-[15px] text-ink">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-signal text-black">
                  <Check size={12} strokeWidth={3} />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </Section>
  );
}

/** The whole tour: a sticky chip bar, then one self-playing phone per feature. */
export function FeatureTour() {
  return (
    <>
      <TourNav />
      {TOUR.map((stop, index) => (
        <TourStop key={stop.id} stop={stop} index={index} />
      ))}
    </>
  );
}
