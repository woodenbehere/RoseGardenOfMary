---
title: The rosary in the header
summary: Laying the beads out along a squarish loop that fills the line, and lighting the ones already prayed.
shots: 390-light-2-praying
---
Read [[the-header-rosary|The rosary in the header]] first: it explains the superellipse and has a live example of `makeMeter`.

@@ ^
**`METER`**: the current layout, made at a width of 78 to start with and remade whenever the space changes.

@@ makeMeter
**`makeMeter(W, k)`** lays out the rosary in a drawing `W` wide and 40 high, with bead size `k`.

- `E` is the pendant's extra 10% of the width, and `f` stretches the pendant's spacing to use it.
- `a` is half the loop's width: what's left after the pendant, the crucifix and room for bigger beads.
- `n = 4.2` makes the loop squarish (a superellipse); `sg` is its curve.

@@ makeMeter / for (let k = 0; k <= N; k++)
**The loop's outline**: 720 points around it, then the running length along them, `len`. **`at(d)`** finds the point a distance `d` along the loop, between two of the 720 points. Measuring by length is what spaces the beads evenly round the corners.

@@ makeMeter / const b = []
**The beads.** 56 equal slots round the loop, starting a little past the medal. Each decade takes an Our Father bead (from the second decade; the first decade's Our Father is the medal, as on a real rosary) and ten Hail Marys. Each bead notes its decade `d` and number `n`, for lighting.

@@ makeMeter / const mx = pts[0][0]
**The medal and the pendant.** The medal sits where the loop closes. The pendant runs right from it: the Glory Be, three Hail Marys, the Our Father, and the crucifix for the Creed. Each pendant bead notes its prayer (`it`), for lighting. The outline is kept as an SVG path.

@@ drawMeter
**`drawMeter()`**:

1. Measures the space the header gives the drawing, and if its width (in the drawing's units, height 40) or the bead size has changed, makes a new layout.
2. **Draws the beads** only when needed (`dataset.built` remembers it has): the loop's outline and the pendant's line, then each bead as a circle, the medal as a rounded rectangle, the crucifix as a path, all scaled by the bead size.
3. **Lights them**: a loop bead when its decade's count has reached its number, a pendant bead when the introductory row is past its prayer (`introDone`, which counts Hail Marys for the three on the pendant). Only the `on` class is changed.
4. When everything is lit and the Rosary is complete, `done` turns it gold. Its label for screen readers counts the beads: "Rosary progress: 23 of 61 beads".
