---
title: One step forward or back
summary: stepBead(): the step that swiping, the controller and the arrow keys all take.
---
@@ ^
**`stepBead(dir)`**: one prayer forward (`1`) or back (`-1`), in the row the next-prayer box is under.

- If every prayer is said there's no box: forward does nothing, and back steps into the last row.
- Back from the start of a row steps into the end of the row before, so you can go back across decades.
- A short vibration confirms the step, where the phone supports it.
- `viaSwipe` is set while [[setBeads]] runs, so [[alignNext]] keeps the decade at the top. `finally` makes sure it's unset even if something goes wrong.

@@ "$('prayBody').addEventListener('change'"
**Mysteries to pray**: choosing another set from the list keeps it as today's choice and redraws the sheet in place.
