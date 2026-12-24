---
title: render()
summary: The mode switch, and the one function that redraws the home screen.
---
See [[drawing-the-screen|Drawing the home screen]].

@@ ^
**`mode`** is `daily` or `novena`, read from storage so the app opens in the mode you left it in.

**`setMode(m)`** saves the new mode, leaves any half-finished editing of an intention, and redraws. The two buttons of the mode switch call it.

@@ render
**`render()`** redraws the home screen. It sets `data-mode` on the page's `<body>` (the stylesheet shows only that mode's cards), marks which mode button is pressed, then calls each card's draw function. The novena's main button changes to "Novena Prayers" once all 54 days are prayed, since there's no "today's" Rosary left. Achievements are in both modes, so [[drawBadges]] runs either way, and so does the backup reminder ([[drawBackupNote]]).
