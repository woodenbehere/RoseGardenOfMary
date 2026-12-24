---
title: Backup and restore
summary: Saving everything to a file, and putting it back, after asking.
---
@@ ^
**Save a backup** turns `state` into neatly indented JSON, wraps it in a `Blob` (a file held in memory), and clicks a hidden download link to it, named `rose-garden-backup-2026-12-23.json`. The link and the memory are released half a second later. The time is noted for the backup reminder ([[setBackupInfo]]), which then goes away.

**`historySummary(s)`** describes what a record holds in words, "412 Rosaries, 2 novenas and 9 reflections", for the restore question. **`hasHistory(s)`**: whether there's anything at all (Rosaries, novenas, journal entries or reflections).

@@ "$('importBtn').onclick"
**Restore a backup** opens the phone's file picker (a hidden file input). The chosen file is read as text and parsed; if it isn't JSON with a `rosaries` list, it's refused with "That file isn't a Rose Garden backup", and nothing changes.

A restore **replaces** everything, so unless this phone has no history yet, it asks first, saying what each holds: "The backup (saved Fri, Nov 13) has 380 Rosaries. It will replace everything on this phone now: 412 Rosaries and 2 novenas. This can't be undone." Only **Replace** restores. The data is laid over a blank state as at start-up (so fields a newer version added are still there), and the achievements are worked out again from the restored history, without announcing them. The input is cleared afterwards, so the same file can be chosen again.
