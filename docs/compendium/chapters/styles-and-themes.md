---
title: Colours, themes and layout
summary: The Marian blue, rose and gold palette in light and dark, the theme switch, and the layout on a folded and an unfolded phone.
shots: 390-light-6-history 390-dark-6-history 884-light-6-history
---
## The palette

Every colour is a **CSS custom property** set once at the top of [[src/css/0010-layout-and-colours.css]]: `--marian` (Marian blue), `--rose`, `--rose-deep`, `--rose-light`, `--gold`, the warm parchment `--bg`, and so on. The rest of the stylesheet only ever says `var(--rose)`, never a colour itself. That's what makes the dark theme possible: it sets the same names to different values.

Three typefaces, from Google Fonts: **Cormorant Garamond** for headings, **EB Garamond** for the prayers, and **Jost** for buttons and labels. If the fonts can't load, the stack falls back to Garamond, Georgia, then the phone's own.

## Light, dark and Auto

The theme button in the header cycles **Auto → Light → Dark** ([[applyTheme]]):

- **Auto** follows the phone's setting, through `@media (prefers-color-scheme: dark)`.
- **Light** or **Dark** sets `data-theme` on the page, and rules for `:root[data-theme='dark']` override the phone's choice either way.

!shot 390-dark-6-history | The same screen in dark

## Folded and unfolded

On a phone the app is one column. From 760 pixels wide (the Fold unfolded, a tablet, a computer) it becomes **two columns**: today, the intention and the stats on the left, the calendar and achievements on the right.

!shot 884-light-6-history | Unfolded: two columns

Grids keep things even at any width: the four set buttons are `repeat(4, minmax(0, 1fr))`, the calendar seven equal columns, the novena tracker nine. The achievements use `repeat(auto-fill, minmax(98px, 1fr))`, which fits as many medals to a row as there's room for.

## Small touches

- The prayer text size is one number, `--ps`, multiplied into every font size in the prayers sheet, so the **a / A** buttons scale it all together ([[applyFs]]).
- Taps on finished rows make the roses pop, and finished prayers fade to gold. Both are switched off for anyone who has asked their phone to **reduce motion**.
- `env(safe-area-inset-top)` and `-bottom` keep content clear of the iPhone's notch and home bar.
