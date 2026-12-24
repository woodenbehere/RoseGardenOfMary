---
title: Which mysteries on which day
summary: The weekday schedule, the seasons that change it, and how Easter is worked out for any year.
---
The today card always names today's mysteries, and the prayers sheet starts with them. [[mysteriesFor]] decides, following the schedule in the prayer booklet:

| Day | Mysteries |
|---|---|
| Monday and Saturday | Joyful |
| Tuesday and Friday | Sorrowful |
| Wednesday | Glorious |
| Thursday | Luminous |
| Sunday | Joyful in Advent and Christmastide (into January, until Epiphany), and from Epiphany to Lent; Glorious from Easter to Advent |
| Every day from Ash Wednesday to Holy Saturday | Sorrowful |

It returns the set and the reason, in English and Latin ("said on Wednesdays", "said daily during Lent"), which the today card shows under the name.

## Finding Easter

Lent and Easter move every year, so the app has to work out Easter Sunday for any year. [[easterDate]] does it with the **Anonymous Gregorian algorithm** (published in *Nature* in 1876): a fixed series of whole-number divisions that tracks the 19-year cycle of the moon and the leap-year corrections of the Gregorian calendar, and lands on the Sunday after the paschal full moon. Ash Wednesday is then 46 days before Easter.

[[adventStart]] finds the First Sunday of Advent: the fourth Sunday before Christmas.

```try
id: easter
title: Easter, Ash Wednesday and Advent for any year
kind: rules
show: easterDate, adventStart
ideas: Add 2100 and 2200 to the years | Ash Wednesday is 46 days before Easter: try 40 and see why it isn't
---
const f = d => d.toDateString().slice(4);
const rows = [2025, 2026, 2027, 2028, 2029, 2030, 2038, 2049].map(y => {
  const e = easterDate(y), ash = new Date(y, e.getMonth(), e.getDate() - 46);
  return [y, f(ash), f(e), f(adventStart(y))];
});
table(rows, ['Year', 'Ash Wednesday', 'Easter Sunday', 'First Sunday of Advent']);
```

```try
id: schedule
title: A fortnight of mysteries
kind: rules
show: mysteriesFor
inputs: Now = 0 | Lent 2027 = 1 | Advent 2026 = 2
ideas: Give Thursdays the Joyful Mysteries: change `'Luminous'` in the weekday list | Make Sundays in Lent Glorious
---
const start = [new Date(), new Date(2027, 1, 7), new Date(2026, 10, 24)][input];
const rows = [];
for (let i = 0; i < 14; i++) {
  const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i), m = mysteriesFor(d);
  rows.push([d.toDateString().slice(0, 10), m.set, m.why]);
}
table(rows, ['Day', 'Mysteries', 'Why']);
```

## Praying a different set

The schedule is only a suggestion. The four set buttons on the today card, and the "Mysteries to pray" list at the top of the prayers sheet, pray any set. The choice is kept for today only (`mysteryChoice`, in [[prayMs]]), and the sheet then says "your choice; today's suggestion is the …".

The novena doesn't use this schedule at all: its days go Joyful, Sorrowful, Glorious in turn from Day 1 ([[novSet]]).
