---
title: Reflections
summary: A few words about a day of the Daily Rosary or a day of the novena: writing, saving and deleting them.
---
A reflection belongs either to a **day** (`{ kind: 'day', k }`, kept in `state.reflections`) or to a **novena day** (`{ kind: 'nov', i }`, kept in the current novena's `reflections`). These functions handle both the same way.

@@ ^
**`reflGet(c)`** and **`reflSet(c, v)`** read and write a reflection for either kind. A reflection with no text counts as none. Setting `null` removes it.

@@ openRefl
**`openRefl(c)`** opens the pop-up: the title ("Today's reflection", "Reflection for Dec 20", "Day 8 reflection"), the intention being prayed for and when it was last saved, the text, and **Delete** if there's something to delete.

`c.back` says which pop-up to return to afterwards ([[reflBack]]), so a reflection opened from a calendar day goes back to that day.

@@ "$('reflSave').onclick"
**Save** stores the trimmed text with the time (or removes the reflection if the box was emptied), redraws, and checks achievements: the first and tenth reflections earn one each.

@@ "$('reflDelete').onclick"
**Delete** needs two taps: the first changes the button to "Tap again to delete this reflection", the second deletes. A lighter touch than the confirm box, for something small.
