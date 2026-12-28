/* Brand mark, icons, product photos and group shots. Photos live in img/p (products) and img/l (homes). */
/* Four window panes in a power cut: three dark, the last one lit. Colours come from --pane and --lit, so it works on any ground. */
const mark = '<svg class="mark" viewBox="0 0 100 100" aria-hidden="true"><g fill="var(--pane)"><rect width="45" height="45" rx="11.25"/><rect x="55" width="45" height="45" rx="11.25"/><rect y="55" width="45" height="45" rx="11.25"/></g><rect x="55" y="55" width="45" height="45" rx="11.25" fill="var(--lit)"/></svg>';
const ICONS = { close: 'M6 6l12 12M18 6L6 18', home: 'M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z', grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z', plus: 'M12 5v14M5 12h14', gift: 'M4 10h16v10H4zM3 6h18v4H3zM12 6v14M12 6C9 6 7 5 8 3s4 0 4 3c0-3 3-5 4-3s-1 3-4 3', bag: 'M5 8h14l1 12H4zM9 8a3 3 0 0 1 6 0', arrow: 'M5 12h14M13 6l6 6-6 6', down: 'M6 9l6 6 6-6', back: 'M19 12H5M11 6l-6 6 6 6', bolt: 'M13 3L5 14h6l-1 7 8-11h-6z', flip: 'M4 9a8 8 0 0 1 15-1M20 4v5h-5M20 15a8 8 0 0 1-15 1M4 20v-5h5', book: 'M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z' };
const icon = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[n]}"/></svg>`;
const photo = (id, alt = '') => `<img src="img/l/${id}.webp" alt="${alt}">`;
const pic = id => `<span class="pic ${id === 'candles' ? 'full' : ''}"><img src="img/p/${id}.webp" alt="" loading="lazy"></span>`;

/* A group photo of a kit, built from the real product shots: tall things behind, small things in front.
   Tries one to three rows and keeps whichever shows the products largest. */
function lineup(items, label, W = 1000, H = 560) {
  const all = Object.keys(items).filter(i => items[i] > 0 && CM[i]).map(i => ({ i, h: 40 * (CM[i] / 40) ** .42, r: RATIO[i] })).sort((a, b) => b.h - a.h);
  if (!all.length) return '';
  const wide = l => l.reduce((a, o) => a + o.h * o.r, 0), gap = 14, over = .8, total = wide(all);
  const plan = n => { const rows = Array.from({ length: n }, () => []); let x = 0;
    all.forEach(o => { rows[Math.min(n - 1, Math.floor(x / total * n))].push(o); x += o.h * o.r; });
    const R = rows.filter(r => r.length), tall = R.reduce((a, r, k) => a + r[0].h * (k ? over : 1), 0);
    return { R, k: Math.min(H * .88 / tall, H / 48, ...R.map(r => (W * .92 - gap * (r.length - 1)) / wide(r))) }; };
  const { R, k } = [1, 2, 3].map(plan).reduce((a, b) => b.k > a.k * 1.05 ? b : a);
  const tall = R.reduce((a, r, n) => a + r[0].h * k * (n ? over : 1), 0); let base = (H - tall) * .6;
  const out = R.map((l, n) => { base += l[0].h * k * (n ? over : 1); const mid = []; l.forEach((o, m) => m % 2 ? mid.push(o) : mid.unshift(o)); let x = (W - wide(l) * k - gap * (l.length - 1)) / 2;
    return mid.map(({ i, h, r }) => { const w = h * r * k, t = h * k, s = `<ellipse cx="${x + w / 2}" cy="${base - 2}" rx="${w * .5}" ry="${6 + t * .025}" fill="url(#shade)"/><image href="img/p/${i}.webp" x="${x}" y="${base - t}" width="${w}" height="${t}" preserveAspectRatio="none"/>`; x += w + gap; return s; }).join(''); }).join('');
  return `<svg class="lineup" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}"><defs><radialGradient id="shade"><stop stop-color="#0b2a20" stop-opacity=".42"/><stop offset="1" stop-color="#0b2a20" stop-opacity="0"/></radialGradient></defs>${out}</svg>`;
}

/* The gift card. Its colour comes from the amount. */
const tierOf = n => [...TIERS].reverse().find(t => n >= t.min) || TIERS[0];
const contours = Array.from({ length: 11 }, (_, i) => { const y = 22 + i * 21, a = 26 - i; return `<path d="M-10 ${y + 30}C60 ${y - a} 120 ${y + 40} 190 ${y + 6}S310 ${y - a * 1.4} 420 ${y + 18}"/>`; }).join('');
function giftCard(amount, { to = '', from = '', msg = '', flip = false } = {}, esc = x => x) {
  const t = tierOf(amount), money = '£' + (amount || 0).toLocaleString('en-GB');
  return `<div class="gcard ${t.id}"><svg class="lines" viewBox="0 0 400 252" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${contours}</svg>${flip
    ? `<i class="strip"></i><p class="msg">${esc(msg || 'For your new place. Keep it by the door.')}</p><div class="low"><span>${from ? 'From ' + esc(from) : 'From you'}</span><span class="logo">${mark}</span></div>`
    : `<div class="hi"><span class="logo">${mark}Offgrid</span><span>${t.name}</span></div><svg class="chip" viewBox="0 0 46 34" aria-hidden="true"><rect width="46" height="34" rx="7"/><path d="M0 12h15v10H0M46 12H31v10h15M15 0v34M31 0v34"/></svg><div class="low"><span><small>Gift card for</small>${esc(to || 'Someone you love')}</span><b>${money}</b></div>`}</div>`;
}

/* The branded box. Three printed panes and one clear window with a light behind it. */
let boxNo = 0;
const PANES = (dark, lit) => [[0, 0], [55, 0], [0, 55], [55, 55]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="45" height="45" rx="11.25" fill="${i < 3 ? dark : lit}"/>`).join('');
const boxDefs = g => `<defs><radialGradient id="glow${g}"><stop stop-color="#e9ffb0" stop-opacity=".7"/><stop offset="1" stop-color="#c5f25c" stop-opacity="0"/></radialGradient><linearGradient id="win${g}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f6ffdc"/><stop offset="1" stop-color="#c5f25c"/></linearGradient></defs>`;
/* closed, ready to post */
function carton(label = 'The Offgrid Bundles box, with one lit window on the front') {
  const g = ++boxNo;
  return `<svg class="carton" viewBox="20 20 560 530" role="img" aria-label="${label}">${boxDefs(g)}<ellipse cx="310" cy="498" rx="265" ry="40" fill="#06180f" opacity=".45"/>
<g transform="matrix(.88 .3 0 1 40 130)"><rect width="330" height="300" fill="#1d5540"/><g transform="translate(75 60) scale(1.8)">${PANES('#0f3224', `url(#win${g})`)}</g></g><g transform="matrix(.82 -.36 0 1 330.4 229)"><rect width="270" height="300" fill="#174636"/><image href="brand/logo/horizontal/logo-colour-on-forest.svg" x="36" y="224" width="180" height="38"/></g>
<path d="M40 130 261.4 32.8 551.8 131.8 330.4 229z" fill="#2b664e"/><path d="M150.7 81.400 175 70.700 465.400 169.800 441 180.500z" fill="#c5f25c"/><circle cx="237" cy="374" r="150" fill="url(#glow${g})"/></svg>`;
}
/* open, with the shopper's own items standing in it */
function packed(items, label, W = 1000, H = 560) {
  const g = ++boxNo, rim = H * .6, foot = H * .95, bw = Math.min(W * .74, H * 1.3), x0 = (W - bw) / 2, x1 = x0 + bw, tiny = W < 500, ph = tiny ? (foot - rim) * .7 : Math.min((foot - rim) * .5, bw * .8 / 5.92);
  const all = Object.keys(items).filter(i => items[i] > 0 && CM[i]).map(i => ({ i, h: 40 * (CM[i] / 40) ** .42, r: RATIO[i] })).sort((a, b) => b.h - a.h);
  const wide = l => l.reduce((a, o) => a + o.h * o.r, 0), gap = 8, UP = .62;
  const plan = n => { const rows = Array.from({ length: n }, () => []), T = wide(all); let x = 0; all.forEach(o => { rows[Math.min(n - 1, Math.floor(x / T * n))].push(o); x += o.h * o.r; });
    const R = rows.filter(r => r.length), tall = R.reduce((a, r, m) => Math.max(a, r[0].h + R.slice(m + 1).reduce((s, q) => s + q[0].h * UP, 0)), 1);
    return { R, k: Math.min(rim * .98 / tall, H / 62, ...R.map(r => (bw * .93 - gap * (r.length - 1)) / wide(r))) }; };
  const { R, k } = all.length ? [1, 2, 3].map(plan).reduce((a, b) => b.k > a.k * 1.25 ? b : a) : { R: [], k: 1 };
  const goods = R.map((l, n) => { const base = rim + H * .035 - R.slice(n + 1).reduce((s, q) => s + q[0].h * k * UP, 0), mid = []; l.forEach((o, m) => m % 2 ? mid.push(o) : mid.unshift(o)); let x = (W - wide(l) * k - gap * (l.length - 1)) / 2;
    return mid.map(({ i, h, r }) => { const w = h * r * k, s = `<image href="img/p/${i}.webp" x="${x}" y="${base - h * k}" width="${w}" height="${h * k}" preserveAspectRatio="none"/>`; x += w + gap; return s; }).join(''); }).join('');
  const f = bw * .13, m = bw * .055, lw = ph * 4.6, tw = tiny ? ph : ph * 1.32 + lw;
  return `<svg class="lineup" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">${boxDefs(g)}<ellipse cx="${W / 2}" cy="${foot}" rx="${bw * .56}" ry="${H * .035}" fill="#06180f" opacity=".35"/>
<path d="M${x0 + m} ${rim - H * .075}H${x1 - m}L${x1} ${rim + 2}H${x0}z" fill="#0b2a1f"/>${goods}
<path d="M${x0} ${rim}l${m} ${-H * .075}l${-f} ${H * .02}l${-m} ${H * .1}z" fill="#2b664e"/><path d="M${x1} ${rim}l${-m} ${-H * .075}l${f} ${H * .02}l${m} ${H * .1}z" fill="#2b664e"/>
<path d="M${x0} ${rim}H${x1}L${x1 - 6} ${foot}H${x0 + 6}z" fill="#1d5540"/><path d="M${x0} ${rim}H${x1}v5H${x0}z" fill="#34795d"/>
<g transform="translate(${(W - tw) / 2} ${(rim + foot - ph) / 2})"><g transform="scale(${ph / 100})">${PANES('#0f3224', `url(#win${g})`)}</g><circle cx="${ph * .775}" cy="${ph * .775}" r="${ph * .75}" fill="url(#glow${g})"/>${tiny ? '' : `<image href="brand/logo/wordmark/wordmark-mono-white.svg" x="${ph * 1.32}" y="${ph * .14}" width="${lw}" height="${ph * .8}" preserveAspectRatio="xMidYMid meet"/>`}</g></svg>`;
}
