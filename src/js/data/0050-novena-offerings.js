/* ----- 54-Day Rosary Novena offerings (common traditional text; check against your booklet) -----
   Before the Rosary: the Crown of Roses offering. After it: the Spiritual Communion and closing offering.
   Days 1–27 are said in petition, Days 28–54 in thanksgiving.
   Mysteries rotate Joyful, Sorrowful, Glorious from Day 1. */
const NOVENA = {
  en: {
    crownOpen: {
      petition:
        'Hail, Queen of the Most Holy Rosary, my Mother Mary, hail! At thy feet I humbly kneel to offer thee a Crown of Roses,',
      thanksgiving:
        'Hail, Queen of the Most Holy Rosary, my Mother Mary, hail! At thy feet I gratefully kneel to offer thee a Crown of Roses,',
    },
    roses: {
      Joyful: 'snow-white buds to remind thee of thy joys, each bud recalling to thee a holy mystery,',
      Sorrowful:
        'blood-red roses to remind thee of the passion of thy divine Son, with whom thou didst so completely share each bitter woe, each rose recalling to thee a holy mystery,',
      Glorious:
        'full-blown white roses, tinged with the red of the passion, to remind thee of thy glories, fruits of the sufferings of thy Son and thee, each rose recalling to thee a holy mystery,',
    },
    bound: {
      petition: 'each ten bound together with my petition for a particular grace.',
      thanksgiving:
        'each ten bound together with my heartfelt thanks for the favor thou hast so graciously obtained for me.',
    },
    crownClose: {
      petition:
        'O Holy Queen, dispenser of God’s graces, and Mother of all who invoke thee! Thou canst not look upon my gift and fail to see its binding. As thou receivest my gift, so wilt thou receive my petition; from thy bounty thou wilt give me the favor I so earnestly and trustingly seek. I despair of nothing that I ask of thee. Show thyself my Mother!',
      thanksgiving:
        'O Holy Queen, dispenser of God’s graces, and Mother of all who invoke thee! Thou canst not look upon my gift and fail to see its binding. As thou receivest my gift, so wilt thou receive my thanks; from thy bounty thou hast given me the favor I so earnestly and trustingly sought. I despaired of nothing that I asked of thee. Thou hast shown thyself my Mother!',
    },
    spiritualCommunion:
      'My Jesus, I believe that Thou art truly present in the Most Holy Sacrament. I love Thee above all things, and I desire to possess Thee within my soul. Since I am unable now to receive Thee sacramentally, come at least spiritually into my heart. I embrace Thee as being already there, and unite myself wholly to Thee; never permit me to be separated from Thee. Amen.',
    // the intention is placed between the two parts
    sweetMother: {
      petition: [
        'Sweet Mother Mary, I offer thee this Spiritual Communion to bind my bouquet in a wreath to place upon thy brow. O my Mother, look with favor upon my gift, and in thy love obtain for me',
        '.',
      ],
      thanksgiving: [
        'Sweet Mother Mary, I offer thee this Spiritual Communion to bind my bouquet in a wreath to place upon thy brow, in gratitude for',
        ', which thou in thy love hast obtained for me.',
      ],
    },
    noRequest: '(here mention your request)',
  },
  la: {
    crownOpen: {
      petition:
        'Ave, Regina sacratissimi Rosarii, Mater mea Maria, ave! Ad pedes tuos humiliter procumbo, ut tibi coronam rosarum offeram:',
      thanksgiving:
        'Ave, Regina sacratissimi Rosarii, Mater mea Maria, ave! Ad pedes tuos grato animo procumbo, ut tibi coronam rosarum offeram:',
    },
    roses: {
      Joyful: 'gemmas niveas, quae gaudia tua tibi in memoriam revocent, singulas sanctum mysterium tibi recolentes,',
      Sorrowful:
        'rosas sanguineas, quae passionem divini Filii tui tibi in memoriam revocent, cuius singulos acerbos dolores tam plene participasti, singulas sanctum mysterium tibi recolentes,',
      Glorious:
        'rosas albas plene apertas, rubore passionis tinctas, quae gloriam tuam tibi in memoriam revocent, fructum dolorum Filii tui et tuorum, singulas sanctum mysterium tibi recolentes,',
    },
    bound: {
      petition: 'denas quasque cum petitione mea pro gratia peculiari colligatas.',
      thanksgiving:
        'denas quasque cum gratiarum actione mea ex corde pro beneficio, quod mihi tam benigne impetrasti, colligatas.',
    },
    crownClose: {
      petition:
        'O sancta Regina, gratiarum Dei dispensatrix, et Mater omnium qui te invocant! Non potes donum meum aspicere quin vinculum eius videas. Sicut donum meum suscipis, ita et petitionem meam suscipies; ex largitate tua gratiam mihi dabis, quam tam ardenter et fidenter quaero. De nulla re despero quam a te peto. Monstra te esse Matrem!',
      thanksgiving:
        'O sancta Regina, gratiarum Dei dispensatrix, et Mater omnium qui te invocant! Non potes donum meum aspicere quin vinculum eius videas. Sicut donum meum suscipis, ita et gratias meas suscipies; ex largitate tua gratiam mihi dedisti, quam tam ardenter et fidenter quaesivi. De nulla re desperavi quam a te petivi. Monstrasti te esse Matrem!',
    },
    spiritualCommunion:
      'Iesu mi, credo te in sanctissimo Sacramento vere praesentem esse. Amo te super omnia, teque in anima mea habere desidero. Quoniam nunc sacramentaliter te suscipere non possum, veni saltem spiritualiter in cor meum. Tamquam iam praesentem amplector te, et totum me tibi coniungo; ne permittas me umquam a te separari. Amen.',
    sweetMother: {
      petition: [
        'Dulcis Mater Maria, offero tibi hanc Communionem spiritualem, ut fasciculum meum in sertum colligam, quod fronti tuae imponam. O Mater mea, donum meum benigne respice, et pro amore tuo impetra mihi',
        '.',
      ],
      thanksgiving: [
        'Dulcis Mater Maria, offero tibi hanc Communionem spiritualem, ut fasciculum meum in sertum colligam, quod fronti tuae imponam, in gratiarum actionem pro',
        ', quod mihi amore tuo impetrasti.',
      ],
    },
    noRequest: '(hic petitionem tuam commemora)',
  },
};
