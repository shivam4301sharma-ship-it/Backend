# BeSuperChild website

The public website for BeSuperChild, a parental control app for Android and iPhone that is still in development. This repository holds the website only, not the mobile apps or their backend.

It is a static site with no dependencies, cookies or trackers.

## Run it

You need Node.js 22 or later. There is nothing to install.

    npm start        # build and preview at http://localhost:4173
    npm run build    # write the finished site to dist/

`npm start` builds once. After changing a file, stop it and run it again.

## Pages

| Page | What it covers |
|---|---|
| `index` | Animated hero, risk examples, scan-and-see demo, ask-for-time demo, age settings, waitlist |
| `features` | Every feature and whether it works on Android and iPhone |
| `compatibility` | Android and iPhone side by side, with a "differences only" filter |
| `trial` | The 3-month free trial |
| `privacy-promise` | What stays on the child's phone and how long data is kept |
| `kids` | Plain explanation for children and teens |
| `support` | Common questions and how to report misuse |
| `privacy`, `terms` | Legal drafts, hidden from search engines |
| `404` | Page not found |

The demos use a made-up child, places and times. They do not connect to a real phone.

## Where things are

| Path | What it is |
|---|---|
| `site.config.mjs` | Name, company, support email, store links, waitlist address, site address |
| `src/data.mjs` | Feature list and age settings. The features and compatibility pages are built from it |
| `src/pages/` | One file per page |
| `src/layout.mjs`, `src/parts.mjs` | Header, footer, waitlist form and shared pieces |
| `src/cartoons.mjs` | Hand-drawn characters and the hero scene |
| `src/demo.mjs`, `assets/demo.js` | The scan-and-see demo |
| `assets/` | Styles, scripts, icon and font (Figtree, SIL Open Font License) |
| `public/` | Security headers and `robots.txt`, copied into `dist/` |
| `build.mjs`, `serve.mjs` | Build script and local preview server |

## Put it online

`netlify.toml` has the build settings, so on Netlify you can import this repository and deploy. On any other static host, run `npm run build` and upload `dist/`. The headers in `public/_headers` only work on hosts that support that file, such as Netlify and Cloudflare Pages.

## Before launch

- [ ] Set `waitlistEndpoint` in `site.config.mjs`. Until then the form saves nothing and says so.
- [ ] Add the company name and support email in `site.config.mjs`.
- [ ] Have a lawyer review the privacy policy and terms, then remove the draft notes and `noindex`.
- [ ] Confirm what happens when the 3-month trial ends, and update `trial.mjs` and `terms.mjs`.
- [ ] Confirm which phone shows the QR code. The site shows it on the child's phone.
- [ ] Have the mobile team confirm the Android and iPhone columns in `src/data.mjs`.
