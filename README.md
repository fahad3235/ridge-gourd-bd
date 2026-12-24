# Ridge Gourd BD — ঝিঙা

Offline, bilingual (English / বাংলা) guide to ridge gourd (ঝিঙা, *Luffa acutangula*) in Bangladesh: the acutely 10-angled fruit and how to tell it from sponge, snake and bitter gourd, BBS 2021-22 production figures, BARI Jhinga-1 and Jhinga-2 plus BAMIS-listed improved varieties, BAMIS growing notes, a labelled field planner, a nutrition scaler, a harvest log, and a quiz.

**Live site:** https://fahad3235.github.io/ridge-gourd-bd/
**Repository:** https://github.com/fahad3235/ridge-gourd-bd

MUSE Project Factory run **#735**, built 2026-12-24 (16:00 Asia/Dhaka slot).

## Problem

Ridge gourd advice in Bangladesh is scattered and the published numbers disagree: BAMIS gives February–March sowing while another source describes year-round growing; BARI Jhinga-1 appears at 16–20 t/ha in one table and 25 t/ha in another paper; the implied national yield (~5.9 t/ha, derived) sits far below variety-table figures; BAMIS machine-translates the land unit "shatak" as "century"; and USDA has no exact ridge gourd nutrition entry at all (its towelgourd entry is sponge gourd, a different species). Farmers and buyers also confuse ঝিঙা with ধুন্দুল (sponge gourd), চিচিঙ্গা (snake gourd) and করলা (bitter gourd). This app puts the verified facts in one offline page, labels every card with its source, and keeps disagreeing figures apart instead of merging them.

## Features

1. **Guide** — 8 source-labelled fact cards: identity (10 sharp ridges, seed size), 2021-22 production (24,827 acres, 59,000 t, ~5.9 t/ha derived, 106 landraces), disagreeing seasons, varieties, BAMIS growing notes, pest watch-list, nutrition honesty note, look-alikes.
2. **Varieties & look-alikes** — 8 searchable/filterable cards (BARI Jhinga-1, BARI Jhinga-2, Summer Surat, Century, local landraces, and 3 look-alikes labelled NOT ridge gourd), favourites persisted in `localStorage`, empty state.
3. **Planner** — land in decimal/shatak (1 decimal = 40.4686 m²) × a labelled yield level (national implied ~5.9 t/ha derived / BAMIS 40–60 kg-per-shatak band / Jhinga-1 16–20 / Jhinga-2 23–24 t/ha) → harvest kg range, full labelled range, and seed at BAMIS 12–15 g per shatak. Sowing-date helper adds ~42 days (Banglapedia's 6 weeks) to first harvest with a season note. Inputs validated.
4. **Nutrition scaler** — grams → the 5 BAMIS nutrients (protein, beta-carotene, vitamin C, calcium, phosphorus). The USDA sponge-gourd proxy is labelled as a conflict and never used in the scaler.
5. **Harvest log** — `localStorage` log with real-date / no-future-date / kg > 0 validation, totals, JSON export, strict JSON import, and typed-DELETE erase.
6. **Quiz** — 8 bilingual questions from the verified facts, with explanations and a persisted best score.

The whole UI toggles EN/বাংলা (persisted), with Bengali digits in Bangla mode. Fully offline: zero network requests, responsive down to 390 px with no horizontal overflow, loading/empty/error states included.

## Stack

Plain HTML + CSS + vanilla JavaScript. No frameworks, no build step, no dependencies.

- `index.html` — page shell
- `css/styles.css` — responsive styles
- `js/core.js` — pure data + calculators (Node-testable, also loaded in the browser)
- `js/app.js` — UI rendering and state
- `tests/run-tests.js` — Node unit tests
- `tests/smoke.mjs` — headless-Chromium smoke test (CDP)

## Prerequisites

- Any modern web browser to use the app.
- Node.js (for the unit tests) and a Playwright headless Chromium shell under `~/.cache/ms-playwright` (for the smoke test) to run the test suite.

## Install / run

No install needed. Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Development commands

```sh
node tests/run-tests.js   # unit tests (core logic)
node tests/smoke.mjs      # headless-Chromium smoke test at 1280px and 390px
```

## Environment

None. No environment variables, no API keys, no secrets. All data is embedded in `js/core.js`; user data (favourites, harvest log, quiz best, language) stays in the browser's `localStorage`.

## Testing

Real results from the build run on 2026-12-24 (see `TEST_RESULTS.md`):

- **Unit tests: 204/204 passed** — data integrity (8 facts / 8 types / 8 quiz / 5 nutrients / 4 yield levels, bilingual completeness), planner math at exact values (100 decimal → national 2,376 kg, BAMIS 4,000–6,000 kg, Jhinga-1 6,475–8,094 kg, Jhinga-2 9,308–9,712 kg, seed 1,200–1,500 g), sowing-date helper (+42 days, season labels, invalid dates), nutrition scaling, log/import validation, quiz scoring.
- **Smoke test: 48/48 passed** — headless Chromium at 1280 px and 390 px: 6 tabs, 8 fact cards, search/empty state, favourite persistence + filter, planner/nutrition/log/quiz flows, Bangla toggle persistence, 0 page errors, 0 network requests, no horizontal overflow.

## Deployment

Static site on GitHub Pages (branch `main`, root folder): https://fahad3235.github.io/ridge-gourd-bd/

## Limitations

- **Offline by design:** no live prices, weather, or market data; facts are as web-checked on 2026-12-24 with sources on every card.
- **Disagreeing sources are shown apart, not resolved:** sowing windows (BAMIS Feb–Mar vs Banglapedia Mar–Apr optimum vs "grown year-round"), Jhinga-1 yield (16–20 t/ha table vs 25 t/ha paper vs 24.8 t/ha char-land trial), and the implied national yield (~5.9 t/ha, derived here from BBS area/production) vs variety-table figures. Planner outputs are labelled estimates, not promises.
- **BAMIS unit note:** the BAMIS page machine-translates "shatak" as "century"; this app states the unit as shatak/decimal (seed 12–15 g and yield 40–60 kg per shatak).
- **Nutrition:** BAMIS 5 nutrients only. USDA has no exact ridge gourd (*Luffa acutangula*) entry; its towelgourd entry is sponge gourd (*Luffa aegyptiaca*, ~20 kcal, protein 1.2 g/100 g) — a labelled proxy conflict, never used in the scaler. Nutrient contents only, no medical claims.
- **No pesticide advice:** the available BAMIS pest-control text was garbled, so the app gives a watch-list only (fruit fly, whitefly/mosaic virus) with no names or doses.
- Harvest log and favourites live only in the browser's `localStorage` on one device; use JSON export to move them.

## Uniqueness note

Checked 2026-12-24 before building: stems `jhinga` / `luffa` / `ridge-gourd` — project ledger 0 hits, `builds/` 0 hits, GitHub search for the owner 0 results (`total_count` 0). No earlier factory run or repository covers ridge gourd.

## Status

Complete MVP, factory run #735 (2026-12-24, 16:00 slot). Published as a public repository with a live GitHub Pages site (links above); all tests green at build time.
