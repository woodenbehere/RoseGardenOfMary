/* =====================================================================
   54-Day Rosary Novena
   ===================================================================== */
function curNov() {
  return state.novenas.find(n => n.id === state.currentNovenaId) || null;
}
function novCount(n) {
  return n ? n.days.filter(Boolean).length : 0;
}
function novNext(n) {
  if (!n) return 1;
  const i = n.days.findIndex(d => !d);
  return i < 0 ? null : i + 1;
}
const novSet = d => NOV_SETS[(d - 1) % 3];
const novPhase = d => (d <= NOV_HALF ? 'petition' : 'thanksgiving');
const phaseName = (d, la) =>
  novPhase(d) === 'petition' ? (la ? 'Petitio' : 'Petition') : la ? 'Gratiarum actio' : 'Thanksgiving';
// where you'd be on schedule today: counted from the day Day 1 was prayed (from the day the novena was begun until then),
// so a novena begun late one evening and started the next morning isn't a day behind from the start
function novSched(n) {
  const from = n.days[0] ? dk(n.days[0]) : dk(n.start);
  return Math.min(NOV_DAYS, Math.max(1, daysBetween(from, todayK()) + 1));
}
function novRefl(n, i) {
  return n && Array.isArray(n.reflections) && n.reflections[i] && n.reflections[i].text ? n.reflections[i] : null;
}

// The day prayed today keeps its glowing ring until midnight; after that the ring moves on to the next day.
function prayedTodayDay(n) {
  if (!n) return null;
  const t = todayK();
  let best = null,
    bt = 0;
  n.days.forEach((d, i) => {
    if (d && dk(d) === t && new Date(d).getTime() >= bt) {
      best = i + 1;
      bt = new Date(d).getTime();
    }
  });
  return best;
}
function drawNovCard() {
  const n = curNov(),
    c = $('novCard');
  if (!n) {
    c.innerHTML = `<span class="label">54-Day Rosary Novena</span><p class="nov-status">Twenty-seven days in petition, twenty-seven in thanksgiving.</p>
    <p class="today-why" style="font-style:normal">One Rosary each day for 54 days, with the mysteries in turn: Joyful, Sorrowful, Glorious. Begin with the intention you are bringing to Our Lady.</p>
    <div><button class="btn primary" id="novStartBtn" style="width:100%">Begin a 54-Day Novena</button></div>`;
    $('novStartBtn').onclick = () => openNew();
    return;
  }
  const nd = novNext(n),
    cnt = novCount(n),
    td = prayedTodayDay(n);
  if (editing) {
    c.innerHTML = `<label class="label" for="editNovIntent">Your novena intention</label><textarea id="editNovIntent">${esc(n.intention || '')}</textarea>
      <div class="intent-row"><span class="meta">Began ${fmtDate(n.start)}</span><span><button class="link-btn" id="novEditCancel">Cancel</button> <button class="link-btn" id="novEditSave">Save</button></span></div>`;
    $('editNovIntent').focus();
    $('novEditCancel').onclick = () => {
      editing = false;
      drawNovCard();
    };
    $('novEditSave').onclick = () => {
      n.intention = $('editNovIntent').value.trim();
      editing = false;
      save();
      render();
      toast('Intention saved');
    };
    return;
  }
  // diff < 0 means behind schedule, > 0 ahead
  const sched = novSched(n),
    diff = cnt - sched,
    dd = k => `${k} ${k === 1 ? 'day' : 'days'}`;
  const status =
    nd === null ? `All 54 days complete` : td ? `Day ${td} of 54 prayed today` : `Day ${nd} of 54 · ${phaseName(nd)}`;
  const sub =
    nd === null
      ? `Finished ${fmtDate(n.completedAt || n.days[53])}. Thanks be to God.`
      : td
        ? diff < 0
          ? `You’re ${dd(-diff)} behind. Pray Day ${nd} (the ${novSet(nd)} Mysteries) now to catch up.`
          : diff > 0
            ? `Thanks be to God. You’re ${dd(diff)} ahead. Day ${nd} (the ${novSet(nd)} Mysteries) comes next.`
            : `Thanks be to God. Day ${nd} (the ${novSet(nd)} Mysteries) comes tomorrow.`
        : `Today’s Rosary: the ${novSet(nd)} Mysteries${nd === NOV_HALF + 1 ? ' · thanksgiving begins today' : ''}${diff < -1 ? `. You’re ${dd(-diff - 1)} behind; after this one you can pray the next day to catch up.` : ''}`;
  // once today's day is prayed: catch up (when behind) or pray ahead (when on schedule or ahead)
  const extra =
    nd !== null && td
      ? diff < 0
        ? `<button class="btn primary nov-extra" id="novCatchBtn">Catch up: pray Day ${nd}</button>`
        : `<button class="btn nov-extra" id="novAheadBtn">Pray ahead: Day ${nd}</button>`
      : '';
  c.innerHTML = `<span class="label">Praying for</span>
    <p class="intent-text${n.intention ? '' : ' empty'}">${n.intention ? esc(n.intention) : 'No intention written yet.'}</p>
    <p class="nov-status">${status}</p><p class="today-why">${esc(sub)}</p>${extra}
    <div class="intent-row"><span class="meta">Began ${fmtDate(n.start)} · ${cnt} of 54 prayed</span><button class="link-btn" id="novEditBtn">Edit intention</button></div>`;
  $('novEditBtn').onclick = () => {
    editing = true;
    drawNovCard();
  };
  if ($('novCatchBtn')) $('novCatchBtn').onclick = () => openPrayers({ kind: 'nov', day: nd });
  if ($('novAheadBtn'))
    $('novAheadBtn').onclick = () =>
      confirmBox(
        `Pray Day ${nd} ahead?`,
        `Day ${td} is already prayed today. Praying Day ${nd} now counts it early, so you’re covered if tomorrow is hard.`,
        `Pray Day ${nd}`,
        () => openPrayers({ kind: 'nov', day: nd })
      );
}
function drawNovTrack() {
  const ring = prayedTodayDay(curNov()) || novNext(curNov()); // today's day once prayed, otherwise the next day
  const n = curNov(),
    nd = novNext(n),
    t = $('novTrack');
  const half = (from, title) => {
    let h = '';
    for (let d = from; d < from + NOV_HALF; d++) {
      const done = n && n.days[d - 1],
        refl = !!(done && novRefl(n, d - 1)),
        next = n && ring === d;
      const cls = ['nb', done ? 'on' : '', done && novCount(n) === NOV_DAYS ? 'gold' : '', next ? 'next' : ''].join(
        ' '
      );
      const lbl = `Day ${d}, ${novSet(d)} Mysteries, ${done ? `prayed ${dk(done) === todayK() ? 'today' : fmtDate(done)}${refl ? ', has a reflection' : ''}` : next ? 'next. Tap to mark prayed' : 'not yet prayed'}`;
      h += `<button class="${cls}" data-d="${d}" aria-label="${esc(lbl)}"><svg viewBox="-26 -26 52 52" aria-hidden="true">${roseIcon()}</svg><span class="nn">${d}</span>${refl ? starSvg('st') : ''}</button>`;
    }
    return `<div class="nov-half"><div class="intent-row"><span class="label">${title}</span><span class="meta">${n ? n.days.slice(from - 1, from - 1 + NOV_HALF).filter(Boolean).length : 0} of 27</span></div><div class="nov-grid">${h}</div></div>`;
  };
  t.innerHTML =
    half(1, 'Petition · Days 1–27') +
    half(28, 'Thanksgiving · Days 28–54') +
    `<div class="nov-key" style="margin-top:8px"><span>Each row of nine: Joyful, Sorrowful, Glorious, in turn.</span></div>`;
}
let novPopupDay = null;
function onNovBead(d) {
  const n = curNov();
  if (!n) {
    openNew();
    return;
  }
  if (n.days[d - 1]) {
    novPopupDay = d;
    $('novDayTitle').textContent = `Day ${d} prayed`;
    $('novDayWhen').textContent =
      `${fmtDate(n.days[d - 1])} at ${fmtTime(n.days[d - 1])} · ${novSet(d)} Mysteries · ${phaseName(d)}`;
    $('novDayUnmark').textContent = `Unmark Day ${d}`;
    drawNovDayRefl();
    show('novDayOverlay');
    return;
  }
  const nd = novNext(n);
  if (d !== nd) {
    toast(`Day ${nd} comes next`);
    return;
  }
  const td = prayedTodayDay(n);
  const behind = novCount(n) < novSched(n);
  if (td && !behind) {
    confirmBox(
      `Day ${td} is already prayed today`,
      `Day ${d} would normally be prayed tomorrow. Mark Day ${d} prayed now as well?`,
      `Mark Day ${d}`,
      () => markNovDay(n, d)
    );
    return;
  }
  markNovDay(n, d);
}
function markNovDay(n, d, quiet) {
  n.days[d - 1] = new Date().toISOString();
  if (novCount(n) === NOV_DAYS) n.completedAt = new Date().toISOString();
  save();
  render();
  if (novCount(n) === NOV_DAYS) {
    celebrate();
    toast('All 54 days complete. Thanks be to God.');
  } else if (d === NOV_HALF) {
    toast('Twenty-seven days of petition complete. Thanksgiving begins tomorrow.');
  } else if (!quiet) toast(`Day ${d} prayed. God bless you.`);
  evalBadges(true);
}
function drawNovDayRefl() {
  const n = curNov(),
    r = novRefl(n, novPopupDay - 1);
  $('novDayRefl').hidden = !r;
  if (r) $('novDayReflText').textContent = r.text;
  $('novDayRefBtn').textContent = r ? 'View or edit reflection' : 'Add reflection';
}
$('novTrack').addEventListener('click', e => {
  const b = e.target.closest('.nb');
  if (b) onNovBead(+b.dataset.d);
});
$('novDayKeep').onclick = () => hide('novDayOverlay');
$('novDayUnmark').onclick = () => {
  hide('novDayOverlay');
  const d = novPopupDay;
  confirmBox(
    `Unmark Day ${d}?`,
    `Day ${d} of your 54-Day Novena will show as not yet prayed.`,
    'Unmark',
    () => {
      const n = curNov();
      if (n) {
        n.days[d - 1] = null;
        n.completedAt = null;
        resetRosaryProgress(`n:${n.id}:${d}:`, `n:${n.id}:${d}`);
        save();
        render();
        evalBadges(false);
        toast(`Day ${d} unmarked`);
      }
    },
    () => show('novDayOverlay')
  );
};
$('novDayRefBtn').onclick = () => {
  hide('novDayOverlay');
  openRefl({ kind: 'nov', i: novPopupDay - 1, back: 'novDayOverlay' });
};
$('novDayPray').onclick = () => {
  hide('novDayOverlay');
  openPrayers({ kind: 'nov', day: novPopupDay });
};

function drawNovNote() {
  const n = curNov(),
    el = $('novNote');
  el.hidden = true;
  if (!n) return;
  const nd = novNext(n);
  if (nd === null) return;
  const today = todayK();
  let last = null;
  n.days.forEach(d => {
    if (d && (!last || d > last)) last = d;
  });
  const gap = daysBetween(dk(last || n.start), today);
  if (last && gap >= 2) {
    el.textContent = `It has been ${gap} days since your last day of the novena. That’s all right. Pick up with Day ${nd} whenever you’re ready.`;
    el.hidden = false;
  } else if (!last && gap >= 2) {
    el.textContent = `You began this novena on ${fmtShort(n.start)}. Day 1 is still waiting for you whenever you’re ready.`;
    el.hidden = false;
  }
}
function drawNovHist() {
  const list = [...state.novenas].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)),
    h = $('novHist');
  if (!list.length) {
    h.innerHTML = `<li class="empty-hist">54-Day Novenas you begin will be listed here, with their intentions and dates.</li>`;
    return;
  }
  h.innerHTML = list
    .map(n => {
      const c = novCount(n),
        complete = c === NOV_DAYS,
        isCur = n.id === state.currentNovenaId;
      const dates = complete
        ? `Began ${fmtShort(n.start)} · Finished ${fmtShort(n.completedAt || n.days[53])}`
        : `Began ${fmtShort(n.start)} · ${c} of 54 days`;
      const chip = isCur
        ? `<span class="chip">Current</span>`
        : complete
          ? `<span class="chip done">Complete</span>`
          : `<span class="chip">In progress</span>`;
      const btn = isCur ? '' : `<button class="link-btn" data-open="${n.id}">${complete ? 'View' : 'Resume'}</button>`;
      return `<li class="hist-item"><div class="hist-body">${chip}<p class="hist-intent">${n.intention ? esc(n.intention) : "<span style='opacity:.6'>No intention written</span>"}</p><div class="bar"><i style="width:${((c / NOV_DAYS) * 100).toFixed(1)}%"></i></div><div class="meta">${dates}</div></div>${btn}</li>`;
    })
    .join('');
}
$('novHist').addEventListener('click', e => {
  const b = e.target.closest('[data-open]');
  if (!b) return;
  state.currentNovenaId = b.dataset.open;
  editing = false;
  save();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
$('novPrayBtn').onclick = () => {
  const n = curNov();
  if (!n) {
    openNew();
    return;
  }
  openPrayers({ kind: 'nov', day: prayedTodayDay(n) || novNext(n) || NOV_DAYS });
};

let pickedJournal = null;
function drawNewPick() {
  const open = journal().filter(j => !j.usedIn);
  $('newPick').innerHTML = open.length
    ? `<div class="j-head">From your journal</div><div class="pick-chips">${open.map(j => `<button type="button" data-jid="${j.id}" class="${j.id === pickedJournal ? 'sel' : ''}" aria-pressed="${j.id === pickedJournal}">${esc(j.text)}</button>`).join('')}</div>`
    : '';
}
function openNew(text, jid) {
  const n = curNov();
  $('newMeta').textContent =
    `Starting ${fmtDate(new Date())}. Day 1 is the Joyful Mysteries.` +
    (n && novNext(n) !== null
      ? ` Your current novena (${novCount(n)} of 54 days) will stay in your list so you can resume it.`
      : '');
  pickedJournal = jid || null;
  $('newIntent').value = typeof text === 'string' ? text : '';
  drawNewPick();
  show('newOverlay');
  setTimeout(() => $('newIntent').focus(), 50);
}
$('novNewBtn').onclick = () => openNew();
$('newPick').addEventListener('click', e => {
  const b = e.target.closest('[data-jid]');
  if (!b) return;
  const j = journal().find(x => x.id === b.dataset.jid);
  if (!j) return;
  if (pickedJournal === j.id) {
    pickedJournal = null;
    $('newIntent').value = '';
  } else {
    pickedJournal = j.id;
    $('newIntent').value = j.text;
  }
  drawNewPick();
});
$('newCancel').onclick = () => hide('newOverlay');
$('newGo').onclick = () => {
  const now = new Date().toISOString();
  const n = {
    id: uidGen(),
    intention: $('newIntent').value.trim(),
    start: now,
    createdAt: Date.now(),
    days: Array(NOV_DAYS).fill(null),
    reflections: Array(NOV_DAYS).fill(null),
    completedAt: null,
  };
  const pj = pickedJournal && journal().find(x => x.id === pickedJournal);
  if (pj) {
    pj.usedIn = n.id;
    pj.usedAt = now;
  }
  pickedJournal = null;
  state.novenas.push(n);
  state.currentNovenaId = n.id;
  editing = false;
  save();
  hide('newOverlay');
  setMode('novena');
  render();
  toast('Novena begun. Tap the first rose when you’ve prayed Day 1.');
};
