/* Gentle notes under the today card, and the stats card (streaks, totals) */
/* ---------- gentle notes ---------- */
function drawDailyNote(st) {
  const el = $('dailyNote'),
    t = todayK();
  el.hidden = true;
  if (st.today || !st.days.length) return;
  const last = st.days[st.days.length - 1],
    gap = daysBetween(last, t);
  if (gap === 1 && st.cur >= 2) {
    el.textContent = `You’ve prayed ${st.cur} days in a row. Today is still open whenever you’re ready.`;
    el.hidden = false;
  } else if (gap >= 2) {
    el.textContent = `Your last Rosary was on ${fmtLong(fromDk(last))}. Missed days happen to everyone; Our Lady is glad whenever you return. Pray today whenever you’re ready.`;
    el.hidden = false;
  }
}

/* ---------- stats ---------- */
function drawStats(st) {
  const box = (n, l, hl) => `<div class="stat${hl ? ' hl' : ''}"><b>${num(n)}</b><span>${l}</span></div>`;
  $('stats').innerHTML =
    box(st.today, 'Today', true) +
    box(st.cur, st.cur === 1 ? 'Day in a row' : 'Days in a row') +
    box(st.longest, 'Longest streak') +
    box(st.total, st.total === 1 ? 'Rosary in all' : 'Rosaries in all') +
    box(st.hm, 'Hail Marys') +
    box(Object.values(state.reflections).filter(r => r && r.text).length, 'Reflections');
  $('setCounts').innerHTML = SETS.map(s => `<div><b>${num(st.sets[s])}</b><span>${s}</span></div>`).join('');
}
