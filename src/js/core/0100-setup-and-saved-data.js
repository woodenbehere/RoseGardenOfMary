/* Setup: version, PIN setting, storage keys, small helpers, and loading the saved data */
/* ===================== end of editable section ===================== */

const APP_VERSION = '@@VERSION@@'; // filled in by the build from VERSION in sw.js
const REQUIRE_PIN = true; // the blank copy sets this to false: no PIN until you choose one
const LS_KEY = 'rosegarden-data',
  THEME_KEY = 'rosegarden-theme',
  PIN_KEY = 'rosegarden-pin';
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const uidGen = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const SETS = ['Joyful', 'Sorrowful', 'Glorious', 'Luminous'],
  NOV_SETS = ['Joyful', 'Sorrowful', 'Glorious'];
const NOV_DAYS = 54,
  NOV_HALF = 27,
  HM_PER_ROSARY = 53; // 3 opening Hail Marys + 50 in the decades

function blankState() {
  return {
    v: 1,
    rosaries: [],
    reflections: {},
    intention: '',
    journal: [],
    novenas: [],
    currentNovenaId: null,
    badges: {},
    updatedAt: 0,
  };
}
/** @type {AppState} */
let state = blankState();
try {
  const raw = localStorage.getItem(LS_KEY);
  if (raw) {
    const s = JSON.parse(raw);
    if (s && Array.isArray(s.rosaries)) state = Object.assign(blankState(), s);
  }
} catch (e) {}
