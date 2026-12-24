---
title: The game controller
summary: Praying with a Bluetooth controller: ✕ for the next prayer, ○ to go back, the right stick to scroll.
---
The chapter [[swipe-and-controller|Swiping and the game controller]] explains it from the user's side.

@@ ^
**`padStep(dir)`**: the same as a swipe, except that going forward when every prayer is already said presses the finish button.

@@ "(() => {"
The rest is in one function that runs at once, so its working variables stay private. If the browser has no controller support, it stops there.

- `NEXT` and `BACK` are the button numbers in the standard layout: 0 (✕) and 15 (D-pad →) go forward; 1 (○) and 14 (D-pad ←) go back.
- `DEAD` is the right stick's dead zone; `MAXV` its top scrolling speed in pixels a second.

@@ "'keydown',"
**One press, counted once.** Some phones turn controller buttons into key presses or clicks as well. A key press or synthetic click within a quarter of a second (`WIN`) of a controller press is swallowed; and a controller press soon after a key press is ignored. Either way, one press is one step.

@@ "const typing ="
**`act(dir)`**: does nothing while the page is hidden or you're typing. It looks at what's in the middle of the screen: if the prayers sheet is on top, it steps; if an achievement card is, ✕ closes it. **`fire(dir)`** notes the time, acts, and takes focus off any button, so a later Enter doesn't press it.

@@ "const canScroll ="
**Scrolling with the right stick.** `scroller()` finds what to scroll: the scrollable box under the middle of the screen, else the open sheet, else the page; nothing while the PIN screen is up. `stick(y, dt)` turns the stick's position into a speed (squared, after the dead zone, so small moves are slow) and scrolls by whole pixels, carrying the fractions over to the next frame.

@@ "function poll()"
**`poll()`**, every frame while a controller is connected: reads each controller's buttons, compares them with the last frame to find fresh presses, takes the right stick's position (D-pad up and down count as the stick pushed most of the way), and scrolls. It stops by itself when no controller is left.

@@ "addEventListener('gamepadconnected'"
A controller appearing starts the polling and shows "Controller ready. Press ✕ for the next prayer". Browsers only reveal a controller after its first press, so that press is taken as a baseline, not acted on. If one is already connected when the page loads, polling starts at once.
