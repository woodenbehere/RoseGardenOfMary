---
title: The smoke test
summary: Walks through the app in headless Chrome at three widths, light and dark, and fails on any error.
---
See [[build-and-tools|The build and the tools]].

@@ ^
Finds Playwright (which drives a browser from code) and Chrome, and makes a folder for the screenshots.

@@ "const server"
A tiny web server for the project folder, on a free port, so the page loads as it does on GitHub Pages, service worker and all.

@@ "for (const width of"
For each width (344, 390, 884) and each theme (light, dark), in a fresh browser with Google Fonts blocked (the test machine may not reach them):

- Any script error, or error in the console, is a problem. `step()` runs one part of the walk and notes it as a problem if it fails, so one failure doesn't hide the rest.
- **No repeated ids**: both modes are drawn, then every `id` in the page must be unique. A repeated id makes `$(id)` find the wrong element.
- **Create a PIN** on the real keypad, twice, waiting for the app's check after each round.
- **The footer and `APP_VERSION`** must both match `sw.js`.
- **Pray five beads**, and check five are counted; open the **settings**.
- **Close and reopen**: the prayer you're on must be within a few pixels of the top.
- **Latin**: the sheet must show Latin.
- **Begin a novena**, pray a bead in it.
- **Sample history**: 40 days of Rosaries and a novena on day 21, for screenshots of a well-used app (these are the ones in this book).

@@ "await browser.close()"
Any problems are listed and the test fails; otherwise it reports how many runs passed.
