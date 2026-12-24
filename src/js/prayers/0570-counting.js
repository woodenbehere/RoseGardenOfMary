/* Prayers sheet: counting a Rosary when it is finished, and un-counting it */
// when all five decade rows turn gold, the Rosary is counted (taking an icon back un-counts it)
function finishRosary() {
  const ms = prayMs(),
    base = rowBase(ms);
  if (!isComplete(base) || hmState.rec[base]) return;
  {
    if (prayCtx.kind === 'nov') {
      const n = curNov(),
        d = prayCtx.day;
      if (n && !n.days[d - 1]) {
        const nd = novNext(n);
        if (nd === d) {
          markNovDay(n, d, true);
          hmState.rec[base] = n.days[d - 1];
          toast(T(`Day ${d} complete. God bless you.`, `Dies ${d} completus. Deus te benedicat.`));
        } else {
          hmState.rec[base] = 'x';
          toast(T(`Decades complete. Day ${nd} comes next on the tracker.`, `Decades completae.`));
        }
      } else hmState.rec[base] = 'x';
    } else {
      hmState.rec[base] = 'pending';
      const r = addRosary({ set: ms.set, lang, src: 'app' });
      hmState.rec[base] = r.id;
      toast(T('Rosary complete. Thanks be to God.', 'Rosarium completum. Deo gratias.'));
    }
    hmSave();
  }
  $('doneSlot').innerHTML = doneBox(base);
  bindAnother();
  if (prayCtx.kind === 'nov') {
    const n = curNov();
    [...$('dayChips').children].forEach((b, i) => b.classList.toggle('dn', !!(n && n.days[i])));
  }
}
// taking an icon back after finishing un-counts the Rosary
function checkRosary() {
  const ms = prayMs(),
    base = rowBase(ms),
    full = isComplete(base),
    rec = hmState.rec[base];
  if (!full && rec) {
    if (prayCtx.kind === 'nov') {
      const n = curNov(),
        d = prayCtx.day;
      if (n && n.days[d - 1] && n.days[d - 1] === rec) {
        n.days[d - 1] = null;
        n.completedAt = null;
        save();
        render();
        evalBadges(false);
        toast(T(`Day ${d} taken back`, `Dies ${d} revocatus`));
      }
    } else if (state.rosaries.some(r => r.id === rec)) {
      delete hmState.rec[base];
      removeRosary(rec, true);
      toast(T('Rosary taken back', 'Rosarium revocatum'));
    }
    delete hmState.rec[base];
    hmSave();
    clearSecGold(secKey());
    applySecDone();
  }
  $('doneSlot').innerHTML = doneBox(base);
  bindAnother();
  if (prayCtx.kind === 'nov') {
    const n = curNov();
    [...$('dayChips').children].forEach((b, i) => b.classList.toggle('dn', !!(n && n.days[i])));
  }
}
$('prayBody').addEventListener('click', e => {
  const b = e.target.closest('.hm-rose');
  if (!b) return;
  e.preventDefault();
  const row = b.closest('.hm-row'),
    c = hmCounts()[row.dataset.key] || 0,
    i = +b.dataset.i;
  setBeads(row, i === c - 1 ? c - 1 : Math.min(seqFor(row.dataset.key).length, c + 1)); // tap the newest icon to take it back; any other icon adds the next one
});
function setBeads(row, nc) {
  const key = row.dataset.key,
    counts = hmCounts(),
    c = counts[key] || 0;
  const N = seqFor(key).length,
    intro = key.endsWith('i'),
    closing = key.endsWith('c'),
    li = row.closest('li');
  const was = [...$('prayBody').querySelectorAll('.next-slot')].find(sl => sl.innerHTML),
    wasSec = was && was.closest('#prayBody > details');
  counts[key] = nc;
  hmSave();
  row.innerHTML = hmRowInner(key);
  if (li) li.classList.toggle('dec-done', nc === N);
  applySecDone();
  updateNext();
  row.setAttribute('aria-label', `${T('Prayers said', 'Orationes dictae')}: ${nc} / ${N}`);
  if (nc === N) {
    [...row.children].forEach((r, j) => {
      r.classList.add('pop');
      r.querySelector('svg').style.animationDelay = j * 40 + 'ms';
    });
    toast(
      intro
        ? T(
            'Introductory prayers complete. Continue with the first mystery.',
            'Orationes introductoriae completae. Perge ad primum mysterium.'
          )
        : closing
          ? prayCtx.kind === 'nov'
            ? T(
                `All the prayers for Day ${prayCtx.day} are said. Tap Mark Day ${prayCtx.day} prayed below.`,
                `Omnes orationes diei ${prayCtx.day} dictae sunt. Deo gratias.`
              )
            : T('All the prayers are said. Tap Rosary prayed below.', 'Omnes orationes dictae sunt. Deo gratias.')
          : isComplete(key.slice(0, -1))
            ? T(
                'All five decades prayed. Continue with the closing prayers.',
                'Quinque decades dictae. Perge ad orationes conclusivas.'
              )
            : T('Decade complete', 'Decas completa')
    );
  } else if (nc > c) {
    row.children[nc - 1].classList.add('pop');
  }
  checkRosary();
  alignNext(key, nc === N && nc > c, wasSec);
}
