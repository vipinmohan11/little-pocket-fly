import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outWww = path.join(root, 'android', 'app', 'src', 'main', 'assets', 'www');
const outDrawable = path.join(root, 'android', 'app', 'src', 'main', 'res', 'drawable-nodpi');

fs.rmSync(outWww, { recursive: true, force: true });
fs.mkdirSync(outWww, { recursive: true });
fs.mkdirSync(outDrawable, { recursive: true });

for (const file of ['index.html', 'manifest.webmanifest', 'version.json', 'schneekugel.js']) {
  const src = path.join(root, file);
  if (fs.existsSync(src)) fs.copyFileSync(src, path.join(outWww, file));
}

for (const dir of ['assets', 'fonts', 'icons', 'spiele']) {
  const src = path.join(root, dir);
  if (fs.existsSync(src)) fs.cpSync(src, path.join(outWww, dir), { recursive: true });
}

const iconSrc = path.join(root, 'icons', 'icon-512.png');
if (fs.existsSync(iconSrc)) {
  fs.copyFileSync(iconSrc, path.join(outDrawable, 'ic_launcher.png'));
}

console.log(`Synced offline bundle to ${path.relative(root, outWww)}`);
