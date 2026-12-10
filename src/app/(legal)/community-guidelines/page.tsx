import { LegalHeader } from '@/components/blocks/legal-header';
import { SITE } from '@/config/site';
import type { Metadata } from '@/lib/seo/metadata';

export const metadata: Metadata = {
  title: 'Community Guidelines',
  description: 'How to keep ChatWazobia AI safe and respectful.',
  type: 'article',
  modifiedTime: SITE.legalUpdatedIso,
  card: { eyebrow: 'Legal', heading: 'Community Guidelines' },
  priority: 0.3,
};

export default function GuidelinesPage() {
  return (
    <>
      <LegalHeader title="Community Guidelines" />
      <p>ChatWazobia AI is for bringing people together. Keep it kind.</p>
      <h2>Don’t</h2>
      <ul>
        <li>Harass, threaten or bully anyone.</li>
        <li>Post hate speech about anyone’s language, ethnicity, religion, gender or anything else.</li>
        <li>Share sexual content involving minors. We report it to the authorities.</li>
        <li>Share other people’s private information or intimate images.</li>
        <li>Scam, spam or pretend to be someone else.</li>
        <li>Use the Studio to make illegal, violent or misleading pictures of real people.</li>
        <li>Cheat in online games.</li>
      </ul>
      <h2>Do</h2>
      <ul>
        <li>Report abuse to {SITE.email}.</li>
      </ul>
      <p>We may remove content and suspend accounts that break these rules.</p>
    </>
  );
}
