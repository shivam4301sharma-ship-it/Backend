import { waitlist } from './parts.mjs';
const nav = [['features', 'Features'], ['compatibility', 'Android and iPhone'], ['privacy-promise', 'Privacy'], ['kids', 'For kids'], ['trial', 'Free trial']];

export default (c, p) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.slug === 'index' ? `${c.name}: ${p.title}` : `${p.title} | ${c.name}`}</title>
<meta name="description" content="${p.desc}">
${p.noindex ? '<meta name="robots" content="noindex">' : ''}
${c.siteUrl ? `<link rel="canonical" href="${c.siteUrl}/${p.slug === 'index' ? '' : `${p.slug}.html`}">` : ''}
<meta property="og:title" content="${p.title}">
<meta property="og:description" content="${p.desc}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#0d7566">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="assets/fonts/figtree.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/style.css">
<script src="assets/site.js" defer></script>${(p.scripts || []).map((s) => `<script src="assets/${s}" defer></script>`).join('')}
</head>
<body class="page-${p.slug}">
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <div class="wrap">
    <a class="brand" href="index.html"><img src="assets/favicon.svg" alt="" width="32" height="32">${c.name}</a>
    <button class="menu" id="menu" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav id="nav" aria-label="Main">
      ${nav.map(([s, t]) => `<a href="${s}.html"${s === p.slug ? ' aria-current="page"' : ''}>${t}</a>`).join('')}
      <a class="btn small" href="${p.join === false ? 'index.html' : ''}#join">Get 3 months free</a>
    </nav>
  </div>
</header>
<main id="main">${p.body}</main>
${p.join === false ? '' : waitlist(c)}
<footer>
  <div class="wrap foot">
    <div><a class="brand" href="index.html"><img src="assets/favicon.svg" alt="" width="32" height="32">${c.name}</a>
      <p>Parental controls your child can see and understand. In development for Android and iPhone.</p></div>
    <nav aria-label="Product"><b>Product</b><a href="features.html">Features</a><a href="compatibility.html">Android and iPhone</a><a href="trial.html">Free trial</a></nav>
    <nav aria-label="Trust"><b>Trust</b><a href="privacy-promise.html">Privacy promise</a><a href="kids.html">For kids and teens</a><a href="support.html">Support</a></nav>
    <nav aria-label="Legal"><b>Legal</b><a href="privacy.html">Privacy policy</a><a href="terms.html">Terms</a><a href="support.html#misuse">Report misuse</a></nav>
  </div>
  <p class="wrap fine">No app can detect every risk or guarantee a child’s safety. If someone is in immediate danger, call your local emergency number.</p>
</footer>
</body>
</html>
`;
