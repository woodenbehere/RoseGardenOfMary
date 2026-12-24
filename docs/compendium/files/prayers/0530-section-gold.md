---
title: Gold sections, and resetting a Rosary
summary: Which sections of the sheet are gold today, and putting a Rosary back to the start.
---
@@ ^
**`secState`**: which sections of the sheet are gold, for today only: `{ day, d: { 'd': [1, 2], 'n:<id>:8': [1] } }`, by section number, per Rosary (`secKey()`: `d` for the Daily Rosary, or the novena and day).

**`secDone()`** returns today's list for the current Rosary, starting fresh on a new day. **`rowFull(key)`**: whether a row's prayers are all said.

@@ applySecDone
**`applySecDone()`**: a section's title turns gold (`sec-done`) when its row is full (introductory, closing), when all five decades are (the mysteries), or when it's in the list because you went past it.

@@ "$('prayBody').addEventListener('click'"
**Going past a section.** When you open a section yourself (by tapping its title), every section before it turns gold. Someone praying from memory might open the closing prayers without lighting every icon, and the sheet should still show they've been prayed. Only sections opened by a tap count, not ones the sheet opens itself, and only when opening, not closing.

@@ clearSecGold
**`clearSecGold(k)`** forgets a Rosary's gold sections.

@@ resetRosaryProgress
**`resetRosaryProgress(base, secK)`**: puts one Rosary back to the start: no lit icons, no gold, not recorded. Used when a novena day is unmarked. If the sheet is open, it's redrawn in place.

@@ resetDailyPrayers
**`resetDailyPrayers()`**: the same for every Daily Rosary set today, and forgets today's choice of mysteries. Called when one of today's Rosaries is unmarked ([[removeRosary]]), so the sheet never shows a Rosary as finished that the history doesn't count.
