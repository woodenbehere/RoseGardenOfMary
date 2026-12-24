/* ---------- calendar ---------- */
let calMonth = null;
function drawCal(st) {
  const now = new Date();
  if (!calMonth) calMonth = { y: now.getFullYear(), m: now.getMonth() };
  const { y, m } = calMonth,
    days = new Date(y, m + 1, 0).getDate(),
    lead = new Date(y, m, 1).getDay(),
    t = todayK();
  const first = st.days[0] ? fromDk(st.days[0]) : now,
    minM = Math.min(first.getFullYear() * 12 + first.getMonth(), now.getFullYear() * 12 + now.getMonth() - 12);
  const idx = y * 12 + m,
    maxM = now.getFullYear() * 12 + now.getMonth();
  const title = new Date(y, m, 1).toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
  let cells = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
    .map((w, i) => `<div class="cal-wd" aria-hidden="true">${w}</div>`)
    .join('');
  for (let i = 0; i < lead; i++) cells += `<div></div>`;
  let prayed = 0;
  for (let d = 1; d <= days; d++) {
    const k = `${y}-${pad(m + 1)}-${pad(d)}`,
      n = (st.m[k] || []).length,
      fut = k > t,
      refl = state.reflections[k] && state.reflections[k].text;
    if (n) prayed++;
    const a4 = allFour(st.m[k]),
      cls = ['cal-d', a4 ? 'p4' : n >= 2 ? 'p2' : n ? 'p1' : '', k === t ? 'today' : '', fut ? 'future' : ''].join(' ');
    const lbl =
      fromDk(k).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }) +
      (n ? `, ${n} ${n === 1 ? 'Rosary' : 'Rosaries'}${a4 ? ', all four mysteries' : ''}` : ', no Rosary') +
      (refl ? ', has a reflection' : '');
    cells += `<button class="${cls}" data-k="${k}" ${fut ? 'disabled' : ''} aria-label="${esc(lbl)}">${d}${refl ? starSvg('st') : ''}</button>`;
  }
  $('calCard').innerHTML =
    `<div class="cal-head"><button class="cal-nav" id="calPrev" aria-label="Previous month" ${idx <= minM ? 'disabled' : ''}>‹</button><h2>${esc(title)}</h2><button class="cal-nav" id="calNext" aria-label="Next month" ${idx >= maxM ? 'disabled' : ''}>›</button></div>
    <div class="cal-grid">${cells}</div>
    <div class="cal-legend"><span><i style="background:var(--rose-soft)"></i>1 Rosary</span><span><i style="background:var(--rose)"></i>2 or more</span><span><i style="background:var(--gold)"></i>All four</span><span>${starSvg('') ? `<svg width="12" height="12" viewBox="-8 -8 16 16" aria-hidden="true" style="vertical-align:-1px;margin-right:4px"><polygon class="refl-star" points="${STAR_PTS}"/></svg>` : ''}Reflection</span><span style="margin-left:auto">${prayed} ${prayed === 1 ? 'day' : 'days'} prayed</span></div>`;
  $('calPrev').onclick = () => {
    const i = idx - 1;
    calMonth = { y: Math.floor(i / 12), m: i % 12 };
    drawCal(stats());
  };
  $('calNext').onclick = () => {
    const i = idx + 1;
    calMonth = { y: Math.floor(i / 12), m: i % 12 };
    drawCal(stats());
  };
}
$('calCard').addEventListener('click', e => {
  const b = e.target.closest('.cal-d');
  if (b && !b.disabled) openCalDay(b.dataset.k);
});

let calDayK = null;
function openCalDay(k) {
  calDayK = k;
  drawCalDay();
  show('calDayOverlay');
}
function drawCalDay() {
  const k = calDayK,
    list = byDay()[k] || [],
    t = todayK();
  $('calDayTitle').textContent = k === t ? `Today, ${fmtShort(fromDk(k))}` : fmtLong(fromDk(k));
  $('calDayMeta').textContent = list.length
    ? `${list.length} ${list.length === 1 ? 'Rosary' : 'Rosaries'} prayed`
    : k === t
      ? 'No Rosary yet today.'
      : 'No Rosary was marked this day.';
  $('calDayList').innerHTML = list
    .map(
      r =>
        `<li><div><div class="r-main">${esc(r.set)} Mysteries</div><div class="r-sub">${fmtTime(r.at)} · ${r.src === 'app' ? 'prayed here' : 'marked from a rosary'}${r.lang === 'la' ? ' · in Latin' : ''}</div></div><button class="link-btn" data-rid="${r.id}" style="color:var(--rose)">Unmark</button></li>`
    )
    .join('');
  $('calDayList').hidden = !list.length;
  const r = state.reflections[k];
  $('calDayRefl').hidden = !(r && r.text);
  if (r && r.text) $('calDayReflText').textContent = r.text;
  $('calDayReflBtn').textContent = r && r.text ? 'View or edit reflection' : 'Add reflection';
  $('calDayAdd').textContent =
    k === t
      ? list.length
        ? 'Mark another Rosary prayed'
        : 'Mark today’s Rosary prayed'
      : 'I prayed a Rosary this day';
}
$('calDayList').addEventListener('click', e => {
  const b = e.target.closest('[data-rid]');
  if (!b) return;
  const r = state.rosaries.find(x => x.id === b.dataset.rid);
  if (!r) return;
  hide('calDayOverlay');
  confirmBox(
    'Unmark this Rosary?',
    `${r.set} Mysteries, ${fmtDate(r.at)} at ${fmtTime(r.at)}. It will be removed from your history.`,
    'Unmark',
    () => {
      removeRosary(r.id);
      toast('Rosary unmarked');
      drawCalDay();
      show('calDayOverlay');
    },
    () => {
      show('calDayOverlay');
    }
  );
});
$('calDayClose').onclick = () => hide('calDayOverlay');
$('calDayReflBtn').onclick = () => {
  hide('calDayOverlay');
  openRefl({ kind: 'day', k: calDayK, back: 'calDayOverlay' });
};
$('calDayAdd').onclick = () => {
  hide('calDayOverlay');
  openMark(calDayK);
};
