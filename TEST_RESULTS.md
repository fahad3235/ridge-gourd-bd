# Test results — Ridge Gourd BD (run #735, 2026-12-24)

Run for real in the build directory on 2026-12-24. No invented results.

## Unit tests — `node tests/run-tests.js`

**204/204 passed**, exit code 0.

Coverage: data integrity (8 facts, 8 types — 2 BARI / 2 improved / 1 local / 3 look-alikes, 8 quiz questions, 5 BAMIS nutrients, 4 yield levels; EN+BN completeness and Bengali-script checks on every card); honesty assertions (10-angled identity, derived ~5.9 t/ha labelled, Jhinga-1 25 t/ha kept apart, BAMIS "century" unit note, no pesticide doses, USDA proxy conflict); planner exact values at 100 / 5 / 1 decimal (100 decimal → national 2,376 kg, BAMIS 4,000–6,000 kg, Jhinga-1 6,475–8,094 kg, Jhinga-2 9,308–9,712 kg, full range 2,376–9,712 kg, seed 1,200–1,500 g; 1 decimal → seed 12–15 g) and rejection of 0 / negative / oversize / non-number land; sowing helper (+42 days: 2026-02-01 → 2026-03-15, year-crossing 2026-12-20 → 2027-01-31; BAMIS/Banglapedia/other season labels; invalid dates rejected); nutrition scaling at 100/125/200/250 g (200 g → protein 1 g, beta-carotene 67.2 mcg, vitamin C 10 mg, calcium 36 mg, phosphorus 54 mg) and invalid grams rejected; harvest-log validation (future date, bad date, kg ≤ 0, string kg, over-long note rejected) and strict import (non-array, extra keys, future dates, >1000 entries rejected); log totals; quiz scoring (all-correct 8/8, all-wrong 0/8).

## Smoke test — `node tests/smoke.mjs`

**48/48 passed**, exit code 0. Headless Chromium (Playwright headless_shell via CDP, ports 9860+width%20) at 1280 px and 390 px, 24 checks each:

title, 6 tabs, 8 fact cards, ঝিঙা visible, no horizontal overflow, 8 variety cards, search (ধুন্দুল → 1 card), empty state, favourite persisted (`ridge-gourd-favs`) + favourites-only filter, planner calculation (2,376 kg national, 9,712 kg range top, seed 1,200–1,500 g), planner invalid input rejected, sowing helper (2026-02-01 → 2026-03-15), nutrition calculation (67.2 mcg beta-carotene, 54 mg phosphorus at 200 g), log empty state, log add, future-date entry rejected, typed-DELETE erase, 8 quiz questions, Bangla toggle (কুইজ) + persisted (`ridge-gourd-lang` = "bn"), 0 page errors, 0 network requests.

## Repairs

None needed — both suites passed on first run (0 repair cycles used).
