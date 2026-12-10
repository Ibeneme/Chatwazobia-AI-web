import { Link } from 'react-router';

import { LegalHeader } from '@/components/blocks/legal-header';
import { SITE } from '@/config/site';
import type { Metadata } from '@/lib/seo/metadata';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'This site uses no tracking cookies.',
  type: 'article',
  modifiedTime: SITE.legalUpdatedIso,
  card: { eyebrow: 'Legal', heading: 'Cookie Policy' },
  priority: 0.3,
};

export default function CookiesPage() {
  return (
    <>
      <LegalHeader title="Cookie Policy" />
      <p>This website doesn’t set cookies and doesn’t use analytics or advertising trackers. There’s nothing to accept or turn off.</p>
      <p>
        If you join the waitlist, your email is sent to our server only when you press the button. See the{' '}
        <Link to="/privacy">Privacy Policy</Link>.
      </p>
    </>
  );
}
