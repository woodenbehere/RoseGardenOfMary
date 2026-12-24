---
title: The rosary in the header
summary: How the little rosary beside the gear is laid out along a rounded loop, stretched to fit the screen, and lit bead by bead.
shots: 390-light-2-praying
---
The header of the prayers sheet has a small rosary drawn on its side: the loop of beads on the left, the medal where the loop closes, and the pendant running out to the crucifix on the right. Each bead lights as its prayer is said, and the whole rosary turns gold at the end.

!shot 390-light-2-praying | The header rosary, with the first introductory prayers lit (crucifix and pendant on the right)

## A loop that fills the line

The loop is a **superellipse**: a shape between an ellipse and a rectangle, with the equation |x/a|ⁿ + |y/b|ⁿ = 1. With n = 2 it's an ellipse; as n grows it becomes a rectangle with rounded corners. The app uses n = 4.2, a squarish loop like a real rosary laid on a table.

[[makeMeter]] works out the beads for a drawing `W` units wide and 40 high:

1. It traces the loop with 720 points, using `sg(v) = sign(v)·|v|^(2/n)`, the superellipse's way of bending a circle's cosine and sine.
2. It measures the length along those points, so beads can be spaced **evenly along the curve** rather than evenly in angle, which would bunch them at the corners.
3. It places 54 beads: for each decade, an Our Father bead (from the second decade on) and ten Hail Marys.
4. On the pendant, running right from the medal: the Glory Be bead, three Hail Marys, the Our Father bead and the crucifix. The pendant gets an extra 10% of the width.

The loop's width `a` is what's left after the pendant, so on a wider screen (the Fold unfolded) the loop stretches sideways to fill the line. [[drawMeter]] measures the space the header gives the drawing and rebuilds the layout when the width or the **bead size** setting changes; a `ResizeObserver` calls it whenever the header changes size.

```try
id: meter
title: The header rosary's loop and beads
kind: art
show: makeMeter
inputs: Phone = 160 | Unfolded = 300
ideas: Make the loop an ellipse: change `n = 4.2` to `n = 2` | Make it nearly a rectangle: `n = 12` | Space the beads by angle instead of length: replace `at(((k + 1.5) / slots) * L)` with the point at that fraction of `pts`
---
const M = makeMeter(input);
const said = 23;   // how many beads to light, for the picture
let h = `<path class="ch" d="${M.path}"/><line class="ch" x1="${M.mx}" y1="${M.cy}" x2="${M.mx + M.pend}" y2="${M.cy}"/>`;
M.forEach((p, i) => {
  const on = i < said ? ' on' : '';
  if (p.cross) h += `<path class="bd${on}" d="M${p.x},${M.cy - 1.2} h3 v-3.4 h2.4 v3.4 h8 v2.4 h-8 v3.4 h-2.4 v-3.4 h-3z"/>`;
  else if (p.medal) h += `<rect class="bd${on}" x="${p.x - 1.8}" y="${p.y - 2.3}" width="3.6" height="4.6" rx="1.4"/>`;
  else h += `<circle class="bd${on}" cx="${p.x}" cy="${p.y}" r="${p.big ? 1.6 : 1.1}"/>`;
});
svg(`<svg viewBox="0 0 ${input} 40" width="${input * 4}">${h}</svg>`, { caption: `${M.length} beads, ${input} units wide` });
```

## Lighting the beads

Each bead remembers what it stands for: a decade and a bead number on the loop (`d`, `n`), or a prayer code on the pendant (`it`). [[drawMeter]] compares those with today's counts: a loop bead is lit when its decade's count has reached its number; a pendant bead when the introductory row has passed that prayer. Only the `on` class changes on each tap. The beads themselves are drawn once, and again only when the layout changes, so stepping through the prayers is cheap.

When every bead is lit and all five decades are complete, the drawing gets the `done` class, and the stylesheet turns it gold.
