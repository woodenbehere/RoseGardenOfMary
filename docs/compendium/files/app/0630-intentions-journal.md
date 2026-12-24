---
title: The intentions journal
summary: Intentions waiting to be prayed, and the ones given to a novena.
---
@@ ^
**`journal()`**: the list of saved intentions, made if it's missing (data saved before the journal existed won't have one).

@@ drawJournal
**`drawJournal()`**: two lists, newest first. **Waiting to be prayed**, and **Given to a 54-Day Novena** (with when it began and whether it's complete). Each entry shows when it was added, and "Today's intention" if it's the one in use.

An entry being edited shows a text box; one about to be deleted asks "Delete this entry?" in place, with **Keep it** and **Delete**. Otherwise a waiting entry offers **Pray for this today**, **Start a 54-Day Novena**, **Edit** and **Delete**.

@@ "$('journalBtn').onclick"
Opening the journal, closing it, and **Add**: a new entry goes at the top with the time it was added.

@@ "$('journalList').addEventListener"
One listener handles every entry's buttons, by their `data-act`:

- **Pray for this today** makes it the daily intention, and switches to the Daily Rosary to show it.
- **Start a 54-Day Novena** closes the journal and opens a new novena with this intention ([[openNew]]); beginning it marks the entry as given to that novena.
- **Edit**, **Save**, **Cancel**, **Delete**.
