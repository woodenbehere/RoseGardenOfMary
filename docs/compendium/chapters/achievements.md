---
title: Achievements
summary: The 32 medals, how each one's date is found from the history, and how they're drawn.
shots: 390-light-6-history
---
There are 32 achievements, listed in `BADGES` ([[achievements/0400-achievements.js]]): days in a row (3 up to 365), Rosaries in all (10 up to 1,000), Hail Marys, two and three Rosaries in a day, all four sets (ever, in a week, in a day), Marian feasts, Five First Saturdays, the months of May and October, Advent and Lent, a Rosary in Latin, reflections, and the novena's halfway point and end.

## Earned, worked out from the history

No achievement is "unlocked" by the code that prays a Rosary. Instead [[earnedDates]] reads the whole history and works out **the date each one was earned**: the day the 7th day in a row was prayed, the 50th Rosary, the first Saturday that made five in a row, and so on. For example:

- **Streaks**: walk the prayed days in order, counting the run; the moment a run reaches 3, 7, 14 … its date is noted.
- **Every day of May**: check that each day from May 1 to May 31 of some year has a Rosary.
- **Lent**: every day from Ash Wednesday to Holy Saturday, using [[easterDate]].
- **A week of mysteries**: for each day, the sets prayed on it and the six days before.

[[evalBadges]] runs this after every change and compares with `state.badges`, the list as it last stood. New ones are announced with a card and falling petals ([[celebrate]]); ones that no longer hold (because a Rosary was unmarked) are quietly taken away. Because everything comes from the history, unmarking, backups and restores can never leave the achievements wrong.

## The medals

Each medal is SVG: a gold disc, an inner ring, and an emblem drawn by `MEDAL_ICON`. The emblems reuse the app's own drawings: the Hail Mary rose ([[rosesAt]]), a crown, a small rosary of ten beads ([[rosaryP]]), stars. A locked medal is drawn in grey with a small padlock ([[medalSvg]]).

```try
id: medals
title: Drawing the medals
kind: art
show: medalSvg, MEDAL_ICON
pull: BADGES
ideas: Make the medals' inner ring thicker | Put three roses on the Psalter medal instead of two
---
const pick = ['first', 'streak7', 'total100', 'psalter', 'twenty', 'feasts', 'may', 'novDone'];
for (const id of pick) {
  const b = BADGES.find(x => x.id === id);
  svg(medalSvg(b, true), { width: 90, caption: b.name });
}
svg(medalSvg(BADGES.find(x => x.id === 'streak365'), false), { width: 90, caption: 'Locked' });
```
