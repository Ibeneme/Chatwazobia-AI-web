import { useParams } from 'react-router';

import NotFound from '@/app/not-found';
import { LanguageCapabilities, LanguageHero, LanguagePairs } from '@/components/sections/languages/language-detail';
import { CtaSection } from '@/components/sections/shared/cta-section';
import { LANGUAGES, languageBySlug, slugOf } from '@/data/languages';
import type { Params } from '@/lib/router/routes';
import { languagePageLd } from '@/lib/seo/json-ld';
import type { Metadata } from '@/lib/seo/metadata';

export function generateStaticParams(): Params[] {
  return LANGUAGES.map((language) => ({ slug: slugOf(language) }));
}

export function generateMetadata({ slug = '' }: Params): Metadata | null {
  const language = languageBySlug(slug);
  if (!language) return null;
  const path = `/languages/${slugOf(language)}`;
  return {
    title: `${language.name} translator for chats and calls`,
    description: `Chat and call in ${language.name} (${language.nativeName}). Every message, voice note and call caption is translated for both sides.`,
    keywords: [`${language.name} translator`, `${language.name} translation app`, `chat in ${language.name}`],
    card: {
      eyebrow: `Languages / ${language.name}`,
      heading: `Chat and call in ${language.name}.`,
      subheading: 'Every message, voice note and call caption, translated for both sides.',
    },
    breadcrumbs: [
      ['Languages', '/languages'],
      [language.name, path],
    ],
    jsonLd: [languagePageLd(language, path)],
    priority: 0.6,
  };
}

export default function LanguagePage() {
  const { slug = '' } = useParams();
  const language = languageBySlug(slug);
  if (!language) return <NotFound />;

  return (
    <div key={language.code}>
      <LanguageHero language={language} />
      <LanguageCapabilities language={language} />
      <LanguagePairs language={language} />
      <CtaSection />
    </div>
  );
}
