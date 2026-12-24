---
title: Layout and colours
summary: The palette in light and dark, the page's column(s), the header and its buttons. Read this one first.
shots: 390-light-6-history 390-dark-6-history 884-light-6-history
---
See [[styles-and-themes|Colours, themes and layout]].

@@ ^
**The palette.** Every colour the app uses is a custom property here: parchment `--bg`, `--paper` for cards, `--ink` for text, `--marian` blue, four roses (`--rose`, `--rose-deep`, `--rose-light`, `--rose-soft`), `--glow`, the greys of an unprayed bud (`--bud`, `--bud-edge`), the green of a sepal, four golds, and the three typefaces. `--gold-text` is a deeper gold, because the bright gold is hard to read as text on a light background.

@@ "@media (prefers-color-scheme: dark)"
**Dark.** When the phone is in dark mode, and the theme isn't forced to light (`:root:not([data-theme='light'])`), the same names get night colours: a deep navy page, lighter blue and rose so they stand out, and a gold that can be read as text.

@@ ":root[data-theme='dark']"
**Forced dark.** The same values again for when the theme button is set to Dark, whatever the phone says.

@@ "body {"
**The page.** One centred column, wide enough for a phone and padded for the iPhone's notch and home bar (`env(safe-area-inset-…)`).

@@ "@media (min-width: 760px)"
**Two columns** from 760 pixels wide (the Fold unfolded): `minmax(0, 1fr)` twice, so neither column can be pushed wider than half by long content.

@@ "body[data-mode='novena'] .only-daily"
Each mode hides the other's cards, from the `data-mode` that [[render]] sets on the body.

@@ "button {"
Buttons inherit the page's font and lose the browser's default look. Then the header: the small "The Holy Rosary" eyebrow, the title, and the round Auto, Install and lock buttons.
