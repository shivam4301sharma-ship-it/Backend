# BeSuperChild website

Static marketing site for the parental control app. No dependencies, no cookies, no trackers.

    npm start        # build and preview at http://localhost:4173
    npm run build    # write the finished site to dist/

Upload `dist/` to any static host.

- `site.config.mjs`: name, company, support email, store links, waitlist endpoint
- `src/data.mjs`: feature list, plans and age presets. The features, compatibility and pricing tables all come from here
- `src/pages/`: one file per page
- `assets/`: styles, script, font (Figtree, SIL Open Font License)

## Before going live

1. Fill in `site.config.mjs`. The waitlist does not save anything until `waitlistEndpoint` is set.
2. Have a lawyer review `privacy.mjs` and `terms.mjs`, then remove the draft notes and `noindex`.
3. Have the mobile team confirm the Android and iPhone columns in `src/data.mjs`.
