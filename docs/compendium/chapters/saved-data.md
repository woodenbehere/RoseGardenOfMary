---
title: The saved data
summary: Everything the app remembers, where it's kept, and how it's loaded, saved, backed up and cleared.
---
Everything is kept in the browser's `localStorage`, on this phone only. Nothing is sent anywhere.

## The main record

Under the key `rosegarden-data` is one object, `state` (see [[blankState]] for its empty form):

| Field | What it holds |
|---|---|
| `rosaries` | Every Rosary in the Daily Rosary: `{ id, at, day, set, lang, src }`. `at` is the exact time, `day` the day it counts for, `set` the mysteries, `lang` `en` or `la`, and `src` is `app` when it was prayed in the prayers sheet or `mark` when it was marked from a real rosary. |
| `reflections` | Daily reflections, by day: `{ "2026-12-23": { text, updatedAt } }`. |
| `intention` | The intention said in the Prayer Before the Rosary. |
| `journal` | The intentions journal: `{ id, text, createdAt, usedIn?, usedAt? }`. `usedIn` is the novena an intention was given to. |
| `novenas` | Every 54-Day Novena: `{ id, intention, start, days[54], reflections[54], completedAt }`. `days[i]` is when Day i+1 was prayed, or `null`. |
| `currentNovenaId` | Which novena the novena screen shows. |
| `badges` | Each achievement earned, with the date it was earned. |
| `updatedAt` | When anything last changed. |

[[save]] writes it all back after every change. It's small: a year of daily Rosaries is about 60 KB.

## Smaller keys

Settings, and today's progress through the prayers, are kept under their own keys so they can change without rewriting the main record:

| Key | Holds |
|---|---|
| `rosegarden-data-dec` | Today's progress: how many prayers of each row are said ([[hmCounts]]). It clears itself when the day changes. |
| `rosegarden-data-sec3` | Which sections of the prayers sheet are gold today ([[secDone]]). |
| `rosegarden-data-mode` | Daily Rosary or 54-Day Novena. |
| `rosegarden-data-lang`, `-bible`, `-role`, `-fs`, `-beads` | English or Latin, the Bible, V. or R. in bold, text size, bead size. |
| `rosegarden-data-backup` | When the last backup was saved, and whether the reminder was put off. Kept out of the backup itself. |
| `rosegarden-theme` | Auto, Light or Dark. |
| `rosegarden-pin` | The PIN, as a salt and a hash (never the digits themselves). |

## Loading

When the page loads, [[core/0100-setup-and-saved-data.js]] reads `rosegarden-data`. If it parses and has a `rosaries` list, it's laid over a blank state with `Object.assign(blankState(), saved)`, so a record saved by an older version that lacks a newer field still gets that field, empty. Anything that fails to load leaves the blank state in place rather than stopping the app.

## Derived, not stored

Streaks, totals, the calendar's colours and the achievements are **worked out from the list of Rosaries every time** rather than stored. [[stats]] counts days in a row by walking back from today; [[earnedDates]] finds the date each achievement was earned. So unmarking a Rosary corrects everything at once: there's no stored streak to forget to update. The achievements are copied into `state.badges` only so the app can notice which ones are *new* and celebrate them ([[evalBadges]]).

## Backup and restore

**Save a backup** writes `state` as a file named `rose-garden-backup-YYYY-MM-DD.json` ([[app/0620-backup.js]]). **Restore** reads such a file and **replaces** everything with it (it doesn't merge), after asking, and saying what each holds. A note under the mode switch reminds you to back up when it's been a month ([[app/0625-backup-reminder.js]]). Settings and the PIN aren't in the backup; they belong to the phone.

## Clearing

**Clear history** asks for the PIN, then [[clearAll]] puts a blank state in place. **Forgot PIN?** offers to erase everything and start again, since a forgotten PIN can't be recovered.
