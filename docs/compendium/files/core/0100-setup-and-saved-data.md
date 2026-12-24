---
title: Setup and the saved data
summary: The version, the PIN setting, storage keys, three tiny helpers, and loading everything saved on the phone.
---
The first code file to run after the words. It sets a few constants every other file uses, and loads the saved data into `state`.

@@ ^
**`APP_VERSION`** is a placeholder: the build replaces `@@VERSION@@` with the number from `VERSION` in [[sw.js]], so the footer, this constant and the service worker always agree.

**`REQUIRE_PIN`**: `true` asks for a PIN to be created on the first visit. The blank standalone copy is built with `false`, so it opens straight away until you choose a PIN.

The three storage keys: `rosegarden-data` for everything you've prayed, `rosegarden-theme` and `rosegarden-pin`. Settings use `rosegarden-data` plus a suffix (`-lang`, `-fs`, …); see [[saved-data|The saved data]].

@@ $
Three helpers used everywhere:

- **`$(id)`** finds an element by its `id`.
- **`esc(s)`** makes text safe to put inside HTML: `&`, `<`, `>` and `"` become `&amp;`, `&lt;`, `&gt;` and `&quot;`. Everything you type (an intention, a reflection) passes through it before it's shown.
- **`uidGen()`** makes a short unique id from the time and a random part, like `mj2k8x3f9qz`.

@@ SETS
The four sets of mysteries, and the three the novena uses (it has no Luminous Mysteries: it predates them).

`HM_PER_ROSARY` is 53: three Hail Marys in the introductory prayers and fifty in the decades. The stats multiply by it to count Hail Marys.

@@ blankState
**`blankState()`** is what an empty record looks like. `v: 1` is a version number for the format, kept for a future change that needs to convert old data.

@@ state
**Loading.** `state` starts blank. If `rosegarden-data` holds something that parses and has a `rosaries` list, it's laid over a fresh blank state with `Object.assign`, so a field added in a later version is still there (empty) for data saved by an earlier one. Any failure (no data, damaged data, storage refused) leaves the blank state, so the app always opens.

The `/** @type {AppState} */` comment tells VS Code the shape of `state` (from [[src/types/app.d.ts]]), for autocomplete. It changes nothing when the app runs.
