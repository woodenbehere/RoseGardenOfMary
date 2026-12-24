/* Prayers sheet: voices (V. | R.), Bible choice, settings pop-up, bead size */
/* =====================================================================
   Prayers sheet
   ===================================================================== */
let prayCtx = { kind: 'daily' };
/* Leader | All: which parts each voice says, shown in bold.
   Split prayers: the leader begins, everyone answers from the phrase given here (English, Latin).
   V. lines are the leader's, R. lines everyone's; prayers not listed are said together. */
const ROLE_SPLIT = {
  apostlesCreed: ['I believe in the Holy Spirit', 'Credo in Spiritum Sanctum'],
  ourFather: ['Give us', 'Panem nostrum'],
  hailMary: ['Holy Mary', 'Sancta Maria'],
  gloryBe: ['As it was', 'Sicut erat'],
};
const ROLE_LEADER = { prayerBeforeRosary: 1, prayerAfterRosary0: 1 };
function rh(key, text, idx) {
  const t = String(text);
  if (/^V\./.test(t)) {
    const i = t.indexOf(' R.');
    return i > 0
      ? `<span class="ld">${esc(t.slice(0, i))}</span> <span class="al">${esc(t.slice(i + 1))}</span>`
      : `<span class="ld">${esc(t)}</span>`;
  }
  if (/^R\./.test(t)) return `<span class="al">${esc(t)}</span>`;
  for (const m of ROLE_SPLIT[key] || []) {
    const i = t.indexOf(m);
    if (i > 0)
      return `<span class="ld">${esc(t.slice(0, i).trimEnd())}</span> <span class="al">${esc(t.slice(i))}</span>`;
  }
  if (ROLE_LEADER[key] || ROLE_LEADER[key + idx]) return `<span class="ld">${esc(t)}</span>`;
  return `<span class="tg">${esc(t)}</span>`;
}
function paraR(key, arr) {
  return (Array.isArray(arr) ? arr : [arr]).map((t, i) => `<p>${rh(key, t, i)}</p>`).join('');
}
let role = '';
try {
  const v = localStorage.getItem(LS_KEY + '-role');
  role = v === 'leader' || v === 'all' ? v : '';
} catch (e) {}
function applyRole() {
  const b = $('prayBody');
  b.classList.toggle('role-leader', role === 'leader');
  b.classList.toggle('role-all', role === 'all');
  const rb = $('roleBtn');
  rb.dataset.role = role;
  rb.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset.r === role));
}
function setRole(r) {
  role = role === r ? '' : r;
  try {
    localStorage.setItem(LS_KEY + '-role', role);
  } catch (e) {}
  applyRole();
  toast(
    role === 'leader'
      ? T('V. (leader’s) parts in bold', 'Partes V. in litteris crassis')
      : role === 'all'
        ? T('R. (everyone’s) parts in bold', 'Partes R. in litteris crassis')
        : T('V. | R. off', 'V. | R. exstinctum')
  );
}
/* Which Bible the Scriptural Rosary verses come from in English: Douay-Rheims or World English Bible. Latin always uses the Vulgate. */
let bible = 'dr';
try {
  bible = localStorage.getItem(LS_KEY + '-bible') === 'web' ? 'web' : 'dr';
} catch (e) {}
function applyBible() {
  const bb = $('bibleBtn');
  bb.hidden = lang === 'la';
  $('bibleNote').textContent = lang === 'la' ? 'Latin always uses the Vulgate' : 'Douay-Rheims or World English Bible';
  bb.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset.b === bible));
}
/* Settings pop-up behind the gear: language, Scripture (DR | WEB), bold text (V. | R.), text size */
/* Bead size for the header rosary (1 = normal), set with the slider in the gear menu */
let beadSize = 1;
try {
  const v = parseFloat(localStorage.getItem(LS_KEY + '-beads'));
  if (v >= 1 && v <= 2.5) beadSize = v;
} catch (e) {}
$('beadSize').value = beadSize;
$('beadSize').addEventListener('input', e => {
  beadSize = +e.target.value;
  try {
    localStorage.setItem(LS_KEY + '-beads', beadSize);
  } catch (err) {}
  delete $('rosaryMeter').dataset.built;
  drawMeter();
});
function setPop(open) {
  $('settingsPop').hidden = !open;
  $('settingsBtn').setAttribute('aria-expanded', open);
}
$('settingsBtn').addEventListener('click', e => {
  e.stopPropagation();
  setPop($('settingsPop').hidden);
});
document.addEventListener('click', e => {
  if (!$('settingsPop').hidden && !e.target.closest('#settingsPop,#settingsBtn')) setPop(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') setPop(false);
});
if (window.ResizeObserver) new ResizeObserver(() => drawMeter()).observe($('rosaryMeter'));
function para(arr) {
  return (Array.isArray(arr) ? arr : [arr]).map(t => `<p>${esc(t)}</p>`).join('');
}
let lang = 'en';
try {
  lang = localStorage.getItem(LS_KEY + '-lang') === 'la' ? 'la' : 'en';
} catch (e) {}
const T = (en, la) => (lang === 'la' ? la : en);
const SET_LA = { Joyful: 'Gaudiosa', Sorrowful: 'Dolorosa', Glorious: 'Gloriosa', Luminous: 'Luminosa' };
const LA_BOOKS = [
  ['1 Corinthians', '1 Cor'],
  ['2 Corinthians', '2 Cor'],
  ['2 Timothy', '2 Tim'],
  ['3 Kings', '3 Reg'],
  ['Luke', 'Lc'],
  ['Matthew', 'Mt'],
  ['Mark', 'Mc'],
  ['John', 'Io'],
  ['Acts', 'Act'],
  ['Isaias', 'Is'],
  ['Genesis', 'Gen'],
  ['Psalm', 'Ps'],
  ['Canticle', 'Cant'],
  ['Judith', 'Iudith'],
  ['Apocalypse', 'Apoc'],
  ['Ecclesiasticus', 'Eccli'],
  ['Proverbs', 'Prov'],
  ['Romans', 'Rom'],
  ['Galatians', 'Gal'],
];
function refLa(r) {
  for (const [a, b] of LA_BOOKS) if (r.startsWith(a + ' ')) return b + ' ' + r.slice(a.length + 1);
  return r;
}
