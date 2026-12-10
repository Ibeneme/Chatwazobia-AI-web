// sharp draws the share-card text with Pango, which looks for a Fontconfig file. macOS (and some CI
// images) don't have one, which prints "Fontconfig error: Cannot load default config file". The cards
// load Lufga from public/fonts directly, so all we need is a small valid config. Import this before sharp.
import { mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

if (!process.env.FONTCONFIG_FILE) {
  const fonts = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'fonts');
  const dir = join(tmpdir(), 'chatwazobia-fontconfig');
  const file = join(dir, 'fonts.conf');
  mkdirSync(join(dir, 'cache'), { recursive: true });
  writeFileSync(
    file,
    `<?xml version="1.0"?>
<!DOCTYPE fontconfig SYSTEM "fonts.dtd">
<fontconfig>
  <dir>${fonts}</dir>
  <dir>/System/Library/Fonts</dir>
  <dir>/Library/Fonts</dir>
  <dir>/usr/share/fonts</dir>
  <cachedir>${join(dir, 'cache')}</cachedir>
</fontconfig>
`,
  );
  process.env.FONTCONFIG_FILE = file;
}
