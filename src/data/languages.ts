export interface Language {
  code: string;
  name: string;
  nativeName: string;
}

/** Languages the app translates, the same list the ChatWazobia server offers. */
export const LANGUAGES: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'fr', name: 'French', nativeName: 'Français' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'de', name: 'German', nativeName: 'Deutsch' },
  { code: 'yo', name: 'Yoruba', nativeName: 'Yorùbá' },
  { code: 'ig', name: 'Igbo', nativeName: 'Igbo' },
  { code: 'ha', name: 'Hausa', nativeName: 'Hausa' },
  { code: 'pcm', name: 'Nigerian Pidgin', nativeName: 'Naijá' },
  { code: 'sw', name: 'Swahili', nativeName: 'Kiswahili' },
  { code: 'am', name: 'Amharic', nativeName: 'አማርኛ' },
  { code: 'zu', name: 'Zulu', nativeName: 'isiZulu' },
  { code: 'xh', name: 'Xhosa', nativeName: 'isiXhosa' },
  { code: 'af', name: 'Afrikaans', nativeName: 'Afrikaans' },
  { code: 'so', name: 'Somali', nativeName: 'Soomaali' },
  { code: 'tw', name: 'Twi', nativeName: 'Twi' },
  { code: 'rw', name: 'Kinyarwanda', nativeName: 'Ikinyarwanda' },
  { code: 'sn', name: 'Shona', nativeName: 'chiShona' },
  { code: 'wo', name: 'Wolof', nativeName: 'Wolof' },
  { code: 'ff', name: 'Fula', nativeName: 'Fulfulde' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano' },
  { code: 'nl', name: 'Dutch', nativeName: 'Nederlands' },
  { code: 'sv', name: 'Swedish', nativeName: 'Svenska' },
  { code: 'no', name: 'Norwegian', nativeName: 'Norsk' },
  { code: 'da', name: 'Danish', nativeName: 'Dansk' },
  { code: 'fi', name: 'Finnish', nativeName: 'Suomi' },
  { code: 'pl', name: 'Polish', nativeName: 'Polski' },
  { code: 'cs', name: 'Czech', nativeName: 'Čeština' },
  { code: 'sk', name: 'Slovak', nativeName: 'Slovenčina' },
  { code: 'hu', name: 'Hungarian', nativeName: 'Magyar' },
  { code: 'ro', name: 'Romanian', nativeName: 'Română' },
  { code: 'bg', name: 'Bulgarian', nativeName: 'Български' },
  { code: 'el', name: 'Greek', nativeName: 'Ελληνικά' },
  { code: 'uk', name: 'Ukrainian', nativeName: 'Українська' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский' },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe' },
  { code: 'he', name: 'Hebrew', nativeName: 'עברית' },
  { code: 'fa', name: 'Persian', nativeName: 'فارسی' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'ne', name: 'Nepali', nativeName: 'नेपाली' },
  { code: 'si', name: 'Sinhala', nativeName: 'සිංහල' },
  { code: 'zh', name: 'Chinese (Simplified)', nativeName: '简体中文' },
  { code: 'zh-TW', name: 'Chinese (Traditional)', nativeName: '繁體中文' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語' },
  { code: 'ko', name: 'Korean', nativeName: '한국어' },
  { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt' },
  { code: 'th', name: 'Thai', nativeName: 'ไทย' },
  { code: 'id', name: 'Indonesian', nativeName: 'Bahasa Indonesia' },
  { code: 'ms', name: 'Malay', nativeName: 'Bahasa Melayu' },
  { code: 'tl', name: 'Filipino', nativeName: 'Filipino' },
  { code: 'ht', name: 'Haitian Creole', nativeName: 'Kreyòl Ayisyen' },
  { code: 'la', name: 'Latin', nativeName: 'Latina' },
];

/** Region chips on the Languages page, as in the app's Translate to list. Nigeria lists Igbo, Hausa and Yoruba first. */
export const REGIONS: { id: string; label: string; codes: string[] }[] = [
  { id: 'all', label: '🌍 All', codes: [] },
  { id: 'ng', label: '🇳🇬 Nigeria', codes: ['ig', 'ha', 'yo', 'pcm', 'ff', 'en'] },
  { id: 'africa', label: '🌍 Africa', codes: ['ig', 'ha', 'yo', 'pcm', 'sw', 'am', 'zu', 'xh', 'af', 'so', 'tw', 'rw', 'sn', 'wo', 'ff', 'ar', 'fr', 'pt', 'en'] },
  { id: 'europe', label: '🇪🇺 Europe', codes: ['en', 'fr', 'es', 'de', 'pt', 'it', 'nl', 'sv', 'no', 'da', 'fi', 'pl', 'cs', 'sk', 'hu', 'ro', 'bg', 'el', 'uk', 'ru', 'la'] },
  { id: 'asia', label: '🌏 Asia', codes: ['ar', 'tr', 'he', 'fa', 'ur', 'hi', 'bn', 'pa', 'gu', 'mr', 'ta', 'te', 'ne', 'si', 'zh', 'zh-TW', 'ja', 'ko', 'vi', 'th', 'id', 'ms', 'tl'] },
  { id: 'americas', label: '🌎 Americas', codes: ['en', 'es', 'pt', 'fr', 'ht'] },
];

export const slugOf = (language: Language) => language.name.toLowerCase().replace(/[()]/g, '').replace(/\s+/g, '-');

export const languageBySlug = (slug: string) => LANGUAGES.find((language) => slugOf(language) === slug);

/** Highlighted on the home page, in this order. */
export const SPOTLIGHT_NAMES = [
  'Yoruba',
  'Igbo',
  'Hausa',
  'Nigerian Pidgin',
  'Swahili',
  'Zulu',
  'Amharic',
  'Twi',
  'Wolof',
  'English',
  'French',
  'Arabic',
] as const;

export const SPOTLIGHT_LANGUAGES: Language[] = SPOTLIGHT_NAMES.map((name) => LANGUAGES.find((l) => l.name === name)).filter(
  (l): l is Language => Boolean(l),
);

/** Sample translations for the "live" ticker in the hero. */
export const LIVE_PAIRS = [
  { from: 'Igbo', to: 'English', sample: 'Kedu ka ị mere? → How are you?' },
  { from: 'Hausa', to: 'English', sample: 'Ina kwana → Good morning' },
  { from: 'Yoruba', to: 'French', sample: 'Ẹ káàrọ̀ → Bonjour' },
  { from: 'Swahili', to: 'Zulu', sample: 'Habari yako → Unjani' },
];
