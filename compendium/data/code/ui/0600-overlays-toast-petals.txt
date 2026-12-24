/* ---------- overlays, toast, petals ---------- */
function show(id) {
  $(id).hidden = false;
}
function hide(id) {
  $(id).hidden = true;
}
document.querySelectorAll('.overlay').forEach(o =>
  o.addEventListener('click', e => {
    if (e.target === o) {
      if (o.id === 'badgeOverlay') {
        badgeQueue = [];
      }
      o.hidden = true;
    }
  })
);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    badgeQueue = [];
    document.querySelectorAll('.overlay').forEach(o => (o.hidden = true));
  }
});
let toastT;
function toast(msg) {
  let t = document.querySelector('.toast');
  if (!t) {
    t = document.createElement('div');
    t.className = 'toast';
    t.setAttribute('role', 'status');
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastT);
  toastT = setTimeout(() => (t.hidden = true), 3200);
}
function celebrate() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.className = 'petal-fall';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.setProperty('--dx', Math.random() * 120 - 60 + 'px');
    p.style.setProperty('--rot', Math.random() * 720 - 360 + 'deg');
    p.style.animationDuration = 3 + Math.random() * 3 + 's';
    p.style.animationDelay = Math.random() * 1.5 + 's';
    if (i % 3 === 0) p.style.background = 'var(--rose-light)';
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 8000);
  }
}
