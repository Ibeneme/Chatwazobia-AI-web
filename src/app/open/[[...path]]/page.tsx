import { OpenInApp } from '@/components/sections/open/open-in-app';
import { SITE } from '@/config/site';
import type { Params } from '@/lib/router/routes';
import type { Metadata } from '@/lib/seo/metadata';

/** Shared links: /open and /open/<any app path>. Only /open itself is prerendered. */
export function generateStaticParams(): Params[] {
  return [{ path: '' }];
}

export const metadata: Metadata = {
  title: `Open in ${SITE.name}`,
  absoluteTitle: true,
  description: `Open this link in the ${SITE.name} app.`,
  noindex: true,
  image: SITE.ogImage,
};

export default OpenInApp;
