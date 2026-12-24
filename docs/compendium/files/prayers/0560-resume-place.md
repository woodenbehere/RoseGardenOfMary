---
title: Back to where you were
summary: Reopening a Rosary in progress goes straight back to the prayer you're on.
---
@@ ^
**`resumePlace()`**: if any prayer of this Rosary is said today, the sheet opens at your place.

- It finds the slot holding the next-prayer box, opens its section, and aims for its decade (or section).
- If every prayer is said, it aims for the finish box.
- A Rosary not yet started is left at the top, with every section closed.

Then, on the next frame (once the opened section has its height), it works out the scroll position that puts the target just under the sheet's header. Near the end of the sheet there may not be enough below to scroll that far, so the spacer at the end is grown to make room. Its height affects the room it makes, so it's worked out three times to settle. The jump is instant, not animated: you should simply be there.

@@ "$('prayClose').onclick"
The × closes the sheet, and the settings pop-up with it.
