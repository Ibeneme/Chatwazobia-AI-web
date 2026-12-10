import { SITE } from '@/config/site';

export interface NavLinkItem {
  label: string;
  /** In-app route. */
  to?: string;
  /** External or mailto link. */
  href?: string;
}

/** Centre links in the desktop header. */
export const MAIN_NAV: NavLinkItem[] = [
  { label: 'Features', to: '/features' },
  { label: 'Languages', to: '/languages' },
  { label: 'Games', to: '/games' },
  { label: 'FAQ', to: '/faq' },
];

/** Full-screen mobile menu. */
export const MOBILE_NAV: NavLinkItem[] = [
  { label: 'Features', to: '/features' },
  { label: 'Languages', to: '/languages' },
  { label: 'Games', to: '/games' },
  { label: 'FAQ', to: '/faq' },
  { label: 'About', to: '/about' },
];

export const FOOTER_NAV: { title: string; links: NavLinkItem[] }[] = [
  {
    title: 'Product',
    links: [
      { label: 'Features', to: '/features' },
      { label: 'Games', to: '/games' },
      { label: 'Languages', to: '/languages' },
      { label: 'Download', to: '/download' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', to: '/about' },
      { label: 'FAQ', to: '/faq' },
      { label: 'Contact', href: `mailto:${SITE.email}` },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', to: '/privacy' },
      { label: 'Terms', to: '/terms' },
      { label: 'Cookies', to: '/cookies' },
      { label: 'Guidelines', to: '/community-guidelines' },
      { label: 'Delete account', to: '/delete-account' },
    ],
  },
];
