---
title: Marking a Rosary prayed
summary: Counting a Rosary prayed on a real rosary, today or on a past day.
---
@@ ^
**`openMark(k)`** opens the mark pop-up for day `k`. The list of sets starts at that day's suggested mysteries, labelled "(today)" or "(that day)"; the Latin box starts ticked if the app is in Latin.

@@ "$('markGo').onclick"
**Mark**: today's Rosary is timed now; a past day's is timed at **noon** that day. Noon keeps it safely inside the day whatever the time zone. It's added with `src: 'mark'` ([[addRosary]]), and the toast says which one it was: "Rosary 2 for today is marked. God bless you."
