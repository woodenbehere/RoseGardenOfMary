/* render(): redraws the home screen for the current mode (Daily Rosary or 54-Day Novena) */
/* ---------- render ---------- */
let mode = 'daily';
try {
  mode = localStorage.getItem(LS_KEY + '-mode') === 'novena' ? 'novena' : 'daily';
} catch (e) {}
function setMode(m) {
  mode = m;
  try {
    localStorage.setItem(LS_KEY + '-mode', m);
  } catch (e) {}
  editing = false;
  render();
}
$('modeDaily').onclick = () => setMode('daily');
$('modeNovena').onclick = () => setMode('novena');
function render() {
  document.body.dataset.mode = mode;
  $('modeDaily').setAttribute('aria-pressed', mode === 'daily');
  $('modeNovena').setAttribute('aria-pressed', mode === 'novena');
  if (mode === 'daily') {
    const st = stats();
    drawToday(st);
    drawIntent();
    drawDailyNote(st);
    drawStats(st);
    drawCal(st);
  } else {
    drawNovCard();
    drawNovTrack();
    drawNovNote();
    drawNovHist();
    const n = curNov();
    $('novPrayBtn').textContent = n && novNext(n) === null ? 'Novena Prayers' : 'Today’s Novena Rosary';
  }
  drawBadges();
  drawBackupNote();
}
