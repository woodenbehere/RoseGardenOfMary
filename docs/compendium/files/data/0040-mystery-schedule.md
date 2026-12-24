---
title: Which mysteries on which day
summary: Easter for any year, the First Sunday of Advent, and the mysteries for any day.
---
See [[the-mystery-schedule|Which mysteries on which day]], which has live examples of all three functions.

@@ ^
The comment gives the schedule from the prayer booklet, which [[mysteriesFor]] follows.

@@ easterDate
**`easterDate(y)`**: Easter Sunday in year `y`, by the Anonymous Gregorian algorithm. Each letter is one step of the calculation: `a` is the year's place in the moon's 19-year cycle; `b`, `c`, `d`, `e`, `f`, `g` correct for the century and the Gregorian calendar's leap years; `h` finds the paschal full moon; `i`, `k`, `l` find the Sunday after it; `m` handles a rare correction. `mo` and `da` are the month and day.

@@ adventStart
**`adventStart(y)`**: the First Sunday of Advent, the fourth Sunday before Christmas. `xmas.getDay() || 7` is how many days Christmas is after the Sunday before it (a Christmas on Sunday counts as 7, so Advent's last Sunday is the week before); 21 more days back is the first.

@@ mysteriesFor
**`mysteriesFor(date)`**: the set for a day, and why, in English and Latin.

- First, from Ash Wednesday (46 days before Easter) up to, but not including, Easter Sunday: the Sorrowful, every day.
- On Sundays: the Joyful from the First Sunday of Advent to the year's end, and from January to Lent; otherwise the Glorious.
- Other days by the weekday list: Monday Joyful, Tuesday Sorrowful, Wednesday Glorious, Thursday Luminous, Friday Sorrowful, Saturday Joyful.

One small slip: a Sunday between New Year's Day and Epiphany gets the right mysteries (Joyful) but its reason reads "from Epiphany until Lent". It's listed under [Optimizations & corrections](#/issues).
