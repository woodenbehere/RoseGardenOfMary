---
title: Pop-ups, sections and the prayer text
summary: Sheets and dialogs, the collapsible sections, the prayers' text, the finish box, the petals and the toast.
---
@@ ^
**Pop-ups.** An `overlay` covers the screen with a dimmed background. On it, a `sheet` sits at the bottom of the screen with rounded top corners, as phone sheets do, with a sticky header (`sheet-head`) that stays put while the sheet scrolls, and a round × to close.

@@ ".daychips {"
**The novena's day chips**: one row that scrolls sideways, today's filled in blue, prayed days marked.

@@ "details {"
**The sections**: each is a `<details>`, which opens and closes by itself with no script. The `summary` is the tappable title, with a numbered circle and a + that turns into − when open (`details[open] > summary::after`).

@@ ".prayer {"
**The prayer text** in the body serif, a little larger than the rest, with the instructions (`rub`) smaller and muted.

@@ ".dialog {"
**Dialogs**: the smaller sheets (mark a Rosary, confirm, a calendar day), their rows of buttons, the tick box, and the list of a day's Rosaries.

@@ ".done-box {"
**The finish box** at the end of the prayers, in a pale gold. Then the novena's information box at the top of its prayers.

@@ ".petal-fall {"
**Falling petals**: each petal is a small rounded shape that falls from the top while drifting sideways (`--dx`) and spinning (`--rot`), the numbers [[celebrate]] gives each one.

@@ ".toast {"
**The toast**: a dark pill at the bottom, kept above the iPhone's home bar.
