/* Rosaries: grouping by day, adding and removing them, stats and streaks, and the shared rose and star icons */
/* ---------- Rosaries ---------- */
function byDay() {
  const m = {};
  for (const r of state.rosaries) (m[r.day] = m[r.day] || []).push(r);
  for (const k in m) m[k].sort((a, b) => (a.at < b.at ? -1 : 1));
  return m;
}
function sortedRosaries() {
  return [...state.rosaries].sort((a, b) => (a.at < b.at ? -1 : 1));
}
function addRosary(o) {
  const at = o.at || new Date().toISOString();
  const r = { id: uidGen(), at, day: dk(at), set: o.set, lang: o.lang || 'en', src: o.src || 'mark' };
  state.rosaries.push(r);
  save();
  render();
  evalBadges(true);
  return r;
}
function removeRosary(id, keepPrayers) {
  const gone = state.rosaries.find(r => r.id === id);
  state.rosaries = state.rosaries.filter(r => r.id !== id);
  // unmarking any of today's Rosaries (menu, calendar or buttons) puts today's prayers back to the start: no gold, no lit icons
  if (gone && !keepPrayers && gone.day === todayK()) resetDailyPrayers();
  save();
  render();
  evalBadges(false);
}
function stats() {
  const m = byDay(),
    days = Object.keys(m).sort(),
    t = todayK();
  let longest = 0,
    run = 0,
    prev = null;
  for (const k of days) {
    run = prev && addDays(prev, 1) === k ? run + 1 : 1;
    longest = Math.max(longest, run);
    prev = k;
  }
  let k = m[t] ? t : m[addDays(t, -1)] ? addDays(t, -1) : null,
    cur = 0;
  while (k && m[k]) {
    cur++;
    k = addDays(k, -1);
  }
  const sets = {};
  SETS.forEach(s => (sets[s] = 0));
  state.rosaries.forEach(r => {
    if (r.set in sets) sets[r.set]++;
  });
  return {
    m,
    days,
    today: (m[t] || []).length,
    cur,
    longest,
    total: state.rosaries.length,
    hm: state.rosaries.length * HM_PER_ROSARY,
    sets,
  };
}
const setName = (s, la) => (la ? `Mysteria ${SET_LA[s]}` : `${s} Mysteries`);

/* ---------- shared rose icon (the same rose used for the Hail Marys) ---------- */
function roseIcon() {
  let o = '',
    n = '';
  for (let k = 0; k < 5; k++)
    o += `<ellipse class="hp-o" cx="0" cy="-11" rx="11" ry="13" transform="rotate(${k * 72})"/>`;
  for (let k = 0; k < 5; k++)
    n += `<ellipse class="hp-i" cx="0" cy="-6" rx="6.5" ry="8.5" transform="rotate(${k * 72 + 36})"/>`;
  return o + n + `<path class="hp-c" d="M0,-3 C4,-3 4,3 0,3 C-5,3 -5,-5 1,-6 C7,-6 8,4 1,7"/>`;
}
const STAR_PTS =
  '0.00,-7.50 1.88,-2.59 7.13,-2.32 3.04,0.99 4.41,6.07 0.00,3.20 -4.41,6.07 -3.04,0.99 -7.13,-2.32 -1.88,-2.59';
const starSvg = cls =>
  `<svg class="${cls}" viewBox="-8 -8 16 16" aria-hidden="true"><polygon class="refl-star" points="${STAR_PTS}"/></svg>`;
