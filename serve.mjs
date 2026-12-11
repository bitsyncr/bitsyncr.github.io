// Minimal local preview server that mimics GitHub Pages (index.html, 404.html).
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const port = Number(process.env.PORT) || 4173;
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.xml': 'application/xml', '.txt': 'text/plain', '.json': 'application/json',
};

createServer(async (req, res) => {
  const send = (code, type, body) => { res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store' }); res.end(body); };
  try {
    const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    let file = join(root, normalize(path));
    if (!file.startsWith(root) || path.split('/').some((s) => s.startsWith('.'))) throw new Error('forbidden');
    if ((await stat(file)).isDirectory()) {
      if (!path.endsWith('/')) { res.writeHead(301, { Location: `${path}/` }); return res.end(); }
      file = join(file.endsWith(sep) ? file : file + sep, 'index.html');
    }
    send(200, types[extname(file)] || 'application/octet-stream', await readFile(file));
  } catch {
    send(404, types['.html'], await readFile(join(root, '404.html')).catch(() => 'Not found'));
  }
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`));
