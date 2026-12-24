---
title: Today, streaks and the calendar
summary: The today card and its four set buttons, the stats, the gentle notes, and the calendar's colours.
shots: 390-light-6-history 390-dark-6-history
---
Everything on the Daily Rosary screen is worked out fresh from the list of Rosaries each time it's drawn ([[stats]]).

!shot 390-light-6-history | The Daily Rosary screen with a few weeks of history

## The today card

[[drawToday]] shows:

- **Today's mysteries** and why ([[mysteriesFor]]).
- **A rose for each Rosary** prayed today, or one empty bud.
- **The four set buttons**, one per set of mysteries, each with its own icon (`SET_ICON`): a star for the Joyful, rays of light for the Luminous, a crown of thorns for the Sorrowful, a crown for the Glorious. A set prayed today glows rose; today's suggested set is outlined. When all four are prayed today, the buttons and the roses turn **gold** ([[allFour]]).
- **Pray the Rosary**. Once a Rosary is prayed today, it becomes **Pray another Rosary**, which starts the next set not yet prayed today, today's set first ([[startRosary]]).
- **Mark today's Rosary prayed**, for a Rosary prayed on a real rosary ([[openMark]]).

```try
id: set-icons
title: The four set icons
kind: art
show: SET_ICON
ideas: Give the Joyful star more points | Make the Luminous rays longer: change `V-22` to `V-25` | Lower the Glorious crown's middle point: change `L0,-19`
---
for (const s of SET_ORDER) svg(SET_ICON[s], { width: 80, caption: s });
```

## Stats

[[drawStats]] shows six numbers: today, days in a row, the longest streak, Rosaries in all, Hail Marys (53 per Rosary: three in the introductory prayers and fifty in the decades), and reflections written; and under them, how many times each set has been prayed.

How streaks are counted is in [[days-and-dates|Days and dates]]. In short, a streak isn't broken until a whole day passes without a Rosary.

## Gentle notes

[[drawDailyNote]] shows a short note under the today card on a day not yet prayed: "You've prayed 12 days in a row. Today is still open whenever you're ready." after a streak, or, after a gap, a reminder that missed days happen to everyone. It says nothing on a day already prayed.

## The calendar

[[drawCal]] draws one month. Each day prayed is coloured by how much:

| Colour | Means |
|---|---|
| Pale rose | One Rosary |
| Deep rose | Two or more |
| **Gold** | All four sets of mysteries that day |
| A small gold star | A reflection was written that day |
| A ring | Today |

The arrows go back as far as the first Rosary (or a year, whichever is further) and forward to this month. Days in the future can't be tapped.

Tapping a day opens it ([[openCalDay]]): the Rosaries prayed that day, with their times, whether each was prayed in the app or marked, and in which language; its reflection; and **I prayed a Rosary this day**, to add one that was missed. A Rosary added for a past day is timed at noon that day, so time zones can never push it onto the next day.
