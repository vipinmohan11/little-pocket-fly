import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const STATIC_DIRS = ['assets', 'fonts', 'icons', 'spiele'];
for (const dir of STATIC_DIRS) {
  app.use(`/${dir}`, express.static(path.join(__dirname, dir)));
}

app.get('/index.html', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/sw.js', (_req, res) => {
  res.sendFile(path.join(__dirname, 'sw.js'));
});

app.get('/manifest.webmanifest', (_req, res) => {
  res.type('application/manifest+json');
  res.sendFile(path.join(__dirname, 'manifest.webmanifest'));
});

app.get('/version.json', (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.sendFile(path.join(__dirname, 'version.json'));
});

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.use((req, res) => {
  if (req.method === 'GET' && req.accepts('html') && !path.extname(req.path)) {
    res.sendFile(path.join(__dirname, 'index.html'));
    return;
  }
  res.status(404).end();
});

app.listen(PORT, HOST, () => {
  console.log(`Kofferforscher server running on http://${HOST}:${PORT}`);
});
