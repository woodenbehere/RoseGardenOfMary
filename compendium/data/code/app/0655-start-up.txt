/* Start-up: work out the achievements, draw the home screen, and show the PIN screen if one is needed */
evalBadges(false);
render();
if (pinRec || REQUIRE_PIN) lock();
else unlock();
$('noJsNote').hidden = true;
