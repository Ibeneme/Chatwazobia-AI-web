import { Link } from 'react-router';

import { LegalHeader } from '@/components/blocks/legal-header';
import { SITE } from '@/config/site';
import type { Metadata } from '@/lib/seo/metadata';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'What ChatWazobia AI collects, why, who processes it and how to delete it.',
  type: 'article',
  modifiedTime: SITE.legalUpdatedIso,
  card: { eyebrow: 'Legal', heading: 'Privacy Policy' },
  priority: 0.3,
};

export default function PrivacyPage() {
  return (
    <>
      <LegalHeader title="Privacy Policy" />
      <p>
        This policy explains what the ChatWazobia AI app and this website collect, why, and what you can do about it. Short version: we keep
        what the app needs to work, we never sell it, and you can delete it any time.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Account:</strong> your phone number, name, profile photo, app language and translation language.
        </li>
        <li>
          <strong>Contacts:</strong> if you allow it, the phone numbers and names in your address book, so we can show which contacts use
          the app.
        </li>
        <li>
          <strong>Messages:</strong> texts, voice notes, pictures and files you send, with their translations.
        </li>
        <li>
          <strong>Calls:</strong> who called whom, when and for how long, and any calls you schedule. We don’t record calls.
        </li>
        <li>
          <strong>Captions:</strong> when you turn captions on, your speech in that call is transcribed and translated. Captions are shown,
          not saved.
        </li>
        <li>
          <strong>AI features:</strong> your Aunty Sabi conversations, and the prompts and pictures you make in the Studio.
        </li>
        <li>
          <strong>Online games:</strong> the moves of Ayo games you play online. Other game progress stays on your phone.
        </li>
        <li>
          <strong>Waitlist:</strong> your email, if you ask to be told when the app launches.
        </li>
        <li>
          <strong>Activity:</strong> when you were last online, shown to your contacts.
        </li>
      </ul>
      <p>We don’t collect your location, and we don’t use advertising or tracking tools.</p>

      <h2>Why</h2>
      <ul>
        <li>To sign you in, deliver messages and connect calls.</li>
        <li>To translate, transcribe and caption, and to run Aunty Sabi and the Studio.</li>
        <li>To keep the service safe and fix problems.</li>
        <li>To email you once about the launch, if you joined the waitlist.</li>
      </ul>

      <h2>Who processes it for us</h2>
      <ul>
        <li>
          <strong>MongoDB Atlas</strong> stores account, message and call data.
        </li>
        <li>
          <strong>Backblaze B2</strong> stores photos, voice notes, files and Studio pictures.
        </li>
        <li>
          <strong>OpenAI</strong> translates text, transcribes speech, makes captions, answers Aunty Sabi questions and makes Studio
          pictures. It receives only what that feature needs.
        </li>
        <li>
          <strong>Termii or Twilio</strong> sends sign-in codes by SMS.
        </li>
        <li>
          <strong>Google (Gmail)</strong> sends waitlist emails.
        </li>
      </ul>
      <p>
        These providers may hold data outside your country. They may use it only to provide their service to us. We don’t sell or rent your
        data.
      </p>

      <h2>Calls and security</h2>
      <p>
        Calls go directly between phones where possible, encrypted with WebRTC (DTLS-SRTP). When a direct route isn’t possible, an encrypted
        relay passes the call along. Everything else travels over HTTPS. Messages are encrypted in transit and at rest by our providers, but
        not end-to-end.
      </p>

      <h2>How long we keep it</h2>
      <p>
        Until you delete it or your account. Sign-in codes expire in minutes. Deleting a message, topic or picture removes it. Deleting your
        account removes everything linked to it.
      </p>

      <h2>Your rights</h2>
      <p>
        You can see, correct, get a copy of or delete your data, and object to how we use it. This applies under the Nigeria Data Protection
        Act 2023, the GDPR and similar laws. Most of this you can do in the app; for the rest, email us. You can also complain to your data
        protection authority, such as the Nigeria Data Protection Commission.
      </p>
      <p>
        To delete your account, see <Link to="/delete-account">Delete your account</Link>.
      </p>

      <h2>Children</h2>
      <p>ChatWazobia AI is for people aged 13 and over. If you think a child under 13 has an account, tell us and we’ll delete it.</p>

      <h2>This website</h2>
      <p>
        The site sets no cookies and uses no analytics. See the <Link to="/cookies">Cookie Policy</Link>.
      </p>

      <h2>Changes</h2>
      <p>If this policy changes, we’ll update the date above and, for big changes, tell you in the app.</p>
    </>
  );
}
