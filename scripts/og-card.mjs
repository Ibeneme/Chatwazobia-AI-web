// Draws a 1200×630 share card (Open Graph / Twitter / WhatsApp preview) in the site's own style:
// black, faint grid and glow, the logo, an eyebrow, a big Lufga heading and a short line under it.
import './fontconfig.mjs';
import sharp from 'sharp';
import { join } from 'node:path';

const W = 1200;
const H = 630;
const PAD = 80;

const escape = (value = '') => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** One block of Lufga text, wrapped to `width`. Returns null for empty text. */
async function text(root, { value, weight, size, color, width, spacing = 0 }) {
  if (!value) return null;
  const { data, info } = await sharp({
    text: {
      text: `<span foreground="${color}">${escape(value)}</span>`,
      font: `Lufga ${weight} ${size}`,
      fontfile: join(root, 'public/fonts', `Lufga${weight}.ttf`),
      width,
      wrap: 'word',
      rgba: true,
      spacing,
    },
  })
    .png()
    .toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height };
}

const backdrop = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="glow" cx="85%" cy="0%" r="70%">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.14"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="green" cx="10%" cy="110%" r="45%">
      <stop offset="0" stop-color="#4ade80" stop-opacity="0.10"/>
      <stop offset="1" stop-color="#4ade80" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="#ffffff" stroke-opacity="0.045"/>
    </pattern>
    <radialGradient id="fade" cx="70%" cy="35%" r="75%">
      <stop offset="0" stop-color="#fff" stop-opacity="1"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </radialGradient>
    <mask id="gridMask"><rect width="${W}" height="${H}" fill="url(#fade)"/></mask>
  </defs>
  <rect width="${W}" height="${H}" fill="#0A0A0A"/>
  <rect width="${W}" height="${H}" fill="url(#grid)" mask="url(#gridMask)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <rect width="${W}" height="${H}" fill="url(#green)"/>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" fill="none" stroke="#ffffff" stroke-opacity="0.08"/>
</svg>`);

const pill = (width) =>
  Buffer.from(`<svg width="${width}" height="44" xmlns="http://www.w3.org/2000/svg">
  <rect x="0.5" y="0.5" width="${width - 1}" height="43" rx="22" fill="#ffffff" fill-opacity="0.06" stroke="#ffffff" stroke-opacity="0.18"/>
  <circle cx="22" cy="22" r="5" fill="#4ade80"/>
</svg>`);

/**
 * @param {string} root  project root (for fonts and the logo)
 * @param {{ eyebrow?: string, heading: string, subheading?: string, domain: string, siteName: string }} card
 * @returns {Promise<Buffer>} PNG
 */
export async function renderCard(root, { eyebrow, heading, subheading, domain, siteName }) {
  const logo = await sharp(join(root, 'public/images/logo.png'))
    .resize(56, 56, { fit: 'contain', background: '#00000000' })
    .png()
    .toBuffer();
  const brand = await text(root, { value: siteName, weight: 'SemiBold', size: 30, color: '#ffffff', width: 600 });
  const eyebrowImg = await text(root, {
    value: eyebrow?.toUpperCase(),
    weight: 'Medium',
    size: 20,
    color: '#a3a3a3',
    width: W - PAD * 2,
    spacing: 0,
  });
  const headingSize = heading.length > 44 ? 64 : 76;
  const headingImg = await text(root, { value: heading, weight: 'SemiBold', size: headingSize, color: '#ffffff', width: W - PAD * 2 - 40 });
  const subImg = await text(root, { value: subheading, weight: 'Regular', size: 28, color: '#a3a3a3', width: W - PAD * 2 - 120 });
  const domainImg = await text(root, { value: domain, weight: 'Medium', size: 22, color: '#d4d4d4', width: 600 });
  const pillText = await text(root, { value: 'Coming soon to iPhone & Android', weight: 'Medium', size: 19, color: '#d4d4d4', width: 600 });

  const layers = [
    { input: backdrop, left: 0, top: 0 },
    { input: logo, left: PAD, top: PAD - 8 },
  ];
  if (brand) layers.push({ input: brand.data, left: PAD + 72, top: PAD - 8 + Math.round((56 - brand.height) / 2) });

  // Stack eyebrow, heading and subheading from just above the vertical centre.
  const blocks = [
    eyebrowImg && { img: eyebrowImg, gap: 22 },
    headingImg && { img: headingImg, gap: 34 },
    subImg && { img: subImg, gap: 0 },
  ].filter(Boolean);
  const total = blocks.reduce((sum, block) => sum + block.img.height + block.gap, 0);
  let top = Math.max(PAD + 90, Math.round(H / 2 - total / 2 + 10));
  for (const block of blocks) {
    layers.push({ input: block.img.data, left: PAD, top });
    top += block.img.height + block.gap;
  }

  const footerY = H - PAD + 6;
  if (domainImg) layers.push({ input: domainImg.data, left: PAD, top: footerY - Math.round(domainImg.height / 2) });
  if (pillText) {
    const pillWidth = pillText.width + 58;
    const left = W - PAD - pillWidth;
    layers.push({ input: pill(pillWidth), left, top: footerY - 22 });
    layers.push({ input: pillText.data, left: left + 40, top: footerY - Math.round(pillText.height / 2) });
  }

  return sharp({ create: { width: W, height: H, channels: 4, background: '#0A0A0A' } })
    .composite(layers)
    .png({ compressionLevel: 9 })
    .toBuffer();
}
