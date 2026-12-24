---
title: How the code is laid out
summary: One page built from about fifty small files that run as a single script, and why it's done that way.
---
The app is one web page, `index.html`, with everything inside it: the markup, the styles and the script. That is what GitHub Pages serves and what your phone saves for offline use. But nobody edits `index.html` directly. It is **built** from the files in `src/`.

## The source folders

| Folder | What's in it |
|---|---|
| `src/index.template.html` | The page: the head, and all the markup for the cards, the prayers sheet and the pop-ups. |
| `src/css/` | The styles, one file per part of the page, joined in number order. |
| `src/js/data/` | The words: the prayers in English and Latin, the mysteries, the Bible verses, the schedule of mysteries, the novena offerings. |
| `src/js/core/` | Setup, the saved data, dates, the list of Rosaries, and `render()`, which redraws the home screen. |
| `src/js/daily/` | The Daily Rosary home screen: today, the intention, notes and stats, the calendar, marking a Rosary prayed. |
| `src/js/novena/` | The 54-Day Novena. |
| `src/js/achievements/` | The 32 achievements and their medals. |
| `src/js/prayers/` | The prayers sheet: the rows of icons, the next-prayer box, the header rosary, counting, swiping and the controller. |
| `src/js/ui/` | Shared pieces: the confirm box, reflections, pop-ups, the toast message, the falling petals, the theme. |
| `src/js/app/` | Backup, the intentions journal, the install button, the PIN lock, start-up and offline support. |

## One script in many files

Every script file is named `NNNN-name.js`. The build joins them **in order of that number, across all folders**, into one script. So `data/0010-prayers.js` runs first, `core/0100-setup-and-saved-data.js` next, and `app/0660-service-worker.js` last.

Because they become one script, they share **one scope**: a function defined in `core/` can be called from `prayers/` with no `import`. The code map and this book list where every name is defined, and VS Code's "Go to definition" finds them too.

Order still matters for code that **runs at once** when the page loads, rather than inside a function. For example, `prayers/0510-prayer-rows.js` reads today's progress from storage as soon as it runs, and `app/0655-start-up.js` draws the home screen and shows the PIN screen. Start-up is numbered last so that everything it calls already exists. Functions are different: a function can call another defined in a later file, because by the time anyone taps a button, every file has run.

Numbers go up in tens, so a new file can slot in between two others without renumbering anything.

## Data apart from code

The prayer texts and Bible verses live in `src/js/data/`, away from the code that uses them. To change the wording of a prayer, open [[data/0010-prayers.js]] and change the string. Nothing else needs to know.

## Generated files

- `index.html` is built from `src/` (see [[build-and-tools|The build and the tools]]).
- `CODEMAP.md` lists every file and every function with links to their lines.
- `tools/globals.json` lists every top-level name, so the linter knows they're defined.
- `compendium/data/` is this book's contents.

All of them are rebuilt by the tools; editing them by hand would only be overwritten.
