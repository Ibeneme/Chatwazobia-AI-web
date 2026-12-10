import { ProProfileCard } from '@/components/sections/open/pro-profile-card';
import { SITE } from '@/config/site';
import type { Metadata } from '@/lib/seo/metadata';

/** Professional profiles shared by NFC or link: /p/<username>. Loaded live, never prerendered. */
export const prerender = false;

export const metadata: Metadata = {
  title: `Profile on ${SITE.name}`,
  absoluteTitle: true,
  description: `A professional profile shared from ${SITE.name}.`,
  noindex: true,
  image: SITE.ogImage,
};

export default ProProfileCard;
