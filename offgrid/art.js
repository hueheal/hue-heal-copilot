/* Brand mark, icons, product photos and group shots. Photos live in img/p (products) and img/l (homes). */
/* Four window panes in a power cut: three dark, the last one lit. Colours come from --pane and --lit, so it works on any ground. */
const mark = '<svg class="mark" viewBox="0 0 100 100" aria-hidden="true"><g fill="var(--pane)"><rect width="45" height="45" rx="11.25"/><rect x="55" width="45" height="45" rx="11.25"/><rect y="55" width="45" height="45" rx="11.25"/></g><rect x="55" y="55" width="45" height="45" rx="11.25" fill="var(--lit)"/></svg>';
const ICONS = { home: 'M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z', grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z', plus: 'M12 5v14M5 12h14', gift: 'M4 10h16v10H4zM3 6h18v4H3zM12 6v14M12 6C9 6 7 5 8 3s4 0 4 3c0-3 3-5 4-3s-1 3-4 3', bag: 'M5 8h14l1 12H4zM9 8a3 3 0 0 1 6 0', arrow: 'M5 12h14M13 6l6 6-6 6', back: 'M19 12H5M11 6l-6 6 6 6', bolt: 'M13 3L5 14h6l-1 7 8-11h-6z', flip: 'M4 9a8 8 0 0 1 15-1M20 4v5h-5M20 15a8 8 0 0 1-15 1M4 20v-5h5', book: 'M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z' };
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
