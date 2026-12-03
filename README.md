# Axiom landing page

Static site for the Axiom iPhone and iPad app (AGL Labs LLC), served by GitHub Pages at https://klustre21.github.io/axiom-app/.

- `index.html`: the landing page and the source of truth for copy.
- `store.js`: the one App Store switch for every page (index, press, invite, predict). Each App Store button carries `data-store`. `LIVE` is `true` since launch (7 Dec 2026). Each page writes its own campaign link into its HTML: `https://apps.apple.com/app/apple-store/id6795968100?pt=129234132&ct=<site|press|invite|predict>&mt=8` (pt = AGL Labs provider id); installs show per page in App Store Connect, Analytics > Acquisition > Campaigns. llms.txt keeps the plain store link.
- `press.html`: press & creator kit: descriptions, fact sheet, footage, brand, creator rules.
- `llms.txt`: plain-text product summary for AI tools (Fastlane and similar) that read the site.
- `invite.html`, `gift/card.html`, `predict/`: invite links, printable gift cards, and the browser mini-lesson.
- `media/`: real app footage from the launch build's scene lessons, recorded 2 Dec 2026 on the Simulator (no model spend) with `docs/marketing/tools/` in the Axiom repo: six 700×940 lesson-card loops and `axiom-tour.mp4`, a 27 s full-screen tour. `lesson-complete.mp4` (8 s, 700×1522) is a mastery check from the same lesson set, re-recorded 3 Dec 2026 (the simulator writes no frames while the screen is still, so it was re-encoded at a constant 30 fps rather than with socialclip).
- `img/og-2026-12.jpg`: 1200×630 social card (2 Dec 2026, the heart Original on the right), used by every page. `img/originals-80.jpg`: the Originals screen from the 25 Nov 2026 App Store set. `img/og.jpg` and `img/07-originals.jpg` are the October versions with the old subject list and count, no longer linked.
