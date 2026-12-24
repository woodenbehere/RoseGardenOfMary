/* Prayers sheet: the rows of icons (introductory, five decades, closing) and their counts */
/* Decade counter under each mystery, kept for today only:
   praying hands on a bead (Our Father), ten roses (Hail Marys), cross (Glory Be), heart (Fatima Prayer), angel (Pardon Prayer) */
const DEC_SEQ = ['of', 'hm', 'hm', 'hm', 'hm', 'hm', 'hm', 'hm', 'hm', 'hm', 'hm', 'gb', 'fp', 'pp'],
  DEC_N = DEC_SEQ.length;
/* Introductory prayers row (key ends in "i"): Sign of the Cross, [novena: Crown of Roses offering], Prayer Before the Rosary,
   Creed, Our Father, three Hail Marys (faith, hope, charity), Glory Be, Fatima Prayer, Pardon Prayer */
const INTRO_SEQ = ['sc', 'pb', 'ap', 'of', 'hm', 'hm', 'hm', 'gb', 'fp', 'pp'],
  NOV_INTRO_SEQ = ['sc', 'co', 'pb', 'ap', 'of', 'hm', 'hm', 'hm', 'gb', 'fp', 'pp'];
/* Closing Prayers row (key ends in "c"): Hail, Holy Queen, Prayer after the Rosary, [novena: Closing offering],
   Prayer to Saint Joseph, Jesus, Mary, and Joseph */
const CLOSE_SEQ = ['hq', 'pa', 'sj', 'jm'],
  NOV_CLOSE_SEQ = ['hq', 'pa', 'cl', 'sj', 'jm'];
function seqFor(key) {
  const nov = key.startsWith('n:');
  return key.endsWith('i')
    ? nov
      ? NOV_INTRO_SEQ
      : INTRO_SEQ
    : key.endsWith('c')
      ? nov
        ? NOV_CLOSE_SEQ
        : CLOSE_SEQ
      : DEC_SEQ;
}
/** @type {PrayerProgress} */
let hmState = { day: '', c: {}, rec: {} };
try {
  hmState = JSON.parse(localStorage.getItem(LS_KEY + '-dec') || 'null') || hmState;
} catch (e) {}
function hmCounts() {
  const d = new Date().toDateString();
  if (hmState.day !== d) hmState = { day: d, c: {}, rec: {} };
  if (!hmState.rec) hmState.rec = {};
  return hmState.c;
}
function hmSave() {
  try {
    localStorage.setItem(LS_KEY + '-dec', JSON.stringify(hmState));
  } catch (e) {}
}
const DEC_ICON = {
  of: `<circle class="hp-i" r="24"/><g transform="scale(.7) translate(0,2)"><path class="hp-o" d="M1,-24 C5,-23 7,-18 8,-11 L10.5,3 C11.2,7 12.5,9.5 15,11.5 L9.5,18.5 L1,12 Z"/><path class="hp-o" d="M-1,-24 C-5,-23 -7,-18 -8,-11 L-10.5,3 C-11.2,7 -12.5,9.5 -15,11.5 L-9.5,18.5 L-1,12 Z"/><path class="hp-i" d="M9.5,18.5 L15,11.5 L21,16 L15.5,23 Z"/><path class="hp-i" d="M-9.5,18.5 L-15,11.5 L-21,16 L-15.5,23 Z"/></g>`,
  gb: `<path class="hp-o" d="M-4,-23 h8 v10 h11 v8 h-11 v28 h-8 v-28 h-11 v-8 h11z"/>`,
  fp: `<path class="hp-o" d="M0,20 C-21,5 -21,-12 -9,-12 C-4,-12 -1,-9 0,-6 C1,-9 4,-12 9,-12 C21,-12 21,5 0,20Z"/><path class="hp-i" d="M0,-9 C-5,-14 -3,-19 0,-25 C3,-19 5,-14 0,-9Z"/>`,
  pp: `<circle class="hp-c" cx="0" cy="-17" r="5"/><path class="hp-o" d="M-2,14 C-6,0 -14,-8 -24,-12 C-22,0 -16,10 -2,14Z"/><path class="hp-o" d="M2,14 C6,0 14,-8 24,-12 C22,0 16,10 2,14Z"/><path class="hp-i" d="M0,-9 C3,-9 4,-6 4,-2 L3,12 L-3,12 L-4,-2 C-4,-6 -3,-9 0,-9Z"/>`,
};
Object.assign(DEC_ICON, {
  sc: `<circle class="hp-i" r="23"/><path class="hp-o" d="M-3.5,-17 h7 v10 h10 v7 h-10 v18 h-7 v-18 h-10 v-7 h10z"/>`,
  pb: `<path class="hp-o" d="M0,-12 C-6,-17 -16,-18 -23,-15 V15 C-16,12 -6,13 0,18Z"/><path class="hp-o" d="M0,-12 C6,-17 16,-18 23,-15 V15 C16,12 6,13 0,18Z"/><path class="hp-c" d="M-17,-6 C-12,-8 -7,-8 -4,-6 M-17,1 C-12,-1 -7,-1 -4,1 M4,-6 C7,-8 12,-8 17,-6 M4,1 C7,-1 12,-1 17,1"/>`,
  co: `<path class="hp-o" d="M-20,8 L-16,-13 L-7,-1 L0,-18 L7,-1 L16,-13 L20,8Z"/><rect class="hp-i" x="-20" y="10" width="40" height="7" rx="2"/>`,
  hq: `<path class="hp-o" d="M-20,10 L-23,-13 L-11,-2 L0,-19 L11,-2 L23,-13 L20,10Z"/><path class="hp-i" d="M-20,10 h40 v8 h-40z"/>`,
  pa: `<circle class="hp-c" cx="0" cy="-9" r="13"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<circle class="hp-i" cx="${(13 * Math.sin((a * Math.PI) / 180)).toFixed(1)}" cy="${(-9 - 13 * Math.cos((a * Math.PI) / 180)).toFixed(1)}" r="3.4"/>`).join('')}<path class="hp-c" d="M0,4 v4"/><path class="hp-o" d="M-2.5,8 h5 v5 h5 v5 h-5 v7 h-5 v-7 h-5 v-5 h5z"/>`,
  cl: `<circle class="hp-c" r="16"/>${[0, 60, 120, 180, 240, 300].map(a => `<circle class="hp-o" cx="${(16 * Math.sin((a * Math.PI) / 180)).toFixed(1)}" cy="${(-16 * Math.cos((a * Math.PI) / 180)).toFixed(1)}" r="5.2"/><circle class="hp-i" cx="${(16 * Math.sin((a * Math.PI) / 180)).toFixed(1)}" cy="${(-16 * Math.cos((a * Math.PI) / 180)).toFixed(1)}" r="2.2"/>`).join('')}`,
  sj: `<path class="hp-c" d="M0,25 V0"/><path class="hp-i" d="M0,16 C-8,13 -13,7 -15,0 C-7,2 -2,8 0,16Z"/><path class="hp-i" d="M0,11 C8,8 13,2 15,-5 C7,-3 2,3 0,11Z"/><path class="hp-o" d="M0,0 C-6,-6 -6,-17 0,-25 C6,-17 6,-6 0,0Z"/><path class="hp-o" d="M0,0 C-7,-2 -15,-7 -18,-16 C-10,-16 -4,-11 0,0Z"/><path class="hp-o" d="M0,0 C7,-2 15,-7 18,-16 C10,-16 4,-11 0,0Z"/>`,
  jm: [
    [0, -11],
    [-12, 9],
    [12, 9],
  ]
    .map(
      ([x, y]) =>
        `<path class="hp-o" vector-effect="non-scaling-stroke" transform="translate(${x},${y}) scale(.6)" d="M0,20 C-21,5 -21,-12 -9,-12 C-4,-12 -1,-9 0,-6 C1,-9 4,-12 9,-12 C21,-12 21,5 0,20Z"/>`
    )
    .join(''),
  ap: `<circle class="hp-c" cx="0" cy="-21" r="3.5"/><path class="hp-o" d="M-3.5,-17 h7 v9 h11 v7 h-11 v26 h-7 v-26 h-11 v-7 h11z"/><circle class="hp-i" cx="0" cy="-4.5" r="2.6"/>`,
});
function decIcon(kind) {
  return kind === 'hm' ? roseIcon() : DEC_ICON[kind];
}
const INTRO_VIRTUES = [
  ['faith', 'fidei'],
  ['hope', 'spei'],
  ['charity', 'caritatis'],
];
function hmNo(seq, i) {
  let n = 0;
  for (let j = 0; j <= i; j++) if (seq[j] === 'hm') n++;
  return n;
}
function beadLabel(seq, i, withCount) {
  const k = seq[i],
    intro = seq !== DEC_SEQ;
  if (k === 'hm') {
    const n = hmNo(seq, i);
    if (intro) {
      const [en, la] = INTRO_VIRTUES[n - 1];
      return `${T('Hail Mary', 'Ave Maria')}${withCount ? ` <span class="np-of">${T(`for ${en} · ${n} of 3`, `pro ${la} · ${n} ex 3`)}</span>` : ` ${T(`for ${en}`, `pro ${la}`)}`}`;
    }
    return `${T('Hail Mary', 'Ave Maria')}${withCount ? ` <span class="np-of">${n} ${T('of', 'ex')} 10</span>` : ` ${n}`}`;
  }
  return {
    of: T('Our Father', 'Pater Noster'),
    gb: T('Glory Be', 'Gloria Patri'),
    fp: T('Fatima Prayer', 'Oratio Fatimae'),
    pp: T('Pardon Prayer', 'Oratio veniae'),
    sc: T('Sign of the Cross', 'Signum Crucis'),
    pb: T('Prayer Before the Rosary', 'Oratio ante Rosarium'),
    co: T('Offering of the Crown of Roses', 'Oblatio coronae rosarum'),
    ap: T('Apostles’ Creed', 'Symbolum Apostolorum'),
    hq: T('Hail, Holy Queen', 'Salve Regina'),
    pa: T('Prayer after the Rosary', 'Oratio post Rosarium'),
    cl: T('Closing offering', 'Oblatio conclusiva'),
    sj: T('Prayer to Saint Joseph', 'Oratio ad Sanctum Ioseph'),
    jm: T('Jesus, Mary, and Joseph', 'Iesu, Maria, Ioseph'),
  }[k];
}
function decLabel(i) {
  return beadLabel(DEC_SEQ, i, false);
}
function hmRose(i, cls, seq) {
  seq = seq || DEC_SEQ;
  const k = seq[i],
    prev = seq[i - 1];
  const gap = i > 0 && ((k === 'hm' && prev !== 'hm') || k === 'gb' || k === 'of') ? ' gap' : '';
  return `<button type="button" class="hm-rose ${cls}${gap}" data-i="${i}" aria-label="${beadLabel(seq, i, false).replace(/<[^>]+>/g, '')}${cls ? T(', prayed', ', dicta') : ''}"><svg viewBox="-26 -26 52 52" aria-hidden="true">${decIcon(k)}</svg></button>`;
}
function hmRowInner(key) {
  const c = hmCounts()[key] || 0,
    seq = seqFor(key),
    N = seq.length;
  let h = '';
  for (let i = 0; i < N; i++) h += hmRose(i, i < c ? (c === N ? 'on gold' : 'on') : '', seq);
  return h;
}
function hmRow(key) {
  const c = hmCounts()[key] || 0;
  return `<div class="hm-row" data-key="${key}" role="group" aria-label="${T('Prayers said', 'Orationes dictae')}: ${c} / ${seqFor(key).length}">${hmRowInner(key)}</div>`;
}
// the five decade rows of one Rosary share a base key
function rowBase(ms) {
  return prayCtx.kind === 'nov' ? `n:${curNov() ? curNov().id : 'x'}:${prayCtx.day}:` : `d:${ms.set}:`;
}
function isComplete(base) {
  const c = hmCounts();
  for (let k = 1; k <= 5; k++) if ((c[base + k] || 0) !== DEC_N) return false;
  return true;
}
function currentIntention() {
  return prayCtx.kind === 'nov' ? (curNov() && curNov().intention) || '' : state.intention || '';
}
function beforeRosaryHtml(P) {
  const it = currentIntention(),
    req = it
      ? T(`(Here mention your request: “${esc(it)}”)`, `(Hic petitionem tuam commemora: “${esc(it)}”)`)
      : T('(Here mention your request.)', '(Hic petitionem tuam commemora.)');
  return `<p class="ld">${esc(P.prayerBeforeRosary[0])} <em style="color:var(--muted)">${req}</em> ${esc(P.prayerBeforeRosary[1])}</p>`;
}
function introHtml(P) {
  return `<h4>${T('Apostles’ Creed', 'Symbolum Apostolorum')}</h4><p>${rh('apostlesCreed', P.apostlesCreed)}</p>
    <h4>${T('Our Father', 'Pater Noster')}</h4><p>${rh('ourFather', P.ourFather)}</p>
    ${[
      ['faith', 'fidei'],
      ['hope', 'spei'],
      ['charity (love)', 'caritatis (amoris)'],
    ]
      .map(
        ([en, la]) =>
          `<h4>${T('Hail Mary', 'Ave Maria')} <span style="text-transform:none;letter-spacing:0;font-weight:400;color:var(--muted)">${T(`for an increase in ${en}`, `pro augmento ${la}`)}</span></h4><p>${rh('hailMary', P.hailMary)}</p>`
      )
      .join('')}
    <h4>${T('Glory Be', 'Gloria Patri')}</h4><p>${rh('gloryBe', P.gloryBe)}</p>
    <h4>${T('Fatima Prayer', 'Oratio Fatimae')}</h4><p>${rh('fatima', P.fatima)}</p><h4>${T('Pardon Prayer', 'Oratio veniae')}</h4><p>${rh('pardonPrayer', P.pardonPrayer)}</p>`;
}
