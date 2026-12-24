---
title: Welcome to the compendium
summary: What this book is, how it's organised, and the quickest ways to find your way around.
shots: 390-light-6-history
---
This compendium is a companion to **Rose Garden of Mary**. It holds every line of the app's code and explains what it does, from the first Sign of the Cross in the prayers sheet to the medals for a year of Rosaries in a row.

It's built from the app's own source files each time the app is released, so the code you read here is always the code that's running on your phone. When a file changes, any explanation written for the old version is flagged **needs review** until it has been re-read and updated.

## How the book is organised

The book follows the app, not the folders on disk, though the two mostly line up:

| Part | What's in it |
|---|---|
| 📖 **Start here** | What the app does, how the code is laid out, how it's built, and a short primer on the JavaScript it uses. |
| 🧱 **Foundations** | The saved data, how a "day" is counted, and how the home screen is drawn. |
| 📜 **The words** | The prayers in English and Latin, the mysteries and their fruits, the Scriptural Rosary verses, and which mysteries fall on which day. |
| 📿 **Praying** | The prayers sheet: the rows of icons, the next-prayer box, the rosary in the header, swiping, the game controller and finishing a Rosary. |
| 🌹 **Tracking** | Today's card, streaks and the calendar, the 54-Day Novena, and the 32 achievements. |
| 🔒 **Around the app** | Pop-ups, reflections, the intentions journal, backups, the PIN lock, installing and working offline. |
| 🎨 **The look** | The colours in light and dark, the layout folded and unfolded, and every stylesheet. |

Each part opens with **concept chapters** that explain how that area works overall, followed by its **folders**. Each folder lists its files in the order they run, and every file has its own page.

## Reading a file

A file's page shows the code on the left (or on top, on a phone) and the explanation beside it. Each explanation block covers the lines from where it starts to where the next one begins; tap a block to jump to its lines. Names in the code are links: tap `makeMeter` anywhere to see where it's defined and who uses it. The list of a file's functions (the ☰ button above the code) jumps straight to one.

Screenshots taken by the smoke test sit beside the code that draws them.

## Live examples

Some chapters have **live examples**: a piece of the app's real code in an editor, with what it does shown underneath. Change a number, a colour or a step, and the result updates as you type.

- **The top part** is the app's own code, copied from its file on every release (the names link to it). **Below `Try it`** is a little code that uses it and shows the result: a drawing, a table, a chart, or text. You can change either part.
- **Your edits are kept** on this device until you press **Reset**. The **Live examples** page in the appendices lists every example and marks the ones you've changed.
- **Mistakes are safe.** Each run happens in a sealed-off worker that can't touch the app, this page or your saved prayers, and is stopped after a few seconds. A mistake shows its message and the line it's on.
- **Things to try** under each example suggests edits worth making.

Here is one to start with: the rose the app draws for every Hail Mary.

```try
id: first-edit
title: Your first edit: the Hail Mary rose
kind: art
show: roseIcon
ideas: Change `k < 5` to `k < 6` in both loops, and `72` to `60`, for a six-petal rose | Make the outer petals rounder: change `rx="11"` to `rx="13"` | Turn the inner petals: change `+ 36` to `+ 0`
---
svg(roseIcon(), { width: 120, caption: 'One Hail Mary' });
const row = Array.from({ length: 10 }, (_, i) => `<g transform="translate(${i * 54},0)">${roseIcon()}</g>`).join('');
svg(`<svg viewBox="-26 -26 540 52" width="540">${row}</svg>`, { caption: 'A decade' });
```

## Finding things

- **Search** (⌕ at the top) finds files, functions, chapters and any word in the explanations or the code.
- **The index** in the appendices lists every function and value the app defines, A to Z.
- **What's explained so far** shows how much of each file has an explanation, and which ones need review.
- **Optimizations & corrections** lists ideas for making the code better: some found by hand while writing this book, some found by the build.
