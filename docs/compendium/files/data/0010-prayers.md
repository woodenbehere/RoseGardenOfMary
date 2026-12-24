---
title: The prayers in English
summary: Every prayer the app shows, in English, in one object you can edit.
---
**`PRAYERS`** holds every prayer the sheet shows, by a short key. The chapter [[prayers-and-translations|The prayers, Latin and the Bible verses]] explains how they're used.

@@ ^
The comment at the top is the invitation to edit: replace any text with the version from your own prayer booklet. A prayer of one paragraph is one string; a prayer of several is a list of strings, one per paragraph.

@@ PRAYERS
The keys, in the order they're prayed:

| Key | Prayer |
|---|---|
| `signOfCross` | The Sign of the Cross |
| `prayerBeforeRosary` | Prayer Before the Rosary. Your intention is put between its two paragraphs ([[beforeRosaryHtml]]). |
| `apostlesCreed` | The Apostles' Creed |
| `ourFather`, `hailMary`, `gloryBe` | The prayers of each decade |
| `fatima`, `pardonPrayer` | The Fatima Prayer and the Pardon Prayer, said after each decade's Glory Be |
| `hailHolyQueen` | Hail, Holy Queen, with its V. and R. |
| `prayerAfterRosary` | The prayer after the Rosary, with its V. and R. lines |
| `stJoseph` | The Prayer to Saint Joseph. Its lines are separated by `\n`, and the sheet keeps each line whole where it fits ([[updateNext]]). |
| `jmj` | "Jesus, Mary, and Joseph, we love you; save souls." |

Lines starting **V.** and **R.** are the leader's and everyone's: the V. | R. setting bolds them ([[rh]]).

The same keys are used for the Latin in [[data/0020-latin-prayers.js]], so code can pick either set and look up the same key.
