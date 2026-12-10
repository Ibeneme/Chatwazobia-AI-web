import { SITE } from '@/config/site';
import type { Faq } from '@/data/faqs';
import type { Game } from '@/data/games';
import { LANGUAGES, type Language } from '@/data/languages';

/** schema.org structured data builders. */

const CONTEXT = 'https://schema.org';
const abs = (path: string) => `${SITE.url}${path === '/' ? '/' : path}`;

export const organizationLd = () => ({
  '@context': CONTEXT,
  '@type': 'Organization',
  '@id': `${SITE.url}/#organization`,
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/icon-512.png`,
  email: SITE.email,
});

export const websiteLd = () => ({
  '@context': CONTEXT,
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  name: SITE.name,
  url: SITE.url,
  inLanguage: 'en',
  publisher: { '@id': `${SITE.url}/#organization` },
});

export const appLd = () => ({
  '@context': CONTEXT,
  '@type': 'MobileApplication',
  name: SITE.name,
  operatingSystem: 'iOS, Android',
  applicationCategory: 'CommunicationApplication',
  description:
    'Chat and call anyone in their own language, with live translation, captions, an AI assistant, an image studio and African games.',
  url: SITE.url,
  image: `${SITE.url}${SITE.ogImage}`,
  inLanguage: LANGUAGES.map((language) => language.code),
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  publisher: { '@id': `${SITE.url}/#organization` },
});

export const breadcrumbsLd = (items: [name: string, path: string][]) => ({
  '@context': CONTEXT,
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], index) => ({ '@type': 'ListItem', position: index + 1, name, item: abs(path) })),
});

export const faqLd = (faqs: Faq[]) => ({
  '@context': CONTEXT,
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })),
});

export const gamesLd = (games: Game[]) => ({
  '@context': CONTEXT,
  '@type': 'ItemList',
  name: `Games in ${SITE.name}`,
  itemListElement: games.map((game, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'VideoGame',
      name: game.title,
      description: game.text,
      url: abs(`/games#${game.id}`),
      gamePlatform: ['iOS', 'Android'],
    },
  })),
});

export const languagePageLd = (language: Language, path: string) => ({
  '@context': CONTEXT,
  '@type': 'WebPage',
  name: `${language.name} translator for chats and calls`,
  url: abs(path),
  about: { '@type': 'Language', name: language.name, alternateName: language.nativeName },
  isPartOf: { '@id': `${SITE.url}/#website` },
});
