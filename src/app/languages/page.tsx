import { LanguageDirectory } from '@/components/sections/languages/language-directory';
import { CtaSection } from '@/components/sections/shared/cta-section';
import type { Metadata } from '@/lib/seo/metadata';

export const metadata: Metadata = {
  title: 'Languages',
  description: 'Translate chats and calls between 300+ languages and dialects, including Igbo, Hausa, Yoruba, Pidgin, Swahili and Zulu.',
  card: {
    eyebrow: 'Languages',
    heading: '300+ languages. Any two of them.',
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
