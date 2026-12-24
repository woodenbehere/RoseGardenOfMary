---
title: Days and dates
summary: What counts as "today", how days are written, and how streaks are counted from them.
---
A Rosary counts for the day it was prayed **on this phone's clock**, from midnight to midnight. A Rosary at 11:58 pm counts for today; one at 12:02 am counts for tomorrow.

## Day keys

The app writes a day as text, `YYYY-MM-DD`, made by [[dk]]. It uses the phone's local date, not UTC, so a Rosary at 9 pm in Louisiana doesn't land on the next day. [[fromDk]] turns the text back into a date at midnight; [[addDays]] moves a key by whole days; [[daysBetween]] counts the days between two keys.

Text keys sort in date order, compare with `<` and `>`, and work as object keys, which is why the calendar, reflections and streaks all use them.

## Streaks

[[stats]] groups the Rosaries by day and then:

- **Longest streak**: walks the prayed days in order, adding one while each day is the day after the last, and starting again at 1 when there's a gap.
- **Days in a row** (the current streak): starts at today if today is prayed, or **yesterday** if it isn't. Today isn't over yet, so a streak isn't broken until a whole day passes without a Rosary. Then it counts back one day at a time while each is prayed.

```try
id: streaks
title: Counting days in a row
kind: logic
show: stats
inputs: Prayed today = 0 | Missed today so far = 1 | Missed yesterday = 2
ideas: Give `prayed` a gap in the middle and watch the longest streak split | Make the current streak start only at today: remove the `m[addDays(t, -1)]` part
---
// a few weeks of Rosaries, ending `input` days ago
const t = todayK(), rosaries = [];
const prayed = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16];   // days ago
for (const ago of prayed) {
  if (ago < input) continue;
  const day = addDays(t, -ago);
  rosaries.push({ id: 'r' + ago, at: day + 'T08:00:00', day, set: 'Joyful', lang: 'en', src: 'mark' });
}
state = { rosaries, reflections: {}, novenas: [] };
const st = stats();
table([[st.today, st.cur, st.longest, st.total]], ['Today', 'Days in a row', 'Longest streak', 'Rosaries in all']);
print('Days prayed: ' + st.days.join(', '));
```

## When the day changes while the app is open

If the app is left open past midnight, the home screen would still show yesterday as today. [[app/0650-pin-lock.js]] checks every minute, and whenever the app comes back to the front, whether the day has changed, and if so redraws everything. Today's progress through the prayers ([[hmCounts]]) clears itself the first time it's read on a new day.

## The novena's own calendar

The 54-Day Novena counts its days from the day it was begun: on schedule, today is day `daysBetween(start, today) + 1`. The chapter [[the-54-day-novena|The 54-Day Novena]] explains how catching up and praying ahead use that.
