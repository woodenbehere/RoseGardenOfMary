---
title: The list of Rosaries
summary: Grouping Rosaries by day, adding and removing one, the stats and streaks, and the rose and star drawings.
---
Everything about the list of Rosaries in `state.rosaries`. The streak counting is explained in [[days-and-dates|Days and dates]].

@@ ^
**`byDay()`** groups the Rosaries by their `day` key, each day's in time order: `{ '2026-12-23': [r1, r2], … }`. Most screens start from this.

**`sortedRosaries()`** is every Rosary in time order (a copy, so sorting it doesn't change the saved order).

@@ addRosary
**`addRosary({ set, lang, src, at })`** adds one Rosary: now, unless `at` gives a time. `src` is `app` when it was prayed in the prayers sheet, `mark` when marked from a real rosary. It saves, redraws the home screen, and checks for new achievements (`evalBadges(true)` announces any). It returns the new record so the prayers sheet can remember which Rosary its prayers made.

@@ removeRosary
**`removeRosary(id, keepPrayers)`** takes one out. If it was today's, today's prayers are reset too ([[resetDailyPrayers]]): the icons go dark and the gold goes, so the prayers sheet can never show a Rosary as complete that the history doesn't count. The prayers sheet passes `keepPrayers` when it's the one un-counting (because an icon was taken back), since its icons are already right.

@@ stats
**`stats()`** works out everything the Daily Rosary screen shows, fresh each time:

- `longest`: walks the prayed days in order; while each is the day after the last, the run grows, otherwise it starts again at 1.
- `cur`, days in a row: starts at today if today is prayed, else yesterday, and counts back while each day has a Rosary. Starting at yesterday means the streak isn't broken until a whole day has passed.
- `today`, `total`, `hm` (Hail Marys, 53 a Rosary), and `sets`, how often each set has been prayed.

It also returns `m` (from `byDay`) and `days` (the prayed days in order), which the calendar and notes reuse.

@@ setName
**`setName(set, la)`**: "Joyful Mysteries" or "Mysteria Gaudiosa".

@@ roseIcon
**`roseIcon()`**: the rose drawn for every Hail Mary, and in many other places. Five large petals (`hp-o`, outer) are ellipses rotated 72° apart; five smaller ones (`hp-i`, inner) sit between them, turned a further 36°; and a curl (`hp-c`) at the centre. The colours come from the stylesheet through those classes, so the same rose can be pink, gold, or an empty grey bud. Try changing it in [[welcome|the first live example]].

@@ STAR_PTS
**`STAR_PTS`**: a five-pointed star's ten corners. **`starSvg(cls)`** draws it: the small gold star that marks a day or novena day with a reflection.
