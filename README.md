# Axiom landing page

Static site for the Axiom iPhone and iPad app (AGL Labs LLC), served by GitHub Pages at https://klustre21.github.io/axiom-app/.

- `index.html`: the landing page and the source of truth for copy.
- `store.js`: the one App Store switch for every page (index, press, invite, predict). Each App Store button carries `data-store`. At release, set `LIVE` to `true` and put the provider id in place of `PROVIDER_ID`.
- `press.html`: press & creator kit: descriptions, fact sheet, footage, brand, creator rules.
- `llms.txt`: plain-text product summary for AI tools (Fastlane and similar) that read the site.
- `invite.html`, `gift/card.html`, `predict/`: invite links, printable gift cards, and the browser mini-lesson.
- `media/`: real app footage, recorded before lessons became scenes (they show the earlier lesson widgets). Clips re-recorded on 11 Oct 2026 after the widget redraw (Open Book stage + Code Lab); `axiom-tour.mp4` is a 24 s full-screen tour from real Originals. `lesson-complete.mp4` is from 26 Sep (quiz screen unchanged since).
- `img/og-2026-12.jpg`: 1200×630 social card (2 Dec 2026, the heart Original on the right), used by every page. `img/originals-80.jpg`: the Originals screen from the 25 Nov 2026 App Store set. `img/og.jpg` and `img/07-originals.jpg` are the October versions with the old subject list and count, no longer linked.
