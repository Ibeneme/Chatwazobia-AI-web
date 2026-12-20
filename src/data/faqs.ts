export type FaqTopic = 'basics' | 'chats' | 'calls' | 'safety' | 'more';

export interface Faq {
  q: string;
  a: string;
  topic: FaqTopic;
}

export const FAQ_TOPICS: { id: FaqTopic | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'basics', label: 'Basics' },
  { id: 'chats', label: 'Chats' },
  { id: 'calls', label: 'Calls' },
  { id: 'safety', label: 'Safety' },
  { id: 'more', label: 'Games & AI' },
];

export const FAQS: Faq[] = [
  {
    topic: 'basics',
    q: 'What is ChatWazobia AI?',
    a: 'A chat and calling app that translates for you. You write or speak in your language; the other person reads and hears theirs.',
  },
  {
    topic: 'basics',
    q: 'Which languages does it support?',
    a: 'More than 300 languages and dialects, including Igbo, Hausa, Yoruba, Nigerian Pidgin, Esan, Ijaw, Swahili, Zulu, Amharic, English, French and Arabic. Pick a region such as Nigeria and its languages come first.',
  },
  {
    topic: 'chats',
    q: 'How does translation work in a chat?',
    a: 'Messages you receive show the original and a translation. Translate the whole chat into one language, or tap the language chip under a single message to read just that one in another language.',
  },
  {
    topic: 'chats',
    q: 'Can I react to and reply to messages?',
    a: 'Yes. Hold a message to pick a reaction; it shows as a small green bubble under the message. Swipe a message to quote it in your reply.',
  },
  {
    topic: 'chats',
    q: 'Can I favourite languages?',
    a: 'Yes. In the Translate to list, swipe a language left to favourite it or to open its details: where it is spoken, where it comes from and well-known speakers. Favourites stay on top, then the ones you use most.',
  },
  {
    topic: 'calls',
    q: 'Are calls translated?',
    a: 'Yes. Turn on captions in a voice or video call and each person sees the other’s words in their own language as they speak.',
  },
  {
    topic: 'calls',
    q: 'Can I share my screen on a call?',
    a: 'Yes, on video calls and group calls. Anyone on the call can ask to share; the others allow it first, then see the screen full size with a button back to the call.',
  },
  {
    topic: 'calls',
    q: 'How many people fit in a group call?',
    a: 'Six faces show in the grid at once and more join in a tray. A green edge shows who is talking, and quick reactions float up the screen.',
  },
  {
    topic: 'calls',
    q: 'Can I schedule a call?',
    a: 'Yes. Pick any contact, a date and a time. Both of you get a reminder, and you can join from the reminder.',
  },
  {
    topic: 'safety',
    q: 'What are emergency contacts?',
    a: 'Up to five people you trust, kept in Settings under Safety. One tap starts a chat, a call or a video call with them. You can remove someone at any time; they are not told.',
  },
  {
    topic: 'safety',
    q: 'What is TapConnect?',
    a: 'A quick way to swap contact details with someone nearby. Open TapConnect on both phones, hold them close, and each of you gets the other’s card, including a professional profile if you have one.',
  },
  {
    topic: 'safety',
    q: 'How do I delete my account?',
    a: 'In the app: Settings, then Delete account. Or email us with your phone number. Everything is removed.',
  },
  {
    topic: 'more',
    q: 'Who are Uncle Sabi and Aunty Sabi?',
    a: 'Uncle Sabi is the built-in AI helper: ask anything, in any language, and get answers in yours. Aunty Sabi is one of the voices that can read translations aloud to you.',
  },
  {
    topic: 'more',
    q: 'What can I make in the Studio?',
    a: 'Pictures from a sentence and voices in African languages, made with AI. Finished work waits for you on the home screen.',
  },
  {
    topic: 'more',
    q: 'What games are there?',
    a: 'Ayo and Ludo, which you can play online with friends, Danfo Run, Whot, Market Match, pattern puzzles, and word games such as Say It and Language Builder that teach Yoruba, Igbo, Hausa and more.',
  },
  {
    topic: 'basics',
    q: 'Is it free?',
    a: 'Yes. Chats, calls and games are free. The Studio has a daily limit.',
  },
  {
    topic: 'basics',
    q: 'When can I download it?',
    a: 'Soon, on the App Store and Google Play. Leave your email on the download page and we will tell you on launch day.',
  },
];
