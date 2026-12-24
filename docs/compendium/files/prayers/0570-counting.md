---
title: Counting a Rosary, and taking it back
summary: The finish button, un-counting when an icon is taken back, and setBeads(), where every step ends up.
---
The chapter [[the-prayers-sheet|The prayers sheet]] explains when a Rosary counts.

@@ ^
**`finishRosary()`**, the finish button. Only when all five decades are complete and this Rosary hasn't been recorded yet:

- **Novena**: if this day isn't prayed yet and it's the **next** day, it's marked ([[markNovDay]]) and its time is remembered in `hmState.rec`. A day that isn't next is remembered as `'x'` (done, but nothing recorded), and the toast says which day comes next on the tracker.
- **Daily Rosary**: a Rosary is added to the history (`src: 'app'`, in the current language) and its id remembered. `'pending'` is set first, in case adding it triggers a redraw that reads the record before the id is known.

Then the finish box is redrawn to say it's complete, and in a novena, the day chips are updated.

@@ checkRosary
**`checkRosary()`** runs after every step. If this Rosary was recorded but is **no longer complete** (an icon was taken back), it un-counts it: the novena day is unmarked (only if it still holds the time this Rosary recorded), or the Rosary is removed from the history. The record and the gold are cleared, and the toast says "Rosary taken back". So the history can't count a Rosary whose prayers aren't all lit.

@@ "$('prayBody').addEventListener('click'"
**Tapping an icon**: tapping the newest lit one takes it back (`c - 1`); tapping any other says the next prayer (`c + 1`, at most the row's length).

@@ setBeads
**`setBeads(row, nc)`**: every step ends up here, from a tap, a swipe or the controller. It:

1. remembers which section the next-prayer box was in (for [[alignNext]]);
2. saves the row's new count and redraws the row's icons;
3. marks a finished decade (`dec-done`), updates the gold sections and the next-prayer box;
4. when the row is now full, makes its icons pop one after another (40 ms apart) and says what's next: "Introductory prayers complete. Continue with the first mystery.", "Decade complete", "All five decades prayed…", or "All the prayers are said. Tap Rosary prayed below.";
5. otherwise, when a prayer was added, pops just that icon;
6. checks whether a recorded Rosary must be taken back, and keeps your place at the top of the sheet.
