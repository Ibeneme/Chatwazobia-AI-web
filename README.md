# ChatWazobia AI — website

Marketing site for ChatWazobia AI. Vite + React 19, Tailwind CSS v4, Framer Motion, react-router.
Every page is prerendered to static HTML with its own title, description, canonical link, Open Graph /
Twitter tags, JSON-LD and a generated share image.

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # typecheck → client build → SSR build → prerender into dist/
npm run preview      # serve dist/
npm run format       # Prettier (also sorts Tailwind classes)
npm run images       # rebuild logo, icons and the default share card from art/logo.png
```

Copy `.env.example` to `.env` and set `VITE_SITE_URL` (used for canonical links, the sitemap and share cards).

## Folder layout

```
src/
  app/                         Routes, Next.js-style (file = URL)
    layout.tsx                 Root layout: header, footer, skip link, scroll bar
    page.tsx                   /
    not-found.tsx              Anything unknown
    features/page.tsx          /features
    games/page.tsx             /games
    games/[...path]/page.tsx   /games/*  shared game links → "open in app"
    languages/page.tsx         /languages
    languages/[slug]/page.tsx  /languages/:slug  (one prerendered page per language)
    about/ faq/ download/
    (legal)/layout.tsx         Shared frame for the legal pages ("(group)" isn't in the URL)
    (legal)/privacy/page.tsx   /privacy  … terms, cookies, community-guidelines, delete-account
    open/[[...path]]/page.tsx  /open and /open/*
    chat/[id]/ user/[id]/      Shared app links → "open in app"
    privacy-policy/page.tsx    Old URL, canonical → /privacy

  components/
    ui/          Atoms: buttonVariants, chipVariants, Kicker, LiveDot, Container, Section, Reveal,
                 SplitWords, CountUp, AnimatedNumber, Tilt, Waveform, InlineLink, BrandMark, ScrollProgress
    blocks/      Molecules: SectionHead, PageHead, FaqList, FeatureTabs, LanguageMarquee,
                 LivePairTicker, StoreButtons, Waitlist, LegalHeader
    showcases/   Self-playing device demos: live chat phone, live call panel,
                 cowrie-match/ (engine, board, HUD, phone, preview), Ayo, pattern puzzle
    sections/    Organisms — one per page band, grouped by page (home/, games/, languages/ …)
    layout/      SiteHeader, DesktopNav, MobileMenu, MenuToggle, SiteFooter

  config/site.ts     Name, URL, email, store links, theme colour — one place
  data/              Content: languages, faqs, features, games, navigation
  lib/
    router/          File router (routes.tsx) and <AppRouter/> (renders routes, syncs <head>)
    seo/             Metadata type, head tags, JSON-LD builders
    hooks/           useLoop (cancellable animation scripts), useLive (on-screen + motion prefs)
    motion.ts        Easing, springs and shared variants
    styles.ts        Repeated Tailwind class strings (type scale, layouts, spotlight, backdrops)
    cn.ts, pointer.ts
  styles/globals.css Tailwind import, fonts, theme tokens, keyframes, base styles

scripts/
  prerender.mjs  Writes dist/<path>/index.html for every route, /og/<page>.png share cards,
                 sitemap.xml, robots.txt, 404.html and the app-link files
  og-card.mjs    Draws a 1200×630 share card in Lufga
  images.mjs     Logo, favicon, app icons and the default share card
```

Rule of thumb: **pages compose sections, sections compose blocks, blocks compose ui.**
Nothing in `ui/` knows about pages or data.

## Adding a page

Create `src/app/<path>/page.tsx`:

```tsx
import type { Metadata } from '@/lib/seo/metadata';

export const metadata: Metadata = {
  title: 'Pricing', // → "Pricing | ChatWazobia AI"
  description: 'What it costs.',
  card: { eyebrow: 'Pricing', heading: 'Free to chat. Free to call.' }, // share image text
};

export default function PricingPage() {
  return <>{/* sections */}</>;
}
```

That's it: the route, prerendered HTML, head tags, breadcrumbs, sitemap entry and share image all
come from this file. For dynamic routes export `generateStaticParams()` and `generateMetadata(params)`
(see `languages/[slug]/page.tsx`). `export const prerender = false` skips prerendering.

Metadata options: `absoluteTitle`, `keywords`, `type: 'article'` + `modifiedTime`, `image` (custom
share image), `canonical`, `noindex`, `breadcrumbs`, `jsonLd`, `priority` (sitemap).

## Hosting

Deploy `dist/` to any static host. Unknown paths should serve `404.html` (shared `/chat/<id>`
links then open the "open in app" page in the browser). For iOS/Android app links set
`APPLE_TEAM_ID` and `ANDROID_SHA256_CERT_FINGERPRINTS` at build time.
