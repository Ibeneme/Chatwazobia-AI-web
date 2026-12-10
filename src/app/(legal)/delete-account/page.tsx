import { LegalHeader } from '@/components/blocks/legal-header';
import { SITE } from '@/config/site';
import type { Metadata } from '@/lib/seo/metadata';

export const metadata: Metadata = {
  title: 'Delete your account',
  description: 'How to delete your ChatWazobia AI account and data.',
  card: { eyebrow: 'Legal', heading: 'Delete your account' },
  priority: 0.3,
};

export default function DeleteAccountPage() {
  return (
    <>
      <LegalHeader title="Delete your account" />
      <h2>In the app</h2>
      <ol>
        <li>Open ChatWazobia AI.</li>
        <li>Go to Settings.</li>
        <li>Tap Delete account and confirm.</li>
      </ol>
      <h2>By email</h2>
      <p>
        Can’t open the app? Email <a href={`mailto:${SITE.email}?subject=Delete%20my%20account`}>{SITE.email}</a> with the phone number on
        your account. We’ll confirm it’s you and delete it within 30 days.
      </p>
      <h2>What’s deleted</h2>
      <p>
        Your profile, contacts list, the messages, voice notes, pictures and files you sent, call history, scheduled calls, Aunty Sabi
        conversations and Studio pictures. This can’t be undone.
      </p>
    </>
  );
}
