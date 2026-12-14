# Fair Hiring AI — prototype package

Standalone design prototype. Synthetic data (Northstar Technologies is fictional). All AI behaviour is simulated. Nothing connects to a real service, and no GitHub repository was touched.

- `HANDOFF.md` — fonts, colour tokens, type and spacing scales, component dimensions, radii, breakpoints, icons, navigation, component inventory.
- `source/fh.css` — the design tokens and component classes, ready to port to Tailwind theme values.
- `source/*.dc.html` — one file per screen (markup + simulated logic). They are written for the Claude design canvas and load its small template runtime (`support.js`), so they are reference source rather than a runnable app; open the live prototype to click through.
- `source/canvas.json` — screen list, titles and grouping.
- `screenshots/` — 1440 × 900 captures of the main screens. They were taken in an environment that could not load web fonts, so text shows in system fallback fonts instead of Newsreader / Instrument Sans / JetBrains Mono.
