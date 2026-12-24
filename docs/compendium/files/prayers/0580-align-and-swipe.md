---
title: Keeping your place, and swiping
summary: Moving the prayer you're on to the top of the sheet, and swiping the next-prayer box.
---
The chapter [[swipe-and-controller|Swiping and the game controller]] explains swiping from the user's side.

@@ ^
**`alignNext(fromKey, finished, wasSec)`** keeps the prayer you're on just under the sheet's header.

- `go()` works out the scroll position that puts the target (the decade, or the section) just under the header, grows the spacer at the end if there isn't enough below to get there (worked out three times, as in [[resumePlace]]), and scrolls there smoothly.
- **Moving to another section** (a row was finished): after a short pause (450 ms, so the finished row can be seen turning gold), the old section closes, the new one opens, and the sheet scrolls.
- **Moving to another decade** in the same section: the same pause, then a scroll.
- **Staying in the same row**: a swipe keeps the decade at the top every time; a tap only scrolls if the box has gone off the screen, so the page doesn't jump under your finger.

`viaSwipe` tells it which: [[stepBead]] sets it while it steps.

@@ swipe
**Swiping the next-prayer box.** `touchstart` notes where the finger went down (only on the box, and only with one finger).

@@ "'touchmove',"
`touchmove`: after 8 pixels, the swipe decides once whether it's sideways or up-and-down. Up-and-down is left to the browser, so the sheet scrolls. Sideways, the box follows the finger at half the distance and fades a little. Both listeners are `passive`, which promises the browser they won't block scrolling.

@@ endSwipe
**`endSwipe()`**: the box springs back, and a sideways move of 50 pixels or more steps one prayer: left is forward, right is back. `touchcancel` (the system took the touch away) just puts the box back.
