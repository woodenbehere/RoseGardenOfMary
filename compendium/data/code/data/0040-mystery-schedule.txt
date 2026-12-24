/* Which mysteries are prayed on which day and season */
// Schedule from the booklet:
//  Joyful: Mondays & Saturdays, Sundays of Advent, Sundays from Epiphany until Lent
//  Sorrowful: Tuesdays & Fridays, and daily from Ash Wednesday until Easter Sunday
//  Glorious: Wednesdays, and Sundays from Easter until Advent
//  Luminous: Thursdays
// (Sundays between Christmas and Epiphany use the Joyful Mysteries.)
function easterDate(y) {
  const a = y % 19,
    b = Math.floor(y / 100),
    c = y % 100,
    d = Math.floor(b / 4),
    e = b % 4,
    f = Math.floor((b + 8) / 25),
    g = Math.floor((b - f + 1) / 3),
    h = (19 * a + b - d - g + 15) % 30,
    i = Math.floor(c / 4),
    k = c % 4,
    l = (32 + 2 * e + 2 * i - h - k) % 7,
    m = Math.floor((a + 11 * h + 22 * l) / 451),
    mo = Math.floor((h + l - 7 * m + 114) / 31),
    da = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(y, mo - 1, da);
}
function adventStart(y) {
  const xmas = new Date(y, 11, 25);
  return new Date(y, 11, 25 - (xmas.getDay() || 7) - 21);
}
function mysteriesFor(date) {
  const t = new Date(date.getFullYear(), date.getMonth(), date.getDate()),
    y = t.getFullYear();
  const easter = easterDate(y),
    ash = new Date(y, easter.getMonth(), easter.getDate() - 46),
    advent = adventStart(y);
  const wd = t.getDay(),
    names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  if (t >= ash && t < easter)
    return { set: 'Sorrowful', why: 'said daily during Lent', whyLa: 'cotidie tempore Quadragesimae dicuntur' };
  if (wd === 0) {
    // Advent and Christmastide: from the First Sunday of Advent to the end of the year, and on into January until Epiphany
    if (t >= advent || (t.getMonth() === 0 && t.getDate() < 6))
      return {
        set: 'Joyful',
        why: 'said on the Sundays of Advent and Christmas',
        whyLa: 'Dominicis Adventus et Nativitatis dicuntur',
      };
    if (t < ash)
      return {
        set: 'Joyful',
        why: 'said on Sundays from Epiphany until Lent',
        whyLa: 'Dominicis ab Epiphania usque ad Quadragesimam dicuntur',
      };
    return {
      set: 'Glorious',
      why: 'said on Sundays from Easter until Advent',
      whyLa: 'Dominicis a Paschate usque ad Adventum dicuntur',
    };
  }
  const set = ['', 'Joyful', 'Sorrowful', 'Glorious', 'Luminous', 'Sorrowful', 'Joyful'][wd];
  return {
    set,
    why: 'said on ' + names[wd] + 's',
    whyLa:
      ['', 'feria secunda', 'feria tertia', 'feria quarta', 'feria quinta', 'feria sexta', 'sabbato'][wd] + ' dicuntur',
  };
}
