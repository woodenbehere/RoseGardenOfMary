---
title: The prayers sheet
summary: How a Rosary is laid out as rows of icons, how each tap is counted, how the next-prayer box follows you, and how a Rosary is finished and counted.
shots: 390-light-2-praying 390-light-4-novena
---
The prayers sheet is where the Rosary is prayed. [[drawPrayers]] builds it in three sections:

1. **Introductory Prayers**: one row of icons.
2. **The Mysteries**: five decades, each with its name, fruit, Scriptural Rosary verses (tap + to open) and its own row of icons.
3. **Closing Prayers**: one row of icons.

Below them, the **finish box** ([[doneBox]]).

!shot 390-light-2-praying | The Introductory Prayers row, with the next-prayer box under it

## A row is a list of prayers

Each row is a list of short codes, one per prayer, defined in [[prayers/0510-prayer-rows.js]]:

| Row | Codes |
|---|---|
| A decade (`DEC_SEQ`) | `of` Our Father, ten `hm` Hail Marys, `gb` Glory Be, `fp` Fatima Prayer, `pp` Pardon Prayer |
| Introductory (`INTRO_SEQ`) | `sc` Sign of the Cross, `pb` Prayer Before the Rosary, `ap` Apostles' Creed, `of`, three `hm` (for faith, hope and charity), `gb`, `fp`, `pp` |
| Closing (`CLOSE_SEQ`) | `hq` Hail, Holy Queen, `pa` Prayer after the Rosary, `sj` Prayer to Saint Joseph, `jm` Jesus, Mary, and Joseph |

In the novena, the introductory row gains `co` (the Offering of the Crown of Roses) and the closing row gains `cl` (the closing offering). [[seqFor]] picks the right list for a row.

Each code has an icon in `DEC_ICON`; the Hail Marys use the rose from [[roseIcon]].

```try
id: dec-icons
title: Every prayer's icon
kind: art
show: DEC_ICON, decIcon
ideas: Make the Glory Be's cross wider: change `h11` and `h-11` | Give the Fatima Prayer heart a second flame
---
const keys = ['sc', 'co', 'pb', 'ap', 'of', 'hm', 'gb', 'fp', 'pp', 'hq', 'pa', 'cl', 'sj', 'jm'];
for (const k of keys) svg(decIcon(k), { width: 64, caption: k });
```

## Counting: one number per row

Progress isn't kept as "which icons are lit" but as **one number per row**: how many of its prayers are said. They're kept in `hmState.c`, by row key:

- Daily Rosary: `d:Joyful:1` … `d:Joyful:5` for the decades, `d:Joyful:i` for the introductory row, `d:Joyful:c` for the closing row.
- Novena: `n:<novena id>:<day>:1` and so on.

A row with the number 4 has its first four icons lit. Tapping the **newest** lit icon takes it back; tapping any other icon says the next prayer ([[setBeads]]). Saying prayers out of order isn't possible, and doesn't need to be.

[[hmCounts]] returns these numbers, and **clears them when the day changes**: progress through the prayers is kept for today only. Close the sheet halfway, reopen it later today, and you're back where you were ([[resumePlace]]).

## The next-prayer box

Under the row you're on, [[updateNext]] shows the **next prayer's words**, with its name and count ("Hail Mary · 4 of 10"). It finds the first row that isn't full and puts the box under it. Swipe the box left to say it and move on, right to go back ([[stepBead]]); see [[swipe-and-controller|Swiping and the controller]].

After each tap, [[alignNext]] keeps your place at the top of the sheet: when a row is finished, its section closes and the next one opens, and the next prayer slides up just under the header. A spacer at the bottom (`#praySpacer`) gives the last prayers room to reach the top too.

## Gold

Finished things turn gold: a finished row's icons, a finished decade's name and verses, and a finished section's title ([[applySecDone]]). Opening a later section yourself also turns the sections before it gold, for those who pray from memory and only use part of the sheet.

## Finishing and counting

A Rosary counts **only** when you press **Rosary prayed** in the finish box, after all five decades are lit ([[isComplete]]). [[finishRosary]]:

- In the Daily Rosary, adds a Rosary to the history with `src: 'app'` ([[addRosary]]), which redraws the home screen and checks for new achievements.
- In the novena, marks that day prayed, but only if it's the **next** day of the novena ([[markNovDay]]). Praying an earlier or later day's prayers again doesn't change the tracker.

The record it made is remembered in `hmState.rec`. If you then take back an icon, so the Rosary is no longer complete, [[checkRosary]] un-counts it: the Rosary leaves the history, or the novena day is unmarked. And unmarking today's Rosary from the home screen resets today's prayers ([[resetDailyPrayers]]). So the count and the lit icons can never disagree.
