/* Keep the prayer you're on cleanly at the top of the sheet, just under the header (as in the St. Bridget app).
   When a row is finished, its section closes and the next one opens; going back into an earlier section opens it again.
   Decades align on their mystery; other rows on their section. A tap moves the page only when a row is finished
   or the box has gone out of view, so it doesn't jump under your finger. */
let viaSwipe = false;
function alignNext(fromKey, finished, wasSec) {
  const body = $('prayBody'),
    sh = $('prayOverlay').querySelector('.sheet'),
    slot = [...body.querySelectorAll('.next-slot')].find(sl => sl.innerHTML);
  if (!slot) return;
  const secOf = el => el && el.closest('#prayBody > details'),
    from = body.querySelector(`.hm-row[data-key="${fromKey}"]`),
    fromSec = wasSec || secOf(from),
    toSec = secOf(slot);
  const target = () => slot.closest('li') || toSec,
    moved = slot.dataset.key !== fromKey;
  const go = () => {
    const t = target();
    if (!t) return;
    const top = Math.max(
      0,
      sh.scrollTop +
        t.getBoundingClientRect().top -
        sh.getBoundingClientRect().top -
        sh.querySelector('.sheet-head').offsetHeight -
        4
    );
    const sp = $('praySpacer');
    for (let k = 0; k < 3; k++) {
      const room = sh.scrollHeight - sp.offsetHeight - sh.clientHeight;
      sp.style.height = Math.max(0, top - room) + 'px';
    } // room at the end so the last prayers can reach the top too
    sh.scrollTo({ top, behavior: 'smooth' });
  };
  if (toSec && (toSec !== fromSec || !toSec.open)) {
    setTimeout(
      () => {
        if (fromSec && fromSec !== toSec) fromSec.open = false;
        toSec.open = true;
        go();
      },
      finished ? 450 : 0
    );
    return;
  }
  if (moved) {
    setTimeout(go, finished ? 450 : 0);
    return;
  }
  const r = slot.getBoundingClientRect(),
    sr = sh.getBoundingClientRect(),
    head = sh.querySelector('.sheet-head').offsetHeight;
  if (viaSwipe || r.top < sr.top + head || r.bottom > sr.bottom) go(); // a swipe keeps your mystery or section at the top; a tap moves only if the box is out of view
}
/* Swipe the next-prayer box: left = forward one bead, right = back one bead.
   Back at the start of a decade steps back into the previous decade. */
let swipe = null;
$('prayBody').addEventListener(
  'touchstart',
  e => {
    const box = e.target.closest('.next-prayer');
    if (!box || e.touches.length !== 1) return;
    swipe = { box, x: e.touches[0].clientX, y: e.touches[0].clientY, dx: 0, horiz: null };
  },
  { passive: true }
);
$('prayBody').addEventListener(
  'touchmove',
  e => {
    if (!swipe) return;
    const t = e.touches[0],
      dx = t.clientX - swipe.x,
      dy = t.clientY - swipe.y;
    if (swipe.horiz === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) swipe.horiz = Math.abs(dx) > Math.abs(dy);
    if (swipe.horiz) {
      swipe.dx = dx;
      swipe.box.style.transition = 'none';
      swipe.box.style.transform = `translateX(${dx * 0.5}px)`;
      swipe.box.style.opacity = String(1 - Math.min(0.5, Math.abs(dx) / 400));
    }
  },
  { passive: true }
);
function endSwipe() {
  if (!swipe) return;
  const { box, dx, horiz } = swipe;
  swipe = null;
  box.style.transition = 'transform .2s,opacity .2s';
  box.style.transform = '';
  box.style.opacity = '';
  if (horiz && Math.abs(dx) >= 50) stepBead(dx < 0 ? 1 : -1);
}
$('prayBody').addEventListener('touchend', endSwipe);
$('prayBody').addEventListener('touchcancel', () => {
  if (swipe) {
    swipe.box.style.transform = '';
    swipe.box.style.opacity = '';
    swipe = null;
  }
});
