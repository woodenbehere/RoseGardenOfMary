/* Prayers sheet: drawing the sections, the finish button, the mystery picker */
// shown at the very end, after the Prayer to Saint Joseph: the Rosary counts only when this button is pressed
function doneBox(base) {
  const rec = hmState.rec[base],
    full = isComplete(base),
    nov = prayCtx.kind === 'nov',
    d = prayCtx.day;
  if (rec) {
    if (nov)
      return `<div class="done-box" id="doneBox"><p>${T(`Day ${d} complete`, `Dies ${d} completus`)}</p><span class="meta">${T('Marked on your 54-Day Novena. God bless you.', 'In novena notatus. Deus te benedicat.')}</span></div>`;
    const n = (byDay()[todayK()] || []).length;
    return `<div class="done-box" id="doneBox"><p>${T('Rosary complete', 'Rosarium completum')}</p><span class="meta">${T(`Counted in your history: ${n} today. Thanks be to God.`, `In historia numeratum: ${n} hodie. Deo gratias.`)}</span><button class="btn" id="anotherBtn">${T('Pray another Rosary', 'Aliud Rosarium ora')}</button></div>`;
  }
  const title = nov ? T(`Finish Day ${d}`, `Dies ${d} perfice`) : T('Finish this Rosary', 'Rosarium perfice');
  const btn = nov ? T(`Mark Day ${d} prayed`, `Diem ${d} nota`) : T('Rosary prayed', 'Rosarium dictum');
  const meta = full
    ? T('When the closing prayers are complete, tap below.', 'Orationibus conclusivis dictis, tange infra.')
    : T(
        'Light all five decades above, then tap here when the closing prayers are complete.',
        'Omnes quinque decades supra illumina, deinde hic tange orationibus conclusivis dictis.'
      );
  return `<div class="done-box" id="doneBox"><p>${title}</p><span class="meta">${meta}</span><button class="btn primary" id="finishBtn"${full ? '' : ' disabled style="opacity:.45"'}>${btn}</button></div>`;
}
function decades(ms) {
  const set = ms.set,
    names = lang === 'la' ? MYSTERIES_LA[set] : MYSTERIES[set],
    base = rowBase(ms),
    P = lang === 'la' ? PRAYERS_LA : PRAYERS;
  let h = `<p class="rub">${T(
    `The ${set} Mysteries (${ms.why}). For each decade: announce the mystery, pray one Our Father, ten Hail Marys, one Glory Be, the Fatima Prayer, and the Pardon Prayer. Tap + beside a mystery for a Scriptural Rosary verse to read before each Hail Mary, and tap each icon as you pray: the praying hands for the Our Father, a rose for each Hail Mary, then the Glory Be, Fatima Prayer and Pardon Prayer.`,
    `Mysteria ${SET_LA[set]} (${ms.whyLa}). In singulis decadibus: enuntia mysterium, ora semel Pater Noster, decies Ave Maria, semel Gloria Patri, Orationem Fatimae et Orationem veniae. Tange + iuxta mysterium ut versum Scripturae ante singulas Ave Maria legas, et singula signa tange dum oras: manus orantes pro Pater Noster, rosam pro singulis Ave Maria, deinde Gloria Patri, Orationem Fatimae et Orationem veniae.`
  )}</p><ol>`;
  for (let k = 1; k <= 5; k++) {
    const vs = MYSTERY_VERSES[set][k - 1].map(([r, t], i) => {
      if (lang === 'la') return [refLa(r), MYSTERY_VERSES_LA[set][k - 1][i]];
      if (bible === 'web') {
        const w = MYSTERY_VERSES_WEB[set][k - 1][i];
        if (w && w[1]) return w;
        return [r + ' (DR)', t];
      } // no WEB text: show the Douay-Rheims
      return [r, t];
    });
    h += `<li style="margin-bottom:6px"${(hmCounts()[base + k] || 0) === DEC_N ? ' class="dec-done"' : ''}><details class="myst"><summary aria-label="${esc(names[k - 1][0])}: ${T('show Scripture verses', 'versus Scripturae')}"><span><strong style="font-weight:600">${esc(names[k - 1][0])}</strong><br><em style="color:var(--muted)">(${esc(names[k - 1][1])})</em></span></summary><ol class="verses">${vs.map(([r, t]) => `<li class="ld">${esc(t)} <span class="ref">${esc(r)}</span></li>`).join('')}</ol></details>${hmRow(base + k)}<div class="next-slot" data-key="${base + k}"></div></li>`;
  }
  h += `</ol><details style="border:none"><summary style="font-size:15px;min-height:44px;font-family:var(--f-ui);font-weight:500;color:var(--marian)">${T('Show the decade prayers', 'Orationes decadis')}</summary>
    <h4>${T('Our Father', 'Pater Noster')}</h4><p>${rh('ourFather', P.ourFather)}</p><h4>${T('Hail Mary ×10', 'Ave Maria ×10')}</h4><p>${rh('hailMary', P.hailMary)}</p><h4>${T('Glory Be', 'Gloria Patri')}</h4><p>${rh('gloryBe', P.gloryBe)}</p><h4>${T('Fatima Prayer', 'Oratio Fatimae')}</h4><p>${rh('fatima', P.fatima)}</p><h4>${T('Pardon Prayer', 'Oratio veniae')}</h4><p>${rh('pardonPrayer', P.pardonPrayer)}</p></details>`;
  return h;
}
function novOfferings(d) {
  const N = NOVENA[lang],
    ph = novPhase(d),
    set = novSet(d),
    it = currentIntention();
  const ins = it
    ? `<em class="intent-insert">${esc(it)}</em>`
    : `<em style="color:var(--muted)">${esc(N.noRequest)}</em>`;
  return {
    crown: `<p class="ld">${esc(N.crownOpen[ph])} ${esc(N.roses[set])} ${esc(N.bound[ph])}</p><p class="ld">${esc(N.crownClose[ph])}</p>`,
    close: `<h4>${T('Spiritual Communion', 'Communio spiritualis')}</h4><p class="tg">${esc(N.spiritualCommunion)}</p><h4>${T(ph === 'petition' ? 'Offering in petition' : 'Offering in thanksgiving', ph === 'petition' ? 'Oblatio in petitione' : 'Oblatio in gratiarum actione')}</h4><p class="ld">${esc(N.sweetMother[ph][0])} ${ins}${esc(N.sweetMother[ph][1])}</p>`,
  };
}
let mysteryChoice = null;
function prayMs() {
  if (prayCtx.kind === 'nov') {
    const d = prayCtx.day,
      s = novSet(d);
    return {
      set: s,
      why: `Day ${d} of the 54-Day Novena, in ${novPhase(d)}`,
      whyLa: `dies ${d} novenae, in ${novPhase(d) === 'petition' ? 'petitione' : 'gratiarum actione'}`,
    };
  }
  const sug = mysteriesFor(new Date()),
    today = new Date().toDateString();
  const chosen = mysteryChoice && mysteryChoice.day === today ? mysteryChoice.set : null;
  return chosen && chosen !== sug.set
    ? {
        set: chosen,
        why: `your choice; today’s suggestion is the ${sug.set} Mysteries`,
        whyLa: `electio tua; hodie suadentur Mysteria ${SET_LA[sug.set]}`,
        sug: sug.set,
      }
    : Object.assign({ sug: sug.set }, sug);
}
function drawPrayers() {
  const P = lang === 'la' ? PRAYERS_LA : PRAYERS,
    ms = prayMs(),
    nov = prayCtx.kind === 'nov',
    n = curNov();
  $('prayTitle').textContent = nov
    ? T(`Day ${prayCtx.day} of 54`, `Dies ${prayCtx.day} ex 54`)
    : T('The Holy Rosary', 'Sanctissimum Rosarium');
  const lb = $('langBtn');
  lb.dataset.lang = lang;
  lb.setAttribute('aria-label', T('Show prayers in Latin', 'Show prayers in English'));
  $('prayBody').lang = lang === 'la' ? 'la' : 'en';
  applyBible();

  const dc = $('dayChips');
  dc.hidden = !nov;
  if (nov) {
    dc.innerHTML = Array.from(
      { length: NOV_DAYS },
      (_, i) =>
        `<button role="tab" aria-selected="${i + 1 === prayCtx.day}" class="${i + 1 === prayCtx.day ? 'sel' : ''} ${n && n.days[i] ? 'dn' : ''}" data-d="${i + 1}" aria-label="Day ${i + 1}${n && n.days[i] ? ', prayed' : ''}">${i + 1}</button>`
    ).join('');
    const sel = dc.querySelector('.sel');
    if (sel)
      requestAnimationFrame(() => {
        dc.scrollLeft = sel.offsetLeft - dc.clientWidth / 2 + 22;
      });
  }
  const it = currentIntention();
  const intent = it
    ? `<div class="pray-intent"><span class="label">${T('Praying for', 'Pro intentione')}</span><p>${esc(it)}</p></div>`
    : '';
  let top = '';
  if (nov) {
    const d = prayCtx.day;
    top = `<div class="nov-info"><b>${T(`${novSet(d)} Mysteries`, `Mysteria ${SET_LA[novSet(d)]}`)} · ${phaseName(d, lang === 'la')}</b>${T(d <= NOV_HALF ? `Day ${d} of 27 in petition.` : `Day ${d - NOV_HALF} of 27 in thanksgiving.`, d <= NOV_HALF ? `Dies ${d} ex 27 in petitione.` : `Dies ${d - NOV_HALF} ex 27 in gratiarum actione.`)}</div>`;
  } else {
    const setLabel = k =>
      T(`${k} Mysteries`, `Mysteria ${SET_LA[k]}`) + (k === ms.sug ? T(' (today)', ' (hodie)') : '');
    top = `<div class="myst-pick"><label class="label" for="mysterySelect">${T('Mysteries to pray', 'Mysteria oranda')}</label>
    <select id="mysterySelect">${SETS.map(k => `<option value="${k}"${k === ms.set ? ' selected' : ''}>${setLabel(k)}</option>`).join('')}</select></div>`;
  }
  const sec = (num, title, body, open, cls) =>
    `<details${cls ? ` class="${cls}"` : ''}><summary><span class="n">${num}</span>${title}</summary><div class="prayer">${body}</div></details>`;
  const off = nov ? novOfferings(prayCtx.day) : null,
    ib = rowBase(ms) + 'i';
  let i = 1,
    h =
      intent +
      top +
      sec(
        i++,
        T('Introductory Prayers', 'Orationes introductoriae'),
        `${hmRow(ib)}<div class="next-slot" data-key="${ib}"></div>`,
        false,
        'intro-sec'
      ); // each prayer's text shows in the swipe box
  h += sec(i++, T(`The ${ms.set} Mysteries`, `Mysteria ${SET_LA[ms.set]}`), decades(ms), true, 'dec-sec');
  const cb = rowBase(ms) + 'c';
  h += sec(
    i++,
    T('Closing Prayers', 'Orationes conclusivae'),
    `${hmRow(cb)}<div class="next-slot" data-key="${cb}"></div>`,
    false,
    'close-sec'
  ); // each prayer's text shows in the swipe box
  h += `<div id="doneSlot" style="margin-top:14px">${doneBox(rowBase(ms))}</div><div id="praySpacer" aria-hidden="true"></div>`;
  $('prayBody').innerHTML = h;
  applySecDone();
  updateNext();
  bindAnother();
}
