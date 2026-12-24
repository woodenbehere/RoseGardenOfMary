---
title: Voices, the Bible, and the settings pop-up
summary: Which words are the leader's and which everyone's, the Bible choice, the gear pop-up, bead size, and English or Latin.
shots: 390-light-2b-settings
---
Settings the prayers sheet reads as it draws. The buttons that change them are wired up in [[prayers/0594-settings-wiring.js]]. The chapter [[prayers-and-translations|The prayers, Latin and the Bible verses]] has a live example of `rh`.

@@ ^
**`prayCtx`**: what the sheet is showing. `{ kind: 'daily' }` for the Daily Rosary, or `{ kind: 'nov', day: 8 }` for a novena day.

@@ ROLE_SPLIT
**`ROLE_SPLIT`**: for prayers said half by the leader and half by everyone, the phrase where everyone comes in, in English and Latin. **`ROLE_LEADER`** lists prayers the leader says alone: the Prayer Before the Rosary, and the first paragraph of the prayer after the Rosary (`prayerAfterRosary0`: key and paragraph number).

@@ rh
**`rh(key, text, idx)`** wraps a paragraph's parts in `<span>`s: `ld` for the leader's (V.), `al` for everyone's (R.), `tg` for said together. In order:

1. A paragraph starting `V.` is the leader's, split at ` R.` if everyone answers in the same line.
2. One starting `R.` is everyone's.
3. Otherwise, if the prayer has a split phrase and it appears in the text, the text is split there.
4. Otherwise, the leader's alone if listed, or said together.

The stylesheet bolds `ld`, `al` or both, depending on the V. | R. setting. Text goes through `esc` first, so it's always safe HTML.

**`paraR(key, arr)`**: each paragraph of a prayer as a `<p>`, through `rh`.

@@ role
**`role`**: `'leader'`, `'all'` or `''` (off). **`applyRole()`** sets the matching class on the sheet and the pressed state of the V. and R. buttons. **`setRole(r)`** toggles: tapping the button already chosen turns bolding off. It saves the choice and says what changed.

@@ bible
**`bible`**: `'dr'` (Douay-Rheims) or `'web'` (World English Bible). **`applyBible()`** hides the choice in Latin, where the Vulgate is always used, and says so instead.

@@ beadSize
**Bead size** for the header rosary, from 1 to 2.5. Moving the slider saves it and redraws the rosary: `delete …dataset.built` tells [[drawMeter]] its beads must be drawn again at the new size.

@@ setPop
**The settings pop-up** behind the gear: `setPop(open)` shows or hides it. Tapping the gear toggles it; tapping anywhere else, or Escape, closes it. `stopPropagation` keeps the gear's own tap from reaching the "anywhere else" listener, which would close it again at once.

A `ResizeObserver` redraws the header rosary whenever its space changes size (turning the phone, unfolding it).

@@ para
**`para(arr)`**: paragraphs with no V. or R. marking.

@@ lang
**`lang`**: `'en'` or `'la'`, saved. **`T(en, la)`** returns whichever matches, and is used for every short label in the sheet. **`SET_LA`** names the sets in Latin.

@@ LA_BOOKS
**`LA_BOOKS`** and **`refLa(r)`**: verse references in the Latin way. "Luke 1:26" becomes "Lc 1:26", "3 Kings" becomes "3 Reg". Longer names that start the same as shorter ones are listed first ("1 Corinthians" before any "Corinthians").
