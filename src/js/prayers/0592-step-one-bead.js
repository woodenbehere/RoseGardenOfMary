/* Stepping one bead forward or back: the swipe, the controller and the next-prayer box all use this */
function stepBead(dir) {
  const c = hmCounts(),
    slots = [...$('prayBody').querySelectorAll('.next-slot')];
  let i = slots.findIndex(sl => sl.innerHTML);
  if (i < 0) {
    if (dir > 0) return;
    i = slots.length - 1;
  }
  const rowOf = sl => $('prayBody').querySelector(`.hm-row[data-key="${sl.dataset.key}"]`);
  let row = rowOf(slots[i]),
    n = c[row.dataset.key] || 0;
  if (dir < 0 && n === 0) {
    if (i === 0) return;
    row = rowOf(slots[i - 1]);
    n = c[row.dataset.key] || 0;
  } // back across into the previous row
  try {
    navigator.vibrate && navigator.vibrate(8);
  } catch (err) {}
  viaSwipe = true;
  try {
    setBeads(row, Math.max(0, Math.min(seqFor(row.dataset.key).length, n + dir)));
  } finally {
    viaSwipe = false;
  }
}
$('prayBody').addEventListener('change', e => {
  if (e.target.id !== 'mysterySelect') return;
  mysteryChoice = { day: new Date().toDateString(), set: e.target.value };
  redrawKeepingPlace();
});
