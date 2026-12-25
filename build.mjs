import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(root, 'src');

const ver = JSON.parse(fs.readFileSync(path.join(root, 'version.json'), 'utf8')).version;
const pack = fs.readFileSync(path.join(src, 'pack.json'), 'utf8');

const FILES = [
  'content.js', 'city_mal.js', 'wissen.js', 'wesen.js', 'core.js',
  'p_home.js', 'p_stadt.js', 'p_plan_b.js', 'p_wie.js', 'p_hgr.js', 'p_auf.js',
  'p_wes.js', 'p_rek.js', 'p_misc.js', 'muya.js', 'rewards.js',
  'p_hub.js', 'p_quiz.js', 'p_geo.js', 'p_dex.js', 'p_catch.js',
  'p_pc.js', 'p_cards.js', 'p_farben_art.js', 'p_farben.js', 'p_heute.js', 'p_kugeln.js', 'p_spiele.js',
];

let js = `var PACK=${pack};\n` + FILES
  .map((f) => `/* --- ${f} --- */\n${fs.readFileSync(path.join(src, f), 'utf8')}\n`)
  .join('');

js = js.replace(/var APP_VERSION='[^']*'/, () => `var APP_VERSION='${ver}'`);

const css = ['style.css', 'field.css', 'plan_b.css', 'spiele.css']
  .map((name) => fs.readFileSync(path.join(src, name), 'utf8'))
  .join('\n');

const html = `<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Kofferforscher</title><meta name="theme-color" content="#13324A"><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icons/icon-192.png"><link rel="apple-touch-icon" href="icons/icon-192.png">
<meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes">
<style>${css}</style></head><body><div id="app"></div><script>${js}</script></body></html>`;

fs.writeFileSync(path.join(root, 'index.html'), html, 'utf8');

const swPath = path.join(root, 'sw.js');
const sw = fs.readFileSync(swPath, 'utf8')
  .replace(/const VERSION='[^']*'/, () => `const VERSION='${ver}'`);
fs.writeFileSync(swPath, sw, 'utf8');

console.log(`built ${Math.floor(Buffer.byteLength(html, 'utf8') / 1024)} KB, version ${ver}`);
