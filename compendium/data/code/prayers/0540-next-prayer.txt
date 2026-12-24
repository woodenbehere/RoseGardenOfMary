/* The next prayer to say, shown under the decade you're on (the first decade not yet finished).
   It follows your taps: Our Father, Hail Mary 1–10, Glory Be, Fatima Prayer, Pardon Prayer, and goes away when the decade is done. */
function updateNext() {
  const P = lang === 'la' ? PRAYERS_LA : PRAYERS,
    c = hmCounts(),
    slots = [...$('prayBody').querySelectorAll('.next-slot')];
  const cur = slots.find(sl => (c[sl.dataset.key] || 0) < seqFor(sl.dataset.key).length);
  slots.forEach(sl => {
    if (sl !== cur) {
      sl.innerHTML = '';
      return;
    }
    const seq = seqFor(sl.dataset.key),
      i = c[sl.dataset.key] || 0,
      kind = seq[i],
      title = beadLabel(seq, i, true);
    const pk = {
      of: 'ourFather',
      hm: 'hailMary',
      gb: 'gloryBe',
      fp: 'fatima',
      pp: 'pardonPrayer',
      ap: 'apostlesCreed',
    }[kind];
    let body;
    if (kind === 'sc') body = paraR('signOfCross', P.signOfCross);
    else if (kind === 'pb') body = beforeRosaryHtml(P);
    else if (kind === 'co') body = novOfferings(prayCtx.day).crown;
    else if (kind === 'hq') body = paraR('hailHolyQueen', P.hailHolyQueen);
    else if (kind === 'pa') body = paraR('prayerAfterRosary', P.prayerAfterRosary);
    else if (kind === 'cl') body = novOfferings(prayCtx.day).close;
    else if (kind === 'sj')
      body = P.stJoseph
        .map(
          t =>
            `<p class="lines tg">${esc(t)
              .split('\n')
              .map(l => `<span>${l}</span>`)
              .join('')}</p>`
        )
        .join('');
    else if (kind === 'jm') body = paraR('jmj', P.jmj);
    else body = `<p>${rh(pk, P[pk])}</p>`;
    sl.innerHTML = `<div class="next-prayer" aria-live="polite"><span class="np-label">${T('Next', 'Proxime')} · ${title}<span class="np-hint" aria-hidden="true">‹ ${T('swipe', 'trahe')} ›</span></span>${body}</div>`;
  });
  drawMeter();
}
