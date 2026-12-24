/* Opening a section yourself turns every section before it gold (kept for today only, per Rosary / novena day).
   The decade section also turns gold as soon as all five decades are finished. */
let secState = { day: '', d: {} };
try {
  secState = JSON.parse(localStorage.getItem(LS_KEY + '-sec3') || 'null') || secState;
} catch (e) {}
function secKey() {
  return prayCtx.kind === 'nov' ? `n:${curNov() ? curNov().id : 'x'}:${prayCtx.day}` : 'd';
}
function secDone() {
  const t = new Date().toDateString();
  if (secState.day !== t) secState = { day: t, d: {} };
  const k = secKey();
  return secState.d[k] || (secState.d[k] = []);
}
function rowFull(key) {
  return (hmCounts()[key] || 0) === seqFor(key).length;
}
function applySecDone() {
  const done = secDone(),
    base = rowBase(prayMs()),
    full = isComplete(base),
    ifull = rowFull(base + 'i'),
    cfull = rowFull(base + 'c');
  [...$('prayBody').querySelectorAll(':scope > details')].forEach((d, i) =>
    d.classList.toggle(
      'sec-done',
      done.includes(i + 1) ||
        (full && d.classList.contains('dec-sec')) ||
        (ifull && d.classList.contains('intro-sec')) ||
        (cfull && d.classList.contains('close-sec'))
    )
  );
}
$('prayBody').addEventListener('click', e => {
  const sm = e.target.closest('summary');
  if (!sm) return;
  const d = sm.parentElement;
  if (d.parentElement !== $('prayBody') || d.open) return; // only when you open a section yourself
  const idx = [...$('prayBody').querySelectorAll(':scope > details')].indexOf(d) + 1;
  if (idx < 2) return;
  const done = secDone();
  let changed = false;
  for (let i = 1; i < idx; i++)
    if (!done.includes(i)) {
      done.push(i);
      changed = true;
    }
  if (changed) {
    try {
      localStorage.setItem(LS_KEY + '-sec3', JSON.stringify(secState));
    } catch (err) {}
    applySecDone();
  }
});
function clearSecGold(k) {
  if (secState.d) delete secState.d[k];
  try {
    localStorage.setItem(LS_KEY + '-sec3', JSON.stringify(secState));
  } catch (err) {}
}
// back to the original state: no lit icons, no gold, not counted
function resetRosaryProgress(base, secK) {
  const c = hmCounts();
  for (let k = 1; k <= 5; k++) delete c[base + k];
  delete c[base + 'i'];
  delete c[base + 'c'];
  delete hmState.rec[base];
  hmSave();
  clearSecGold(secK);
  if (!$('prayOverlay').hidden) redrawKeepingPlace();
}
function resetDailyPrayers() {
  const c = hmCounts();
  for (const k in c) if (k.startsWith('d:')) delete c[k];
  for (const k in hmState.rec) if (k.startsWith('d:')) delete hmState.rec[k];
  hmSave();
  clearSecGold('d');
  mysteryChoice = null;
  if (!$('prayOverlay').hidden && prayCtx.kind === 'daily') drawPrayers();
}
