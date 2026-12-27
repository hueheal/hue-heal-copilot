{
const $ = q => document.querySelector(q);
const esc = t => String(t).replace(/[&<>"']/g, m => '&#' + m.charCodeAt(0) + ';');
const today = () => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-'); };
const gbp = n => '£' + n.toLocaleString('en-GB');
const half = n => `${Math.floor(n * 2) / 2}`.replace(/^0\.5/, '½').replace('.5', '½');
const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;
const hoursText = h => h < 1 ? 'under an hour' : h < 48 ? plural(Math.round(h), 'hour') : `${Math.round(h / 12) / 2}`.replace('.5', '½') + ' days';
const logo = `<svg viewBox="0 0 32 32" aria-hidden="true">${mark(0, 0, 32, '#d2360f')}</svg>`;
const BOXES = ['box1', 'box2', 'box3'];

/* ---------- state ---------- */
const KEY = 'offgrid-bundles-1';
const fresh = b => ({ items: { ...b.items }, runs: [...b.runs], people: b.people });
const OWN = { id: 'build', name: 'Your own bundle', line: 'Start with three useful things, then make it yours', story: 'Add what you need, take out what you don’t. The price, the savings and how long it lasts all update as you go.', people: 2, bg: ['#ffca58', '#e0a836'], runs: ['wifi', 'lamp'], items: { box1: 1, lantern: 1, bank: 1 } };
let S = { kits: {}, cart: [], cat: 'all', find: null, hour: 9, demo: 'family-home', calc: 'fridge', gift: { amount: 60, custom: '', art: 0, to: '', from: '', msg: '', email: '', date: '' } };
const get = id => id === 'build' ? OWN : BUNDLES.find(b => b.id === id);
const kit = id => S.kits[id] || (S.kits[id] = fresh(get(id)));
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { } };

/* ---------- sums ---------- */
const count = items => Object.values(items).reduce((a, n) => a + n, 0);
const total = items => Object.entries(items).reduce((a, [i, n]) => a + PRODUCTS[i].price * n, 0);
const rate = items => (SAVINGS.find(([n]) => count(items) >= n) || [0, 0])[1];
const price = items => Math.round(total(items) * (1 - rate(items)));
const sum = (items, f) => Object.entries(items).reduce((a, [i, n]) => a + (PRODUCTS[i][f] || 0) * n, 0);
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
const lastsLine = b => { const h = runtime(b.items, b.runs); return h ? `${names(b.runs)} for ${hoursText(h)}` : `Light for ${lit(b.items)} hours, no sockets needed`; };

/* ---------- pieces ---------- */
const card = (b, tag) => `<a class="card" href="#${b.id}"><div class="im">${scene(b.items, b.bg, 'Products in ' + b.name)}${tag ? `<span class="tag">${tag}</span>` : ''}</div>
<h3><span>${b.name}</span><span>${gbp(price(b.items))}</span></h3><p>${b.line}</p><p class="lasts">${lastsLine(b)}</p></a>`;
const step = (id, n, min = 0, max = 20, label = '') => `<span class="step"><button data-a="less" data-i="${id}" id="less-${id}" aria-label="One less ${label}" ${n <= min ? 'disabled' : ''}>−</button><output>${n}</output><button data-a="more" data-i="${id}" id="more-${id}" aria-label="One more ${label}" ${n >= max ? 'disabled' : ''}>+</button></span>`;

function calc() {
  const d = DEVICES[S.calc], h = BOXES.map(b => d.big && b === 'box1' ? 0 : PRODUCTS[b].wh * USABLE / d.w), top = Math.max(...h);
  return `<div class="calc"><div><h2>How long will it really last?</h2><p class="lead soft">Pick one thing you’d hate to lose. We’ll show how long each power box keeps it on, non-stop.</p>
<div class="wrapp pills">${Object.entries(DEVICES).map(([k, v]) => `<button data-a="calc" data-i="${k}" id="calc-${k}" aria-pressed="${k === S.calc}">${v.name.replace(/^(The|A) /, '').replace(/^./, m => m.toUpperCase())}</button>`).join('')}</div></div>
<div class="bars">${BOXES.map((b, i) => `<div class="bar">${pic(b)}<span>${PRODUCTS[b].name}, ${gbp(PRODUCTS[b].price)}<b>${h[i] ? hoursText(h[i]) : 'Too small'}</b></span><div class="track"><i style="width:${h[i] ? Math.max(3, h[i] / top * 100) : 0}%"></i></div></div>`).join('')}
<p class="small soft">Worked out from typical household use, with some held back for losses. Your own appliances may use more or less.</p></div></div>`;
}

const DEMOS = [['none', 'No kit'], ['one-bed', 'The One-Bed'], ['family-home', 'The Family Home'], ['residence', 'The Residence']];
function heroState() {
  const h = S.hour, b = get(S.demo), it = b ? b.items : {}, runs = b ? b.runs : [], H = runtime(it, runs), on = d => runs.includes(d) && h <= H;
  const phoneH = 24 + (b ? it.bank * 4 / b.people * 24 : 0), fr = runs.includes('fridge') ? H : 0;
  return {
    hour: h, light: lit(it) >= h && !!b || h === 0, wifi: on('wifi') || h === 0, lamp: on('lamp') || h === 0, tv: on('tv') || h === 0, fridge: h <= fr + 4, box: BOXES.find(x => it[x]),
    rows: [
      ['Lights', b || !h ? 'On' : 'Out', !!b || !h],
      ['Wi-Fi', on('wifi') || !h ? 'On' : b ? 'Box empty' : 'Off', on('wifi') || !h],
      ['Fridge', h <= fr ? 'Cold' : h <= fr + 4 ? 'Still cold, keep it shut' : 'Too warm, use food up', h <= fr + 4],
      ['Phones', h <= phoneH ? 'Charged' : 'Flat', h <= phoneH]
    ],
    note: !b ? 'Without a kit, a closed fridge stays safe for about 4 hours. Phones last about a day.' : `With ${b.name}, ${gbp(price(it))}. ${names(runs)} run non-stop for about ${hoursText(H)}${it.solar ? ', and longer when the sun is out' : ''}. The lanterns have their own batteries.`
  };
}
const clock = h => { const t = (18 + h) % 24, d = Math.floor((18 + h) / 24); return `${t % 12 || 12}${t < 12 ? 'am' : 'pm'}${d ? `, ${d === 1 ? 'the next day' : plural(d, 'day') + ' later'}` : ''}`; };
function drawHero() {
  const s = heroState();
  $('#house').innerHTML = house(s);
  $('#when').textContent = s.hour ? `Power off for ${plural(s.hour, 'hour')}. It’s ${clock(s.hour)}.` : 'It’s 6pm and the power is about to go.';
  $('#stat').innerHTML = s.rows.map(([k, v, ok]) => `<div><dt>${k}</dt><dd class="${ok ? '' : 'off'}">${v}</dd></div>`).join('');
  $('#hnote').textContent = s.note;
  $('#hour').style.setProperty('--v', s.hour / 72 * 100 + '%');
}

const sel = (id, label, opts, v) => `<label for="${id}">${label}<select id="${id}">${opts.map(([k, t]) => `<option value="${k}" ${k == v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`;
const finder = () => { const f = S.find || {}; return `<form class="find" id="find">${sel('f-home', 'Your home', [['flat', 'Flat or a room'], ['house', 'House'], ['away', 'Cabin, van or remote']], f.home)}${sel('f-who', 'Who it’s for', [['me', 'Just me'], ['us', 'A couple or friends'], ['kids', 'Children or a baby'], ['care', 'Someone who needs care'], ['work', 'Working from home']], f.who)}${sel('f-ready', 'Be ready for', [[1, 'One evening'], [2, 'A full day'], [3, 'Several days']], f.ready)}<button class="btn red">Find my bundle</button></form>`; };
const match = f => BUNDLES.map(b => ({ b, s: (b.homes.includes(f.home) ? 3 : 0) + (b.who.includes(f.who) ? 4 : 0) - Math.abs(b.ready - f.ready) - b.who.indexOf(f.who) * .1 })).filter(x => x.b.homes.includes(f.home) || x.b.who.includes(f.who)).sort((a, b) => b.s - a.s).slice(0, 4).map(x => x.b);

/* ---------- pages ---------- */
const PAGES = {
  home: () => `<div class="wrap"><div class="hero-t"><h1>Power-cut kits for the way you live</h1><p class="soft">Light, warmth, power and food in one box. Chosen for your home, explained in hours, not watts.</p></div>${finder()}</div>
<section class="stage" aria-label="See a power cut hour by hour"><div id="house"></div><div class="wrap dash"><div><label for="hour" id="when"></label><input type="range" id="hour" min="0" max="72" value="${S.hour}"><div class="pills">${DEMOS.map(([k, t]) => `<button data-a="demo" data-i="${k}" id="demo-${k}" aria-pressed="${k === S.demo}">${t}</button>`).join('')}</div></div><dl class="stat" id="stat"></dl><p class="note" id="hnote"></p></div></section>
<section class="wrap sec"><div class="head"><h2>Which one sounds like you?</h2><a class="btn line" href="#bundles">See all ${BUNDLES.length} bundles</a></div><div class="grid">${['one-bed', 'family-home', 'residence', 'night-feed', 'care-at-home', 'working-day', 'cabin', 'slow-evening'].map(i => card(get(i))).join('')}</div></section>
<section class="band"><div class="wrap sec">${calc()}</div></section>
<section class="wrap sec"><div class="head"><div><h2>Packed in the order you’ll need it</h2><p class="lead soft">You open it in the dark, so the first thing you touch is a light. Every bundle is packed in three layers.</p></div></div>
<ol class="trays">${[['First minute', 'On top: a light and a card that says what to do and who to call.', { head: 1, torch: 1 }, ['#ffca58', '#e0a836']], ['First evening', 'In the middle: power, warmth, a radio and something hot to drink.', { box1: 1, flask: 1, radio: 1, hwb: 1 }, ['#f7b9a3', '#e58d72']], ['The next few days', 'Underneath: water, food and the things that refill your power.', { can: 1, solar: 1, meals: 1, aid: 1 }, ['#a9d3ea', '#76aeca']]].map(([t, d, i, bg]) => `<li>${scene(i, bg, t)}<h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></section>
<section class="split sun"><div><h2>Build your own</h2><p class="lead">Start small or go all in. Three items save 5%, six or more save 10%, and you’ll see how long it lasts as you add.</p><a class="btn" href="#build">Start building</a></div>${scene({ box2: 1, lantern: 1, radio: 1, bank: 1, aid: 1, meals: 1 }, ['#f3b93d', '#d99c22'], 'Products to choose from')}</section>
<section class="split">${scene({ candles: 1, blanket: 1, games: 1, flask: 1 }, ['#d9a7ab', '#b87c82'], 'A cosy gift bundle')}<div><h2>Give someone a safe, warm night</h2><p class="lead soft">Send a gift card for a new home, a new baby or a parent who lives alone. Any bundle can be gift boxed too.</p><a class="btn" href="#gift-cards">Choose a gift card</a></div></section>`,

  bundles: () => {
    const f = S.find, list = f ? match(f) : BUNDLES.filter(b => S.cat === 'all' || b.cat === S.cat);
    return `<div class="wrap" style="padding-top:28px">${finder()}</div><section class="wrap sec" style="padding-top:32px"><div class="pills" style="margin-bottom:28px">${CATS.map(([k, t]) => `<button data-a="cat" data-i="${k}" id="cat-${k}" aria-pressed="${!f && k === S.cat}">${t}</button>`).join('')}</div>
<div class="head"><h1>${f ? 'Your best matches' : CATS.find(c => c[0] === S.cat)[1]}</h1>${f ? '<button class="link" data-a="cat" data-i="all">Show every bundle</button>' : ''}</div><div class="grid">${list.map((b, i) => card(b, f && !i ? 'Best match' : '')).join('')}
<a class="card" href="#build"><div class="im">${scene({ box1: 1, can: 1, lantern: 1, games: 1 }, OWN.bg, 'Build your own bundle')}</div><h3>Build your own</h3><p>Nothing quite right? Pick every item yourself</p></a></div></section>`;
  },

  kit: id => {
    const b = get(id), k = kit(id), it = k.items, n = count(it), full = total(it), now = price(it), H = runtime(it, k.runs), box = BOXES.filter(x => it[x]), P = k.people;
    const L = lit(it), ch = sum(it, 'charges'), li = sum(it, 'litres'), meals = sum(it, 'meals'), next = [...SAVINGS].reverse().find(([m]) => n < m), locked = Object.keys(it).some(i => PRODUCTS[i].needsCO);
    const days = [['Light', L / 24, L ? `${L} hours on low` : 'No light yet', L ? `about ${plural(Math.round(L / 5), 'evening')}` : ''],
      ['Power', H / 24, H ? hoursText(H) + ' non-stop' : 'No power box running', H ? names(k.runs) : ''],
      ['Phones', ch ? ch / P : box.length ? 3 : 0, ch ? `${half(ch / P)} ${ch / P === 1 ? 'day' : 'days'} charged` : box.length ? 'Charge from the power box' : 'Nothing to charge them', ch ? 'one charge a day each' : ''],
      ['Drinking water', li / (3 * P), li ? hoursText(li / (3 * P) * 24) : 'No water stored', li ? '3 litres a day each' : ''],
      ['Food', meals / (2 * P), meals ? (meals / (2 * P) < 1 ? plural(meals, 'meal') : `${half(meals / (2 * P))} ${meals / (2 * P) < 1.5 ? 'day' : 'days'}`) : 'Use your cupboards first', meals ? 'two meals a day each' : '']];
    const row = (i, inn) => { const q = PRODUCTS[i], lock = i === 'co' && locked && it.co === 1; return `<li class="item">${pic(i)}<div><h3>${q.name}</h3><p>${q.does}</p><p class="l">${q.lasts}</p><p class="small">${q.maker}${lock ? '. Stays in while you have a generator or stove' : ''}</p></div><div class="act"><span>${gbp(q.price)}</span>${inn ? step(i, it[i], lock ? 1 : 0, 20, q.name) : `<button class="add" data-a="more" data-i="${i}" id="more-${i}" aria-label="Add ${q.name}">Add</button>`}</div></li>`; };
    const inside = Object.keys(it).filter(i => !BOXES.includes(i)), rest = Object.keys(PRODUCTS).filter(i => !it[i] && !BOXES.includes(i));
    const priceTag = `${now < full ? `<span class="was">${gbp(full)}</span>` : ''}${gbp(now)}`;
    return `<div class="wrap" style="padding-top:20px"><a class="link" href="#bundles">All bundles</a><div class="photo">${scene(it, b.bg, 'What is in ' + b.name)}${scene(it, b.bg, 'What is in ' + b.name, 1)}</div>
<div class="cols" style="padding-block:30px 64px"><div><h1>${b.name}</h1><p class="lead" style="font-weight:600">${b.line}</p><p class="soft" style="margin-top:8px">${b.story}</p>
${b.care ? '<p class="warn">If someone relies on medical equipment, treat this as a back-up, not a plan. Ask their clinic what to do in a power cut, and join the free Priority Services Register through your energy supplier.</p>' : ''}
<section class="block"><div class="head" style="margin:0"><h2>How long it lasts</h2><div style="display:flex;align-items:center;gap:12px;font-weight:600">People ${step('people', P, 1, 8, 'person')}</div></div>
<ul class="long">${days.map(([t, d, v, s]) => `<li><span>${t}</span><b>${v}${s ? ` <small class="soft" style="font-weight:500;font-size:14px">${s}</small>` : ''}</b><div class="track"><i style="width:${Math.min(100, d / 3 * 100)}%"></i></div></li>`).join('')}</ul><p class="small soft" style="margin-top:12px">A full bar means three days or more.</p></section>
<section class="block"><h2>What do you want to keep on?</h2><p class="soft">${box.length ? 'Fewer things means more hours.' : 'Add a power box below to run things from a socket.'}</p><div class="checks">${Object.entries(DEVICES).map(([d, v]) => `<button data-a="run" data-i="${d}" id="run-${d}" aria-pressed="${k.runs.includes(d)}" ${allowed(it, d) ? '' : 'disabled'}>${v.name}</button>`).join('')}</div>${box.length && !allowed(it, 'fridge') ? '<p class="small soft" style="margin-top:10px">Fridges and heated throws need a medium or large box.</p>' : ''}
${it.gen ? `<p class="warn">${box.length ? 'The generator refills the power box, so you can keep going for as long as you have petrol.' : 'With no power box, things only stay on while the generator is running.'} Run it outside only, well away from doors and windows, and never in a garage.</p>` : ''}${it.solar ? `<p class="small soft" style="margin-top:12px">${box.some(x => x !== 'box1') ? `Your solar will add roughly ${hoursText(it.solar * 500 / Math.max(1, watts(k.runs)))} of this on a sunny summer day, and much less in winter.` : 'The solar panel needs a medium or large box to refill.'}</p>` : ''}</section>
<section class="block"><h2>Choose your power</h2><div class="sizes">${[null, ...BOXES].map(x => { const cur = x ? !!it[x] : !box.length, q = x && PRODUCTS[x], diff = (x ? q.price : 0) - box.reduce((a, y) => a + PRODUCTS[y].price * it[y], 0); return `<button data-a="box" data-i="${x || ''}" id="box-${x || 'none'}" aria-pressed="${cur}">${x ? pic(x) : '<span style="margin-bottom:auto"></span>'}${x ? q.name.replace(' power box', '') : 'No box'}<small>${cur ? 'In your bundle' : (diff < 0 ? '−' : '+') + gbp(Math.abs(diff))}</small></button>`; }).join('')}</div>${box.length ? `<p class="small soft" style="margin-top:12px">${PRODUCTS[box[0]].maker}. ${PRODUCTS[box[0]].does}</p>` : ''}</section>
<section class="block"><h2>In your bundle</h2><ul>${inside.map(i => row(i, 1)).join('') || '<li class="item"><p>Nothing here yet. Add something below.</p></li>'}</ul></section>
<section class="block"><h2>Add more</h2>${['Power', 'Light', 'Warmth', 'Food and water', 'Safety', 'Care and calm'].map(g => { const l = rest.filter(i => PRODUCTS[i].group === g); return l.length ? `<h3 style="margin-top:24px">${g}</h3><ul>${l.map(i => row(i)).join('')}</ul>` : ''; }).join('')}</section></div>
<aside class="side"><p class="price">${priceTag}</p><div class="save"><i style="width:${Math.min(100, n / 6 * 100)}%"></i></div><p class="small">${next ? `Add ${next[0] - n} more to save ${next[1] * 100}%` : 'You’re getting the full 10% bundle saving'}</p>
<div class="sum"><div><span>${plural(n, 'item')}</span><span>${gbp(full)}</span></div>${rate(it) ? `<div style="color:var(--red);font-weight:700"><span>Bundle saving, ${rate(it) * 100}%</span><span>−${gbp(full - now)}</span></div>` : ''}<div><b>Total</b><b>${gbp(now)}</b></div></div>
<button class="btn red wide" data-a="buy" id="buy" ${n ? '' : 'disabled'}>Add to basket</button><button class="link" data-a="reset" id="reset">Start again</button></aside></div></div>
<div class="mob"><div><p class="price">${priceTag}</p><p class="small soft">${H ? hoursText(H) + ' of power' : plural(n, 'item')}</p></div><button class="btn red" data-a="buy" ${n ? '' : 'disabled'}>Add to basket</button></div>`;
  },

  'gift-cards': () => { const g = S.gift; return `<section class="wrap sec"><div class="head"><div><h1>Gift cards</h1><p class="lead soft">They choose the bundle that fits their home. You get the credit for thinking of it.</p></div></div><div class="gift"><form id="gift">
<p style="font-weight:700">Amount</p><div class="checks">${[[25, 'Adds a light'], [60, 'Light and phone power'], [125, 'The Houseshare kit'], [400, 'The One-Bed kit']].map(([a, t]) => `<button type="button" data-a="amount" data-i="${a}" id="amount-${a}" aria-pressed="${!g.custom && g.amount === a}" style="padding-block:8px;text-align:left">${gbp(a)}<br><small style="font-weight:500">${t}</small></button>`).join('')}</div>
<label class="f" for="g-custom">Or your own amount, £10 to £5,000<input id="g-custom" type="number" min="10" max="5000" step="1" inputmode="numeric" value="${esc(g.custom)}"></label>
<p style="font-weight:700;margin-top:20px">Design</p><div class="sw">${GIFTS.map((d, i) => `<button type="button" data-a="gart" data-i="${i}" id="gart-${i}" aria-label="${d[0]}" aria-pressed="${g.art === i}">${scene(d[1], d[2])}</button>`).join('')}</div>
<div class="two"><label class="f" for="g-to">To<input id="g-to" maxlength="40" required value="${esc(g.to)}"></label><label class="f" for="g-from">From<input id="g-from" maxlength="40" required value="${esc(g.from)}"></label></div>
<label class="f" for="g-msg">Message<textarea id="g-msg" rows="2" maxlength="120" placeholder="For your new place. Keep it by the door.">${esc(g.msg)}</textarea></label>
<div class="two"><label class="f" for="g-email">Their email<input id="g-email" type="email" required value="${esc(g.email)}"></label><label class="f" for="g-date">Send on<input id="g-date" type="date" min="${today()}" value="${esc(g.date)}"></label></div>
<button class="btn red wide" style="margin-top:24px">Add gift card to basket</button></form><div class="gc" id="gc"></div></div></section>`; },

  guide: () => `<section class="wrap sec"><h1>What to do when the power goes</h1><p class="lead soft">Six things worth knowing before it happens. No kit needed.</p><div class="guide">${[['105', 'Call it', 'Free from any phone in England, Scotland and Wales. It puts you through to the people fixing your local network.'], ['4 hours', 'Keep the fridge shut', 'A closed fridge stays cold for about 4 hours. A full freezer keeps for about 48, a half-full one for 24.'], ['8°C', 'Check before you eat', 'If the fridge goes above 8°C, eat chilled food within 4 hours or throw it away.'], ['Outside', 'Where generators go', 'Generators and gas stoves make carbon monoxide, which you can’t smell. Use them outdoors, away from doors and windows.'], ['Free', 'Join the priority list', 'Older, disabled, pregnant or have young children? The Priority Services Register gives extra help. Ask your energy supplier.'], ['999', 'If life is at risk', 'Call it straight away if someone depends on powered medical equipment and is in danger, or if you see a fallen power line.']].map(([a, h, t]) => `<div><p class="big">${a}</p><h3>${h}</h3><p class="soft">${t}</p></div>`).join('')}</div>
<p class="small soft" style="margin-top:28px">Food advice from <a href="https://www.gov.uk/government/publications/food-safety-in-a-power-cut-advice-for-consumers/food-safety-in-a-power-cut-advice-for-consumers">GOV.UK</a>. More on getting ready from <a href="https://www.citizensadvice.org.uk/consumer/energy/energy-supply/problems-with-your-energy-supply/prepare-for-a-power-cut/">Citizens Advice</a>.</p></section>
<section class="band"><div class="wrap sec">${calc()}</div></section><section class="wrap sec"><h2 style="margin-bottom:16px">Fair questions</h2>${[['Can I run the kettle?', 'Only on the large box, and it uses a lot. Boil water early and fill a flask instead. It keeps drinks hot with no power at all.'], ['Is a power box safe indoors?', 'Yes. It’s a large battery: silent, no fumes, no fuel. Keep it dry and leave space around it. Generators are different and must stay outside.'], ['Do I need to look after it?', 'Twice a year, when the clocks change, top up the batteries and check the dates on food and first aid.'], ['What if I rent?', 'Nothing needs fitting or wiring. Everything is freestanding and moves with you.'], ['Can I plug it into my house wiring?', 'No. Plug appliances straight into the box. Never feed a generator or battery into a wall socket; it can kill you or an engineer.']].map(([q, a]) => `<details><summary>${q}</summary><p class="soft">${a}</p></details>`).join('')}</section>`,

  checkout: () => `<section class="wrap sec"><h1>Your order</h1>${S.cart.length ? `<ul style="margin-top:24px">${S.cart.map(l => `<li class="item" style="grid-template-columns:minmax(0,1fr) auto"><div><h3>${plural(l.qty, 'x', 'x')} ${esc(l.name)}</h3><p>${esc(detail(l))}</p></div><b>${gbp(line(l))}</b></li>`).join('')}</ul><p class="price" style="margin-top:24px">${gbp(cartTotal())}</p><p class="warn">This is a preview of the shop, so it stops here. Card payment and delivery still need connecting, and nothing has been ordered.</p>` : '<p class="lead soft">Your basket is empty.</p>'}<a class="btn" style="margin-top:20px" href="#bundles">Keep looking</a></section>`
};
const GIFTS = [['Cosy night', { candles: 1, blanket: 1, games: 1 }, ['#d9a7ab', '#b87c82']], ['New home', { box1: 1, lantern: 1, radio: 1 }, ['#f7b9a3', '#e58d72']], ['Adventure', { stove: 1, lantern: 1, filter: 1 }, ['#8fc4b7', '#5f9b8d']], ['Sunny', { solar: 1, bank: 1 }, ['#ffca58', '#e0a836']]];
const giftAmount = () => S.gift.custom ? +S.gift.custom : S.gift.amount;
function drawGift() { const g = S.gift, d = GIFTS[g.art]; $('#gc').innerHTML = `${scene(d[1], d[2], d[0], 1)}<div class="row"><span class="logo">${logo}Offgrid</span><span class="amt">${gbp(giftAmount() || 0)}</span></div><p class="msg">${esc(g.msg || 'For your new place. Keep it by the door.')}<br><span style="font-weight:500">${g.to ? 'To ' + esc(g.to) : 'To someone you love'}${g.from ? ', from ' + esc(g.from) : ''}</span></p>`; }

/* ---------- basket ---------- */
const line = l => (l.gift ? l.amount : price(l.items) + (l.wrap ? GIFT_BOX : 0)) * l.qty;
const cartTotal = () => S.cart.reduce((a, l) => a + line(l), 0);
const detail = l => l.gift ? `To ${l.to}, from ${l.from}${l.date ? '. Sends ' + new Date(l.date + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long' }) : ''}` : Object.entries(l.items).map(([i, n]) => (n > 1 ? n + ' × ' : '') + PRODUCTS[i].name).join(', ') + (l.wrap ? '. Gift boxed' : '');
function drawCart() {
  $('#cart').innerHTML = `<div class="dr"><header><h2 style="font-size:26px">Your basket</h2><button class="link" data-a="close" id="close">Close</button></header>
${S.cart.length ? `<ul>${S.cart.map((l, i) => `<li>${l.gift ? scene(GIFTS[l.art][1], GIFTS[l.art][2]) : scene(l.items, get(l.id).bg)}<div><h3><span>${esc(l.name)}</span><span>${gbp(line(l))}</span></h3><p class="small soft">${esc(detail(l))}</p>${l.gift ? '' : `<label><input type="checkbox" data-a="wrap" data-i="${i}" id="wrap-${i}" ${l.wrap ? 'checked' : ''}>Gift box, ${gbp(GIFT_BOX)}</label>`}<div class="row"><span class="step"><button data-a="qty" data-i="${i}" data-d="-1" id="qm-${i}" aria-label="One less">−</button><output>${l.qty}</output><button data-a="qty" data-i="${i}" data-d="1" id="qp-${i}" aria-label="One more">+</button></span><button class="link" data-a="drop" data-i="${i}" id="drop-${i}">Remove</button></div></div></li>`).join('')}</ul>
<footer><div class="row" style="font-size:20px;font-weight:800"><span>Total</span><span>${gbp(cartTotal())}</span></div><button class="btn red wide" style="margin-top:14px" data-a="checkout" id="go">Checkout</button></footer>` : `<div style="padding:28px 22px"><p>Nothing in here yet.</p><a class="btn" style="margin-top:16px" href="#bundles">Look at bundles</a></div>`}</div>`;
}
let tt; const toast = m => { $('#toast').textContent = m; $('#toast').classList.add('on'); clearTimeout(tt); tt = setTimeout(() => $('#toast').classList.remove('on'), 2600); };

/* ---------- drawing and events ---------- */
const route = () => { const h = location.hash.slice(1); return h === 'build' || BUNDLES.some(b => b.id === h) ? ['kit', h] : PAGES[h] && h !== 'kit' ? [h] : ['home']; };
function top_() {
  const [pg, id] = route(), n = S.cart.reduce((a, l) => a + l.qty, 0), at = (id || pg);
  $('#top').innerHTML = `<div class="wrap"><a class="logo" href="#home">${logo}Offgrid Bundles</a><nav aria-label="Main">${[['bundles', 'Bundles'], ['build', 'Build your own'], ['gift-cards', 'Gift cards'], ['guide', 'Power-cut guide']].map(([h, t]) => `<a href="#${h}" ${at === h ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</nav><button class="bag" data-a="cart" id="bag">Basket${n ? `<b>${n}</b>` : ''}</button></div>`;
}
function draw(jump) {
  const f = document.activeElement?.id, bar = $('.pills')?.scrollLeft, [pg, id] = route();
  $('#main').innerHTML = PAGES[pg](id); top_();
  if (pg === 'home') drawHero(); if (pg === 'gift-cards') drawGift();
  if (jump) scrollTo(0, 0); else { if (f && f !== 'main') document.getElementById(f)?.focus({ preventScroll: true }); if (bar && $('.pills')) $('.pills').scrollLeft = bar; }
  document.title = pg === 'home' ? 'Offgrid Bundles' : (id ? get(id).name : $('h1').textContent) + ' · Offgrid Bundles';
  save();
}
const A = {
  demo: i => { S.demo = i; draw(); }, calc: i => { S.calc = i; draw(); },
  cat: i => { S.cat = i; S.find = null; draw(); },
  amount: i => { S.gift.amount = +i; S.gift.custom = ''; draw(); }, gart: i => { S.gift.art = +i; draw(); },
  cart: () => { drawCart(); $('#cart').showModal(); }, close: () => $('#cart').close(),
  checkout: () => { $('#cart').close(); location.hash = 'checkout'; },
  drop: i => { S.cart.splice(i, 1); after(); }, wrap: i => { S.cart[i].wrap = !S.cart[i].wrap; after(); },
  qty: (i, d) => { S.cart[i].qty = Math.min(20, S.cart[i].qty + +d.d); if (S.cart[i].qty < 1) S.cart.splice(i, 1); after(); }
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
  if (e.target.id === 'cart') return $('#cart').close();
  if (e.target.closest('#cart a')) $('#cart').close();
  const t = e.target.closest('[data-a]'); if (!t) return;
  const { a, i } = t.dataset, id = route()[1];
  if (a === 'buy') {
    const b = get(id), k = kit(id), same = JSON.stringify(k.items) === JSON.stringify(b.items);
    const name = b.name + (same || id === 'build' ? '' : ', your version'), key = JSON.stringify(k.items), old = S.cart.find(l => l.id === id && JSON.stringify(l.items) === key);
    if (old) old.qty++; else S.cart.push({ id, name, items: { ...k.items }, qty: 1 });
    draw(); return A.cart();
  }
  if (K[a]) { const k = kit(id); K[a](k, i, id); const had = k.items.co; if (a !== 'reset') tidy(k); draw(); if (!had && k.items.co && i !== 'co' && a === 'more') toast('Added a carbon monoxide alarm to keep you safe'); return; }
  A[a]?.(i, t.dataset);
});
document.addEventListener('input', e => {
  const id = e.target.id;
  if (id === 'hour') { S.hour = +e.target.value; drawHero(); save(); }
  if (id.startsWith('g-')) { const k = id.slice(2); S.gift[k] = e.target.value; if (k === 'custom') document.querySelectorAll('[data-a=amount]').forEach(b => b.ariaPressed = !e.target.value && +b.dataset.i === S.gift.amount); drawGift(); save(); }
});
document.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'find') { S.find = { home: $('#f-home').value, who: $('#f-who').value, ready: +$('#f-ready').value }; route()[0] === 'bundles' ? draw() : location.hash = 'bundles'; }
  if (e.target.id === 'gift') { const g = S.gift; S.cart.push({ gift: true, name: 'Gift card', amount: giftAmount(), art: g.art, to: g.to, from: g.from, msg: g.msg, email: g.email, date: g.date, qty: 1 }); S.gift = { ...g, to: '', msg: '', email: '', date: '' }; draw(); A.cart(); }
});
addEventListener('hashchange', () => { if (location.hash === '#main') return; draw(true); $('#main').focus({ preventScroll: true }); });

document.body.insertAdjacentHTML('afterbegin', G);
$('#foot').innerHTML = `<div class="wrap"><div class="top"><div><a class="logo" href="#home">${logo}Offgrid Bundles</a><p style="margin-top:10px">Safety, warmth and ease, packed before you need them.</p></div><ul>${[['bundles', 'All bundles'], ['build', 'Build your own'], ['gift-cards', 'Gift cards']].map(([h, t]) => `<li><a href="#${h}">${t}</a></li>`).join('')}</ul><ul>${[['guide', 'Power-cut guide'], ['care-at-home', 'Care at Home'], ['cabin', 'The Cabin']].map(([h, t]) => `<li><a href="#${h}">${t}</a></li>`).join('')}</ul></div><p class="small">Prices are guide prices and times are estimates. Brand names belong to their owners, who are not partners of this shop.</p></div>`;
const start = d => { if (!d?.cart) try { d = JSON.parse(localStorage.getItem(KEY)); } catch { } if (d?.cart) S = { ...S, ...d }; draw(); };
const hot = window.claude?.hot; hot?.snapshot?.(() => S); hot?.ready ? hot.ready(start) : start();
}
