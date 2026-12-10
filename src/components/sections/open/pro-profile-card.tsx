import { useEffect, useState } from 'react';
import { useParams } from 'react-router';

import { StoreButtons } from '@/components/blocks/store-buttons';
import { buttonVariants } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { SITE } from '@/config/site';
import { TYPE } from '@/lib/styles';

interface PublicProfile {
  userId: string;
  name: string;
  handle: string | null;
  profilePictureUrl: string | null;
  title: string;
  bio: string;
  website: string | null;
  socials: { label: string; url: string }[];
  phone: string | null;
  email: string | null;
  fields: { label: string; value: string }[];
}

/** Only real web links become clickable; anything else is shown as text. */
const webLink = (url: string) => (/^https?:\/\//i.test(url) ? url : null);

/**
 * A professional profile, opened from an NFC tap or a shared link: /p/<username>.
 * Everyone can read it here; people with the app can open it there.
 */
export function ProProfileCard() {
  const { key = '' } = useParams<{ key: string }>();
  const [profile, setProfile] = useState<PublicProfile | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'missing'>(SITE.apiUrl ? 'loading' : 'missing');

  useEffect(() => {
    if (!SITE.apiUrl || !key) return;
    const controller = new AbortController();
    fetch(`${SITE.apiUrl}/api/public/profiles/${encodeURIComponent(key)}`, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
      .then((body: { data?: { profile?: PublicProfile } }) => {
        if (!body.data?.profile) throw new Error('missing');
        setProfile(body.data.profile);
        setState('ready');
      })
      .catch((error: unknown) => {
        if ((error as Error).name !== 'AbortError') setState('missing');
      });
    return () => controller.abort();
  }, [key]);

  const appLink = `${SITE.scheme}://pro-profile/${encodeURIComponent(profile?.userId ?? key)}`;

  if (state !== 'ready' || !profile) {
    return (
      <Container size="narrow" className="flex min-h-[60vh] flex-col items-center justify-center gap-2 py-20 text-center">
        <img src="/images/logo.png" alt="" width={72} height={72} className="mb-4" />
        <h1 className={TYPE.h1}>{state === 'loading' ? 'Loading profile…' : 'Profile not available'}</h1>
        {state === 'missing' ? <p className={TYPE.lead}>This profile may have been removed. Open it in the app to try again.</p> : null}
        <a className={buttonVariants({ className: 'mt-4' })} href={appLink}>
          Open in the app
        </a>
        <StoreButtons align="center" />
      </Container>
    );
  }

  const rows: { label: string; value: string; href: string | null }[] = [
    ...(profile.website ? [{ label: 'Website', value: profile.website.replace(/^https?:\/\//, ''), href: webLink(profile.website) }] : []),
    ...(profile.email ? [{ label: 'Email', value: profile.email, href: `mailto:${profile.email}` }] : []),
    ...(profile.phone ? [{ label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` }] : []),
    ...profile.socials.map((link) => ({ label: link.label, value: link.url.replace(/^https?:\/\//, ''), href: webLink(link.url) })),
    ...profile.fields.map((field) => ({ label: field.label, value: field.value, href: null })),
  ];

  return (
    <Container size="narrow" className="flex flex-col items-center gap-3 py-16 text-center">
      {profile.profilePictureUrl ? (
        <img src={profile.profilePictureUrl} alt="" width={112} height={112} className="h-28 w-28 rounded-full object-cover" />
      ) : (
        <div className="flex h-28 w-28 items-center justify-center rounded-full bg-neutral-800 text-4xl font-bold" aria-hidden>
          {profile.name.slice(0, 1).toUpperCase()}
        </div>
      )}
      <h1 className={TYPE.h1}>{profile.name}</h1>
      {profile.handle ? <p className="text-neutral-400">@{profile.handle}</p> : null}
      <p className="text-lg font-medium">{profile.title}</p>
      {profile.bio ? <p className={TYPE.lead}>{profile.bio}</p> : null}

      {rows.length > 0 ? (
        <dl className="mt-6 w-full divide-y divide-neutral-800 rounded-2xl bg-neutral-900 text-left">
          {rows.map((row, index) => (
            <div key={index} className="px-5 py-3">
              <dt className="text-xs text-neutral-400">{row.label}</dt>
              <dd className="break-words font-medium">
                {row.href ? (
                  <a href={row.href} rel="noopener noreferrer nofollow" target={row.href.startsWith('http') ? '_blank' : undefined} className="underline">
                    {row.value}
                  </a>
                ) : (
                  row.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}

      <a className={buttonVariants({ className: 'mt-6' })} href={appLink}>
        Open in {SITE.shortName}
      </a>
      <StoreButtons align="center" />
    </Container>
  );
}
