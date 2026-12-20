import { Bot, CalendarClock, Captions, Gamepad2, ImageIcon, MessageCircle, Mic, MonitorUp, Phone, Radar, ShieldAlert, SmilePlus, Users, Video, type LucideIcon } from 'lucide-react';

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
  { icon: Users, tag: 'GROUP', title: 'Group calls', text: 'Six faces in a grid, a green edge on whoever is talking.' },
  { icon: MonitorUp, tag: 'SHARE', title: 'Screen sharing', text: 'Anyone on the call can share, once the others allow it.' },
  { icon: SmilePlus, tag: 'REACT', title: 'Reactions', text: 'Hold a message to react, or send one floating up a call.' },
  { icon: ShieldAlert, tag: 'SAFETY', title: 'Emergency contacts', text: 'Five people you trust, one tap from a chat or a call.' },
  { icon: Radar, tag: 'NEARBY', title: 'TapConnect', text: 'Hold phones close to swap contact cards.' },
  { icon: CalendarClock, tag: 'PLAN', title: 'Scheduled calls', text: 'Book a call with any contact. Both get a reminder.' },
  { icon: Bot, tag: 'AI', title: 'Uncle & Aunty Sabi', text: 'Your AI helpers. Many topics, any language.' },
  { icon: ImageIcon, tag: 'CREATE', title: 'AI Studio', text: 'Make and edit pictures from a sentence.' },
  { icon: Gamepad2, tag: 'PLAY', title: 'Games', text: 'Ayo online, Danfo Rush, Whot, Market Match and puzzles.' },
];
