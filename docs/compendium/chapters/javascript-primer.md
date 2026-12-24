---
title: A JavaScript primer for this app
summary: The handful of JavaScript ideas the app leans on, each shown with a line of its own code.
---
You don't need to know JavaScript well to follow this book, but a few patterns come up on almost every page.

## Short functions

```js
const $ = id => document.getElementById(id);
```

`id => …` is an **arrow function**: it takes `id` and returns what's after the arrow. `$('todayCard')` finds the element with `id="todayCard"` in the page. The app uses `$` hundreds of times.

## Building HTML from strings

Most of the screen is drawn by building a string of HTML and putting it into the page:

```js
$('stats').innerHTML = box(st.today, 'Today', true) + box(st.cur, 'Days in a row') + …;
```

Strings in backticks are **template literals**: `${…}` inside them is replaced by the value of what's between the braces, so ``` `${n} Rosaries` ``` becomes `3 Rosaries`. Anything typed by you (an intention, a reflection) goes through [[esc]] first, which turns `<` into `&lt;` and so on, so a stray `<` in your intention can never break the page.

## Pictures from strings too

The roses, the mystery icons, the medals and the rosary in the header are all **SVG**: shapes described in text, like `<circle r="9"/>` or `<ellipse … transform="rotate(72)"/>`. Building them as strings means a loop can draw five petals at 72° apart. See [[roseIcon]].

## Saving

```js
localStorage.setItem('rosegarden-data', JSON.stringify(state));
```

`localStorage` is a small store the browser keeps for each website, on this phone only. It holds text, so the app turns its data into text with `JSON.stringify` to save it, and back with `JSON.parse` to load it. Saving and loading are wrapped in `try { … } catch (e) {}` because a phone in private browsing, or one that's full, can refuse; the app keeps working either way.

## Answering taps

```js
$('markBtn').onclick = () => openMark(t);
$('prayBody').addEventListener('click', e => { const b = e.target.closest('.hm-rose'); … });
```

The first sets what one button does. The second listens once on a whole area and uses `closest()` to find which icon was tapped. That's handy when the icons inside are redrawn often, because the listener never has to be added again.

## Choices in one line

```js
const cnt = list.length === 0 ? 'No Rosary yet today' : list.length === 1 ? '1 Rosary prayed today' : `${list.length} Rosaries prayed today`;
```

`a ? b : c` means "if a then b, else c". Chained, it reads top to bottom like a list of cases.

## Days as text

A day is stored as text like `"2026-12-23"`. Text in that form sorts in date order, can be compared with `<` and `>`, and works as a key in an object (`state.reflections["2026-12-23"]`). The chapter [[days-and-dates|Days and dates]] has more.
