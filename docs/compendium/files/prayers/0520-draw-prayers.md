---
title: Drawing the prayers sheet
summary: The finish box, the five decades with their verses, the novena offerings, which mysteries, and drawPrayers().
shots: 390-light-2-praying 390-light-4-novena
---
@@ ^
**`doneBox(base)`**: the box at the bottom.

- Once counted: "Rosary complete · Counted in your history: 2 today" with **Pray another Rosary**, or "Day 8 complete" in a novena.
- Before that: **Finish this Rosary** with its button, greyed and disabled until all five decades are lit ([[isComplete]]).

@@ decades
**`decades(ms)`**: the mysteries section. A short instruction, then the five decades, each with its name and fruit, a row of icons, a place for the next-prayer box, and, folded away under +, the ten Scriptural Rosary verses. The verses come from the Latin Vulgate in Latin; otherwise from the Douay-Rheims or the WEB, falling back to the Douay-Rheims (marked "(DR)") for a verse the WEB lacks. A finished decade gets `dec-done`, which turns its name and verses gold. At the end, the decade prayers written out in full, folded away.

@@ novOfferings
**`novOfferings(d)`**: a novena day's offerings, put together from the pieces in [[data/0050-novena-offerings.js]] for the day's phase and mysteries: the Crown of Roses offering (`crown`) and the Spiritual Communion and closing offering with your intention in it (`close`).

@@ mysteryChoice
**`prayMs()`**: which mysteries the sheet is praying, and why. A novena day has its own. Otherwise, today's suggestion, unless another set was chosen today (`mysteryChoice`, which only counts on the day it was made).

@@ drawPrayers
**`drawPrayers()`** builds the whole sheet:

1. The title ("The Holy Rosary", or "Day 8 of 54"), the language button, and the Bible choice.
2. In a novena, the 54 day chips, scrolled so today's is in the middle.
3. Your intention, then either the novena day's mysteries and phase, or the **Mysteries to pray** list.
4. The three sections. The introductory and closing sections are just a row of icons with a place for the next-prayer box: each prayer's words appear in the box as you reach it.
5. The finish box, and an empty spacer at the very end ([[alignNext]] sizes it).

Then it applies the gold, puts the next-prayer box in place ([[updateNext]]) and wires the finish button.
