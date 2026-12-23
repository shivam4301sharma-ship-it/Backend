import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { gzipSync } from 'node:zlib';

const out = path.join(path.dirname(fileURLToPath(import.meta.url)), 'out');
const port = Number(process.env.PORT) || 4173;
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.txt': 'text/plain', '.woff2': 'font/woff2', '.xml': 'application/xml' };

createServer(async (req, res) => {
  try {
    const name = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const file = path.join(out, name === '/' ? 'index.html' : path.extname(name) ? name : `${name}.html`);
    if (!file.startsWith(out + path.sep)) throw new Error('outside out');
    const body = await readFile(file);
    const type = types[path.extname(file)] || 'application/octet-stream';
    const zip = /text|svg|xml/.test(type) && req.headers['accept-encoding']?.includes('gzip'); // real hosts compress too
    res.writeHead(200, { 'content-type': type, ...(zip && { 'content-encoding': 'gzip' }) }).end(zip ? gzipSync(body) : body);
  } catch {
    res.writeHead(404, { 'content-type': types['.html'] }).end(await readFile(path.join(out, '404.html')));
  }
}).listen(port, '127.0.0.1', () => console.log(`Open http://localhost:${port}`));
