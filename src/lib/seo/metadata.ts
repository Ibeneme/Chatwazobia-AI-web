import { SITE } from '@/config/site';

import { breadcrumbsLd } from './json-ld';

/**
 * What a page says about itself, Next.js style. Export it from a page as `metadata`,
 * or return it from `generateMetadata(params)` for dynamic routes.
 */
export interface Metadata {
  /** Page title. " | ChatWazobia AI" is added unless `absoluteTitle` is set. */
  title: string;
  absoluteTitle?: boolean;
  description: string;
  keywords?: string[];
  type?: 'website' | 'article';
  /** For articles: ISO date of the last change. */
  modifiedTime?: string;
  /** Share image path. Defaults to this page's generated card in /og/. */
  image?: string;
  imageAlt?: string;
  /** Text for the generated share card. Defaults to the title and description. */
  card?: { heading?: string; subheading?: string; eyebrow?: string };
  /** Canonical path, when this page duplicates another one. */
  canonical?: string;
  noindex?: boolean;
  /** Trail after "Home". Defaults to [[title, path]]; pass [] for none. */
  breadcrumbs?: [name: string, path: string][];
  jsonLd?: object[];
  /** Sitemap priority, 0–1. */
  priority?: number;
}

export interface ResolvedMetadata extends Metadata {
  path: string;
  fullTitle: string;
  url: string;
  imageUrl: string;
  cardKey: string;
  structuredData: object[];
}

export const normalizePath = (pathname: string) => pathname.replace(/\/+$/, '') || '/';

/** File name of a page's generated share card: "/" → "home", "/languages/yoruba" → "languages-yoruba". */
export const cardKeyFor = (path: string) =>
  path === '/'
    ? 'home'
    : path
        .slice(1)
        .replace(/[^a-z0-9]+/gi, '-')
        .toLowerCase();

const abs = (path: string) => `${SITE.url}${path === '/' ? '/' : path}`;

export function resolveMetadata(meta: Metadata, pathname: string): ResolvedMetadata {
  const path = normalizePath(pathname);
  const cardKey = cardKeyFor(meta.canonical ?? path);
  const image = meta.image ?? `/og/${cardKey}.png`;
  const crumbs = meta.breadcrumbs ?? (path === '/' ? [] : [[meta.title, path] as [string, string]]);
  const structuredData = [...(crumbs.length && !meta.noindex ? [breadcrumbsLd([['Home', '/'], ...crumbs])] : []), ...(meta.jsonLd ?? [])];

  return {
    ...meta,
    path,
    fullTitle: meta.absoluteTitle ? meta.title : `${meta.title} | ${SITE.name}`,
    url: abs(meta.canonical ?? path),
    imageUrl: image.startsWith('http') ? image : abs(image),
    cardKey,
    structuredData,
  };
}

const escape = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Every tag in <head> that changes per page, as HTML. Each carries data-seo so the client can swap them. */
export function headTags(meta: ResolvedMetadata): string {
  const imageAlt = (meta.imageAlt ?? `${meta.card?.heading ?? meta.title} — ${SITE.name}`).replace(/\s+/g, ' ').replace(/\.\s*—/, ' —');
  const tags = [
    `<title>${escape(meta.fullTitle)}</title>`,
    `<meta name="description" content="${escape(meta.description)}" />`,
    meta.keywords?.length ? `<meta name="keywords" content="${escape(meta.keywords.join(', '))}" />` : '',
    meta.noindex
      ? '<meta name="robots" content="noindex, follow" />'
      : '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />',
    `<link rel="canonical" href="${meta.url}" />`,
    `<meta property="og:site_name" content="${escape(SITE.name)}" />`,
    `<meta property="og:type" content="${meta.type ?? 'website'}" />`,
    `<meta property="og:title" content="${escape(meta.fullTitle)}" />`,
    `<meta property="og:description" content="${escape(meta.description)}" />`,
    `<meta property="og:url" content="${meta.url}" />`,
    `<meta property="og:image" content="${meta.imageUrl}" />`,
    `<meta property="og:image:secure_url" content="${meta.imageUrl}" />`,
    '<meta property="og:image:type" content="image/png" />',
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${escape(imageAlt)}" />`,
    `<meta property="og:locale" content="${SITE.locale}" />`,
    meta.type === 'article' && meta.modifiedTime ? `<meta property="article:modified_time" content="${meta.modifiedTime}" />` : '',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escape(meta.fullTitle)}" />`,
    `<meta name="twitter:description" content="${escape(meta.description)}" />`,
    `<meta name="twitter:image" content="${meta.imageUrl}" />`,
    `<meta name="twitter:image:alt" content="${escape(imageAlt)}" />`,
    ...meta.structuredData.map((data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`),
  ];
  return tags
    .filter(Boolean)
    .map((tag) => (tag.startsWith('<title>') ? tag : tag.replace(/^<(\w+)/, '<$1 data-seo')))
    .join('\n    ');
}
