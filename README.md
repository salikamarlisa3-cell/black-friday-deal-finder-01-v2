[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/salikamarlisa3-cell/black-friday-deal-finder-01-v2/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/salikamarlisa3-cell/black-friday-deal-finder-01-v2/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# DealLedger — Black Friday 2026 deals, checked by hand

Entry for **[black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01)** on make.fun. A static,
offline deal finder in the style of a shopkeeper's ledger: **52 real
Black Friday 2026 deals**, each one checked against the store's own
offer as reported by the deal press on Fri Nov 27 – Sat Nov 28, 2026.

Every card shows the product, the store and a link to the store's own
search page for it, the sale price, the usual price, the discount and
the saving — the last two **computed from the two prices, never typed
in**, so the arithmetic always agrees with itself. Each deal carries
an honest verdict (New low / Strong deal / Good price / Routine sale /
List-price trap) with a one-line evidence note, its source, and the
day it was checked. Where two stores sell the same product, both are
listed, cheaper first.

Search, category and store filters, a minimum-discount slider, a
new-lows-only toggle and five sort orders all work live, and the
filter state lives in the URL hash, so any view can be shared as
found. The site is plain files under `app/` — no build step, no
network references, works from its own files on desktop and phone.

## Layout of the entry

- `app/` — the site: `index.html`, `style.css`, `deals.js` (the data),
  `filters.js` (pure filter/sort arithmetic), `render.js` (cards),
  `main.js` (controls + URL-hash state).
- `screenshots/` — the finder running: cover grid, a filtered view,
  a biggest-savings sort, and a phone view.
- `main.ts` — the hand-in program: copies `app/` and `screenshots/`
  to the output directory and writes `dossier.json` with the kit's
  vendored library (`vendor/makefun-frontend.ts`, unchanged).

## Run it

```
python3 -m http.server --directory app 8077   # then open localhost:8077
MAKEFUN_OUTPUT_DIR=out node main.ts           # build the hand-in
```
