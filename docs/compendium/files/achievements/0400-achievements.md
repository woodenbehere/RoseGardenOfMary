---
title: Achievements
summary: The 32 achievements, how each one's date is found from the history, the medals, and the card that announces them.
shots: 390-light-6-history
---
Read [[achievements|Achievements]] first; it has a live example of the medals.

@@ ^
**`B(id, name, hint, icon, label)`** makes one achievement's entry; **`BADGES`** lists all 32 in the order they're shown. `icon` names the emblem drawn on the medal, and `label` is the number or word on it ("7", "1,000", "May").

@@ earnedDates
**`earnedDates()`** reads the whole history and returns, for each achievement earned, **when** it was earned. It starts with the Rosaries in time order (`R`) and by day (`m`).

- **First Rosary**: the first one's time.
- **Days in a row**: walks the prayed days, counting the run; when the run first reaches 3, 7, 14, 30, 54, 100 or 365, that day's first Rosary is the date.
- **Rosaries in all**: the 10th, 50th … Rosary's time, by position in `R`.
- **Hail Marys**: 1,000 Hail Marys is reached during the 19th Rosary (`⌈1000 ÷ 53⌉`), so its time is the date.

@@ earnedDates / for (const k of days) {
- **Two and three in a day**: the second or third Rosary of the first day with that many.
- **All twenty in a day**: the Rosary that brought a single day's sets to four.

@@ earnedDates / const s = new Set();
- **All four mysteries**: the Rosary that first made four sets, ever.
- **A week of mysteries**: for each day, the sets of the six days before it plus that day's, until four are found.

@@ earnedDates / oct7
- **Our Lady of the Rosary**: any Rosary on October 7.
- **Feasts of Our Lady**: a Rosary on each of January 1, March 25, August 15, September 8 and December 8 (in any years); the date is the last of the five.

@@ earnedDates / five first Saturdays
- **Five First Saturdays**: the first Saturdays prayed (a Saturday on the 1st to the 7th), as month numbers; five consecutive months in a row earns it.

@@ earnedDates / every day of a span
- **Every day of a span**: `full(a, b)` checks every day from `a` to `b` has a Rosary. It's used, for each year with any Rosaries, for May, October, Advent (its First Sunday to December 24) and Lent (Ash Wednesday to Holy Saturday, from [[easterDate]]).

@@ earnedDates / r.lang === 'la'
- **Ave Maria**: the first Rosary prayed in Latin.
- **Reflections**: the first and tenth reflections written, daily and novena ones together, by when they were saved.
- **Petition Offered** and **54-Day Novena**: the first novena with its first 27, or all 54, days prayed; the date is the last of those days.

@@ evalBadges
**`evalBadges(announce)`** compares what `earnedDates` found with `state.badges`:

- newly earned: stored, and announced if `announce` is true;
- earned with a different date (history changed): the date is corrected;
- no longer earned (a Rosary was unmarked): removed.

It's called with `announce` after praying, marking or writing, and without it at start-up and after a restore, so opening the app never fires a pile of celebrations.

@@ rosesAt
**The medals.** The emblems are built from a few drawing helpers, in the style of the app's other icons:

- **`rosesAt(points, size)`**: the Hail Mary rose at each point, in the medal's colours (`m-rose`, `m-rosei`).
- **`crownP(x, y, s)`**: a crown with a rose jewel.
- **`rosaryP(cy, r, label)`**: ten beads in a ring with a cross below, and a number in the middle.
- **`txt`** and **`starP`**: a line of text and a star.

@@ MEDAL_ICON
**`MEDAL_ICON`**: for each kind of emblem, a function that draws it from the achievement (so it can use its label). For example `crown` draws a crown with the number of days under it, and `wreath` a wreath of ten leaves and five small roses around the month.

@@ medalSvg
**`medalSvg(b, on)`**: the whole medal: a gold disc, an inner ring, the emblem, and, when locked, the `locked` class (which turns it grey) and a small padlock.

@@ drawBadges
**`drawBadges()`**: the achievements card, "12 of 32 earned", and a button per medal. Tapping one opens its card.

@@ badgeQueue
**The card.** `showBadges(list, fresh)` queues one or more achievements; **`nextBadge()`** shows them one at a time: "Achievement unlocked" (with petals) for a new one, "Achievement" or "Not yet earned" for one tapped on. Its button says "Thanks be to God" for a new one; pressing it shows the next in the queue, or closes the card when none are left.
