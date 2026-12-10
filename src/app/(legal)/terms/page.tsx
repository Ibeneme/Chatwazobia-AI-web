import { Link } from 'react-router';

import { LegalHeader } from '@/components/blocks/legal-header';
import { SITE } from '@/config/site';
import type { Metadata } from '@/lib/seo/metadata';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'The rules for using ChatWazobia AI.',
  type: 'article',
  modifiedTime: SITE.legalUpdatedIso,
  card: { eyebrow: 'Legal', heading: 'Terms of Use' },
  priority: 0.3,
};

export default function TermsPage() {
  return (
    <>
      <LegalHeader title="Terms of Use" />
      <p>By using ChatWazobia AI you agree to these terms. If you don’t agree, please don’t use the app.</p>

      <h2>Your account</h2>
      <ul>
        <li>You must be 13 or older.</li>
        <li>Use your own phone number and keep your phone secure.</li>
        <li>You’re responsible for what happens on your account.</li>
      </ul>

      <h2>Your content</h2>
      <p>
        What you send stays yours. You let us store, translate and deliver it so the app works. Don’t send anything you don’t have the right
        to share.
      </p>

      <h2>Acceptable use</h2>
      <p>
        Follow the <Link to="/community-guidelines">Community Guidelines</Link>. Don’t use the app to break the law, harass, scam, spam or
        share illegal content. Don’t try to hack, overload or copy the service.
      </p>

      <h2>AI features</h2>
      <p>
        Translations, captions, Aunty Sabi answers and Studio pictures are made by AI and can be wrong. Check anything important, and don’t
        rely on them for medical, legal or financial decisions. You’re responsible for the prompts you write and how you use the results.
      </p>

      <h2>Calls</h2>
      <p>ChatWazobia AI is not a phone service and can’t call emergency numbers. Use your phone’s dialler in an emergency.</p>

      <h2>Limits</h2>
      <p>
        Some features, like the Studio, have daily limits. We may change or stop features, and may suspend accounts that break these terms.
      </p>

      <h2>No warranty</h2>
      <p>
        The app is provided as it is. As far as the law allows, we aren’t liable for indirect losses, or for losses caused by AI mistakes,
        outages or other people’s content.
      </p>

      <h2>Ending</h2>
      <p>
        You can stop using the app and <Link to="/delete-account">delete your account</Link> at any time.
      </p>

      <h2>Law</h2>
      <p>These terms are governed by the laws of the Federal Republic of Nigeria, without taking away rights your local law gives you.</p>

      <h2>Changes</h2>
      <p>We’ll update the date above when these terms change, and tell you in the app about big changes.</p>
    </>
  );
}
