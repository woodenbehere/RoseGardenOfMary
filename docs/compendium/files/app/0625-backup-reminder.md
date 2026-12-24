---
title: The backup reminder
summary: A gentle note under the mode switch when it's time to save a backup.
---
Everything lives only on this phone, so a note reminds you to save a backup now and then. See [[pin-backup-offline|The PIN, backups, installing and working offline]].

@@ ^
**`BACKUP_KEY`**: when the last backup was saved (`at`), and until when **Later** put the reminder off (`snooze`). It's kept under its own key, not in the main record, so it isn't in the backup itself: restoring an old backup can't bring back an old date. **`backupInfo()`** reads it and **`setBackupInfo(o)`** changes part of it.

@@ backupDue
**`backupDue()`**: whether to remind, and how.

- Not until there's something worth keeping: at least seven Rosaries and novena days together.
- Not while put off with **Later** (a week).
- Not within 30 days of the last backup.
- Otherwise: `-1` if there's never been a backup, or how many days it's been.

@@ drawBackupNote
**`drawBackupNote()`**, called by [[render]]: the note says "Your prayers are kept only on this phone…" or "It's been 40 days since your last backup.", with **Save a backup** (which presses the footer's own button) and **Later**.
