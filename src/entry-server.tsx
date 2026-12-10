import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';

import { SITE } from '@/config/site';
import { AppRouter } from '@/lib/router/app-router';
import { metadataFor, prerenderPaths } from '@/lib/router/routes';
import { headTags } from '@/lib/seo/metadata';

/** Renders one page to HTML for scripts/prerender.mjs. */
export function render(url: string) {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppRouter />
      </StaticRouter>
    </StrictMode>,
  );
  const meta = metadataFor(url);
  return { html, head: headTags(meta), meta };
}

export { metadataFor, prerenderPaths, SITE };
