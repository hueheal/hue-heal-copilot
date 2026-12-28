{
const $ = q => document.querySelector(q);
const esc = t => String(t).replace(/[&<>"']/g, m => '&#' + m.charCodeAt(0) + ';');
const today = () => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-'); };
const gbp = n => '£' + n.toLocaleString('en-GB');
const half = n => `${Math.floor(n * 2) / 2}`.replace(/^0\.5/, '½').replace('.5', '½');
const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;
const hoursText = h => h < 1 ? 'under an hour' : h < 48 ? plural(Math.round(h), 'hour') : `${Math.round(h / 12) / 2}`.replace('.5', '½') + ' days';
const BOXES = ['box1', 'box2', 'box3'];

/* ---------- state ---------- */
const KEY = 'offgrid-bundles-2';
const fresh = b => ({ items: { ...b.items }, runs: [...b.runs], people: b.people });
const OWN = { id: 'build', name: 'Your own bundle', line: 'We’ve started you off with three good things', story: 'Add what you need, take out what you don’t. The price, the savings and how long it lasts all update as you go.', people: 2, runs: ['wifi', 'lamp'], items: { box1: 1, lantern: 1, bank: 1 } };
let S = { kits: {}, cart: [], cat: 'all', find: null, hour: 9, demo: 'family-home', calc: 'fridge', shelf: 'All', more: 'Light', gift: { amount: 125, custom: '', flip: false, to: '', from: '', msg: '', email: '', date: '' } };
const get = id => id === 'build' ? OWN : BUNDLES.find(b => b.id === id);
let open = {}; /* which parts of the panel are unfolded. Always starts closed. */
const kit = id => S.kits[id] || (S.kits[id] = fresh(get(id)));
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { } };

/* ---------- sums ---------- */
const count = items => Object.values(items).reduce((a, n) => a + n, 0);
const total = items => Object.entries(items).reduce((a, [i, n]) => a + PRODUCTS[i].price * n, 0);
const main = items => sum(items, 'one');   /* items that count towards the saving: everything but the small essentials */
const rate = items => (SAVINGS.find(([n]) => main(items) >= n) || [0, 0])[1];
const price = items => Math.round(total(items) * (1 - rate(items)));
const sum = (items, f) => Object.entries(items).reduce((a, [i, n]) => a + (f === 'one' ? +!PRODUCTS[i].extra : PRODUCTS[i][f] || 0) * n, 0);
const watts = runs => runs.reduce((a, d) => a + DEVICES[d].w, 0);
const runtime = (items, runs) => runs.length ? sum(items, 'wh') * USABLE / watts(runs) : 0;
const names = runs => { const l = runs.map(d => DEVICES[d].name.replace(/^(The|A) /, m => m.toLowerCase())); const s = l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l.at(-1) : l[0] || ''; return s.charAt(0).toUpperCase() + s.slice(1); };
const allowed = (items, d) => { const wh = sum(items, 'wh'); return wh >= (DEVICES[d].big ? 1000 : 1); };
const lit = items => Math.max(0, ...Object.keys(items).map(i => PRODUCTS[i].light || 0));
/* keep kits safe and sensible after every change */
const tidy = k => {
  for (const i in k.items) if (k.items[i] < 1) delete k.items[i];
  if (Object.keys(k.items).some(i => PRODUCTS[i].needsCO) && !k.items.co) k.items.co = 1;
  k.runs = k.runs.filter(d => allowed(k.items, d));
};
const lastsLine = b => { const h = runtime(b.items, b.runs); return h ? [hoursText(h), names(b.runs)] : [`${lit(b.items)} hours`, 'Light, no sockets needed']; };

/* ---------- pieces ---------- */
const card = (b, tag) => { const ids = Object.keys(b.items), n = ids.length; return `<a class="card" href="#${b.id}"><div class="im">${photo(b.id, b.name)}${tag ? `<span class="tag">${tag}</span>` : ''}<div class="th">${ids.slice(0, 3).map(pic).join('')}<span class="more">+${n - 3}</span></div></div>
<h3>${b.name}</h3><p>${b.line}</p><div class="facts"><span><b>${lastsLine(b)[0]}</b>${lastsLine(b)[1]}</span><b>${gbp(price(b.items))}</b></div></a>`; };
const GROUPS = ['Power', 'Light', 'Warmth', 'Food and water', 'Safety', 'Care and calm', 'Small essentials'];
/* opens the plain-English pop-up. The link stretches over the whole card or row it sits in. */
const about = (i, t, pre = '') => `<button class="abt" data-a="info" data-i="${i}" id="${pre}about-${i}" aria-haspopup="dialog">${t}</button>`;
const shelf = () => `<div class="pills" style="margin-bottom:24px">${['All', ...GROUPS].map((g, n) => `<button data-a="shelf" data-i="${g}" id="shelf-${n}" aria-pressed="${g === S.shelf}">${g}</button>`).join('')}</div><ul class="shelf">${Object.entries(PRODUCTS).filter(([, q]) => S.shelf === 'All' || q.group === S.shelf).map(([i, q]) => `<li class="prod"><div class="box">${pic(i)}<button class="plus" data-a="toBuild" data-i="${i}" id="tb-${i}" aria-label="Add ${q.name} to your own bundle">${icon('plus')}</button></div><h3>${about(i, q.name, 's-')}</h3><p>${q.does.split('. ')[0].replace(/\.$/, '')}</p><b>${gbp(q.price)}</b></li>`).join('')}</ul>`;
const step = (id, n, min = 0, max = 20, label = '', pre = '') => `<span class="step"><button data-a="less" data-i="${id}" id="${pre}less-${id}" aria-label="One less ${label}" ${n <= min ? 'disabled' : ''}>−</button><output>${n}</output><button data-a="more" data-i="${id}" id="${pre}more-${id}" aria-label="One more ${label}" ${n >= max ? 'disabled' : ''}>+</button></span>`;

function calc() {
  const d = DEVICES[S.calc], h = BOXES.map(b => d.big && b === 'box1' ? 0 : PRODUCTS[b].wh * USABLE / d.w), top = Math.max(...h);
  return `<div class="calc"><div><h2>How long will it last?</h2><p class="lead soft">Pick the thing you’d miss most. This is how long each power box keeps it running, non-stop.</p>
<div class="wrapp pills">${Object.entries(DEVICES).map(([k, v]) => `<button data-a="calc" data-i="${k}" id="calc-${k}" aria-pressed="${k === S.calc}">${v.name.replace(/^(The|A) /, '').replace(/^./, m => m.toUpperCase())}</button>`).join('')}</div></div>
<div class="bars">${BOXES.map((b, i) => `<div class="bar">${pic(b)}<span>${PRODUCTS[b].name}, ${gbp(PRODUCTS[b].price)}<b>${h[i] ? hoursText(h[i]) : 'Too small'}</b></span><div class="track"><i style="width:${h[i] ? Math.max(3, h[i] / top * 100) : 0}%"></i></div></div>`).join('')}
<p class="small soft">Worked out from typical household use, with some held back for losses. Your own appliances may use more or less.</p></div></div>`;
}

const DEMOS = [['none', 'No kit'], ['one-bed', 'The One-Bed'], ['family-home', 'The Family Home'], ['residence', 'The Residence']];
function heroState() {
  const h = S.hour, b = get(S.demo), it = b ? b.items : {}, runs = b ? b.runs : [], H = runtime(it, runs), on = d => runs.includes(d) && h <= H;
  const phoneH = 24 + (b ? it.bank * 4 / b.people * 24 : 0), fr = runs.includes('fridge') ? H : 0;
  return {
    hour: h, dark: !b && h > 0,
    rows: [
      ['Lights', b || !h ? 'On' : 'Out', !!b || !h],
      ['Wi-Fi', on('wifi') || !h ? 'On' : b ? 'Box empty' : 'Off', on('wifi') || !h],
      ['Fridge', h <= fr ? 'Cold' : h <= fr + 4 ? 'Cold, keep it shut' : 'Too warm', h <= fr + 4],
      ['Phones', h <= phoneH ? 'Charged' : 'Flat', h <= phoneH]
    ],
    note: !b ? 'Without a kit, a closed fridge stays safe for about 4 hours. Phones last about a day.' : `With ${b.name}, ${gbp(price(it))}. ${names(runs)} run non-stop for about ${hoursText(H)}${it.solar ? ', and longer when the sun is out' : ''}. The lanterns have their own batteries.`
  };
}
const clock = h => { const t = (18 + h) % 24, d = Math.floor((18 + h) / 24); return `${t % 12 || 12}${t < 12 ? 'am' : 'pm'}${d ? `, ${d === 1 ? 'the next day' : plural(d, 'day') + ' later'}` : ''}`; };
function drawHero() {
  const s = heroState();
  $('.hero').classList.toggle('dark', s.dark);
  $('#when').innerHTML = s.hour ? `${plural(s.hour, 'hour')} without power<small>It’s ${clock(s.hour)}</small>` : 'The power is about to go<small>It’s 6pm</small>';
  $('#stat').innerHTML = s.rows.map(([k, v, ok]) => `<div class="${ok ? '' : 'off'}"><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  $('#hnote').textContent = s.note;
  $('#hour').style.setProperty('--v', s.hour / 72 * 100 + '%');
}

const sel = (id, label, opts, v) => `<label for="${id}">${label}<select id="${id}">${opts.map(([k, t]) => `<option value="${k}" ${k == v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`;
const finder = c => { const f = S.find || {}; return `<form class="find ${c || ''}" id="find">${sel('f-home', 'Your home', [['flat', 'Flat or a room'], ['house', 'House'], ['away', 'Cabin, van or remote']], f.home)}${sel('f-who', 'Who it’s for', [['me', 'Just me'], ['us', 'A couple or friends'], ['kids', 'Children or a baby'], ['care', 'Someone who needs care'], ['work', 'Working from home']], f.who)}${sel('f-ready', 'Be ready for', [[1, 'One evening'], [2, 'A full day'], [3, 'Several days']], f.ready)}<button class="btn">Find my bundle</button></form>`; };
const match = f => BUNDLES.map(b => ({ b, s: (b.homes.includes(f.home) ? 3 : 0) + (b.who.includes(f.who) ? 4 : 0) - Math.abs(b.ready - f.ready) - b.who.indexOf(f.who) * .1 })).filter(x => x.b.homes.includes(f.home) || x.b.who.includes(f.who)).sort((a, b) => b.s - a.s).slice(0, 4).map(x => x.b);

/* ---------- the floating panel on bundle pages ---------- */
/* what changed since the last tap, so the panel can say so */
let was = null, diff = {};
const facts = id => { const k = kit(id), it = k.items; return { id, hours: runtime(it, k.runs), saved: total(it) - price(it), n: main(it) }; };
const compare = id => { const now = facts(id); diff = was?.id === id ? { hours: now.hours - was.hours, saved: now.saved - was.saved } : {}; was = now; };
const chip = (d, f) => d && Math.abs(d) >= .5 ? `<span class="chip2 ${d > 0 ? '' : 'down'}">${d > 0 ? '+' : '−'}${f(Math.abs(d))}</span>` : '';
/* one calm card: hours, price, saving, button. The detail is there, folded away. */
const amounts = id => { const k = kit(id), it = k.items, P = k.people, box = BOXES.some(x => it[x]), L = lit(it), ch = sum(it, 'charges') / P, w = sum(it, 'litres') / (3 * P), m = sum(it, 'meals'), f = m / (2 * P);
  return [['Light', L ? `${L} hours` : 'None yet'], ['Phones', ch ? `${half(ch)} ${ch === 1 ? 'day' : 'days'}` : box ? 'Covered' : 'No charger'], ['Water', w ? hoursText(w * 24) : 'None packed'], ['Food', m ? f < 1 ? plural(m, 'meal') : `${half(f)} ${f < 1.5 ? 'day' : 'days'}` : 'None packed']]; };
const fold = (key, p, label, body) => `<div class="fold"><button data-a="fold" data-i="${key}" id="${p}${key}" aria-expanded="${!!open[key]}" aria-controls="${p}${key}-list">${label}${icon('down')}</button><ul id="${p}${key}-list" class="${key}" ${open[key] ? '' : 'hidden'}>${body}</ul></div>`;
function hours(id) {
  const k = kit(id), it = k.items, H = runtime(it, k.runs), box = BOXES.some(x => it[x]);
  return `<div class="hrs"><p class="price">${H ? hoursText(H) : 'No power yet'}${chip(diff.hours, hoursText)}</p><p class="soft">${H ? names(k.runs) : box ? 'Choose what to keep on' : 'Add a power box to run things from a socket'}</p></div>`;
}
function panel(id, p = '') {
  const it = kit(id).items, n = count(it), full = total(it), now = price(it), next = [...SAVINGS].reverse().find(([m]) => main(it) < m), locked = Object.keys(it).some(i => PRODUCTS[i].needsCO), save = full - now, left = next && next[0] - main(it);
  const list = [...BOXES.filter(i => it[i]), ...Object.keys(it).filter(i => !BOXES.includes(i))].map(i => { const q = PRODUCTS[i]; return `<li data-item="${i}">${pic(i)}<span>${q.name}<small>${gbp(q.price * it[i])}</small></span>${step(i, it[i], i === 'co' && locked ? 1 : 0, BOXES.includes(i) ? 1 : 20, q.name, p + 'r-')}</li>`; }).join('') || '<li><span>Nothing here yet.</span></li>';
  return `<section class="pan">${hours(id)}
${fold('days', p, 'Light, phones, water and food', amounts(id).map(([t, v]) => `<li><span>${t}</span><b>${v}</b></li>`).join(''))}
${fold('items', p, plural(n, 'item'), list)}
<div class="pay"><p class="price">${gbp(now)}</p><div class="save ${diff.saved ? 'bump' : ''}">${save ? `<p>You save ${gbp(save)}</p>` : ''}${next ? `<p class="soft">Add ${left} more for ${next[1] * 100}% off</p>` : ''}</div></div>
<button class="btn wide" data-a="buy" id="${p}buy" ${n ? '' : 'disabled'}>Add to basket</button></section>`;
}

/* ---------- the product pop-up ---------- */
let seen = null;
function drawInfo() {
  const { i, has } = seen, q = PRODUCTS[i], f = INFO[i], id = kitId(), it = id ? kit(id).items : {}, n = it[i] || 0, box = BOXES.includes(i), first = q.needsCO ? f.know.slice(0, 1) : [], rest = f.know.slice(first.length);
  const pairs = [...PAIRS.filter(p => p.has === i).map(p => [p.needs, p.why]), ...(q.needsCO ? [['co', 'Added for you, every time']] : []), ...(q.needsBox ? [['box2', 'It needs one of these to fill']] : [])].filter(([x]) => !it[x]);
  const lock = i === 'co' && Object.keys(it).some(x => PRODUCTS[x].needsCO) && n === 1;
  $('#info').innerHTML = `<button class="x" data-a="uninfo" id="uninfo" aria-label="Close">${icon('close')}</button><div class="body"><div class="shot">${pic(i)}</div><div class="txt"><h2 id="info-t">${q.name}</h2><p class="soft">${q.maker}</p><p class="lead">${f.what}</p>
${first.map(t => `<p class="warn">${t}</p>`).join('')}
${q.wh ? `<h3>What it keeps running</h3><ul class="runs">${['wifi', 'laptop', 'tv', 'fridge'].map(d => `<li><span>${DEVICES[d].name.replace(/^(The|A) /, '').replace(/^./, m => m.toUpperCase())}</span><b>${DEVICES[d].big && i === 'box1' ? 'Too big for it' : hoursText(q.wh * USABLE / DEVICES[d].w)}</b></li>`).join('')}</ul><p class="small soft">Each one on its own, non-stop.</p>` : ''}
<h3>When you’d want it</h3><p>${f.when}</p><h3>How to use it</h3><ol>${f.use.map(t => `<li>${t}</li>`).join('')}</ol><h3>Good to know</h3><ul class="dots">${rest.map(t => `<li>${t}</li>`).join('')}</ul>
${pairs.length && !has ? `<h3>Goes with</h3><ul class="goes">${pairs.map(([x, w]) => `<li>${pic(x)}<span>${PRODUCTS[x].name}, ${gbp(PRODUCTS[x].price)}<small>${w}</small></span><button class="link" data-a="info" data-i="${x}" id="g-${x}" aria-label="About the ${PRODUCTS[x].name}">Look</button></li>`).join('')}</ul>` : ''}</div></div>
<footer><p class="price">${gbp(q.price)}</p>${has ? '<button class="btn" data-a="uninfo" id="p-done">Done</button>' : id ? n && !box ? `<span class="row">${step(i, n, lock ? 1 : 0, 20, q.name, 'p-')}<button class="btn" data-a="uninfo" id="p-done">Done</button></span>` : n ? '<button class="btn" data-a="uninfo" id="p-done">In your bundle</button>' : `<button class="btn" data-a="${box ? 'box' : 'more'}" data-i="${i}" data-shut="1" id="p-add">${box && BOXES.some(x => it[x]) ? 'Swap to this one' : 'Add to bundle'}</button>` : `<span class="row"><button class="btn line" data-a="toBuild" data-i="${i}" data-shut="1" id="p-build">Add to a bundle</button><button class="btn" data-a="one" data-i="${i}" id="p-one">Add to basket</button></span>`}</footer>`;
}
const drawSheet = () => { const id = kitId(); if (!id) return $('#sheet').close(); $('#sheet').innerHTML = `<header><h2>Your bundle</h2><button class="link" data-a="unsheet" id="unsheet">Close</button></header>${panel(id, 'm-')}`; };

/* ---------- guides to keep ---------- */
/* On the real website: PDFs, and a page that saves itself. In the Claude preview: one saved file, because PDFs can't be hosted there. */
const preview = !!window.claude; let saver = null, ask = null;
const live = !preview && (location.protocol === 'https:' || location.hostname === 'localhost');
const pdf = (id, label, cls = 'line') => preview ? (saver ? `<button class="btn ${cls}" data-a="saveGuides" id="save-${id}">Save all guides</button>` : '') : `<a class="btn ${cls}" href="guides/${id}.pdf" download="offgrid-${id}.pdf" id="save-${id}">${label}</a>`;
const keep = () => `<div class="keep skyb"><div><h2>Keep them with no signal</h2><p class="lead soft">Do both today. It takes a minute.</p></div><ol><li><h3>Save the file</h3><p>All ten guides in one file on your phone. Print a copy for the kitchen drawer too.</p>${pdf('all-guides', 'Save all ten as a PDF', 'solid')}</li>
<li><h3>Put them on your home screen</h3><p>${preview ? 'This works on the finished website. You’ll tap an icon and the guides will open, with or without internet.' : 'Open the page below, then on iPhone tap Share and Add to Home Screen. On Android tap the menu and Add to Home screen.'}</p>${preview ? '' : ask ? '<button class="btn line" data-a="install" id="install">Add to home screen</button>' : '<a class="btn line" href="guides/index.html">Open the offline page</a>'}</li></ol></div>`;
if (live && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => { });
if (live) document.head.insertAdjacentHTML('beforeend', '<link rel="manifest" href="manifest.webmanifest">');
addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; if (route()[0] === 'guide') draw(); });
if (preview) Promise.resolve(window.claude.use?.('downloads')).then(d => { saver = d; if (d && ['guide', 'read'].includes(route()[0])) draw(); }).catch(() => { });
const online = () => { $('#off').hidden = navigator.onLine; };
addEventListener('online', online); addEventListener('offline', online); online();

/* ---------- pages ---------- */
const PAGES = {
  home: () => `<section class="hero">${photo('hero', 'A modern house at dusk with its lights on')}<div class="in"><div class="say"><h1>The power’s out. You’re fine.</h1><p class="lead">Light, heat, power and food in one box, picked for your home. We’ll tell you how long it lasts in hours, not watts.</p></div>
<div class="demo"><label for="hour" id="when"></label><input type="range" id="hour" min="0" max="72" value="${S.hour}"><div class="pills">${DEMOS.map(([k, t]) => `<button data-a="demo" data-i="${k}" id="demo-${k}" aria-pressed="${k === S.demo}">${t}</button>`).join('')}</div><dl class="stat" id="stat"></dl><p class="note" id="hnote"></p></div>${finder()}</div></section>
<section class="wrap sec"><div class="head"><h2>Which one sounds like you?</h2><a class="btn line" href="#bundles">All ${BUNDLES.length} bundles ${icon('arrow')}</a></div><div class="grid swipe">${['one-bed', 'family-home', 'residence', 'night-feed', 'cabin', 'slow-evening'].map(i => card(get(i))).join('')}</div></section>
<section class="panel forest"><div class="wrap sec">${calc()}</div></section>
<section class="wrap sec"><div class="head"><div><h2>Good kit, from names you know</h2><p class="lead soft">Tap plus on anything here and it goes into your own bundle.</p></div><a class="btn" href="#build">Build your own</a></div>${shelf()}</section>
<section class="wrap" style="padding-bottom:clamp(48px,7vw,96px)"><div class="unbox forest"><div><h2>Packed for opening in the dark</h2><p class="lead soft">Look for the lit window. The first thing your hand finds is a light, and everything else is in the order you’ll need it.</p></div>${carton()}</div>
<ol class="trays">${[['First minute', 'A light, and a card that says what to do and who to call.', { head: 1, torch: 1 }], ['First evening', 'Power, warmth, the news and something hot to drink.', { box1: 1, flask: 1, radio: 1, lantern: 1 }], ['Next few days', 'Water, food and first aid, tucked underneath.', { can: 1, meals: 1, aid: 1, filter: 1 }]].map(([t, d, i]) => `<li><h3>${t}</h3><p>${d}</p>${lineup(i, t, 620, 400)}</li>`).join('')}</ol></section>
<section class="wrap" style="padding-bottom:clamp(48px,7vw,96px)"><div class="duo"><div class="forest"><h2>Make it yours</h2><p class="soft">Start small or go all in. Three items save 5%. Six save 10%.</p><a class="btn leaf" href="#build">Start building ${icon('arrow')}</a>${packed({ box2: 1, flask: 1, lantern: 1, aid: 1, stove: 1, hwb: 1, meals: 1 }, 'An open Offgrid Bundles box, packed with kit', 800, 560)}</div>
<div class="skyb"><h2>Give someone a safe night</h2><p class="soft">For a first flat, a new baby, or a parent who lives alone.</p><a class="btn" style="background:#123c2c;color:#fff" href="#gift-cards">Send a gift card ${icon('arrow')}</a><div class="stack">${giftCard(25)}${giftCard(60)}${giftCard(125)}</div></div></div></section>`,

  bundles: () => {
    const f = S.find, list = f ? match(f) : BUNDLES.filter(b => S.cat === 'all' || b.cat === S.cat);
    return `<section class="wrap" style="padding-block:28px 80px"><h1 style="margin-bottom:28px">${f ? 'Your best matches' : S.cat === 'all' ? 'Find your bundle' : CATS.find(c => c[0] === S.cat)[1]}</h1>${finder('solo')}<div class="pills" style="margin-block:24px">${CATS.map(([k, t]) => `<button data-a="cat" data-i="${k}" id="cat-${k}" aria-pressed="${!f && k === S.cat}">${t}</button>`).join('')}</div>
<div class="grid">${list.map((b, i) => card(b, f && !i ? 'Best match' : '')).join('')}<a class="card own" href="#build"><h3>Build your own</h3><p>Nothing quite right? Pick every item yourself and watch the price and hours change.</p><span class="btn leaf">Start building ${icon('arrow')}</span>${packed({ box1: 1, lantern: 1, flask: 1, can: 1, aid: 1, hwb: 1 }, 'An open Offgrid Bundles box, packed with kit', 760, 480)}</a></div></section>`;
  },

  kit: id => {
    const b = get(id), k = kit(id), it = k.items, n = count(it), box = BOXES.filter(x => it[x]), P = k.people, H = runtime(it, k.runs), locked = Object.keys(it).some(i => PRODUCTS[i].needsCO), saved = total(it) - price(it);
    const row = (i, inn, why) => { const q = PRODUCTS[i], lock = i === 'co' && locked && it.co === 1; return `<li class="item">${pic(i)}<div><h3>${about(i, q.name)}</h3><p>${why || (lock ? 'Stays in while you have a generator or stove' : q.does.split('. ')[0].replace(/\.$/, ''))}</p></div><div class="act"><span>${gbp(q.price)}</span>${inn ? step(i, it[i], lock ? 1 : 0, 20, q.name) : `<button class="add" data-a="more" data-i="${i}" id="more-${i}" aria-label="Add ${q.name}">Add</button>`}</div></li>`; };
    const inside = Object.keys(it).filter(i => !BOXES.includes(i)), rest = Object.keys(PRODUCTS).filter(i => !it[i] && !BOXES.includes(i)), goes = PAIRS.filter(p => it[p.has] && !it[p.needs]).slice(0, 3), groups = GROUPS.filter(g => rest.some(i => PRODUCTS[i].group === g)), G = groups.includes(S.more) ? S.more : groups[0];
    return `<div class="wrap" style="padding-top:8px"><a class="link" href="#bundles">${icon('back')}All bundles</a><div class="show ${id === 'build' ? 'one' : ''}" style="margin-top:8px"><div class="stagep">${id === 'build' ? packed(it, 'Your box, with everything you have picked', 1100, 520) : lineup(it, 'What is in ' + b.name, 760, 680)}</div>${id === 'build' ? '' : photo(id, b.name)}</div>
<div class="cols"><div><h1>${b.name}</h1><p class="lead" style="font-weight:600">${b.line}</p><p class="soft" style="margin-top:8px">${b.story}</p>
${b.care ? '<p class="warn">If someone relies on medical equipment, treat this as a back-up, not a plan. Ask their clinic what to do in a power cut, and join the free Priority Services Register through your energy supplier.</p>' : ''}

<section class="block"><div class="head" style="margin:0"><h2>How many people?</h2>${step('people', P, 1, 8, 'person')}</div><p class="soft">We count 3 litres of water, two meals and one phone charge a day for each person.</p></section>
<section class="block"><h2>What do you want to keep on?</h2><p class="soft">${box.length ? 'Fewer things means more hours.' : 'Add a power box below to run things from a socket.'}</p><div class="checks">${Object.entries(DEVICES).map(([d, v]) => `<button data-a="run" data-i="${d}" id="run-${d}" aria-pressed="${k.runs.includes(d)}" ${allowed(it, d) ? '' : 'disabled'}>${v.name}</button>`).join('')}</div>${box.length && !allowed(it, 'fridge') ? '<p class="small soft" style="margin-top:10px">Fridges and electric blankets need a medium or large box.</p>' : ''}
${it.gen ? `<p class="warn">${box.length ? 'The generator refills the power box, so you can keep going for as long as you have petrol.' : 'With no power box, things only stay on while the generator is running.'} Run it outside only, well away from doors and windows, and never in a garage.</p>` : ''}${it.solar ? `<p class="small soft" style="margin-top:12px">${box.some(x => x !== 'box1') ? `Your solar will add roughly ${hoursText(it.solar * 500 / Math.max(1, watts(k.runs)))} of this on a sunny summer day, and much less in winter.` : 'The solar panel needs a medium or large box to refill.'}</p>` : ''}</section>
<section class="block"><h2>Choose your power</h2><div class="sizes">${[null, ...BOXES].map(x => { const cur = x ? !!it[x] : !box.length, q = x && PRODUCTS[x], diff = (x ? q.price : 0) - box.reduce((a, y) => a + PRODUCTS[y].price * it[y], 0); return `<button data-a="box" data-i="${x || ''}" id="box-${x || 'none'}" aria-pressed="${cur}">${x ? pic(x) : '<i class="pic">None</i>'}${x ? q.name.replace(' power box', '') : 'No box'}<small>${cur ? 'In your bundle' : (diff < 0 ? '−' : '+') + gbp(Math.abs(diff))}</small></button>`; }).join('')}</div>${box.length ? `<p class="small soft" style="margin-top:12px">${PRODUCTS[box[0]].does}</p>` : ''}<p class="abouts">${BOXES.map(x => about(x, 'About the ' + PRODUCTS[x].name.replace(' power box', '').toLowerCase() + ' box')).join('')}</p></section>
<section class="block"><h2>In your bundle</h2><ul>${inside.map(i => row(i, 1)).join('') || '<li class="item"><p>Nothing here yet. Add something below.</p></li>'}</ul></section>
${goes.length ? `<section class="block"><h2>Goes with your bundle</h2><ul>${goes.map(p => row(p.needs, 0, p.why)).join('')}</ul></section>` : ''}
<section class="block"><h2>Add more</h2><p class="soft">Not sure what something is? Tap it and we’ll explain.</p><div class="pills" style="margin-block:18px 8px">${groups.map((g, n) => `<button data-a="group" data-i="${g}" id="group-${n}" aria-pressed="${g === G}">${g}</button>`).join('')}</div><ul>${rest.filter(i => PRODUCTS[i].group === G).map(i => row(i)).join('')}</ul></section></div>
<aside class="rail" id="rail" aria-label="Your bundle so far">${panel(id)}<button class="link again" data-a="reset" id="reset">Start again</button></aside></div></div>
<div class="mob"><button class="peek" data-a="sheet" id="peek" aria-label="See what’s in your bundle"><span class="price">${gbp(price(it))}${icon('down')}</span><span class="small">${[H ? hoursText(H) : plural(n, 'item'), saved ? 'saving ' + gbp(saved) : ''].filter(Boolean).join(', ')}</span></button><button class="btn leaf" data-a="buy" id="buy2" ${n ? '' : 'disabled'}>Add to basket</button></div>`;
  },

  'gift-cards': () => { const g = S.gift; return `<section class="wrap" style="padding-block:28px 80px"><h1>Give them a safe night in</h1><p class="lead soft" style="margin-bottom:32px">They choose the bundle that fits their home. The card changes colour with the amount.</p><div class="gift"><form id="gift">
<h3>How much?</h3><div class="amts">${TIERS.map(t => `<button type="button" class="t-${t.id}" data-a="amount" data-i="${t.pick}" id="amount-${t.pick}" aria-pressed="${!g.custom && g.amount === t.pick}"><b>${gbp(t.pick)}</b><strong style="font-weight:600">${t.name}</strong><small>${t.note}</small></button>`).join('')}</div>
<label class="f" for="g-custom">Or your own amount, £10 to £5,000<input id="g-custom" type="number" min="10" max="5000" step="1" inputmode="numeric" value="${esc(g.custom)}"></label>
<div class="two"><label class="f" for="g-to">To<input id="g-to" maxlength="28" required value="${esc(g.to)}"></label><label class="f" for="g-from">From<input id="g-from" maxlength="28" required value="${esc(g.from)}"></label></div>
<label class="f" for="g-msg">Message on the back<textarea id="g-msg" rows="2" maxlength="90" placeholder="For your new place. Keep it by the door.">${esc(g.msg)}</textarea></label>
<div class="two"><label class="f" for="g-email">Their email<input id="g-email" type="email" required value="${esc(g.email)}"></label><label class="f" for="g-date">Send on (optional)<input id="g-date" type="date" min="${today()}" value="${esc(g.date)}"></label></div>
<button class="btn wide" style="margin-top:26px">Add to basket</button></form><div class="wallet"><div id="gc"></div><button class="link" type="button" data-a="flip" id="flip">${icon('flip')}Turn over</button><h3>What it covers</h3><div class="covers" id="covers"></div></div></div></section>`; },

  guide: () => `<section class="ghero">${photo('guide', 'A cabin with its lights on beside a frozen lake')}<div><h1>Guides you can use in the dark</h1><p class="lead">Short, plain and free. Save them now and they’ll open with no internet.</p></div></section>
<section class="wrap" style="padding-top:20px">${callRow}</section>
<section class="wrap sec"><div class="glist">${GUIDES.map(g => `<a href="#${g.id}" class="${g.urgent ? 'first' : ''}"><h2>${g.name}</h2><p>${g.line}</p>${icon('arrow')}</a>`).join('')}</div></section>
<section class="wrap" style="padding-bottom:clamp(48px,7vw,96px)">${keep()}</section>
<section class="panel forest"><div class="wrap sec">${calc()}</div></section><section class="wrap sec faq"><h2>Fair questions</h2><div>${[['Is a power box safe indoors?', 'Yes. It’s a large battery: no fumes, no fuel. Keep it dry and leave space around it. Generators are different and must stay outside.'], ['Can I run the kettle?', 'On the medium or large box, but it uses a lot. Boil water early and fill a flask instead. It keeps drinks hot with no power at all.'], ['What if I rent?', 'Nothing needs fitting or wiring. Everything is freestanding and moves with you.'], ['Can I plug it into my house wiring?', 'No. Plug appliances straight into the box. Never feed a generator or battery into a wall socket. It can kill you or an engineer.']].map(([q, a]) => `<details><summary>${q}</summary><p class="soft">${a}</p></details>`).join('')}</div></section>`,

  read: id => { const g = GUIDES.find(g => g.id === id), n = GUIDES.indexOf(g), next = GUIDES[(n + 1) % GUIDES.length]; return `<article class="wrap read"><a class="link" href="#guide">${icon('back')}All guides</a><h1>${g.name}</h1><p class="lead soft">${g.line}</p><p class="gets">${pdf(g.id, 'Save as PDF')}</p>${g.urgent ? callRow : ''}<div class="gbody">${guideBody(g)}</div><a class="nextg" href="#${next.id}"><span class="soft">Next guide</span><b>${next.name}</b>${icon('arrow')}</a></article>`; },

  checkout: () => S.cart.length ? `<section class="wrap" style="padding-top:28px"><h1>Your order</h1><div class="cols"><div><ul class="order">${S.cart.map((l, i) => `<li>${thumb(l)}<div><h3>${l.qty > 1 ? l.qty + ' × ' : ''}${esc(l.name)}</h3>${l.gift ? inside(l) : `<p class="soft">${l.one ? PRODUCTS[l.one].lasts : lastsLine({ items: l.items, runs: l.runs || get(l.id).runs }).join('. ')}</p>`}</div><b>${gbp(line(l))}</b>${l.gift ? '' : inside(l, i, 'o')}</li>`).join('')}</ul>${S.cart.some(l => !l.gift) ? `<div class="unbox forest arrive"><div><h2>What to look for on the doorstep</h2><p class="soft">A green box with one lit window. Keep it somewhere you can reach in the dark, and open it from the top.</p></div>${carton()}</div>` : ''}</div><aside class="side"><p class="soft">Total</p><p class="price">${gbp(cartTotal())}</p>${cartSaved() ? `<p class="saving" style="margin-top:14px">Saving ${gbp(cartSaved())}</p>` : ''}<p class="sum">This is a preview of the shop, so it stops here. Card payment and delivery still need connecting, and nothing has been ordered.</p><a class="btn leaf wide" href="#bundles">Keep looking</a></aside></div></section>`
    : `<section class="wrap" style="padding-block:28px 80px"><h1>Your basket is empty</h1><p class="lead soft" style="margin-bottom:32px">Here are three easy places to start.</p><div class="grid">${['one-bed', 'family-home', 'houseshare'].map(i => card(get(i))).join('')}</div></section>`
};
const giftAmount = () => S.gift.custom ? Math.round(+S.gift.custom) || 0 : S.gift.amount;
function drawGift() {
  const n = giftAmount(), b = BUNDLES.map(b => [b, price(b.items)]).filter(([, p]) => p <= n).sort((x, y) => y[1] - x[1])[0]; let left = n;
  const picks = ['bank', 'head', 'games', 'candles', 'aid', 'thermo'].filter(i => PRODUCTS[i].price <= left && (left -= PRODUCTS[i].price, true)).slice(0, b ? 2 : 3);
  $('#gc').innerHTML = giftCard(n, S.gift, esc);
  $('#covers').innerHTML = (b ? `<a href="#${b[0].id}">${pic(Object.keys(b[0].items)[0])}<span>${b[0].name}<small>The whole bundle</small></span><span>${gbp(b[1])}</span></a>` : '') + picks.map(i => `<a href="#build">${pic(i)}<span>${PRODUCTS[i].name}<small>${b ? 'Or a single item' : PRODUCTS[i].lasts}</small></span><span>${gbp(PRODUCTS[i].price)}</span></a>`).join('');
}

/* ---------- basket ---------- */
const thumb = l => l.gift ? giftCard(l.amount) : l.one ? pic(l.one) : l.id === 'build' ? `<span class="pic mini">${packed(l.items, '', 420, 400)}</span>` : photo(l.id);
const line = l => (l.gift ? l.amount : price(l.items) + (l.wrap ? GIFT_BOX : 0)) * l.qty;
const cartTotal = () => S.cart.reduce((a, l) => a + line(l), 0);
const detail = l => `To ${l.to}, from ${l.from}${l.date ? '. Sends ' + new Date(l.date + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long' }) : ''}`;
const saved = l => l.gift ? 0 : (total(l.items) - price(l.items)) * l.qty;
const cartSaved = () => S.cart.reduce((a, l) => a + saved(l), 0);
/* what's in a basket line: tap the photo, name or arrow to open it, then tap an item to have it explained */
const short = p => PRODUCTS[p].does.split('. ')[0].replace(/\.$/, '');
const inside = (l, i, pre = 'c') => l.gift ? `<p class="small soft">${esc(detail(l))}</p>` : `<details class="in" data-line="${i}" ${open['line' + i] ? 'open' : ''}><summary id="${pre}in-${i}"><span class="shut">See what’s inside</span><span class="opened">Hide details</span></summary>
${l.one ? '' : `<p class="keeps"><b>${lastsLine({ items: l.items, runs: l.runs || get(l.id).runs })[0]}</b> ${lastsLine({ items: l.items, runs: l.runs || get(l.id).runs })[1]}</p>`}${l.qty > 1 ? '<p class="keeps">Prices below are for one.</p>' : ''}
<ul>${Object.entries(l.items).map(([p, n]) => `<li>${pic(p)}<span><button class="abt" data-a="info" data-i="${p}" data-in="1" id="${pre}${i}-about-${p}" aria-haspopup="dialog">${n > 1 ? n + ' × ' : ''}${PRODUCTS[p].name}</button><small>${short(p)}</small></span><span>${gbp(PRODUCTS[p].price * n)}</span></li>`).join('')}${l.wrap ? `<li class="plain"><span>Gift box</span><span>${gbp(GIFT_BOX)}</span></li>` : ''}${rate(l.items) ? `<li class="off"><span>Bundle saving, ${rate(l.items) * 100}%</span><span>−${gbp(total(l.items) - price(l.items))}</span></li>` : ''}</ul></details>`;
function drawCart() {
  $('#cart').innerHTML = `<div class="dr"><header><h2 style="font-size:26px">Your basket</h2><button class="link" data-a="close" id="close">Close</button></header>
${S.cart.length ? `<ul>${S.cart.map((l, i) => `<li><div class="th2" ${l.gift ? '' : 'data-a="unfold"'}>${thumb(l)}</div><div><h3><span ${l.gift ? '' : 'data-a="unfold"'}>${esc(l.name)}</span><span>${gbp(line(l))}</span></h3>${l.gift ? inside(l) : `<label><input type="checkbox" data-a="wrap" data-i="${i}" id="wrap-${i}" ${l.wrap ? 'checked' : ''}>Gift box, ${gbp(GIFT_BOX)}</label>`}<div class="row"><span class="step"><button data-a="qty" data-i="${i}" data-d="-1" id="qm-${i}" aria-label="One less">−</button><output>${l.qty}</output><button data-a="qty" data-i="${i}" data-d="1" id="qp-${i}" aria-label="One more">+</button></span><button class="link" data-a="drop" data-i="${i}" id="drop-${i}">Remove</button></div></div>${l.gift ? '' : inside(l, i)}</li>`).join('')}</ul>
<footer>${cartSaved() ? `<div class="row green"><span>Bundle savings</span><span>−${gbp(cartSaved())}</span></div>` : ''}<div class="row" style="font-size:20px;font-weight:600"><span>Total</span><span>${gbp(cartTotal())}</span></div><button class="btn leaf wide" style="margin-top:14px" data-a="checkout" id="go">Checkout</button></footer>` : `<div style="padding:28px 22px"><p>Nothing in here yet.</p><a class="btn" style="margin-top:16px" href="#bundles">Look at bundles</a></div>`}</div>`;
}
let tt; const toast = m => { $('#toast').textContent = m; $('#toast').classList.add('on'); clearTimeout(tt); tt = setTimeout(() => $('#toast').classList.remove('on'), 2600); };

/* ---------- drawing and events ---------- */
const route = () => { const h = location.hash.slice(1); return h === 'build' || BUNDLES.some(b => b.id === h) ? ['kit', h] : GUIDES.some(g => g.id === h) ? ['read', h] : PAGES[h] && !['kit', 'read'].includes(h) ? [h] : ['home']; };
const kitId = () => { const [p, h] = route(); return p === 'kit' ? h : null; };
function top_() {
  const [pg, id] = route(), n = S.cart.reduce((a, l) => a + l.qty, 0), at = pg === 'read' ? 'guide' : id || pg;
  const a = h => at === h ? 'aria-current="page"' : '', bd = n ? `<b>${n}</b>` : '';
  $('#top').innerHTML = `<div class="topbar"><a class="logo" href="#home">${mark}Offgrid Bundles</a><nav aria-label="Main">${[['bundles', 'Bundles'], ['build', 'Build your own'], ['gift-cards', 'Gift cards'], ['guide', 'Guides']].map(([h, t]) => `<a href="#${h}" ${a(h)}>${t}</a>`).join('')}</nav><button class="bag" data-a="cart" id="bag">${icon('bag')}Basket${bd}</button></div>`;
  $('#tabs').innerHTML = [['home', 'Home', 'home'], ['bundles', 'Bundles', 'grid'], ['build', 'Build', 'plus'], ['gift-cards', 'Gifts', 'gift'], ['guide', 'Guides', 'book']].map(([h, t, i]) => `<a href="#${h}" ${a(h)}>${icon(i)}${t}</a>`).join('');
  document.body.classList.toggle('kit', pg === 'kit');
}
function draw(jump) {
  const f = document.activeElement?.id, bars = [...document.querySelectorAll('.pills')].map(e => e.scrollLeft), [pg, id] = route();
  const keep = ['rail', 'items-list', 'sheet', 'm-items-list', 'info'].map(x => [x, document.getElementById(x)?.scrollTop || 0]);
  const kid = kitId(); if (kid) compare(kid); else was = null;
  $('#main').innerHTML = PAGES[pg](id); top_();
  if ($('#sheet').open) drawSheet(); if ($('#info').open) drawInfo();
  if (kid && !jump) {
    keep.forEach(([x, y]) => { const e = document.getElementById(x); if (e) e.scrollTop = y; });
  }
  if (pg === 'home') drawHero(); if (pg === 'gift-cards') drawGift();
  if (jump) scrollTo(0, 0); else { if (f && f !== 'main') (document.getElementById(f) || (kid && $($('#info').open ? '#uninfo' : $('#sheet').open ? '#m-items' : '#items')))?.focus({ preventScroll: true }); document.querySelectorAll('.pills').forEach((e, i) => { e.scrollLeft = bars[i] || 0; }); }
  document.title = pg === 'home' ? 'Offgrid Bundles' : (kid ? get(kid).name : $('h1').textContent) + ' · Offgrid Bundles';
  save();
}
const A = {
  demo: i => { S.demo = i; draw(); }, calc: i => { S.calc = i; draw(); },
  cat: i => { S.cat = i; S.find = null; draw(); },
  amount: i => { S.gift.amount = +i; S.gift.custom = ''; draw(); }, flip: () => { S.gift.flip = !S.gift.flip; drawGift(); },
  shelf: i => { S.shelf = i; draw(); },
  toBuild: i => { const k = kit('build'), co = k.items.co; k.items[i] = Math.min(20, (k.items[i] || 0) + 1); tidy(k); save(); toast(`${PRODUCTS[i].name} added${!co && k.items.co && i !== 'co' ? ', with a carbon monoxide alarm' : ''}. Your bundle is ${gbp(price(k.items))}${rate(k.items) ? `, saving ${gbp(total(k.items) - price(k.items))}` : ''}`); },
  saveGuides: async () => { try { await saver.save({ filename: 'offgrid-guides.html', data: guidePage(false) }); toast('Saved. Open it from your downloads, any time.'); } catch { toast('Not saved. Try again.'); } },
  install: async () => { ask.prompt(); await ask.userChoice; ask = null; draw(); },
  fold: i => { open[i] = !open[i]; draw(); }, group: i => { S.more = i; draw(); },
  info: (i, d2) => { const d = $('#info'); seen = d.open ? { ...seen, i } : { i, from: document.activeElement?.id, has: !!d2?.in }; drawInfo(); d.open || d.showModal(); d.scrollTop = 0; $('#uninfo').focus(); }, uninfo: () => $('#info').close(),
  one: i => { const k = { items: { [i]: 1 }, runs: [] }; tidy(k); const old = S.cart.find(l => l.one === i); if (old) old.qty++; else S.cart.push({ id: 'one-' + i, one: i, name: PRODUCTS[i].name, items: k.items, runs: [], qty: 1 }); draw(); A.cart(); },
  sheet: () => { open = {}; drawSheet(); $('#sheet').showModal(); }, unsheet: () => $('#sheet').close(),
  cart: () => { open = {}; $('#sheet').close(); $('#info').close(); drawCart(); $('#cart').open || $('#cart').showModal(); }, close: () => $('#cart').close(),
  checkout: () => { $('#cart').close(); location.hash = 'checkout'; },
  drop: i => { S.cart.splice(i, 1); open = {}; after(); }, wrap: i => { S.cart[i].wrap = !S.cart[i].wrap; after(); },
  qty: (i, d) => { S.cart[i].qty = Math.min(20, S.cart[i].qty + +d.d); if (S.cart[i].qty < 1) S.cart.splice(i, 1); after(); }
};
/* bring the item just changed into view in the panel, and tell screen readers the new totals */
const show = (i, id) => {
  document.querySelectorAll(`[data-item="${i}"]`).forEach(li => { const ul = li.parentElement, y = li.offsetTop; if (y < ul.scrollTop || y + li.offsetHeight > ul.scrollTop + ul.clientHeight) ul.scrollTop = y - 8; li.classList.add('hit'); });
  const x = facts(id); $('#live').textContent = `${gbp(price(kit(id).items))}${x.saved ? `, saving ${gbp(x.saved)}` : ''}. ${x.hours ? hoursText(x.hours) + ' of power.' : ''}`;
};
const after = () => { const f = document.activeElement?.id; drawCart(); draw(); document.getElementById(f)?.focus(); };
const K = {   /* actions on the open kit */
  more: (k, i) => { if (i === 'people') k.people = Math.min(8, k.people + 1); else k.items[i] = Math.min(20, (k.items[i] || 0) + 1); },
  less: (k, i) => { if (i === 'people') k.people = Math.max(1, k.people - 1); else k.items[i]--; },
  run: (k, i) => { k.runs = k.runs.includes(i) ? k.runs.filter(x => x !== i) : [...k.runs, i]; },
  box: (k, i) => { BOXES.forEach(b => delete k.items[b]); if (i) { k.items = { [i]: 1, ...k.items }; if (!k.runs.length) k.runs = ['wifi', 'lamp']; } },
  reset: (k, _, id) => { S.kits[id] = fresh(get(id)); }
};
document.addEventListener('click', e => {
  if (['cart', 'sheet', 'info'].includes(e.target.id)) return e.target.close();
  if (e.target.closest('#cart a')) $('#cart').close();
  const t = e.target.closest('[data-a]'); if (!t) return;
  const { a, i, shut } = t.dataset, id = kitId();
  if (shut) $('#info').close();
  if (a === 'unfold') return t.closest('li').querySelector('summary').click();
  if (a === 'buy') {
    const b = get(id), k = kit(id), same = JSON.stringify(k.items) === JSON.stringify(b.items);
    const name = b.name + (same || id === 'build' ? '' : ', your version'), key = JSON.stringify(k.items), old = S.cart.find(l => l.id === id && JSON.stringify(l.items) === key);
    if (old) old.qty++; else S.cart.push({ id, name, items: { ...k.items }, runs: [...k.runs], qty: 1 });
    draw(); return A.cart();
  }
  if (K[a]) { const k = kit(id); K[a](k, i, id); const had = k.items.co; if (a !== 'reset') tidy(k); draw(); show(i, id); if (!had && k.items.co && i !== 'co' && a === 'more') toast('Added a carbon monoxide alarm to keep you safe'); else if (shut) toast(`${PRODUCTS[i].name} is in your bundle`); return; }
  A[a]?.(i, t.dataset);
});
document.addEventListener('input', e => {
  const id = e.target.id;
  if (id === 'hour') { S.hour = +e.target.value; drawHero(); save(); }
  if (id.startsWith('g-')) { const k = id.slice(2); S.gift[k] = e.target.value; S.gift.flip = k === 'msg' || k === 'from'; if (k === 'custom') document.querySelectorAll('[data-a=amount]').forEach(b => b.ariaPressed = !e.target.value && +b.dataset.i === S.gift.amount); drawGift(); save(); }
});
document.addEventListener('toggle', e => { const l = S.cart[e.target.dataset?.line]; if (l) open['line' + e.target.dataset.line] = e.target.open; }, true);
document.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'find') { S.find = { home: $('#f-home').value, who: $('#f-who').value, ready: +$('#f-ready').value }; route()[0] === 'bundles' ? draw() : location.hash = 'bundles'; }
  if (e.target.id === 'gift') { const g = S.gift; S.cart.push({ gift: true, name: 'Gift card', amount: giftAmount(), to: g.to, from: g.from, msg: g.msg, email: g.email, date: g.date, qty: 1 }); S.gift = { ...g, flip: false, to: '', msg: '', email: '', date: '' }; draw(); A.cart(); }
});
addEventListener('hashchange', () => { if (location.hash === '#main') return; open = {}; $('#sheet').close(); $('#info').close(); draw(true); $('#main').focus({ preventScroll: true }); });

/* put the keyboard back where it was when the pop-up shuts */
$('#info').addEventListener('close', () => document.getElementById(seen?.from)?.focus({ preventScroll: true }));

$('#foot').innerHTML = `<div class="wrap"><div class="top"><div><a class="logo" href="#home">${mark}Offgrid Bundles</a><p style="margin-top:10px">Light, warmth and a full fridge, whatever the weather does.</p></div><ul>${[['bundles', 'All bundles'], ['build', 'Build your own'], ['gift-cards', 'Gift cards']].map(([h, t]) => `<li><a href="#${h}">${t}</a></li>`).join('')}</ul><ul>${[['guide', 'Guides'], ['care-at-home', 'Care at Home'], ['cabin', 'The Cabin']].map(([h, t]) => `<li><a href="#${h}">${t}</a></li>`).join('')}</ul></div><p class="small">Prices are guide prices and times are estimates. Brand names belong to their owners, who are not partners of this shop.</p></div>`;
const start = d => { if (!d?.cart) try { d = JSON.parse(localStorage.getItem(KEY)); } catch { } if (d?.cart) S = { ...S, ...d }; draw(); };
const hot = window.claude?.hot; hot?.snapshot?.(() => S); hot?.ready ? hot.ready(start) : start();
}
