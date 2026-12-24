---
title: The prayers, Latin and the Bible verses
summary: Where every word of the prayers comes from, how Latin and the two Bibles are chosen, and how V. and R. parts are found.
shots: 390-light-3-latin 390-light-2b-settings
---
All the words live in [[data|the data folder]], apart from the code:

| File | What it holds |
|---|---|
| [[data/0010-prayers.js]] | `PRAYERS`: every prayer in English, from the Sign of the Cross to "Jesus, Mary, and Joseph". |
| [[data/0020-latin-prayers.js]] | `PRAYERS_LA`: the same prayers in Latin, with the same keys. |
| [[data/0030-mysteries-and-verses.js]] | The twenty mysteries and their fruits, in English (`MYSTERIES`) and Latin (`MYSTERIES_LA`); the Scriptural Rosary's 200 verses in the Douay-Rheims (`MYSTERY_VERSES`), the World English Bible (`MYSTERY_VERSES_WEB`) and the Latin Vulgate (`MYSTERY_VERSES_LA`). |
| [[data/0050-novena-offerings.js]] | The 54-Day Novena's offerings, in petition and in thanksgiving, in English and Latin. |

A prayer is either one string, or a list of strings when it has more than one paragraph. To change the wording, change the string; nothing else needs to know.

## English or Latin

The setting is kept in `lang`, `'en'` or `'la'`. Wherever the sheet shows words, it picks the set with `lang === 'la' ? PRAYERS_LA : PRAYERS`, and short labels go through [[T]], which takes both versions and returns the one for the current language: `T('Hail Mary', 'Ave Maria')`.

!shot 390-light-3-latin | The same place in Latin

Most of the Latin is the traditional text of each prayer. Where a prayer has no traditional Latin (the Prayer Before the Rosary, for one), it was rendered for this app and should be checked by someone who knows the language.

## Two Bibles for the Scriptural Rosary

In the Scriptural Rosary a verse is read before each Hail Mary: ten verses for each of the twenty mysteries. Each verse is kept as `[reference, text]`, in lists by set, then mystery, then Hail Mary.

- **Douay-Rheims**, the traditional Catholic English translation, is the default.
- **World English Bible** (public domain, modern English). Its text was taken from the public-domain source file, not written from memory. The Douay-Rheims follows the Vulgate's numbering, so some references were converted: Psalm 44 is Psalm 45 in the WEB, the Canticle of Canticles is the Song of Songs, and so on. One verse (Ecclesiasticus 24:24) has no match in the WEB, so its entry is `null` and the Douay-Rheims is shown there instead, marked "(DR)".
- **Latin** always uses the Vulgate. Its references are shortened the Latin way ("Lc 1:26" for "Luke 1:26") by [[refLa]].

The choice is made in [[decades]], verse by verse.

## V. and R.: who says what

When the Rosary is prayed together, a leader says the first half of some prayers and everyone answers the second. The **V. | R.** setting puts the leader's (V.) or everyone's (R.) parts in **bold**. [[rh]] marks each prayer's parts as it draws it:

- A paragraph starting `V.` is the leader's; one starting `R.` is everyone's; a `V.` line with an `R.` in it is split there.
- `ROLE_SPLIT` gives the phrase where everyone comes in, for the prayers split down the middle: the Creed from "I believe in the Holy Spirit", the Our Father from "Give us", the Hail Mary from "Holy Mary", the Glory Be from "As it was" (and their Latin equivalents).
- `ROLE_LEADER` lists prayers said by the leader alone.
- Everything else is said together and is bold either way.

```try
id: voices
title: Finding the leader's and everyone's parts
kind: logic
show: rh, ROLE_SPLIT, ROLE_LEADER
ideas: Make the Hail Mary's answer start at "Blessed is the fruit": change `'Holy Mary'` in ROLE_SPLIT | Give the Glory Be to the leader alone: add `gloryBe: 1` to ROLE_LEADER
---
const plain = html => html.replace(/<span class="ld">/g, '[V] ').replace(/<span class="al">/g, '[R] ').replace(/<span class="tg">/g, '[all] ').replace(/<\/span>/g, '').replace(/&amp;/g, '&');
for (const key of ['hailMary', 'ourFather', 'gloryBe', 'fatima'])
  print(key + ':\n  ' + plain(rh(key, PRAYERS[key])) + '\n');
print('hailHolyQueen, its V. and R. lines:\n  ' + plain(rh('hailHolyQueen', PRAYERS.hailHolyQueen[1])) + '\n  ' + plain(rh('hailHolyQueen', PRAYERS.hailHolyQueen[2])));
```

## Your intention in the prayers

The Prayer Before the Rosary says "(Here mention your request.)". If you've written an intention, it's put there in your words ([[beforeRosaryHtml]]). In the novena, your novena intention goes into the closing offering ([[novOfferings]]).
