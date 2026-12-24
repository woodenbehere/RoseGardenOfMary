---
title: The today card
summary: Today's mysteries, a rose per Rosary, the four set buttons, and the buttons to pray or mark a Rosary.
shots: 390-light-6-history 390-light-1-home
---
The first card of the Daily Rosary. The chapter [[streaks-and-calendar|Today, streaks and the calendar]] describes it from the user's side.

@@ ^
**`SET_ORDER`**: the four sets in the order the buttons show them. It differs from `SETS` (Joyful, Sorrowful, Glorious, Luminous) because the buttons follow the order of Christ's life: Joyful, Luminous, Sorrowful, Glorious.

**`allFour(list)`**: whether a day's Rosaries include all four sets. It turns the buttons, the roses and that day on the calendar gold.

@@ SET_ICON
**`SET_ICON`**: one small SVG emblem per set, in the same style as the prayer icons (and using the same `hp-o` / `hp-i` / `hp-c` classes, so they colour the same way). A ten-pointed star polygon for the Joyful (the star of Bethlehem); a sun of eight rays for the Luminous; a woven crown of thorns for the Sorrowful (two wavy branches drawn as long point lists, with twelve thorns); a crown for the Glorious.

@@ startRosary
**`startRosary(set)`** opens the prayers sheet for one set. If that set was already **finished** today, its rows are cleared so it starts fresh; if it's **in progress**, it's left as it is and the sheet goes back to your place. When the set changes, or starts fresh, the sections' gold is cleared ([[clearSecGold]]). The choice of set is kept for today in `mysteryChoice`.

@@ drawToday
**`drawToday(st)`** builds the card from the stats:

- The label and today's set, with the reason from [[mysteriesFor]], its first letter made a capital.
- One rose per Rosary today, or one empty bud (the `empty` class greys it).
- The count in words: "No Rosary yet today", "1 Rosary prayed today", "3 Rosaries prayed today".
- The four set buttons: each gets `prayed` if its set was prayed today, and `sug` if it's today's suggestion. The whole row gets `all4` when all are prayed. Their labels for screen readers say all of this in words.
- **Pray the Rosary** / **Mark today's Rosary prayed**, which become "another" once one is prayed, and **Unmark today's Rosary** once there is one.

@@ drawToday / $('prayBtn').onclick
**Pray the Rosary**: with nothing prayed today, it opens the sheet as it is (which resumes a Rosary in progress). After one is prayed, it starts the next set **not yet prayed today**, starting the search with today's set, so a second Rosary on a Monday is the Joyful only if it wasn't the first.

@@ drawToday / $('markBtn').onclick
The other buttons: **Mark** opens the mark pop-up for today ([[openMark]]); each set button starts that set; **Unmark** asks first, then removes the last Rosary of today; and the reflection and "See today" links open their pop-ups.
