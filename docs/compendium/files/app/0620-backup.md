---
title: Backup and restore
summary: Saving everything to a file, and putting it back.
---
@@ ^
**Save a backup** turns `state` into neatly indented JSON, wraps it in a `Blob` (a file held in memory), and clicks a hidden download link to it, named `rose-garden-backup-2026-12-23.json`. The link and the memory are released half a second later.

@@ "$('importBtn').onclick"
**Restore a backup** opens the phone's file picker (a hidden file input). The chosen file is read as text and parsed; if it isn't JSON with a `rosaries` list, it's refused with "That file isn't a Rose Garden backup", and nothing changes. Otherwise it **replaces** the current data, laid over a blank state as at start-up (so fields a newer version added are still there). The achievements are worked out again from the restored history, without announcing them. The input is cleared afterwards, so the same file can be chosen again.
