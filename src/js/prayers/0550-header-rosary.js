/* Rosary progress: crucifix and pendant for the introductory prayers, the centre medal for the first mystery,
   then the loop: ten Hail Mary beads for each decade, with the Our Father bead before decades 2–5. */
// the header rosary: a rounded-rectangle loop, medal at its right side, pendant and crucifix running out to the right.
// W = drawing width (height 40): the loop stretches sideways so the rosary fills the space on its line.
let METER = makeMeter(78);
function makeMeter(W, k = 1) {
  // the pendant (introductory prayers) gets an extra 10% of the width; its beads spread out to fill it
  // k = bead size: a bigger crucifix gets its room from the loop, so it never runs under the gear
  const E = 0.1 * W,
    f = 1 + E / 22,
    a = (W - 41 - E - 13.4 * (k - 1) - 1.6 * (k - 1)) / 2,
    bb = 18,
    cx = 2 + a,
    cy = 20,
    n = 4.2,
    N = 720,
    pts = [],
    sg = v => Math.sign(v) * Math.pow(Math.abs(v), 2 / n);
  for (let k = 0; k <= N; k++) {
    const t = (k / N) * 2 * Math.PI;
    pts.push([cx + a * sg(Math.cos(t)), cy - bb * sg(Math.sin(t))]);
  }
  const len = [0];
  for (let k = 1; k <= N; k++) len.push(len[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]));
  const L = len[N],
    at = d => {
      let k = 1;
      while (k < N && len[k] < d) k++;
      const f = (d - len[k - 1]) / (len[k] - len[k - 1] || 1);
      return [pts[k - 1][0] + (pts[k][0] - pts[k - 1][0]) * f, pts[k - 1][1] + (pts[k][1] - pts[k - 1][1]) * f];
    };
  const b = [],
    slots = 56;
  let s = 0;
  const pos = k => at(((k + 1.5) / slots) * L);
  for (let d = 1; d <= 5; d++) {
    if (d > 1) {
      const [x, y] = pos(s++);
      b.push({ x, y, big: 1, d, n: 1 });
    }
    for (let j = 1; j <= 10; j++) {
      const [x, y] = pos(s++);
      b.push({ x, y, d, n: 1 + j });
    }
  }
  const mx = pts[0][0];
  b.cy = cy;
  b.push({ x: mx + 0.8, y: cy, medal: 1, d: 1, n: 1 });
  const it = (k, x, big) => b.push({ x, y: cy, big, it: k });
  it('gb', mx + 5.6 * f, 1);
  it('hm3', mx + 9 * f);
  it('hm2', mx + 11.8 * f);
  it('hm1', mx + 14.6 * f);
  it('of', mx + 18.2 * f, 1);
  b.push({ x: mx + 22 * f, y: cy, cross: 1, it: 'ap' });
  b.pend = 22 * f;
  b.path = 'M' + pts.map(p => p[0].toFixed(2) + ',' + p[1].toFixed(2)).join('L') + 'Z';
  b.mx = mx;
  b.W = W;
  b.k = k;
  return b;
}
function drawMeter() {
  const m = $('rosaryMeter');
  if (!m) return;
  const r = m.getBoundingClientRect();
  if (r.width && r.height) {
    const W = Math.max(78, Math.round(((r.width / r.height) * 40) / 2) * 2);
    if (W !== METER.W || beadSize !== METER.k) {
      METER = makeMeter(W, beadSize);
      m.setAttribute('viewBox', `0 0 ${W} 40`);
      delete m.dataset.built;
    }
  }
  const c = hmCounts(),
    base = rowBase(prayMs()),
    seq = seqFor(base + 'i'),
    ic = c[base + 'i'] || 0;
  const introDone = k => {
    if (k.startsWith('hm')) {
      let n = 0;
      for (let j = 0; j < ic; j++) if (seq[j] === 'hm') n++;
      return n >= +k.slice(2);
    }
    return seq.indexOf(k) > -1 && ic > seq.indexOf(k);
  };
  let lit = 0,
    tot = 0;
  if (!m.dataset.built) {
    const mx = METER.mx,
      y = METER.cy;
    let h = `<path d="${METER.path}" class="ch"/><line x1="${mx}" y1="${y}" x2="${mx + METER.pend}" y2="${y}" class="ch"/>`;
    const k = beadSize; // bead-size setting scales the beads, medal and crucifix
    METER.forEach((p, i) => {
      h += p.cross
        ? `<path data-i="${i}" class="bd" transform="translate(${p.x} ${y}) scale(${k}) translate(${-p.x} ${-y})" d="M${p.x},${y - 1.2} h3 v-3.4 h2.4 v3.4 h8 v2.4 h-8 v3.4 h-2.4 v-3.4 h-3z"/>`
        : p.medal
          ? `<rect data-i="${i}" class="bd" x="${p.x - 1.8 * k}" y="${p.y - 2.3 * k}" width="${3.6 * k}" height="${4.6 * k}" rx="${1.4 * k}"/>`
          : `<circle data-i="${i}" class="bd" cx="${p.x.toFixed(2)}" cy="${p.y.toFixed(2)}" r="${((p.big ? 1.6 : 1.1) * k).toFixed(2)}"/>`;
    });
    m.innerHTML = h;
    m.dataset.built = 1;
  }
  METER.forEach((p, i) => {
    const on = p.it ? introDone(p.it) : (c[base + p.d] || 0) >= p.n;
    tot++;
    if (on) lit++;
    m.querySelector(`[data-i="${i}"]`).classList.toggle('on', on);
  });
  const all = lit === tot && isComplete(base);
  m.classList.toggle('done', all);
  m.setAttribute('aria-label', T(`Rosary progress: ${lit} of ${tot} beads`, `Progressus Rosarii: ${lit} ex ${tot}`));
}
function bindAnother() {
  const f = $('finishBtn');
  if (f) f.onclick = finishRosary;
  const b = $('anotherBtn');
  if (b)
    b.onclick = () => {
      const base = rowBase(prayMs()),
        c = hmCounts();
      for (let k = 1; k <= 5; k++) delete c[base + k];
      delete c[base + 'i'];
      delete c[base + 'c'];
      delete hmState.rec[base];
      hmSave();
      secDone().length = 0;
      try {
        localStorage.setItem(LS_KEY + '-sec3', JSON.stringify(secState));
      } catch (err) {}
      drawPrayers();
      $('prayOverlay').querySelector('.sheet').scrollTo({ top: 0, behavior: 'smooth' });
      toast(T('A fresh Rosary is ready', 'Novum Rosarium paratum est'));
    };
}
function redrawKeepingPlace() {
  const sh = $('prayOverlay').querySelector('.sheet'),
    y = sh.scrollTop,
    open = [...$('prayBody').querySelectorAll('details')].map(d => d.open);
  drawPrayers();
  [...$('prayBody').querySelectorAll('details')].forEach((d, i) => {
    if (i < open.length) d.open = open[i];
  });
  sh.scrollTop = y;
}
function openPrayers(ctx) {
  prayCtx = ctx;
  drawPrayers();
  show('prayOverlay');
  $('prayOverlay').querySelector('.sheet').scrollTop = 0;
  resumePlace();
}
