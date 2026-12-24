/* ---------- mark a Rosary prayed (from a real rosary) ---------- */
let markK = null;
function openMark(k) {
  markK = k;
  const d = fromDk(k),
    sug = mysteriesFor(d).set,
    t = todayK();
  $('markTitle').textContent = k === t ? 'Mark today’s Rosary prayed' : 'Mark a Rosary prayed';
  $('markMeta').textContent =
    k === t ? `For today, ${fmtLong(new Date())}. Use this when you pray from your own rosary.` : `For ${fmtLong(d)}.`;
  $('markSet').innerHTML = SETS.map(
    s =>
      `<option value="${s}"${s === sug ? ' selected' : ''}>${s} Mysteries${s === sug ? (k === t ? ' (today)' : ' (that day)') : ''}</option>`
  ).join('');
  $('markLatin').checked = lang === 'la';
  show('markOverlay');
}
$('markCancel').onclick = () => hide('markOverlay');
$('markGo').onclick = () => {
  const t = todayK();
  let at;
  if (markK === t) at = new Date().toISOString();
  else {
    const d = fromDk(markK);
    d.setHours(12, 0, 0, 0);
    at = d.toISOString();
  }
  hide('markOverlay');
  const n = (byDay()[markK] || []).length + 1;
  addRosary({ at, set: $('markSet').value, lang: $('markLatin').checked ? 'la' : 'en', src: 'mark' });
  toast(
    markK === t
      ? n === 1
        ? 'Today’s Rosary is marked. God bless you.'
        : `Rosary ${n} for today is marked. God bless you.`
      : `Rosary marked for ${fmtShort(fromDk(markK))}`
  );
};
