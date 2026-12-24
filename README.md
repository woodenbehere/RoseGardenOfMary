# Rose Garden of Mary

A Rosary companion for the phone: pray the Rosary bead by bead (English or Latin, with the Scriptural Rosary in the Douay-Rheims or the World English Bible), keep a streak and a calendar, earn achievements, and pray the 54-Day Rosary Novena. Everything stays on the phone. It works offline, installs to the home screen, and can be locked with a PIN.

Use it: https://woodenbehere.github.io/RoseGardenOfMary/

Jacoby / Parden Web Apps 2026

**Code Compendium:** https://woodenbehere.github.io/RoseGardenOfMary/compendium/ explains every line of the code, with live examples you can edit and run. It installs as its own app (the crowned M with a CC seal).

## Working on the code

The app is one page, `index.html`, but that file is **built** from the sources in `src/`. Edit `src/`, never `index.html`.

```
src/
  index.template.html      the page: head and all the markup
  css/NNNN-name.css        the styles, one file per part of the page
  js/data/                 the words: prayers, Latin, mysteries, Bible verses, schedule, novena offerings
  js/core/                 setup, saved data, dates, the Rosary list, render()
  js/daily/                the Daily Rosary home screen
  js/novena/               the 54-Day Novena
  js/achievements/         achievements and medals
  js/prayers/              the prayers sheet: icon rows, next-prayer box, header rosary, swipe, controller
  js/ui/                   confirm box, reflections, overlays, theme
  js/app/                  backup, journal, install, PIN lock, offline
  types/app.d.ts           the shape of the saved data, for autocomplete
tools/                     build, code map, version bump, smoke test
CODEMAP.md                 every file and every function, with links (generated)
compendium/                the Code Compendium app (built; its data is generated)
docs/compendium/           the compendium's chapters and explanations (written by hand)
```

The script files all run in one shared scope, in the order of their numbers, exactly as if they were one script. So a function in `daily/` can call one in `prayers/` with no imports. Numbers go up in tens, so a new file can slot in between two others.

**[CODEMAP.md](CODEMAP.md)** lists every file and every top-level name with a link to its line. In VS Code, Ctrl+P and a file name, or Ctrl+Shift+O and a function name, gets you anywhere fast.

### In VS Code

Open the folder and accept the recommended extensions (Prettier and ESLint). Then:

- **Ctrl+Shift+B** builds `index.html`.
- **Terminal › Run Task** has the rest: unminified build for debugging, standalone copies, lint, code map, and a local server.
- Saving a `.js` or `.css` file formats it with Prettier.
- `index.html` and `CODEMAP.md` open read-only, as a reminder that they're generated.

### Commands

| Command | What it does |
|---|---|
| `node tools/build.mjs` | Build `index.html` (minified, names kept) |
| `node tools/build.mjs --dev` | Build it unminified, easier to debug in the browser |
| `node tools/build.mjs --copies` | Also write `dist/RoseGardenOfMary.html` and `-blank.html` (standalone, open from phone files) |
| `node tools/version.mjs` | Bump the version (in `sw.js`; the footer follows) and rebuild |
| `node tools/codemap.mjs` | Refresh CODEMAP.md and the linter's list of names |
| `npx eslint src/js` | Lint: undefined names, duplicate keys and the like |
| `node tools/smoke.mjs` | Open the app at 344, 390 and 884 px in light and dark and walk through it |

### Releasing a change

1. Edit `src/`.
2. `node tools/version.mjs` (bumps `sw.js` and rebuilds).
3. `node tools/codemap.mjs`, `npx eslint src/js`, `node tools/smoke.mjs`.
4. Update the compendium: `node tools/compendium.mjs --status` lists explanations to review; see CLAUDE.md.
5. Add a line to `CHANGELOG.md`, commit and push. GitHub runs the same checks on every push.

### Where to change things

- **Prayer wording:** `src/js/data/0010-prayers.js` (English) and `0020-latin-prayers.js`.
- **Mysteries and Bible verses:** `src/js/data/0030-mysteries-and-verses.js`.
- **Which mysteries on which day:** `src/js/data/0040-mystery-schedule.js`.
- **Novena offerings:** `src/js/data/0050-novena-offerings.js`.
- **Achievements:** `src/js/achievements/0400-achievements.js`.
- **Colours** (light and dark): the top of `src/css/0010-layout-and-colours.css`.
