---
title: The rows of icons
summary: The prayers in each row, today's counts, every prayer's icon and label, and drawing a row.
---
The chapter [[the-prayers-sheet|The prayers sheet]] explains rows and counts; it has a live example of every icon.

@@ ^
**The rows.** `DEC_SEQ` is one decade: Our Father, ten Hail Marys, Glory Be, Fatima Prayer, Pardon Prayer (14 prayers, `DEC_N`). `INTRO_SEQ` is the introductory prayers; `CLOSE_SEQ` the closing ones. The novena's versions add its offerings.

@@ seqFor
**`seqFor(key)`**: the row for a key. Keys end in `i` (introductory), `c` (closing), or a decade number; keys starting `n:` are a novena's.

@@ hmState
**Today's counts.** `hmState` holds `day` (which day these are for), `c` (the count for each row key) and `rec` (what each finished Rosary was recorded as). It's loaded once, here, as the file runs.

**`hmCounts()`** returns the counts, and **starts fresh when the day has changed**: this is how progress through the prayers is kept for today only. **`hmSave()`** writes them back.

@@ DEC_ICON
**`DEC_ICON`**: the icon for each prayer, as SVG drawn in a 52 × 52 square around (0, 0). Praying hands on a bead for the Our Father, a cross for the Glory Be, a heart with a flame for the Fatima Prayer, an angel for the Pardon Prayer.

@@ "Object.assign(DEC_ICON"
And the rest: a cross in a circle for the Sign of the Cross, an open book for the Prayer Before the Rosary, a crown for the Offering of the Crown of Roses and for the Hail, Holy Queen, a ring of beads for the prayer after the Rosary, a wreath of roses for the closing offering, a lily for Saint Joseph, three hearts for Jesus, Mary, and Joseph, and a cross with a halo for the Creed.

**`decIcon(kind)`**: a prayer's icon; Hail Marys use the rose ([[roseIcon]]).

@@ INTRO_VIRTUES
**Labels.** The three introductory Hail Marys are for faith, hope and charity. **`hmNo(seq, i)`** counts which Hail Mary position `i` is. **`beadLabel(seq, i, withCount)`** names a prayer: "Hail Mary 4", or with the count, "Hail Mary · 4 of 10" or "Hail Mary · for hope · 2 of 3", in English or Latin.

@@ hmRose
**Drawing a row.** **`hmRose(i, cls, seq)`** is one icon as a button, with its label for screen readers. A `gap` class leaves a little space before the Hail Marys, the Glory Be and the Our Father, so a decade reads in groups. **`hmRowInner(key)`** draws a row's icons, lighting the first `count` of them (`on`), all gold when the row is full; **`hmRow(key)`** wraps them.

@@ rowBase
**`rowBase(ms)`**: the start of the keys for the Rosary being prayed: `d:Joyful:` for the Daily Rosary's Joyful Mysteries, `n:<novena id>:8:` for novena day 8. Each set has its own counts, so praying the Joyful doesn't touch a half-prayed Sorrowful.

**`isComplete(base)`**: whether all five decades are full.

@@ currentIntention
**`currentIntention()`**: the novena's intention in a novena, otherwise the daily one. **`beforeRosaryHtml(P)`** puts it inside the Prayer Before the Rosary, where the booklet says "Here mention your request".

@@ introHtml
**`introHtml(P)`**: every introductory prayer written out in full. Since the introductory prayers became a row with the swipe box, nothing calls it any more; it's listed under unused functions in [Optimizations & corrections](#/issues).
