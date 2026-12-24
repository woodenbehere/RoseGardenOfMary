---
title: The install button
summary: Offering to add the app to the home screen, on Android and on iPhone.
---
See [[pin-backup-offline|The PIN, backups, installing and working offline]].

@@ ^
It all runs once, inside one function, so its variables stay private.

- `standalone()`: whether the app is already running from the home screen.
- `onWeb`: installing only works from a web address (`https:`, or `localhost` while testing), not from a file.
- `isIOS`: iPhones and iPads. Newer iPads report themselves as a Mac, so a "Mac" with a touch screen counts.

Already installed, or opened as a file, it stops: the button stays hidden.

@@ "window.addEventListener('beforeinstallprompt'"
**Android (Chrome).** The browser offers an install prompt through `beforeinstallprompt`. The app keeps it for later (`preventDefault` stops Chrome showing its own banner) and shows the Install button. `appinstalled` hides the button and says where to find the crowned M.

On iPhone the button appears at once; elsewhere after 2.5 seconds, in case the browser's prompt never comes.

@@ "function guide()"
**`guide()`**: the steps, shown in a pop-up when there's no prompt to use: on iPhone, Share then Add to Home Screen (with the icons drawn inline so they look like Safari's); elsewhere, the browser's menu then Install app.

@@ "btn.onclick"
**The button** shows the browser's prompt if there is one, and hides itself if you accept; otherwise it shows the guide.
