/* Opening the prayers sheet, redrawing it without losing your place, and the “Pray another Rosary” button */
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
