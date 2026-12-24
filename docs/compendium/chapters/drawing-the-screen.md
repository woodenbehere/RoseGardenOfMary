---
title: Drawing the home screen
summary: How render() redraws the cards from the saved data after every change.
shots: 390-light-1-home
---
The home screen is never patched piece by piece. After anything changes, the app calls [[render]], which **redraws every card** for the current mode from `state`:

- In the Daily Rosary: [[drawToday]], [[drawIntent]], [[drawDailyNote]], [[drawStats]] and [[drawCal]].
- In the 54-Day Novena: [[drawNovCard]], [[drawNovTrack]], [[drawNovNote]] and [[drawNovHist]].
- In both: [[drawBadges]].

Each draw function builds its card's HTML as a string and sets it in one go, then attaches what its buttons do. With only a few cards, and each a few dozen elements, this takes a millisecond or two, and it means a card can never show a stale number: whatever `state` says is what you see.

## Both modes in one page

Both modes' cards are always in the page. `render` sets `data-mode` on the `<body>`, and the stylesheet hides the cards marked `only-daily` or `only-novena` that don't belong to the mode. Switching modes is just [[setMode]], which saves the choice and calls `render`.

## Pop-ups

The pop-ups (the prayers sheet, a calendar day, marking a Rosary, reflections, the journal, an achievement) are also already in the page, hidden. [[show]] and [[hide]] flip their `hidden` attribute. Tapping the dark area around a pop-up, or pressing Escape on a keyboard, closes it.

## The toast

Short messages ("Rosary complete. Thanks be to God.") appear at the bottom for three seconds through [[toast]]. It reuses one element, marked `role="status"` so a screen reader reads it out.
