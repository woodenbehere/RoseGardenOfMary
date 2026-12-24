---
title: Core
summary: Setup, the saved data, dates and days, the list of Rosaries with its stats, and render().
---
The foundations everything else stands on. The chapters [[saved-data|The saved data]], [[days-and-dates|Days and dates]] and [[drawing-the-screen|Drawing the home screen]] explain the ideas.

- [[core/0100-setup-and-saved-data.js]] loads `state` from the phone's storage.
- [[core/0110-dates.js]] turns dates into day keys like `2026-12-23` and back, and holds [[save]].
- [[core/0120-rosaries.js]] adds and removes Rosaries and works out the streaks.
- [[core/0450-render.js]] redraws the home screen. It's numbered after the daily, novena and achievements files because it calls their draw functions.
