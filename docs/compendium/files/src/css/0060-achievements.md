---
title: Achievements
summary: The grid of medals, their colours, locked medals, and the big medal on the card.
shots: 390-light-6-history
---
@@ ^
**The grid**: `repeat(auto-fill, minmax(98px, 1fr))` fits as many medals to a row as there's room for: three on a phone, more unfolded. Each is a button with the medal, its name and the date it was earned. A locked one's name is faded.

@@ ".medal .m-bg {"
**The medal's parts**, by class: the gold disc (`m-bg`), the inner ring, the dark gold of the emblem's lines and text, the rose petals (`m-rose`, `m-rosei`) and leaves.

@@ ".medal.locked .m-bg {"
**Locked**: every part turns the grey of an unprayed bud, and the padlock is drawn in the muted text colour.

@@ ".badge-big svg {"
**The big medal** on the achievement card, which grows and turns into place (`medalin`).
