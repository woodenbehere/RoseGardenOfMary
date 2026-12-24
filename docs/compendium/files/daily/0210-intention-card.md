---
title: The intention card
summary: The intention said in the Prayer Before the Rosary, and editing it.
---
@@ ^
**`editing`** is whether a card's intention is being edited. It's shared with the novena card, and cleared when the mode changes.

@@ drawIntent
**`drawIntent()`** shows either the intention with **Edit** and **From your journal** links, or, while editing, a text box with **Cancel** and **Save**. Saving trims the text, stores it in `state.intention`, and redraws. The intention then appears in the Prayer Before the Rosary ([[beforeRosaryHtml]]).

**From your journal** opens the intentions journal ([[drawJournal]]), where any saved intention can be made today's.
