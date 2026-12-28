# Changes

Newest first. Each version matches the footer and the cache name in sw.js.


## v42 — 2026-12-28

- **Edit intention** on the 54-Day Novena card works again. It shared its button id with the daily intention card, so tapping it did nothing once the Daily Rosary had been opened. The novena card's buttons now have their own ids.
- The smoke test now fails on any repeated id in the page.
## v41 — 2026-12-27

- An update to this app no longer clears the other Parden apps' offline copies. All the apps share one address (woodenbehere.github.io) and so one set of caches; the service worker now clears only this app's own old caches.

## Tools — 2026-12-24 (app unchanged, still v40)

- The compendium's live examples can now use classes and nested names like `A.b.c` (ported from APC Mastery's copy of the tools).

## v40 — 2026-12-23

- **Restoring a backup asks first**, saying how many Rosaries, novenas and reflections are in the backup and on the phone, unless the phone has no history yet.
- **A backup reminder** under the mode switch, once there's a week's worth of prayers and whenever it's been 30 days since the last backup. **Later** puts it off for a week.
- **The 54-Day Novena's schedule counts from the day Day 1 was prayed**, so a novena begun late one evening isn't a day behind the next morning.
- **Sundays from New Year's to Epiphany** give the Christmastide reason for the Joyful Mysteries.
- **Creating a PIN** says what it's for: keeping others using this phone from opening your prayers here.
- Four functions nothing used are removed; the button styles have their own file.
- The Code Compendium is updated for all of it.

## v39 — 2026-12-23

- The **Code Compendium** (`compendium/`): every line of the app explained, in 7 parts and 18 chapters, with 12 live examples you can edit and run, screenshots beside the code, search, and a list of 7 improvements found while writing it. It installs as its own app, with a CC seal on the crowned M.
- The app's service worker leaves the compendium to its own service worker.
- A few files split where they held more than their name said (the header rosary, start-up, three stylesheets). The built app is unchanged apart from the version.

## v38 — 2026-12-23

- The code is now laid out for VS Code: `src/` holds one file per feature, the prayer texts and Bible verses sit in `src/js/data/`, and `index.html` is built from them (minified). Nothing changes in the app itself: the built script is identical to v37's.
- Tools: build (with standalone and blank copies), code map, version bump, lint, smoke test, and a CI check on every push.

## v37 — 2026-12-18

- Novena catch-up and pray-ahead buttons

## v36 — 2026-12-14

- All four Rosaries in a day turns the day and the mystery icons gold

## v35 — 2026-12-14

- Sturdier controller scrolling, D-pad up/down also scrolls

## v34 — 2026-12-14

- Right stick on a game controller scrolls long prayers

## v33 — 2026-12-14

- Circle on a game controller goes back one prayer

## v32 — 2026-12-14

- PlayStation controller support (X = next prayer, D-pad left = back)

## v31 — 2026-12-13

- Reopening a Rosary in progress returns to where you were

## v30 — 2026-12-13

- Sorrowful set icon redrawn as a crown of thorns

## v29 — 2026-12-13

- Four mystery-set buttons on Today show which sets are prayed today; Pray another Rosary starts the next set fresh

## v28 — 2026-12-13

- 54-Day Novena keeps the glowing ring on the day prayed today until midnight

## v27 — 2026-12-13

- Crucifix keeps clear of the gear at every bead size

## v26 — 2026-12-13

- Header rosary pendant (introductory prayers) gets 10% more of the width

## v25 — 2026-12-13

- Bead size slider in the settings menu for the header rosary

## v24 — 2026-12-13

- Decade swipe box spans the full width, centred (no longer offset by the list indent)

## v23 — 2026-12-13

- Drop the tap/swipe instruction line; swipe box spans the full width

## v22 — 2026-12-11

- Closing Prayers as one swipeable icon row (with Jesus, Mary, and Joseph); next prayer auto-aligns under the header

## v21 — 2026-12-08

- Title removed from the prayer header (kept for screen readers) so the rosary spreads across the line

## v20 — 2026-12-08

- Header rosary loop stretches sideways to fill the space beside the title

## v19 — 2026-12-08

- Title, rosary, gear and close on one line; rounded-square rosary loop

## v18 — 2026-12-08

- Settings gear holds Language, Scripture, Bold text and Text size; the header rosary stretches to fill its line

## v17 — 2026-12-08

- Introductory Prayers shows only the icons and swipe box (full texts removed below it)

## v16 — 2026-12-08

- Header rosary turned on its side (cross on the right) with a peanut-shaped loop

## v15 — 2026-12-08

- One Introductory Prayers section with its own icon row and swipe box; small rosary in the header lights bead by bead

## v14 — 2026-12-01

- DR | WEB selector for the Scriptural Rosary verses (World English Bible, public domain)

## v13 — 2026-12-01

- Leader | All switch relabeled V. | R.

## v12 — 2026-12-01

- Creed split, everyone from "I believe in the Holy Spirit"

## v11 — 2026-12-01

- Leader | All switch shows each voice's parts of the prayers in bold

## v10 — 2026-11-30

- Swipe the next-prayer box left/right to move a bead forward/back

## v9 — 2026-11-29

- Show the next prayer's text under the decade you're on

## v8 — 2026-11-23

- Scriptural Rosary verses turn gold with their finished decade

## v7 — 2026-11-23

- Every prayer section starts collapsed

## v6 — 2026-11-23

- Unmarking any of today's Rosaries resets today's prayers (gold and icons)

## v5 — 2026-11-23

- Undoing a counted Rosary clears the gold and resets the prayers

## v4 — 2026-11-23

- Gold for finished sections and decades, Fatima and Pardon in the opening, more prayer sections

## v3 — 2026-11-21

- Luke 2:42 verse leads into 2:43 so it reads as a whole thought

## v2 — 2026-11-21

- Count the Rosary with a finish button after the Prayer to Saint Joseph

## v1 — 2026-11-21

- Daily Rosary tracker, 54-Day Novena, achievements

