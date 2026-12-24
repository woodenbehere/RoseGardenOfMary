/* Reopening a Rosary in progress goes straight back to where you were: that section opens and the prayer
   you're on sits just under the header. A Rosary not yet started opens at the top; one with every prayer said opens at Finish. */
function resumePlace() {
  const base = rowBase(prayMs()),
    c = hmCounts();
  if (!Object.keys(c).some(k => k.startsWith(base) && c[k] > 0)) return;
  const body = $('prayBody'),
    sh = $('prayOverlay').querySelector('.sheet'),
    slot = [...body.querySelectorAll('.next-slot')].find(sl => sl.innerHTML);
  let t;
  if (slot) {
    const sec = slot.closest('#prayBody > details');
    if (sec) sec.open = true;
    t = slot.closest('li') || sec;
  } else t = $('doneSlot');
  if (!t) return;
  requestAnimationFrame(() => {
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
    }
    sh.scrollTop = top;
  });
}
$('prayClose').onclick = () => {
  setPop(false);
  hide('prayOverlay');
};
