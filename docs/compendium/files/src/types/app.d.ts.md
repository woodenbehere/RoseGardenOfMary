---
title: Types for the editor
summary: The shape of the saved data, so VS Code can autocomplete it.
---
@@ ^
TypeScript-style descriptions of the saved data: a `Rosary`, a `Reflection`, a `Novena`, a `JournalEntry`, the whole `AppState`, and today's `PrayerProgress`. Nothing runs from this file and the build ignores it. Two comments in the code, `/** @type {AppState} */` above `state` and `/** @type {PrayerProgress} */` above `hmState`, tell VS Code to use them, so typing `state.` lists its fields, and hovering over one explains it.
