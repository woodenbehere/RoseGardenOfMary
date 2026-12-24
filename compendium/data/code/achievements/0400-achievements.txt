/* =====================================================================
   Achievements
   ===================================================================== */
const B = (id, name, hint, icon, label) => ({ id, name, hint, icon, label });
const BADGES = [
  B('first', 'First Rosary', 'Pray your first Rosary', 'rose'),
  B('streak3', '3 Days in a Row', 'Pray the Rosary 3 days in a row', 'crown', '3'),
  B('streak7', '7 Days in a Row', 'Pray the Rosary 7 days in a row', 'crown', '7'),
  B('streak14', '14 Days in a Row', 'Pray the Rosary 14 days in a row', 'crown', '14'),
  B('streak30', '30 Days in a Row', 'Pray the Rosary 30 days in a row', 'crown', '30'),
  B(
    'streak54',
    '54 Days in a Row',
    'Pray the Rosary 54 days in a row, the length of the 54-Day Rosary Novena',
    'crown',
    '54'
  ),
  B('streak100', '100 Days in a Row', 'Pray the Rosary 100 days in a row', 'crown', '100'),
  B('streak365', 'A Year in a Row', 'Pray the Rosary 365 days in a row', 'crown', '365'),
  B('total10', '10 Rosaries', 'Pray 10 Rosaries in all', 'rosary', '10'),
  B('total50', '50 Rosaries', 'Pray 50 Rosaries in all', 'rosary', '50'),
  B('total100', '100 Rosaries', 'Pray 100 Rosaries in all', 'rosary', '100'),
  B('total500', '500 Rosaries', 'Pray 500 Rosaries in all', 'rosary', '500'),
  B('total1000', '1,000 Rosaries', 'Pray 1,000 Rosaries in all', 'rosary', '1000'),
  B('hm1000', '1,000 Hail Marys', 'Pray 1,000 Hail Marys (about 19 Rosaries)', 'hm', '1,000'),
  B('hm10000', '10,000 Hail Marys', 'Pray 10,000 Hail Marys (about 189 Rosaries)', 'hm', '10,000'),
  B('double', 'Double Garland', 'Pray two Rosaries in one day', 'two'),
  B('psalter', 'Our Lady’s Psalter', 'Pray three Rosaries in one day, the 150 Hail Marys of the Psalter', 'three'),
  B('allSets', 'All Four Mysteries', 'Pray each of the four sets of mysteries', 'four'),
  B('weekSets', 'A Week of Mysteries', 'Pray all four sets of mysteries within one week', 'four7'),
  B('twenty', 'All Twenty in a Day', 'Pray all four sets of mysteries in one day', 'twenty'),
  B('oct7', 'Our Lady of the Rosary', 'Pray a Rosary on October 7', 'queen'),
  B('feasts', 'Feasts of Our Lady', 'Pray a Rosary on Jan 1, Mar 25, Aug 15, Sep 8 and Dec 8', 'stars12'),
  B('firstSat', 'Five First Saturdays', 'Pray a Rosary on the first Saturday of five months in a row', 'heart'),
  B('may', 'Month of Mary', 'Pray a Rosary every day of May', 'wreath', 'May'),
  B('october', 'Month of the Rosary', 'Pray a Rosary every day of October', 'wreath', 'Oct'),
  B('advent', 'Advent Watch', 'Pray a Rosary every day of Advent', 'candles'),
  B('lent', 'Lenten Offering', 'Pray a Rosary every day of Lent, Ash Wednesday to Holy Saturday', 'cross'),
  B('latin', 'Ave Maria', 'Pray a Rosary in Latin', 'latin'),
  B('refl1', 'First Reflection', 'Write your first reflection', 'star'),
  B('refl10', '10 Reflections', 'Write 10 reflections', 'stars3'),
  B('novHalf', 'Petition Offered', 'Finish the 27 days of petition of a 54-Day Novena', 'rosaryHalf', '27'),
  B('novDone', '54-Day Novena', 'Complete all 54 days of a 54-Day Rosary Novena', 'rosaryCrown', '54'),
];
function earnedDates() {
  const R = sortedRosaries(),
    m = byDay(),
    days = Object.keys(m).sort(),
    e = {};
  if (R.length) e.first = R[0].at;
  // streaks
  let run = 0,
    prev = null;
  for (const k of days) {
    run = prev && addDays(prev, 1) === k ? run + 1 : 1;
    prev = k;
    for (const n of [3, 7, 14, 30, 54, 100, 365]) if (run === n && !e['streak' + n]) e['streak' + n] = m[k][0].at;
  }
  for (const n of [10, 50, 100, 500, 1000]) if (R.length >= n) e['total' + n] = R[n - 1].at;
  for (const n of [1000, 10000]) {
    const i = Math.ceil(n / HM_PER_ROSARY) - 1;
    if (R.length > i) e['hm' + n] = R[i].at;
  }
  for (const k of days) {
    const l = m[k];
    if (l.length >= 2 && !e.double) e.double = l[1].at;
    if (l.length >= 3 && !e.psalter) e.psalter = l[2].at;
    if (!e.twenty) {
      const s = new Set();
      for (const r of l) {
        s.add(r.set);
        if (s.size === 4) {
          e.twenty = r.at;
          break;
        }
      }
    }
  }
  {
    const s = new Set();
    for (const r of R) {
      s.add(r.set);
      if (s.size === 4) {
        e.allSets = r.at;
        break;
      }
    }
  }
  for (const k of days) {
    if (e.weekSets) break;
    const s = new Set();
    for (let i = 6; i >= 1; i--) (m[addDays(k, -i)] || []).forEach(r => s.add(r.set));
    for (const r of m[k]) {
      s.add(r.set);
      if (s.size === 4) {
        e.weekSets = r.at;
        break;
      }
    }
  }
  {
    const r = R.find(r => r.day.slice(5) === '10-07');
    if (r) e.oct7 = r.at;
  }
  {
    const f = ['01-01', '03-25', '08-15', '09-08', '12-08'].map(md => R.find(r => r.day.slice(5) === md));
    if (f.every(Boolean))
      e.feasts = f
        .map(r => r.at)
        .sort()
        .pop();
  }
  // five first Saturdays in a row
  {
    const fs = days
      .filter(k => {
        const d = fromDk(k);
        return d.getDay() === 6 && d.getDate() <= 7;
      })
      .map(k => {
        const d = fromDk(k);
        return { i: d.getFullYear() * 12 + d.getMonth(), k };
      });
    let r = 0,
      p = null;
    for (const x of fs) {
      r = p !== null && x.i === p + 1 ? r + 1 : 1;
      p = x.i;
      if (r === 5) {
        e.firstSat = m[x.k][0].at;
        break;
      }
    }
  }
  // every day of a span
  const full = (a, b) => {
    for (let k = a; k <= b; k = addDays(k, 1)) if (!m[k]) return null;
    return m[b][0].at;
  };
  const years = [...new Set(days.map(k => +k.slice(0, 4)))];
  for (const y of years) {
    if (!e.may) {
      const v = full(`${y}-05-01`, `${y}-05-31`);
      if (v) e.may = v;
    }
    if (!e.october) {
      const v = full(`${y}-10-01`, `${y}-10-31`);
      if (v) e.october = v;
    }
    if (!e.advent) {
      const v = full(dk(adventStart(y)), `${y}-12-24`);
      if (v) e.advent = v;
    }
    if (!e.lent) {
      const ea = easterDate(y),
        ash = new Date(ea.getFullYear(), ea.getMonth(), ea.getDate() - 46),
        sat = new Date(ea.getFullYear(), ea.getMonth(), ea.getDate() - 1);
      const v = full(dk(ash), dk(sat));
      if (v) e.lent = v;
    }
  }
  {
    const r = R.find(r => r.lang === 'la');
    if (r) e.latin = r.at;
  }
  const refl = [...Object.values(state.reflections), ...state.novenas.flatMap(n => n.reflections || [])]
    .filter(r => r && r.text)
    .map(r => r.updatedAt)
    .sort();
  if (refl.length) e.refl1 = refl[0];
  if (refl.length >= 10) e.refl10 = refl[9];
  const nh = state.novenas
    .map(n => n.days.slice(0, NOV_HALF))
    .filter(d => d.every(Boolean))
    .map(d => [...d].sort().pop())
    .sort();
  if (nh.length) e.novHalf = nh[0];
  const nd = state.novenas
    .filter(n => n.days.every(Boolean))
    .map(n => [...n.days].sort().pop())
    .sort();
  if (nd.length) e.novDone = nd[0];
  return e;
}
function evalBadges(announce) {
  const e = earnedDates(),
    fresh = [];
  for (const b of BADGES) {
    if (e[b.id] && !state.badges[b.id]) {
      state.badges[b.id] = e[b.id];
      fresh.push(b);
    } else if (e[b.id] && state.badges[b.id] !== e[b.id]) state.badges[b.id] = e[b.id];
    else if (!e[b.id] && state.badges[b.id]) delete state.badges[b.id];
  }
  save();
  drawBadges();
  if (announce && fresh.length) showBadges(fresh, true);
}

/* medal icons: drawn in the same style as the decade icons */
function rosesAt(pts, s) {
  return pts
    .map(([x, y]) => {
      let o = '',
        i = '';
      for (let k = 0; k < 5; k++)
        o += `<ellipse class="m-rose" cx="0" cy="-11" rx="11" ry="13" transform="rotate(${k * 72})"/>`;
      for (let k = 0; k < 5; k++)
        i += `<ellipse class="m-rosei" cx="0" cy="-6" rx="6.5" ry="8.5" transform="rotate(${k * 72 + 36})"/>`;
      return `<g transform="translate(${x},${y}) scale(${s})">${o}${i}<path style="fill:none;stroke:#86203a;stroke-linecap:round;stroke-width:${(1 / s).toFixed(2)}" d="M0,-3 C4,-3 4,3 0,3 C-5,3 -5,-5 1,-6 C7,-6 8,4 1,7"/></g>`;
    })
    .join('');
}
const crownP = (x, y, s) =>
  `<g transform="translate(${x},${y}) scale(${s})"><path class="m-ink" d="M-16,6 L-12,-10 L-5,0 L0,-14 L5,0 L12,-10 L16,6Z"/><rect class="m-ink" x="-16" y="7" width="32" height="5" rx="1.5"/><circle class="m-rose" cx="0" cy="-15" r="2.6"/></g>`;
function rosaryP(cy, r, label) {
  let s = '';
  for (let k = 0; k < 10; k++) {
    const a = ((-90 + 18 + k * 36) * Math.PI) / 180;
    s += `<circle class="m-ink" cx="${(r * Math.cos(a)).toFixed(1)}" cy="${(cy + r * Math.sin(a)).toFixed(1)}" r="2.6"/>`;
  }
  s += `<path class="m-ink" d="M-1.6,${cy + r + 1} h3.2 v4 h4 v3 h-4 v6 h-3.2 v-6 h-4 v-3 h4z"/>`;
  if (label) s += `<text class="m-txt" x="0" y="${cy + 4}" font-size="${label.length > 2 ? 10 : 12}">${label}</text>`;
  return s;
}
const txt = (t, y, fs) => `<text class="m-txt" x="0" y="${y}" font-size="${fs}">${esc(t)}</text>`;
const starP = (x, y, s) => `<polygon class="m-ink" transform="translate(${x},${y}) scale(${s})" points="${STAR_PTS}"/>`;
const MEDAL_ICON = {
  rose: b => rosesAt([[0, 0]], 0.95),
  crown: b => crownP(0, -7, 0.9) + txt(b.label, 17, b.label.length > 2 ? 12 : 14),
  rosary: b => rosaryP(-4, 14, b.label.length > 3 ? '1k' : b.label),
  hm: b => rosesAt([[0, -6]], 0.62) + txt(b.label, 18, b.label.length > 5 ? 9 : 11),
  two: b =>
    rosesAt(
      [
        [-9, 0],
        [9, 0],
      ],
      0.5
    ),
  three: b =>
    rosesAt(
      [
        [0, -8],
        [-9, 7],
        [9, 7],
      ],
      0.42
    ),
  four: b =>
    rosesAt(
      [
        [0, -11],
        [11, 0],
        [0, 11],
        [-11, 0],
      ],
      0.36
    ),
  four7: b =>
    rosesAt(
      [
        [0, -12],
        [12, 0],
        [0, 12],
        [-12, 0],
      ],
      0.3
    ) + txt('7', 4, 12),
  twenty: b => rosaryP(-4, 14, 'XX'),
  queen: b => crownP(0, -12, 0.6) + rosesAt([[0, 6]], 0.6),
  stars12: b => {
    let s = '';
    for (let k = 0; k < 12; k++) {
      const a = (k * 30 * Math.PI) / 180;
      s += starP((17 * Math.cos(a)).toFixed(1), (17 * Math.sin(a)).toFixed(1), 0.42);
    }
    return s + rosesAt([[0, 0]], 0.38);
  },
  heart: b =>
    `<path class="m-rose" d="M0,14 C-15,4 -15,-8 -6.5,-8 C-3,-8 -1,-6 0,-4 C1,-6 3,-8 6.5,-8 C15,-8 15,4 0,14Z"/><path class="m-ink" d="M0,-6 C-3.5,-10 -2,-14 0,-18 C2,-14 3.5,-10 0,-6Z"/>` +
    `<text class="m-txt" x="0" y="6" font-size="10" style="fill:#fff">5</text>`,
  wreath: b => {
    let s = '';
    for (let k = 0; k < 10; k++) {
      const a = (k * 36 * Math.PI) / 180;
      s += `<ellipse class="m-leaf" cx="${(16 * Math.cos(a + 0.3)).toFixed(1)}" cy="${(16 * Math.sin(a + 0.3)).toFixed(1)}" rx="2" ry="4.2" transform="rotate(${k * 36 + 17 + 90} ${(16 * Math.cos(a + 0.3)).toFixed(1)} ${(16 * Math.sin(a + 0.3)).toFixed(1)})"/>`;
    }
    for (let k = 0; k < 5; k++) {
      const a = ((-90 + k * 72) * Math.PI) / 180;
      s += rosesAt([[+(16 * Math.cos(a)).toFixed(1), +(16 * Math.sin(a)).toFixed(1)]], 0.26);
    }
    return s + txt(b.label, 4, 11);
  },
  candles: b => {
    let s = `<ellipse class="m-leaf" cx="0" cy="12" rx="19" ry="4.5"/>`;
    [-12, -4, 4, 12].forEach((x, i) => {
      s += `<rect class="${i === 2 ? 'm-rose' : 'm-ink'}" x="${x - 2.5}" y="-6" width="5" height="17" rx="1"/><path class="m-ink" d="M${x},-13 C${x - 2.5},-10 ${x - 2},-7.5 ${x},-7.5 C${x + 2},-7.5 ${x + 2.5},-10 ${x},-13Z"/>`;
    });
    return s;
  },
  cross: b =>
    `<circle class="m-inks" r="12" style="stroke-dasharray:2 3"/><path class="m-ink" d="M-2.6,-19 h5.2 v8 h8 v5 h-8 v19 h-5.2 v-19 h-8 v-5 h8z"/>`,
  latin: b => txt('AVE', 5, 15),
  star: b => starP(0, 0, 2.3),
  stars3: b => starP(0, -7, 1.3) + starP(-9, 8, 1.1) + starP(9, 8, 1.1),
  rosaryHalf: b => rosesAt([[0, -6]], 0.62) + txt(b.label, 17, 12),
  rosaryCrown: b => crownP(0, -13, 0.5) + rosaryP(-1, 11, b.label),
};
function medalSvg(b, on) {
  return `<svg class="medal${on ? '' : ' locked'}" viewBox="-36 -36 72 72" aria-hidden="true"><circle class="m-bg" r="32"/><circle class="m-ring" r="26.5"/>${MEDAL_ICON[b.icon](b)}${on ? '' : `<g transform="translate(22,22)"><circle r="9" style="fill:var(--paper)"/><rect class="m-lock" x="-4.5" y="-1" width="9" height="7" rx="1.2"/><path class="m-lock-s" style="stroke-width:1.6" d="M-2.6,-1 v-2.2 a2.6,2.6 0 0 1 5.2,0 v2.2"/></g>`}</svg>`;
}
function drawBadges() {
  const got = BADGES.filter(b => state.badges[b.id]).length;
  $('badgeCount').textContent = `${got} of ${BADGES.length} earned`;
  $('badges').innerHTML = BADGES.map(b => {
    const d = state.badges[b.id];
    return `<button class="badge${d ? '' : ' locked'}" data-b="${b.id}" aria-label="${esc(b.name)}: ${d ? `earned ${fmtDate(d)}` : `locked. ${esc(b.hint)}`}">${medalSvg(b, !!d)}<span class="b-name">${esc(b.name)}</span><span class="b-sub">${d ? `Earned ${fmtShort(d)}${new Date(d).getFullYear() !== new Date().getFullYear() ? ', ' + new Date(d).getFullYear() : ''}` : esc(b.hint)}</span></button>`;
  }).join('');
}
$('badges').addEventListener('click', e => {
  const el = e.target.closest('[data-b]');
  if (!el) return;
  const b = BADGES.find(x => x.id === el.dataset.b);
  showBadges([b], false);
});
let badgeQueue = [];
function showBadges(list, fresh) {
  badgeQueue = list.map(b => ({ b, fresh }));
  nextBadge();
}
function nextBadge() {
  const it = badgeQueue.shift();
  if (!it) {
    hide('badgeOverlay');
    return;
  }
  const { b, fresh } = it,
    d = state.badges[b.id];
  $('badgeEyebrow').textContent = fresh ? 'Achievement unlocked' : d ? 'Achievement' : 'Not yet earned';
  $('badgeBig').innerHTML = medalSvg(b, !!d);
  $('badgeTitle').textContent = b.name;
  $('badgeText').textContent = d ? `${b.hint}. Earned ${fmtDate(d)}.` : `${b.hint}.`;
  $('badgeOk').textContent = fresh ? 'Thanks be to God' : 'Close';
  show('badgeOverlay');
  if (fresh) celebrate();
}
$('badgeOk').onclick = () => nextBadge();
