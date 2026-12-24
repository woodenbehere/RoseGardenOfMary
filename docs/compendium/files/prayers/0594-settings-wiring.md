---
title: Text size, and wiring up the settings
summary: The a / A text size, and what each button in the settings pop-up does.
shots: 390-light-2b-settings
---
@@ ^
**Text size**: six steps, from 85% to 175%. **`applyFs()`** sets `--ps` on the prayers, which the stylesheet multiplies into every font size there, and disables **a** or **A** at either end. **`stepFs(d)`** moves a step and saves it.

@@ "$('bibleBtn').addEventListener"
**The settings buttons**, wired once:

- **DR | WEB**: switches the Bible, redraws in place, and says which.
- **V. | R.**: [[setRole]].
- **a | A**: text size.
- **English | Latin**: switches the language and redraws in place.

Each `apply…()` call here sets the buttons to the saved choice as the page starts.

@@ "$('dayChips').addEventListener"
**The novena's day chips**: tapping one shows that day's prayers.
