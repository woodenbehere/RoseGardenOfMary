---
title: The theme switch
summary: Auto, Light or Dark.
---
See [[styles-and-themes|Colours, themes and layout]].

@@ ^
**`applyTheme()`**: Auto removes `data-theme` from the page, so the phone's own light or dark setting decides; Light or Dark sets it, and the stylesheet's `[data-theme]` rules win over the phone's. The button shows the current choice.

The button cycles through `THEMES` with `(i + 1) % 3`: Auto → Light → Dark → Auto. The choice is saved, and applied as soon as this file runs, before the page is first drawn.
