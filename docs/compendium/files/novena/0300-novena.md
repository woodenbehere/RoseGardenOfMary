---
title: The 54-Day Novena
summary: Everything in the novena mode: the card, the 54-rose tracker, catching up and praying ahead, each day's pop-up, the list of novenas, and beginning one.
shots: 390-light-7-novena-history 390-light-5-novena-home
---
The whole novena mode. Read [[the-54-day-novena|The 54-Day Novena]] first; it has live examples of the day rules and of catching up.

@@ ^
The small helpers everything else uses:

- **`curNov()`**: the current novena, or `null`.
- **`novCount(n)`**: how many days are prayed.
- **`novNext(n)`**: the first day not yet prayed (days are prayed in order), or `null` when all 54 are.
- **`novSet(d)`**: the mysteries for day `d`, cycling Joyful, Sorrowful, Glorious.
- **`novPhase(d)`** and **`phaseName(d, la)`**: petition for days 1–27, thanksgiving after, and their names in English or Latin.
- **`novSched(n)`**: where you'd be on schedule today: Day 1 on the day Day 1 was prayed, Day 2 the day after, and so on, at most 54. Before Day 1 is prayed it counts from the day the novena was begun. Counting from Day 1 means a novena begun late one evening and started the next morning isn't a day behind from the start.
- **`novRefl(n, i)`**: day `i + 1`'s reflection, if it has one.

@@ prayedTodayDay
**`prayedTodayDay(n)`**: the day, if any, that was prayed today (the latest, if two were). The tracker keeps its glowing ring on that day until midnight, so a glance shows today is done, and the card says "Day 8 of 54 prayed today".

@@ drawNovCard
**`drawNovCard()`**: with no novena yet, an invitation and **Begin a 54-Day Novena**. While editing, a box for the intention. Otherwise:

Its buttons have their own ids (`novEditBtn`, `novEditCancel`, `novEditSave`), different from the daily intention card's. Both cards are always in the page, so a shared id would let `$()` find the hidden daily card's button instead (which is what once made **Edit intention** do nothing here).

@@ drawNovCard / const sched
**Behind, on schedule, or ahead.** `sched` is where you'd be on schedule ([[novSched]]). `diff` is the days prayed minus that: below zero is behind, above zero ahead.

- `status`: "All 54 days complete", "Day 8 of 54 prayed today", or "Day 9 of 54 · Petition".
- `sub`, the line under it: thanks and what comes next; how many days behind or ahead; "thanksgiving begins today" on day 28.
- `extra`: once today's day is prayed, **Catch up: pray Day N** when behind, or **Pray ahead: Day N** otherwise. Praying ahead asks first, explaining that it counts the day early.

@@ drawNovTrack
**`drawNovTrack()`**: the 54 roses, in two halves of 27 (petition and thanksgiving), nine to a row. Each rose gets `on` once prayed (and `gold` on every rose once all 54 are), and `next` for the ring: today's day if one was prayed today, otherwise the next day. A small star marks a day with a reflection. Each rose's label for screen readers says its day, mysteries and whether it's prayed.

@@ onNovBead
**`onNovBead(d)`**: tapping a rose.

- A prayed day opens its pop-up: when it was prayed, its mysteries and phase, its reflection, and buttons to pray it again, write a reflection, or unmark it.
- A day that isn't next just says which day comes next.
- The next day is marked prayed (for a Rosary prayed on a real rosary). If a day was already prayed today and you aren't behind, it asks first, since that would be tomorrow's day.

@@ markNovDay
**`markNovDay(n, d, quiet)`**: records day `d` as prayed now. On the 54th it marks the novena complete, lets the petals fall and says so; on day 27 it says petition is complete. Then it checks the achievements (halfway and done each earn one).

@@ drawNovDayRefl
**`drawNovDayRefl()`**: the reflection part of a day's pop-up.

@@ "$('novTrack').addEventListener"
The tracker's one tap listener, and the day pop-up's buttons. **Unmark** asks first (going back to the day's pop-up if you say no), clears that day, and resets that day's progress through the prayers ([[resetRosaryProgress]]) so the sheet doesn't show it as finished.

@@ drawNovNote
**`drawNovNote()`**: a gentle note when two or more days have passed since the last day prayed, or since the novena began with nothing prayed: "That's all right. Pick up with Day 9 whenever you're ready."

@@ drawNovHist
**`drawNovHist()`**: **Your 54-Day Novenas**, newest first. Each shows Current, Complete or In progress, its intention, a progress bar, its dates, and **Resume** or **View** to make it the current one.

@@ "$('novPrayBtn').onclick"
**Today's Novena Rosary** opens the prayers for today's day if one was prayed today (to look at it or pray it again), otherwise the next day.

@@ drawNewPick
**Beginning a novena.** [[openNew]] opens the pop-up; intentions waiting in the journal are offered as chips (`drawNewPick`), and tapping one fills in the box.

@@ "$('newGo').onclick"
**Begin**: makes a new novena (today as its start, 54 empty days), marks the journal intention used for it, makes it current, switches to the novena mode, and saves. An unfinished novena isn't lost: it stays in the list to be resumed.
