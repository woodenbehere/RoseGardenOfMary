---
title: The PIN lock
summary: Creating, entering and changing the PIN, clearing history, a forgotten PIN, and locking again in the background.
shots: 390-light-0-pin
---
Read the PIN section of [[pin-backup-offline|The PIN, backups, installing and working offline]] first: it explains what the PIN does and doesn't protect, with a live example.

@@ ^
**`pinRec`**: the saved PIN record, `{ salt, hash }`, or `null` if no PIN is set.

@@ h53
**`h53(str)`**: a fast 53-bit hash (the "cyrb53" hash): two 32-bit running values mixed with each character by multiplying with large odd constants, then folded together. The same text always gives the same result; a different text almost always gives a different one. **`hashPin(pin, salt)`** hashes the salt, the PIN and a fixed word together, so the stored value doesn't show the PIN and two phones with the same PIN store different values.

@@ lockMode
**What the lock screen is doing**: `enter` (unlocking), `create` and `confirm` (a new PIN, typed twice), `change` (the current PIN first), or `clear` (the PIN, before clearing history). `entry` is the digits typed so far.

@@ setLockText
**`setLockText`** and **`drawDots`**: the screen's title and message, and the four dots filled as digits are typed.

@@ lock
**`lock(mode)`**: shows the lock screen. Every pop-up is closed, and the page behind is made `inert`, so it can't be tapped or reached with a keyboard or screen reader. **Cancel** is shown only where backing out makes sense, and **Forgot PIN?** only when unlocking.

When creating a PIN, the message says what it's for: "You'll enter it each time you open this page, so others using this phone can't open your prayers here." That's what it does, and all it claims (see the chapter on what it does and doesn't protect).

**`unlock()`** puts the page back.

@@ bad
**`bad(msg)`**: a wrong PIN: the dots shake and the message shows. (`void d.offsetWidth` makes the browser notice the shake class was removed, so adding it again restarts the animation.)

**`clearAll()`**: a blank state, saved and drawn.

@@ submitPin
**`submitPin()`**, after the fourth digit:

- **clear**: the right PIN clears everything; a wrong one deletes nothing.
- **enter** / **change**: the right PIN unlocks, or (when changing) asks for the new one; a wrong one counts as a failure, with a gentler message after three.
- **create**: remembers the digits and asks for them again.
- **confirm**: if they match, a new random salt is made, the hash stored, and the page unlocked; if not, it starts again.

@@ press
**`press(k)`**: a digit, or delete. The fourth digit submits after 140 ms, so the fourth dot can be seen filling first. The keypad and the keyboard's number keys both come here.

@@ "$('lockCancel').onclick"
**The buttons**:

- The lock button in the header locks now (or asks for a PIN first, if none is set).
- **Clear history**: says so if there's nothing to clear; asks for the PIN if there is one; otherwise asks to set one (or, in the blank copy, just confirms).
- **Change PIN**, or **Set a PIN**.
- **Forgot PIN?**: explains that a PIN can't be recovered, and offers to erase everything and start again.

@@ resetFoot
`resetFoot` and `bindForgot` put the **Forgot PIN?** link back after the erase offer is declined. The link's handler is kept in `forgotHandler` so the new link can be given it.

@@ hiddenAt
**In the background.** When the page is hidden (another app, the screen off), the time is noted. Coming back, if a new day has begun the screen is redrawn; if it was away for more than two minutes and a PIN is set, it locks.

A once-a-minute check also redraws when the day changes while the app sits open. It's the app's only timer, and very cheap.
