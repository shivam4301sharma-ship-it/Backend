import { cpSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import config from './site.config.mjs';
import layout from './src/layout.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(root, 'dist');
rmSync(out, { recursive: true, force: true });
mkdirSync(out);
cpSync(path.join(root, 'assets'), path.join(out, 'assets'), { recursive: true });
cpSync(path.join(root, 'public'), out, { recursive: true }); // hosting files: _headers, robots.txt

const files = readdirSync(path.join(root, 'src/pages')).filter((f) => f.endsWith('.mjs'));
const indexed = [];
for (const file of files) {
  const slug = file.replace('.mjs', '');
  const { default: page } = await import(`./src/pages/${file}`);
  const p = { slug, ...page(config) };
  writeFileSync(path.join(out, `${slug}.html`), layout(config, p));
  if (!p.noindex) indexed.push(slug);
}
if (config.siteUrl) {
  const url = (s) => `${config.siteUrl}/${s === 'index' ? '' : `${s}.html`}`;
  writeFileSync(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${indexed.map((s) => `<url><loc>${url(s)}</loc></url>`).join('')}</urlset>\n`);
}
console.log(`Built ${files.length} pages into dist/`);
