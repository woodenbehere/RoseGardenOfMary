---
title: The project around the app
summary: The page template, the service worker and manifest, the types for the editor, and the tools that build, check and test it all.
---
Not everything is app code. These files are the page the app is built into, what lets it install and work offline, and the tools that build and check it. The chapters [[code-layout|How the code is laid out]] and [[build-and-tools|The build and the tools]] explain how they fit together.

- [[src/index.template.html]] is the page itself: every card, the prayers sheet and every pop-up, waiting for the script to fill them.
- [[sw.js]] and [[manifest.webmanifest]] make it an installable app that works offline.
- [[tools/build.mjs]] builds `index.html`; [[tools/smoke.mjs]] tests it in a real browser; [[tools/compendium.mjs]] builds this book.
