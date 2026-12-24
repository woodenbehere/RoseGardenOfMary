---
title: Opening and redrawing the sheet
summary: Opening the prayers sheet, redrawing it without losing your place, and starting another Rosary.
---
@@ ^
**`bindAnother()`** wires the finish box's buttons. **Pray another Rosary** clears this set's counts, its record and its gold, redraws the sheet, scrolls to the top, and says a fresh Rosary is ready.

@@ redrawKeepingPlace
**`redrawKeepingPlace()`**: redraws the sheet (after a change of language, Bible or mysteries) and puts back which sections were open and how far down it was scrolled, so the redraw can't be seen.

@@ openPrayers
**`openPrayers(ctx)`**: opens the sheet for a Daily Rosary or a novena day: draws it, shows it at the top, then goes back to where you were if this Rosary is already under way ([[resumePlace]]).
