---
title: The 54-Day Novena
summary: Twenty-seven days of petition and twenty-seven of thanksgiving: how days are counted, caught up and prayed ahead.
shots: 390-light-7-novena-history 390-light-4-novena
---
The 54-Day Rosary Novena is a Rosary a day for 54 days: the first 27 in **petition** for a grace, the last 27 in **thanksgiving**, whether or not it has been granted. The mysteries go Joyful, Sorrowful, Glorious in turn from Day 1, so each row of nine days on the tracker is three of each.

!shot 390-light-7-novena-history | A novena on day 21

## A novena's record

Each novena is kept in `state.novenas` ([[saved-data|The saved data]]): its intention, the day it was begun, and `days`, a list of 54 entries, each either `null` or the time that day was prayed. Several novenas can be kept; one is current. Finished or not, the rest stay in **Your 54-Day Novenas** and can be resumed.

The helpers in [[novena/0300-novena.js]] answer the usual questions:

| Function | Answers |
|---|---|
| [[novCount]] | How many days are prayed |
| [[novNext]] | The next day not yet prayed (or `null` when all 54 are) |
| [[novSet]] | Which mysteries a day has: `NOV_SETS[(day - 1) % 3]` |
| [[novPhase]] | Petition (days 1–27) or thanksgiving (28–54) |
| [[prayedTodayDay]] | Which day, if any, was prayed today |

```try
id: nov-days
title: The novena's days
kind: rules
show: novSet, novPhase, NOV_SETS
ideas: Make the novena use all four sets: add 'Luminous' to NOV_SETS and change `% 3` to `% 4` | Make petition 30 days
---
const rows = [];
for (const d of [1, 2, 3, 4, 9, 10, 27, 28, 29, 53, 54]) rows.push([d, novSet(d), novPhase(d)]);
table(rows, ['Day', 'Mysteries', 'Part']);
```

## Days are prayed in order

Days can only be marked in order: the next one is always [[novNext]]. Tapping a later rose says "Day 8 comes next". Finishing the prayers for a day that isn't next (re-praying an earlier day, say) doesn't change the tracker ([[finishRosary]]).

The day prayed today keeps its **glowing ring until midnight**, rather than the ring jumping straight to tomorrow's day, so a glance shows today is done.

## Catching up and praying ahead

A missed day doesn't break the novena: you pick up where you left off. But it's good to know where you stand, so [[drawNovCard]] compares the days prayed with where you'd be **on schedule**:

```
on schedule today = days since Day 1 was prayed + 1      (at most 54)
difference        = days prayed − on schedule
```

Until Day 1 is prayed, the count starts from the day the novena was begun. Counting from Day 1 means a novena begun late one evening and started the next morning isn't behind from the start ([[novSched]]).

- Below zero, you're **behind**. Once today's day is prayed, a **Catch up: pray Day N** button appears, so a second Rosary today can make up a missed day.
- At zero or above, a **Pray ahead: Day N** button appears instead (it asks first), for when you know tomorrow will be hard.

Catching up works one day at a time, so a long gap can be made up over several days rather than all at once.

```try
id: catch-up
title: Behind, on schedule, or ahead
kind: rules
show: novSched
inputs: Missed a day = 0 | On schedule = 1 | One ahead = 2
ideas: Count from the day the novena was begun instead: change `n.days[0] ? dk(n.days[0]) : dk(n.start)` to `dk(n.start)` | Begin it 30 days ago
---
const today = todayK(), day1 = addDays(today, -7);       // Day 1 prayed a week ago: today is Day 8 on schedule
const prayed = [7, 8, 9][input];
const n = { start: addDays(today, -8) + 'T23:00:00', days: Array.from({ length: 54 }, (_, i) => (i < prayed ? addDays(day1, i) + 'T09:00:00' : null)) };
const sched = novSched(n), diff = prayed - sched;
print(`Begun the evening of ${n.start.slice(0, 10)}, Day 1 prayed ${day1}. On schedule today is Day ${sched}; ${prayed} days are prayed.`);
print(diff < 0 ? `${-diff} day behind: once today's day is prayed, "Catch up: pray Day ${prayed + 1}" appears.`
  : diff > 0 ? `${diff} day ahead: "Pray ahead: Day ${prayed + 1}" is offered.`
  : `On schedule: "Pray ahead: Day ${prayed + 1}" is offered once today's is prayed.`);
```

## The novena's prayers

The prayers sheet works the same for a novena day, with three differences:

- The **Offering of the Crown of Roses** is added to the introductory prayers, and the **Spiritual Communion and closing offering** to the closing prayers ([[novOfferings]]). Their words change with the day's mysteries (snow-white buds, blood-red roses, or full-blown white roses tinged with red) and with petition or thanksgiving.
- Your novena intention goes into the closing offering.
- A row of 54 **day chips** across the top lets you look at any day's prayers.

!shot 390-light-4-novena | A novena day's prayers, with the day chips and the Crown of Roses offering
