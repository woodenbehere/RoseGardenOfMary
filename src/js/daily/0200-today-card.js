/* ---------- today card (daily mode) ---------- */
/* The four sets, with small icons in the same style as the decade icons:
   Joyful (star of Bethlehem), Luminous (light), Sorrowful (crown of thorns), Glorious (crown) */
const SET_ORDER = ['Joyful', 'Luminous', 'Sorrowful', 'Glorious'];
const allFour = list => SET_ORDER.every(s => (list || []).some(r => r.set === s));
const SET_ICON = {
  Joyful: `<polygon class="hp-o" points="0,-22 5.6,-7.7 21,-6.8 9,3 12.9,17.8 0,9.5 -12.9,17.8 -9,3 -21,-6.8 -5.6,-7.7"/>`,
  Luminous: `<circle class="hp-o" r="9"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path class="hp-c" transform="rotate(${a})" d="M0,-13 V-22"/>`).join('')}<circle class="hp-i" r="3.5"/>`,
  Sorrowful: `<g transform="translate(0,-1) scale(1.2,1.35)"><path class="hp-c" style="stroke-width:2.6" d="M19.0,2.0 L20.0,2.9 L20.7,3.8 L20.8,4.8 L20.3,5.7 L19.2,6.5 L17.6,7.1 L15.7,7.5 L13.9,7.8 L12.1,8.0 L10.6,8.2 L9.4,8.6 L8.4,9.2 L7.4,9.9 L6.3,10.7 L5.1,11.5 L3.6,12.3 L1.9,12.8 L0.0,12.9 L-1.9,12.8 L-3.6,12.3 L-5.1,11.5 L-6.3,10.7 L-7.4,9.9 L-8.4,9.2 L-9.4,8.6 L-10.6,8.2 L-12.1,8.0 L-13.9,7.8 L-15.7,7.5 L-17.6,7.1 L-19.2,6.5 L-20.3,5.7 L-20.8,4.8 L-20.7,3.8 L-20.0,2.9 L-19.0,2.0 L-17.8,1.2 L-16.7,0.5 L-15.9,-0.1 L-15.4,-0.8 L-15.3,-1.5 L-15.3,-2.4 L-15.4,-3.4 L-15.2,-4.4 L-14.7,-5.4 L-13.8,-6.3 L-12.4,-6.9 L-10.6,-7.3 L-8.7,-7.4 L-6.7,-7.2 L-4.7,-6.8 L-3.0,-6.5 L-1.5,-6.2 L-0.0,-6.1 L1.5,-6.2 L3.0,-6.5 L4.7,-6.8 L6.7,-7.2 L8.7,-7.4 L10.6,-7.3 L12.4,-6.9 L13.8,-6.3 L14.7,-5.4 L15.2,-4.4 L15.4,-3.4 L15.3,-2.4 L15.3,-1.5 L15.4,-0.8 L15.9,-0.1 L16.7,0.5 L17.8,1.2 L19.0,2.0Z"/><path class="hp-c" style="stroke-width:2.6" d="M19.0,2.0 L17.8,2.8 L16.7,3.5 L15.9,4.1 L15.4,4.8 L15.3,5.5 L15.3,6.4 L15.4,7.4 L15.2,8.4 L14.7,9.4 L13.8,10.3 L12.4,10.9 L10.6,11.3 L8.7,11.4 L6.7,11.2 L4.7,10.8 L3.0,10.5 L1.5,10.2 L0.0,10.1 L-1.5,10.2 L-3.0,10.5 L-4.7,10.8 L-6.7,11.2 L-8.7,11.4 L-10.6,11.3 L-12.4,10.9 L-13.8,10.3 L-14.7,9.4 L-15.2,8.4 L-15.4,7.4 L-15.3,6.4 L-15.3,5.5 L-15.4,4.8 L-15.9,4.1 L-16.7,3.5 L-17.8,2.8 L-19.0,2.0 L-20.0,1.1 L-20.7,0.2 L-20.8,-0.8 L-20.3,-1.7 L-19.2,-2.5 L-17.6,-3.1 L-15.7,-3.5 L-13.9,-3.8 L-12.1,-4.0 L-10.6,-4.2 L-9.4,-4.6 L-8.4,-5.2 L-7.4,-5.9 L-6.3,-6.7 L-5.1,-7.5 L-3.6,-8.3 L-1.9,-8.8 L-0.0,-8.9 L1.9,-8.8 L3.6,-8.3 L5.1,-7.5 L6.3,-6.7 L7.4,-5.9 L8.4,-5.2 L9.4,-4.6 L10.6,-4.2 L12.1,-4.0 L13.9,-3.8 L15.7,-3.5 L17.6,-3.1 L19.2,-2.5 L20.3,-1.7 L20.8,-0.8 L20.7,0.2 L20.0,1.1 L19.0,2.0Z"/><path class="hp-c" style="stroke-width:2.2" d="M18.8,3.3 L25.3,0.1 M15.0,7.8 L20.1,13.0 M7.1,10.8 L9.6,10.7 M-2.6,11.4 L-3.5,18.0 M-11.7,9.5 L-15.7,8.8 M-17.6,5.6 L-23.6,9.8 M-18.8,0.7 L-25.3,-3.6 M-15.0,-3.8 L-20.1,-3.5 M-7.1,-6.8 L-9.6,-14.2 M2.6,-7.4 L3.5,-8.5 M11.7,-5.5 L15.7,-12.3 M17.6,-1.6 L23.6,-0.3"/></g>`, // crown of thorns: two woven branches with thorns
  Glorious: `<path class="hp-o" d="M-20,9 L-23,-13 L-11,-2 L0,-19 L11,-2 L23,-13 L20,9Z"/><path class="hp-i" d="M-20,9 h40 v8 h-40z"/>`,
};
// open a fresh Rosary for this set: a set already finished today starts over; a set in progress picks up where it was
function startRosary(set) {
  const base = `d:${set}:`,
    c = hmCounts(),
    cur = prayMs().set,
    fresh = !!hmState.rec[base];
  if (fresh) {
    for (let k = 1; k <= 5; k++) delete c[base + k];
    delete c[base + 'i'];
    delete c[base + 'c'];
    delete hmState.rec[base];
    hmSave();
  }
  if (fresh || set !== cur) clearSecGold('d');
  mysteryChoice = { day: new Date().toDateString(), set };
  openPrayers({ kind: 'daily' });
}
function drawToday(st) {
  const now = new Date(),
    ms = mysteriesFor(now),
    t = todayK(),
    list = st.m[t] || [];
  const roses = list.length
    ? list.map(() => `<svg viewBox="-26 -26 52 52" aria-hidden="true">${roseIcon()}</svg>`).join('')
    : `<span class="empty"><svg viewBox="-26 -26 52 52" aria-hidden="true">${roseIcon()}</svg></span>`;
  const cnt =
    list.length === 0
      ? 'No Rosary yet today'
      : list.length === 1
        ? '1 Rosary prayed today'
        : `${list.length} Rosaries prayed today`;
  const hasRefl = !!(state.reflections[t] && state.reflections[t].text);
  $('todayCard').innerHTML = `<span class="label">Today · ${esc(fmtLong(now))}</span>
    <p class="today-set">${ms.set} Mysteries</p><p class="today-why">${esc(ms.why.charAt(0).toUpperCase() + ms.why.slice(1))}</p>
    <div class="today-count${allFour(list) ? ' all4' : ''}"><span class="roses">${roses}</span><span class="count-text">${cnt}</span></div>
    <div class="set-picks${allFour(list) ? ' all4' : ''}" role="group" aria-label="The four sets of mysteries: tap one to pray it${allFour(list) ? '. All four prayed today' : ''}">${SET_ORDER.map(
      sname => {
        const n = list.filter(r => r.set === sname).length;
        return `<button class="set-pick${n ? ' prayed' : ''}${sname === ms.set ? ' sug' : ''}" data-set="${sname}" aria-label="${sname} Mysteries${n ? `, prayed today${n > 1 ? ` ${n} times` : ''}` : ', not yet prayed today'}${sname === ms.set ? ', today’s mysteries' : ''}"><svg viewBox="-26 -26 52 52" aria-hidden="true">${SET_ICON[sname]}</svg><span class="sp-name">${sname}</span><span class="sp-state">${n ? (n > 1 ? `Prayed ×${n}` : '✓ Prayed') : sname === ms.set ? 'Today' : '&nbsp;'}</span></button>`;
      }
    ).join('')}</div>
    <div class="actions"><button class="btn primary" id="prayBtn">${list.length ? 'Pray another Rosary' : 'Pray the Rosary'}</button><button class="btn gold" id="markBtn">${list.length ? 'Mark another Rosary prayed' : 'Mark today’s Rosary prayed'}</button></div>
    <div class="link-row">${list.length ? `<button class="link-btn" id="unmarkBtn" style="color:var(--rose)">Unmark today’s Rosary</button>` : ''}<button class="link-btn" id="todayReflBtn">${hasRefl ? 'View today’s reflection' : 'Write a reflection'}</button><button class="link-btn" id="todayDayBtn">See today</button></div>`;
  // after a Rosary today, the main button starts the next set not yet prayed today (today's set first)
  $('prayBtn').onclick = () => {
    if (!list.length) {
      openPrayers({ kind: 'daily' });
      return;
    }
    const left = [ms.set, ...SET_ORDER.filter(x => x !== ms.set)].find(x => !list.some(r => r.set === x));
    startRosary(left || ms.set);
  };
  $('todayCard')
    .querySelectorAll('.set-pick')
    .forEach(b => (b.onclick = () => startRosary(b.dataset.set)));
  $('markBtn').onclick = () => openMark(t);
  if ($('unmarkBtn'))
    $('unmarkBtn').onclick = () => {
      const last = list[list.length - 1];
      confirmBox(
        'Unmark today’s Rosary?',
        `This removes the Rosary ${last.src === 'app' ? 'prayed' : 'marked'} at ${fmtTime(last.at)} (${last.set} Mysteries) from your history.`,
        'Unmark',
        () => {
          removeRosary(last.id);
          toast('Rosary unmarked');
        }
      );
    };
  $('todayReflBtn').onclick = () => openRefl({ kind: 'day', k: t });
  $('todayDayBtn').onclick = () => openCalDay(t);
}
