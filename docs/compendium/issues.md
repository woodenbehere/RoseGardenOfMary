Found by hand while writing this book. Each says where to look and what could be done.

## [high] [Data safety] Restoring a backup replaces everything without asking
**Restore a backup** in [[app/0620-backup.js]] replaces the whole history with the file's contents the moment a file is chosen. Picking an old backup by mistake would silently replace months of Rosaries with an older list. Every other action that loses data asks first.

**Fix:** after reading the file, show the confirm box with what's in it: "Replace your history (412 Rosaries, 2 novenas) with this backup from Dec 1 (380 Rosaries)?", and only replace on yes. ([[confirmBox]] already does the asking.)

## [medium] [Data safety] Nothing reminds you to back up
Everything lives only in this browser's storage, which a phone can clear when it runs short of space, or when the browser's data is cleared. [[app/0620-backup.js]] makes a backup only when asked, and nothing records when the last one was made.

**Fix:** remember the time of the last backup (under its own key, so it isn't itself in the backup), and show a gentle note on the home screen when it's been more than a month and there's history worth keeping.

## [medium] [Privacy] The PIN is a privacy screen, not encryption
The saved data is plain JSON in `localStorage`, and the PIN is checked with a fast hash ([[h53]]). Anyone with the phone unlocked and the browser's developer tools can read the data, or try all 10,000 PINs in milliseconds (the live example in [[pin-backup-offline|The PIN chapter]] shows it). This is a fair trade for keeping a family member out without risk of losing everything to a forgotten key, but it should be described that way, not as "secure".

**If more is wanted:** encrypting the data with a key derived from a longer passphrase (Web Crypto's PBKDF2 and AES-GCM) would protect it properly; a 4-digit PIN can't, whatever the hashing.

## [low] [Correctness] The novena's schedule counts from when it was created
[[drawNovCard]] counts "on schedule" from `start`, the moment the novena was created. Create it late one evening and pray Day 1 the next morning, and the card says you're a day behind from the start.

**Fix:** count from the day Day 1 was prayed (`n.days[0]`) once there is one, and from `start` before that.

## [low] [Correctness] The reason given for Sundays in early January
[[mysteriesFor]] gives the right mysteries (Joyful) on a Sunday between New Year's Day and Epiphany, but the reason it shows is "said on Sundays from Epiphany until Lent".

**Fix:** before Epiphany (January 6), give the Christmastide reason, "said on the Sundays of Advent and Christmas".

## [low] [Cleanup] Four functions nothing calls
`introHtml` and `para` in [[prayers/0510-prayer-rows.js]] and [[prayers/0500-prayer-settings.js]] wrote the introductory prayers out in full, before those became a row of icons with the next-prayer box. `decLabel` and `setName` are left from earlier versions too. The build finds these by itself (see the automatic findings below). Removing them makes the files shorter and the search results cleaner.

## [low] [Structure] Some styles live beside unrelated ones
Styles were added over time at the end of whatever file was open, so a few sit with unrelated ones: the app's button styles (`.btn`) are at the end of the today card's stylesheet, for example. When splitting the stylesheet into files, rules were kept in their original order (moving a rule can change which one wins), so they stay where they are. Moving one is safe when nothing later in the stylesheet styles the same elements; check with the smoke test's screenshots.
