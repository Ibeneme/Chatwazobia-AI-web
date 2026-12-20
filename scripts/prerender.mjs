// Writes a ready-made HTML page for every route (with its own title, description, canonical,
// Open Graph, Twitter and JSON-LD tags), a share card per page, the sitemap, robots.txt and the
// app-link files. Runs after `vite build` and `vite build --ssr`.
import { access, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { renderCard } from './og-card.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const { render, prerenderPaths, SITE } = await import(pathToFileURL(join(root, 'dist-server', 'entry-server.js')).href);
const template = await readFile(join(dist, 'index.html'), 'utf8');
const exists = (file) =>
  access(file).then(
    () => true,
    () => false,
  );

const page = (url, builtFor = url) => {
  const { html, head, meta } = render(url);
  const doc = template
    .replace('<!--app-head-->', head)
    .replace('<div id="root">', `<div id="root" data-path="${builtFor}">`)
    .replace('<!--app-html-->', html);
  return { doc, meta };
};

// 1. Pages + share cards
const paths = prerenderPaths();
const indexed = [];
const cards = new Set();
const domain = new URL(SITE.url).host.replace(/^www\./, '');
let cardsFailed = false;

for (const path of paths) {
  const { doc, meta } = page(path);
  const file = path === '/' ? join(dist, 'index.html') : join(dist, path, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, doc);

  if (!meta.noindex && !meta.canonical) indexed.push({ path, priority: meta.priority ?? 0.8 });

  // A card for every page that uses the default /og/<key>.png image.
  if (!meta.image && !cards.has(meta.cardKey) && !cardsFailed) {
    cards.add(meta.cardKey);
    const out = join(dist, 'og', `${meta.cardKey}.png`);
    try {
      const png = await renderCard(root, {
        eyebrow: meta.card?.eyebrow,
        heading: meta.card?.heading ?? meta.title,
        subheading: meta.card?.subheading ?? meta.description,
        domain,
        siteName: SITE.name,
      });
      await mkdir(dirname(out), { recursive: true });
      await writeFile(out, png);
    } catch (error) {
      cardsFailed = true;
      console.warn(`Share cards skipped (${error.message}). Pages will point at ${SITE.ogImage} instead.`);
    }
  }
}

// If cards couldn't be drawn (e.g. sharp missing), copy the default image so no og:image 404s.
if (cardsFailed) {
  const fallback = await readFile(join(dist, SITE.ogImage.replace(/^\//, '')));
  await mkdir(join(dist, 'og'), { recursive: true });
  for (const path of paths) {
    const { meta } = page(path);
    const out = join(dist, 'og', `${meta.cardKey}.png`);
    if (!meta.image && !(await exists(out))) await writeFile(out, fallback);
  }
}

// 2. Not found. Static hosts serve this for unknown paths; shared /chat/<id> links re-render on the client.
await writeFile(join(dist, '404.html'), page('/__not-found').doc);

// 3. Sitemap and robots.txt
const today = new Date().toISOString().slice(0, 10);
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexed
  .map(
    ({ path, priority }) =>
      `  <url><loc>${SITE.url}${path === '/' ? '/' : path}</loc><lastmod>${today}</lastmod><priority>${priority.toFixed(1)}</priority></url>`,
  )
  .join('\n')}
</urlset>
`,
);
await writeFile(
  join(dist, 'robots.txt'),
  `User-agent: *
Allow: /
Disallow: /open
Disallow: /chat/
Disallow: /user/

Sitemap: ${SITE.url}/sitemap.xml
`,
);

// 4. App links. https://<site>/chat/<id> and friends open straight in the app once these files are served
// and the app build lists the domain. They need the Apple Team ID and the Android signing certificate,
// so they are written only when those are given; without them, links fall back to the /open page.
const wellKnown = join(dist, '.well-known');
await rm(wellKnown, { recursive: true, force: true });
const teamId = process.env.APPLE_TEAM_ID?.trim();
// The signing key's public fingerprint of the APKs built from the app repo; a Play Store build adds its own.
const APK_FINGERPRINT = 'FA:C6:17:45:DC:09:03:78:6F:B9:ED:E6:2A:96:2B:39:9F:73:48:F0:BB:6F:89:9B:83:32:66:75:91:03:3B:9C';
const fingerprints = (process.env.ANDROID_SHA256_CERT_FINGERPRINTS || APK_FINGERPRINT)
  .split(',')
  .map((value) => value.trim())
  .filter(Boolean);
const appPaths = ['/chat/*', '/user/*', '/games/*', '/open/*', '/p/*'];
if (teamId) {
  await mkdir(wellKnown, { recursive: true });
  await writeFile(
    join(wellKnown, 'apple-app-site-association'),
    JSON.stringify(
      { applinks: { details: [{ appIDs: [`${teamId}.${SITE.iosBundleId}`], components: appPaths.map((path) => ({ '/': path })) }] } },
      null,
      2,
    ),
  );
}
if (fingerprints.length) {
  await mkdir(wellKnown, { recursive: true });
  await writeFile(
    join(wellKnown, 'assetlinks.json'),
    JSON.stringify(
      [
        {
          relation: ['delegate_permission/common.handle_all_urls'],
          target: { namespace: 'android_app', package_name: SITE.androidPackage, sha256_cert_fingerprints: fingerprints },
        },
      ],
      null,
      2,
    ),
  );
}

await rm(join(root, 'dist-server'), { recursive: true, force: true });
if (!process.env.VITE_SITE_URL) {
  console.log(`Note: VITE_SITE_URL isn't set, so links and share images point at ${SITE.url}. Set it once the site has an address.`);
}
console.log(
  `Prerendered ${paths.length} pages and ${cardsFailed ? 0 : cards.size} share cards for ${SITE.url}.` +
    `${teamId ? ' iOS app links on.' : ''}${fingerprints.length ? ' Android app links on.' : ''}`,
);
