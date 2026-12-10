// Builds the logo, favicon, app icons and the default share card in public/ from art/logo.png.
// Run with `npm run images` after changing the logo. Per-page share cards are made at build time.
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

import { renderCard } from './og-card.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'public');
await mkdir(join(out, 'images'), { recursive: true });

// The logo, lifted to white, as the favicon and app icons on black.
const logo = () => sharp(join(root, 'art/logo.png')).grayscale().linear(1.6, 40);
await logo().resize(256).png().toFile(join(out, 'images/logo.png'));
for (const [size, name] of [
  [48, 'favicon.png'],
  [180, 'apple-touch-icon.png'],
  [192, 'icon-192.png'],
  [512, 'icon-512.png'],
]) {
  const inner = Math.round(size * 0.68);
  const mark = await logo().resize(inner, inner, { fit: 'contain', background: '#00000000' }).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: '#000000' } })
    .composite([{ input: mark, gravity: 'center' }])
    .png()
    .toFile(join(out, name));
}

// Default share card, used where a page has no card of its own.
await writeFile(
  join(out, 'og-image.png'),
  await renderCard(root, {
    eyebrow: 'Chat · Calls · Captions',
    heading: 'Talk to anyone.\nIn any language.',
    subheading: 'Live translation for chats, voice notes and calls in 60 languages, from Yoruba to Zulu.',
    domain: 'chatwazobiaai.com',
    siteName: 'ChatWazobia AI',
  }),
);
console.log('images ready');
