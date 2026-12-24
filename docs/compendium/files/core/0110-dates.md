---
title: Dates and days
summary: Day keys like 2026-12-23, moving between days, formatting dates for people, and saving.
---
How the app writes and compares days. The chapter [[days-and-dates|Days and dates]] explains why days are text.

@@ ^
**`pad(n)`** writes a number with at least two digits: `7` becomes `07`.

**`dk(d)`** makes a **day key** from any date or time: `YYYY-MM-DD` in the phone's own time zone. It reads `getFullYear`, `getMonth` and `getDate`, which are local, rather than slicing `toISOString()`, which is UTC and would put an evening Rosary in America on the next day.

**`fromDk(k)`** goes the other way: a key back to a date, at local midnight.

@@ addDays
**`addDays(k, n)`** moves a key by `n` days (negative to go back). It goes through a `Date` and `setDate`, which handles month and year ends: `addDays('2026-12-31', 1)` is `2027-01-01`.

**`todayK()`** is today's key; **`daysBetween(a, b)`** counts days from one key to another. It rounds because a day with a daylight-saving change is 23 or 25 hours long.

@@ fmtDate
Dates for people to read, in the phone's own language and style through `toLocaleDateString`: `fmtDate` ("Wed, Dec 23, 2026"), `fmtLong` ("Wednesday, December 23"), `fmtShort` ("Dec 23"), `fmtTime` ("8:05 PM"), and `num` for numbers with thousands separators ("2,597").

@@ save
**`save()`** stamps `updatedAt` and writes `state` to the phone's storage as text. If storage refuses (full, or private browsing), the app carries on; the change just isn't kept.
