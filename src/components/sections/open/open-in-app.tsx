import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';

import { StoreButtons } from '@/components/blocks/store-buttons';
import { buttonVariants } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { SITE } from '@/config/site';
import { TYPE } from '@/lib/styles';

/** chatwazobia://<path> for a shared link such as /chat/<id> or /open/<any app path>. */
export function appLinkFor(pathname: string, search = ''): string {
  const path = pathname
    .replace(/^\/open\/?/, '/')
    .replace(/^\/+/, '')
    .replace(/\/+$/, '');
  const safe = path
    .split('/')
    .filter(Boolean)
    .map((part) => encodeURIComponent(decodeURIComponent(part)))
    .join('/');
  return `${SITE.scheme}://${safe}${search}`;
}

/**
 * Where shared links land. On a phone it tries to open the same screen in the app,
 * and otherwise offers the stores.
 */
export function OpenInApp() {
  const { pathname, search } = useLocation();
  const link = appLinkFor(pathname, search);
  const [tried, setTried] = useState(false);

  useEffect(() => {
    const phone = /android|iphone|ipad|ipod/i.test(navigator.userAgent);
    if (!phone) return undefined;
    // Leave the page as it is if the app isn't installed; the buttons below still work.
    const timer = window.setTimeout(() => setTried(true), 1500);
    window.location.href = link;
    return () => window.clearTimeout(timer);
  }, [link]);

  return (
    <Container size="narrow" className="flex min-h-[60vh] flex-col items-center justify-center gap-2 py-20 text-center">
      <img src="/images/logo.png" alt="" width={72} height={72} className="mb-4" />
      <h1 className={TYPE.h1}>Open in {SITE.name}</h1>
      <p className={TYPE.lead}>{tried ? 'Don’t have the app yet? It’s coming soon.' : 'This link opens in the app.'}</p>
      <a className={buttonVariants({ className: 'mt-4' })} href={link}>
        Open the app
      </a>
      <StoreButtons align="center" />
    </Container>
  );
}
