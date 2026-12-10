const env = (value: string | undefined) => value?.trim() || '';
const noTrailingSlash = (value: string) => value.replace(/\/+$/, '');

/** Facts about the site and app, in one place. */
export const SITE = {
  name: 'ChatWazobia AI',
  shortName: 'ChatWazobia',
  tagline: 'Chat and call in any language.',
  description:
    'Message and call anyone in Yoruba, Igbo, Hausa, Pidgin, English and 55 more languages. Live translation, captions, AI help and African games.',
  url: noTrailingSlash(env(import.meta.env.VITE_SITE_URL as string | undefined)) || 'https://www.chatwazobiaai.com',
  email: 'chatwazobia@gmail.com',
  locale: 'en_US',
  themeColor: '#0A0A0A',
  /** Default share card; every prerendered page also gets its own in /og/. */
  ogImage: '/og-image.png',
  /** ChatWazobia server, for the waitlist form. Empty hides the form. */
  apiUrl: noTrailingSlash(env(import.meta.env.VITE_API_URL as string | undefined)),
  /** The app's own link scheme: chatwazobia://chat/<id> and so on. */
  scheme: 'chatwazobia',
  iosBundleId: 'ai.chatwazobia.app',
  androidPackage: 'com.chatwazobiaai.app',
  /** Store pages, once the app is listed. Until then the buttons say "Coming soon". */
  appStoreUrl: env(import.meta.env.VITE_APP_STORE_URL as string | undefined),
  playStoreUrl: env(import.meta.env.VITE_PLAY_STORE_URL as string | undefined),
  legalUpdated: '9 December 2026',
  legalUpdatedIso: '2026-12-09',
} as const;
