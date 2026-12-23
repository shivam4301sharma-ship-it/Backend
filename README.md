# BeSuperChild website

The public website for BeSuperChild, a parental control app for Android and iPhone that is still in development. This repository holds the website only, not the mobile apps or their backend.

It is built with Next.js, React and TypeScript, with a Three.js scene on the home page. It is exported as plain HTML files, so it needs no server, and it sets no cookies or trackers.

## Run it

You need Node.js 22 or later.

    npm install          # first time only
    npm run dev          # work on it at http://localhost:4173, updates as you save
    npm start            # build the real site and preview it at the same address
    npm run build        # write the finished site to out/

## Pages

| Page | What it covers |
|---|---|
| `index` | 3D hero, risk examples, scan-and-see demo, ask-for-time demo, age settings, waitlist |
| `features` | Every feature and whether it works on Android and iPhone |
| `compatibility` | Android and iPhone side by side, with a "differences only" filter |
| `trial` | The 3-month free trial |
| `privacy-promise` | What stays on the child's phone and how long data is kept |
| `kids` | Plain explanation for children and teens |
| `contact` | Support email and phone, and the team |
| `support` | Common questions and how to report misuse |
| `privacy`, `terms` | Legal drafts, hidden from search engines |
| `404` | Page not found |

The demos use a made-up child, places and times. They do not connect to a real phone.

## Where things are

| Path | What it is |
|---|---|
| `site.config.ts` | Name, company, support email and phone, team, store links, waitlist address, site address |
| `app/` | One folder per page, plus the shared layout, styles (`globals.css`), font and sitemap |
| `components/` | Header, footer, waitlist form, demos, characters and the hero |
| `lib/data.ts` | Feature list and age settings. The features and compatibility pages are built from it |
| `lib/day.ts` | The sample day behind the scan-and-see demo |
| `lib/world.ts` | The 3D island in the hero, built from simple shapes in code |
| `public/` | Icon, hero still picture, security headers and `robots.txt` |
| `scripts/csp.mjs` | Runs after the build and gives each page a strict content security policy |
| `serve.mjs` | Local preview server |

## The 3D hero

`public/hero.webp` is a still of the scene's first frame. It shows first, and the 3D version loads just after the page has finished loading. Visitors who ask for reduced motion or data saving, or whose browser has no WebGL, keep the still. The scene stops while it is off screen. If you change `lib/world.ts`, take a new still so the two match.

## Put it online

`netlify.toml` has the build settings, so on Netlify you can import this repository and deploy. On any other static host, run `npm run build` and upload `out/`. The headers in `public/_headers` only work on hosts that support that file, such as Netlify and Cloudflare Pages.

## Before launch

- [ ] Set `waitlistEndpoint` in `site.config.ts`. Until then the form saves nothing and says so.
- [ ] Add the company name in `site.config.ts`.
- [ ] Have a lawyer review the privacy policy and terms, then remove the draft notes and `noindex`.
- [ ] Confirm what happens when the 3-month trial ends, and update `app/trial/page.tsx` and `app/terms/page.tsx`.
- [ ] Confirm which phone shows the QR code. The site shows it on the child's phone.
- [ ] Have the mobile team confirm the Android and iPhone columns in `lib/data.ts`.
