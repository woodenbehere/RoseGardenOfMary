---
title: Offline support
summary: Registering the service worker, and asking the browser to keep the saved data.
---
@@ ^
Registers [[sw.js]] once the page has loaded, but only from a web address: a service worker can't run from a file. If registering fails, the app works as usual, just not offline.

@@ "try {"
`navigator.storage.persist()` asks the browser not to delete this site's storage when the phone runs short of space. Browsers decide for themselves (installed apps are more likely to be kept), so it's a request, not a promise. Backups are the real safeguard.
