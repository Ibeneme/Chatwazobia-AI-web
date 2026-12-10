import { Bot, CalendarClock, Captions, Gamepad2, ImageIcon, MessageCircle, Mic, Phone, Video, type LucideIcon } from 'lucide-react';

export interface Feature {
  icon: LucideIcon;
  tag: string;
  title: string;
  text: string;
}

export const FEATURES: Feature[] = [
  { icon: MessageCircle, tag: 'CORE', title: 'Translated chats', text: 'Write in your language. They read theirs.' },
  { icon: Mic, tag: 'AUDIO', title: 'Voice notes', text: 'Speak. It’s transcribed and translated.' },
  { icon: Phone, tag: 'VOICE', title: 'Voice calls', text: 'Clear calls to anyone, anywhere.' },
  { icon: Video, tag: 'LIVE', title: 'Video calls', text: 'Face to face, in real time.' },
  { icon: Captions, tag: 'REAL-TIME', title: 'Live captions', text: 'See their words, translated, as they talk.' },
  { icon: CalendarClock, tag: 'PLAN', title: 'Scheduled calls', text: 'Book a call with any contact. Both get a reminder.' },
  { icon: Bot, tag: 'AI', title: 'Aunty Sabi', text: 'Your AI helper. Many topics, any language.' },
  { icon: ImageIcon, tag: 'CREATE', title: 'AI Studio', text: 'Make and edit pictures from a sentence.' },
  { icon: Gamepad2, tag: 'PLAY', title: 'Games', text: 'Ayo online, Danfo Rush, Whot, Market Match and puzzles.' },
];
