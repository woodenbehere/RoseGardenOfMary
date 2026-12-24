---
title: The next-prayer box
summary: The words of the prayer you're on, shown under its row, following you as you pray.
shots: 390-light-2-praying
---
@@ ^
**`updateNext()`** finds the **first row that isn't full**, in the order of the sheet (introductory, the five decades, closing), and puts the box in that row's slot; every other slot is emptied. So the box is always under the prayer you're on, and disappears once everything is said.

The box holds the prayer's name and count ("Next · Hail Mary · 4 of 10"), a hint that it can be swiped, and the prayer's words:

- the Prayer Before the Rosary with your intention in it;
- the novena's offerings for this day;
- the Prayer to Saint Joseph line by line (each line a `<span>` that the stylesheet keeps whole where it fits);
- any other prayer through [[rh]], so the V. | R. bolding applies.

`aria-live="polite"` makes a screen reader read the new prayer when it changes. Last, it redraws the header rosary ([[drawMeter]]), since a step has been taken.
