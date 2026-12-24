---
title: The calendar
summary: A month of days coloured by how much was prayed, and the pop-up for one day.
shots: 390-light-6-history
---
See [[streaks-and-calendar|Today, streaks and the calendar]] for what the colours mean.

@@ ^
**`calMonth`** is the month being shown, `{ y, m }`; it starts at this month, and is reset to it when the day changes.

@@ drawCal
**`drawCal(st)`** draws a month:

- `days` in the month (`new Date(y, m + 1, 0)` is the last day of month `m`), and `lead`, how many blank cells before the 1st (the weekday it falls on).
- How far back the arrows go: to the first Rosary's month, or twelve months back, whichever is earlier; and forward to this month. Months are counted as `year × 12 + month`, so stepping back from January is just subtracting 1.
- Each day gets its classes: `p4` (all four sets: gold), `p2` (two or more), `p1` (one), `today`, `future` (disabled), and a star if it has a reflection. Its label for screen readers says the same in words: "Tuesday, December 22, 4 Rosaries, all four mysteries".
- The legend and the count of days prayed this month.

@@ "$('calCard').addEventListener"
One listener on the whole card opens whichever day is tapped.

@@ openCalDay
**`openCalDay(k)`** and **`drawCalDay()`**: the pop-up for one day. It lists the Rosaries that day, each with its time, whether it was "prayed here" or "marked from a rosary", the language, and an **Unmark** button; the day's reflection; and a button to add a Rosary: "I prayed a Rosary this day" for a past day.

@@ "$('calDayList').addEventListener"
**Unmark** from the day pop-up: the pop-up closes, the confirm box asks, and the pop-up reopens afterwards, whichever is chosen, so you're back where you were.

@@ "$('calDayClose').onclick"
The pop-up's other buttons: close; open the reflection (which comes back to the day afterwards); and add a Rosary ([[openMark]]).
