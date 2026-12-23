// Next.js puts small inline scripts in each page. Rather than allow every inline
// script, this adds a policy to each page that allows exactly the ones it contains.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const files = readdirSync('out', { recursive: true }).map(String).filter((f) => f.endsWith('.html'));
for (const file of files) {
  const html = readFileSync(`out/${file}`, 'utf8');
  const hashes = new Set([...html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)]
    .map(([, code]) => `'sha256-${createHash('sha256').update(code).digest('base64')}'`));
  const policy = `default-src 'self'; script-src 'self' ${[...hashes].join(' ')}; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self' https:; object-src 'none'; base-uri 'self'; form-action 'self'`;
  writeFileSync(`out/${file}`, html.replace(/<head>/, `<head><meta http-equiv="Content-Security-Policy" content="${policy}"/>`));
}
console.log(`Added a content security policy to ${files.length} pages`);
