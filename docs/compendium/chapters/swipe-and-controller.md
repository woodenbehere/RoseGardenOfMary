---
title: Swiping and the game controller
summary: Three ways to move through the prayers (tapping, swiping the next-prayer box, a Bluetooth controller), all going through the same step.
---
There are three ways to move through the prayers, and they all end in the same function, [[setBeads]], which sets how many prayers of a row are said and updates everything that shows it.

## Tapping

Tapping the newest lit icon in a row takes it back; tapping any other icon says the next prayer. One listener on the whole sheet catches every tap ([[prayers/0570-counting.js]]).

## Swiping

The next-prayer box can be swiped ([[prayers/0580-align-and-swipe.js]]):

- On `touchstart` the starting point is noted.
- On `touchmove`, once the finger has moved 8 pixels, the swipe decides whether it's **sideways** or **up and down**. Up and down is left alone, so the sheet scrolls as usual. Sideways moves the box with the finger, at half speed, and fades it a little.
- On `touchend`, a sideways move of 50 pixels or more is a step: left goes forward, right goes back ([[endSwipe]]).

[[stepBead]] does the step. Going back from the start of a row steps into the end of the row before, so you can back up across decades. A short vibration (8 ms, where the phone allows it) confirms each step.

The listeners are marked `passive`, which tells the browser they never block scrolling, so the sheet scrolls smoothly even while they listen.

## A game controller

A Bluetooth controller, such as a PlayStation DualSense, can pray hands-free ([[prayers/0590-game-controller.js]]):

| Button | Does |
|---|---|
| ✕ (or D-pad →) | Next prayer; at the very end, presses the finish button ([[padStep]]) |
| ○ (or D-pad ←) | Back one prayer |
| Right stick, or holding D-pad ↑ ↓ | Scrolls whatever is too long for the screen |

Browsers don't send events for controller buttons. Instead, while a controller is connected, the code **polls** it on every animation frame (`navigator.getGamepads()`), compares each button with the frame before, and acts on a fresh press. The right stick has a dead zone (small drift is ignored) and a curve, so a light touch scrolls slowly and full tilt scrolls about 1,500 pixels a second.

A few details make it dependable:

- Some phones also turn controller buttons into key presses (Enter, arrows). A press seen from both within a quarter of a second counts once.
- It only acts when the prayers sheet is open with nothing on top of it, and never while you're typing.
- ✕ also closes an achievement card, so a celebration doesn't stop you.
- Browsers only reveal a controller after its first button press. A toast says "Controller ready" when it appears.
