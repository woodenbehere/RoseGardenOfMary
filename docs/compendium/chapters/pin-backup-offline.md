---
title: The PIN, backups, installing and working offline
summary: How the PIN screen works (and what it does and doesn't protect), how the app installs, and how it keeps working with no connection.
shots: 390-light-0-pin
---
## The PIN

!shot 390-light-0-pin | Creating a PIN on a first visit

The PIN keeps the page private from someone picking up your phone. [[app/0650-pin-lock.js]] handles it:

- On a first visit, the app asks you to **create** a 4-digit PIN and enter it again to confirm. (The blank copy waits until you choose to set one; that's `REQUIRE_PIN`.)
- The PIN isn't stored. What's stored is a random **salt** and a **hash** of the salt and the PIN together ([[hashPin]]). Entering a PIN hashes what you typed with the same salt and compares.
- The screen **locks again** when the app has been in the background for two minutes, and the lock button in the header locks it at once.
- **Clear history** asks for the PIN before deleting anything.
- A **forgotten PIN** can't be recovered. **Forgot PIN?** offers to erase everything and start again; a backup file, if you have one, can then be restored.

### What it protects, honestly

The PIN is a **privacy screen**, not encryption. The data itself is kept as plain text in the browser's storage, and the hash used ([[h53]], a fast 53-bit hash) is meant for telling things apart, not for resisting someone determined: with only 10,000 possible PINs, a person with the phone unlocked and the browser's developer tools open could try them all in a moment.

```try
id: pin-hash
title: Why a 4-digit PIN is a privacy screen, not a safe
kind: logic
show: h53, hashPin
ideas: Try a 6-digit PIN: change `10000` to `1000000` and `padStart(4` to `padStart(6` | Hash the same PIN with two different salts
---
const salt = 'k3j9xq2a', saved = hashPin('2718', salt);
print('Stored: salt ' + salt + ', hash ' + saved + ' (the digits themselves are never saved)');
const t0 = Date.now();
let found = null;
for (let i = 0; i < 10000 && !found; i++) {
  const pin = String(i).padStart(4, '0');
  if (hashPin(pin, salt) === saved) found = pin;
}
print(`Every possible PIN tried in ${Date.now() - t0} ms: it was ${found}.`);
```

That's the right trade for this app: it keeps a curious family member out without any risk of losing your prayers to a lost key. Real protection of the data comes from the phone's own lock screen. The app says as much when you create a PIN: you'll enter it each time you open the page, "so others using this phone can't open your prayers here."

Encrypting the data wouldn't change this: with a 4-digit PIN as the key, the encryption could be undone just as quickly by trying all 10,000.

## Backups

Your prayers live only on this phone. **Save a backup** downloads everything as a small file; **Restore a backup** on a new phone (or after clearing) puts it all back ([[app/0620-backup.js]]). It replaces what's there rather than merging, so if there's history on the phone it asks first, saying how many Rosaries, novenas and reflections are in the backup and on the phone.

Once there are a week's worth of prayers, a note under the mode switch suggests saving a backup, and again whenever it's been 30 days since the last one. **Later** puts it off for a week ([[app/0625-backup-reminder.js]]). A browser can delete a website's storage when the phone runs short of space, and installing the app to the home screen makes that much less likely; at start-up the app also asks the browser to keep its data (`navigator.storage.persist()`).

## Installing

Added to the home screen, the app opens full screen like any other app. [[app/0640-install.js]] shows an **Install** button:

- On Android, Chrome offers its own install prompt (`beforeinstallprompt`); the button opens it.
- On iPhone, Safari has no prompt, so the button shows the steps: Share, then Add to Home Screen.
- Already installed, or opened as a plain file, the button stays hidden.

The name, colours and icons it installs with come from [[manifest.webmanifest]].

## Working offline

[[sw.js]], the **service worker**, is a small script the browser keeps running beside the page. It saves the app's files the first time it's opened, and then:

- For the page itself, it tries the network first, so a new version shows up as soon as there is one, and falls back to the saved copy with no connection.
- For everything else (icons, fonts), it answers from the saved copy at once and refreshes it in the background.
- It leaves the Code Compendium (this book) alone, since the compendium has its own service worker.

Each release changes `VERSION` in `sw.js`; that's how phones notice there's a new version, and the old saved copy is thrown away.
