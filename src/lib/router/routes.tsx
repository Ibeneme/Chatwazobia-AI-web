import type { ComponentType, ReactNode } from 'react';
import { matchRoutes } from 'react-router';

import { normalizePath, resolveMetadata, type Metadata, type ResolvedMetadata } from '@/lib/seo/metadata';

/**
 * Next.js-style file routing for Vite, built from src/app at build time.
 *
 *   src/app/page.tsx                       →  /
 *   src/app/features/page.tsx              →  /features
 *   src/app/languages/[slug]/page.tsx      →  /languages/:slug
 *   src/app/games/[...path]/page.tsx       →  /games/*   (catch-all)
 *   src/app/open/[[...path]]/page.tsx      →  /open and /open/*   (optional catch-all)
 *   src/app/(legal)/privacy/page.tsx       →  /privacy   ("(group)" folders don't appear in the URL)
 *   src/app/(legal)/layout.tsx             →  wraps every page in that folder
 *   src/app/layout.tsx                     →  wraps every page, including not-found
 *   src/app/not-found.tsx                  →  anything else
 *
 * A page module exports its component as default, plus optionally:
 *   metadata               static <head> info
 *   generateMetadata       (params) => Metadata, or null for "no such page"
 *   generateStaticParams   () => params[]: which dynamic pages to prerender
 *   prerender              false to skip prerendering this route
 */

export type Params = Record<string, string>;

export interface PageModule {
  default: ComponentType;
  metadata?: Metadata;
  generateMetadata?: (params: Params) => Metadata | null;
  generateStaticParams?: () => Params[];
  prerender?: boolean;
}

export interface LayoutModule {
  default: ComponentType<{ children: ReactNode }>;
}

type Segment = { kind: 'static'; value: string } | { kind: 'param'; name: string } | { kind: 'catchAll'; name: string };

export interface AppRoute {
  file: string;
  /** react-router path pattern. */
  path: string;
  segments: Segment[];
  page: PageModule;
  /** Layouts between the root layout and the page, outermost first. */
  layouts: LayoutModule['default'][];
}

// Eager so prerendered HTML hydrates without waiting for chunks. The site is small.
const pageFiles = import.meta.glob<PageModule>('/src/app/**/page.tsx', { eager: true });
const layoutFiles = import.meta.glob<LayoutModule>('/src/app/**/layout.tsx', { eager: true });
const notFoundFiles = import.meta.glob<PageModule>('/src/app/not-found.tsx', { eager: true });

const isGroup = (part: string) => /^\(.+\)$/.test(part);

function parseSegment(part: string): Segment {
  const optionalCatchAll = /^\[\[\.\.\.(\w+)\]\]$/.exec(part);
  if (optionalCatchAll) return { kind: 'catchAll', name: optionalCatchAll[1]! };
  const catchAll = /^\[\.\.\.(\w+)\]$/.exec(part);
  if (catchAll) return { kind: 'catchAll', name: catchAll[1]! };
  const param = /^\[(\w+)\]$/.exec(part);
  if (param) return { kind: 'param', name: param[1]! };
  return { kind: 'static', value: part };
}

function buildRoute(file: string, page: PageModule): AppRoute {
  const parts = file
    .replace(/^\/src\/app/, '')
    .replace(/\/page\.tsx$/, '')
    .split('/')
    .filter(Boolean);
  const segments = parts.filter((part) => !isGroup(part)).map(parseSegment);
  const path =
    '/' +
    segments.map((segment) => (segment.kind === 'static' ? segment.value : segment.kind === 'param' ? `:${segment.name}` : '*')).join('/');

  const layouts: LayoutModule['default'][] = [];
  let dir = '/src/app';
  for (const part of parts) {
    dir += `/${part}`;
    const layout = layoutFiles[`${dir}/layout.tsx`];
    if (layout) layouts.push(layout.default);
  }
  return { file, path, segments, page, layouts };
}

export const ROUTES: AppRoute[] = Object.entries(pageFiles).map(([file, page]) => buildRoute(file, page));

export const RootLayout: LayoutModule['default'] =
  layoutFiles['/src/app/layout.tsx']?.default ?? (({ children }: { children: ReactNode }) => <>{children}</>);

export const NotFoundPage: PageModule = notFoundFiles['/src/app/not-found.tsx'] ?? {
  default: () => <h1>Page not found</h1>,
  metadata: { title: 'Page not found', description: 'This page does not exist.', noindex: true },
};

/** react-router's params use "*" for a splat; give it the name from the file instead. */
function namedParams(route: AppRoute, params: Record<string, string | undefined>): Params {
  const out: Params = {};
  for (const segment of route.segments) {
    if (segment.kind === 'param') out[segment.name] = params[segment.name] ?? '';
    if (segment.kind === 'catchAll') out[segment.name] = params['*'] ?? '';
  }
  return out;
}

export function matchRoute(pathname: string): { route: AppRoute; params: Params } | null {
  const matches = matchRoutes(
    ROUTES.map((route) => ({ path: route.path, route })),
    normalizePath(pathname),
  );
  const match = matches?.[matches.length - 1];
  if (!match) return null;
  const { route } = match.route as { route: AppRoute };
  return { route, params: namedParams(route, match.params) };
}

const NOT_FOUND_META: Metadata = { title: 'Page not found', description: 'This page does not exist.', noindex: true };

/** The resolved <head> info for any URL, including dynamic routes and not-found. */
export function metadataFor(pathname: string): ResolvedMetadata {
  const match = matchRoute(pathname);
  if (match) {
    const { page } = match.route;
    const meta = page.generateMetadata ? page.generateMetadata(match.params) : page.metadata;
    if (meta) return resolveMetadata(meta, pathname);
  }
  return resolveMetadata(NotFoundPage.metadata ?? NOT_FOUND_META, pathname);
}

/** Every URL to write as a static page at build time. */
export function prerenderPaths(): string[] {
  const paths = new Set<string>();
  for (const route of ROUTES) {
    if (route.page.prerender === false) continue;
    const dynamic = route.segments.some((segment) => segment.kind !== 'static');
    if (!dynamic) {
      paths.add(route.path);
      continue;
    }
    for (const params of route.page.generateStaticParams?.() ?? []) {
      const path = route.segments
        .map((segment) => (segment.kind === 'static' ? segment.value : (params[segment.name] ?? '')))
        .filter(Boolean)
        .join('/');
      paths.add(`/${path}`);
    }
  }
  return [...paths].sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)));
}
