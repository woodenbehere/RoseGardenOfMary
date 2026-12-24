---
title: The page
summary: The head, every card of both modes, the lock screen, the prayers sheet and every pop-up, waiting for the script.
shots: 390-light-1-home
---
The page the app is built into. The build puts the stylesheets where it says `/*@@CSS@@*/`, the script where it says `/*@@JS@@*/`, and the version where it says `@@VERSION@@`.

@@ ^
**The head**: the phone-friendly viewport (`viewport-fit=cover` lets the page reach under the notch, and the stylesheet pads it back), the manifest and icons for installing, Marian blue for the browser's bar, the iPhone's home-screen title "Rose Garden", and a tiny stylesheet that applies before anything else (so `hidden` always hides, even before the main styles load). Then the three Google Fonts.

@@ "<div class="wrap">"
**The page itself**: the header (eyebrow, title, and the Install, lock, journal and theme buttons), the mode switch, the backup reminder ([[drawBackupNote]]), and two columns of cards. Every card of both modes is here; `only-daily` and `only-novena` say which mode each belongs to. Most cards are empty `<section>`s with an id, for a draw function to fill. The stats card and the achievements card have their headings written in.

@@ "<footer class="site-foot">"
**The footer**: "Jacoby / Parden Web Apps 2026", the version, Donate (Venmo) and the envelope (email), then Save a backup, Restore a backup, Change PIN and Clear history.

@@ "<div class="lock" id="lockScreen""
**The lock screen**, over everything. Its note "This preview can't run the Rosary tracker…" is visible by default and hidden by the script, so a preview that shows the page without running it (an iPhone's file preview) explains itself instead of showing a dead page.

@@ "<div class="overlay" id="prayOverlay""
**The prayers sheet**: its header (title, the rosary drawing, the gear, ×), the settings pop-up with every setting's controls, the novena's day chips, and `prayBody`, which [[drawPrayers]] fills.

@@ "<div class="overlay" id="markOverlay""
**The pop-ups**, each hidden until needed: mark a Rosary prayed, confirm, a calendar day, begin a novena, install steps, the intentions journal, a reflection, a novena day, and an achievement (above the rest, so it can appear over any of them).

@@ "/*@@JS@@*/"
The script goes here, at the end of the page, so every element it looks up already exists when it runs.
