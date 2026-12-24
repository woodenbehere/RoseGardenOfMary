---
title: Pop-ups, the toast and the petals
summary: Showing and hiding pop-ups, the message at the bottom, and the falling petals for an achievement.
---
@@ ^
**`show(id)`** and **`hide(id)`** flip a pop-up's `hidden` attribute. Every pop-up is already in the page; only whether it's visible changes.

@@ "document.querySelectorAll('.overlay')"
Tapping the dark area around a pop-up (the overlay itself, not anything inside it) closes it. If it's an achievement card, the queue of further cards is dropped too, so they don't reappear.

Pressing Escape (with a keyboard) closes every pop-up.

@@ toastT
**`toast(msg)`** shows a short message at the bottom for 3.2 seconds. It makes its element the first time and reuses it after that; a new message replaces the old and restarts the timer. `role="status"` makes a screen reader announce it.

@@ celebrate
**`celebrate()`**: 40 rose petals fall across the screen when an achievement is earned. Each is a `div` with a random place, drift (`--dx`), spin (`--rot`), speed and delay, and every third is a lighter rose. The stylesheet's `petal-fall` animation does the falling, and each petal removes itself after 8 seconds. Nothing falls for anyone who has asked their phone to reduce motion.
