---
title: The confirm box
summary: One "Are you sure?" pop-up used for every action that can't be undone.
---
Every action that deletes something asks first, through this one box.

@@ ^
**`confirmBox(title, text, yes, cb, cancelCb)`** fills in the box's title, its text and the confirming button's label ("Unmark", "Clear history"), remembers what to do on yes (`cb`) and, optionally, on no (`cancelCb`), and shows it.

@@ "$('confirmNo').onclick"
Either button hides the box, **forgets both callbacks before calling one**, and then calls it. Forgetting first matters: the callback may open the confirm box again (to ask something else), and must not have its own new callbacks wiped afterwards.
