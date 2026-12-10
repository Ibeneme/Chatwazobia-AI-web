import { LanguageDirectory } from '@/components/sections/languages/language-directory';
import { CtaSection } from '@/components/sections/shared/cta-section';
import { LANGUAGES } from '@/data/languages';
import type { Metadata } from '@/lib/seo/metadata';

export const metadata: Metadata = {
  title: 'Languages',
  description: `Translate chats and calls between ${LANGUAGES.length} languages, including Yoruba, Igbo, Hausa, Pidgin, Swahili and Zulu.`,
  card: {
    eyebrow: 'Languages',
    heading: `${LANGUAGES.length} languages. Any two of them.`,
    subheading: 'Yoruba · Igbo · Hausa · Pidgin · Swahili · Zulu · and more',
  },
};

export default function LanguagesPage() {
  return (
    <>
      <LanguageDirectory />
      <CtaSection />
    </>
  );
}
