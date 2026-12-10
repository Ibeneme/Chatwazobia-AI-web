import { useEffect, useRef, type ReactNode } from 'react';
import { Route, Routes, useLocation } from 'react-router';

import { headTags } from '@/lib/seo/metadata';

import { metadataFor, NotFoundPage, RootLayout, ROUTES, type AppRoute } from './routes';

/** Wraps a page in its nested layouts, outermost first. */
function withLayouts(route: AppRoute): ReactNode {
  const Page = route.page.default;
  return route.layouts.reduceRight<ReactNode>((child, Layout) => <Layout>{child}</Layout>, <Page />);
}

/**
 * Keeps <title>, meta, canonical, Open Graph and JSON-LD in step when moving between pages
 * (prerendered pages already arrive with them), and scrolls to the top or to #hash.
 */
function HeadSync() {
  const { pathname, hash } = useLocation();
  const firstRender = useRef(true);

  useEffect(() => {
    const meta = metadataFor(pathname);
    document.title = meta.fullTitle;
    document.head.querySelectorAll('[data-seo]').forEach((node) => node.remove());
    const holder = document.createElement('template');
    holder.innerHTML = headTags(meta).replace(/<title>.*?<\/title>/, '');
    document.head.append(holder.content);
  }, [pathname]);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

/** Every page from src/app, inside the root layout. */
export function AppRouter() {
  const NotFound = NotFoundPage.default;
  return (
    <RootLayout>
      <HeadSync />
      <Routes>
        {ROUTES.map((route) => (
          <Route key={route.file} path={route.path} element={withLayouts(route)} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </RootLayout>
  );
}
