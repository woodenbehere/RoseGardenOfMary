/* ---------- reflections (a day of the daily Rosary, or a day of the novena) ---------- */
let reflCtx = null,
  reflDelArmed = false;
function reflGet(c) {
  if (c.kind === 'day') return state.reflections[c.k] && state.reflections[c.k].text ? state.reflections[c.k] : null;
  const n = curNov();
  return n && Array.isArray(n.reflections) && n.reflections[c.i] && n.reflections[c.i].text ? n.reflections[c.i] : null;
}
function reflSet(c, v) {
  if (c.kind === 'day') {
    if (v) state.reflections[c.k] = v;
    else delete state.reflections[c.k];
    return;
  }
  const n = curNov();
  if (!n) return;
  if (!Array.isArray(n.reflections)) n.reflections = Array(NOV_DAYS).fill(null);
  n.reflections[c.i] = v;
}
function openRefl(c) {
  reflCtx = c;
  const r = reflGet(c);
  if (c.kind === 'day') {
    $('reflTitle').textContent = c.k === todayK() ? 'Today’s reflection' : `Reflection for ${fmtShort(fromDk(c.k))}`;
    $('reflMeta').textContent =
      (state.intention ? `Praying for: ${state.intention}` : '') +
      (r ? `${state.intention ? ' · ' : ''}Last saved ${fmtShort(r.updatedAt)}` : '');
  } else {
    const n = curNov();
    $('reflTitle').textContent = `Day ${c.i + 1} reflection`;
    $('reflMeta').textContent =
      (n && n.intention ? `Praying for: ${n.intention}` : '') +
      (r ? `${n && n.intention ? ' · ' : ''}Last saved ${fmtShort(r.updatedAt)}` : '');
  }
  $('reflText').value = r ? r.text : '';
  reflDelArmed = false;
  $('reflDelete').textContent = 'Delete reflection';
  $('reflDelete').hidden = !r;
  show('reflOverlay');
  setTimeout(() => $('reflText').focus(), 50);
}
function reflBack() {
  const b = reflCtx && reflCtx.back;
  if (b === 'calDayOverlay') {
    drawCalDay();
    show(b);
  } else if (b === 'novDayOverlay') {
    drawNovDayRefl();
    show(b);
  }
}
$('reflCancel').onclick = () => {
  hide('reflOverlay');
  reflBack();
};
$('reflSave').onclick = () => {
  const t = $('reflText').value.trim();
  reflSet(reflCtx, t ? { text: t, updatedAt: new Date().toISOString() } : null);
  save();
  render();
  hide('reflOverlay');
  toast(t ? 'Reflection saved' : 'Reflection removed');
  evalBadges(true);
  reflBack();
};
$('reflDelete').onclick = () => {
  if (!reflDelArmed) {
    reflDelArmed = true;
    $('reflDelete').textContent = 'Tap again to delete this reflection';
    return;
  }
  reflSet(reflCtx, null);
  save();
  render();
  hide('reflOverlay');
  toast('Reflection deleted');
  evalBadges(false);
  reflBack();
};
