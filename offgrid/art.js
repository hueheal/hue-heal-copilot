/* Illustrations. Every product is drawn in its own w × h box and reused at any size. */
const G = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' + Object.entries({
  shell: ['#fffdf8', '#d8d1c3'], ink: ['#4b545b', '#1d2226'], red: ['#f4603c', '#c33613'], steel: ['#eef2f4', '#8f9ba4'], blue: ['#4b8fc4', '#235a87'], glow: ['#fff3c4', '#ffca58'], wool: ['#c9d6dc', '#8ea4b0'], grass: ['#7fae8c', '#4d7d5d'], sand: ['#efd9b4', '#c9a877']
}).map(([k, [a, b]]) => `<linearGradient id="g-${k}"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join('') + '</defs></svg>';
const u = k => `url(#g-${k})`;
const r = (x, y, w, h, rx, f, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${e}/>`;
const p = (d, f, e = '') => `<path d="${d}" fill="${f}" ${e}/>`;
const c = (x, y, q, f, e = '') => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${e}/>`;
const ln = (d, s, w = 3) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
/* the brand mark: a window that is also a parcel, with one light on */
const mark = (x, y, s, f = '#1d2226', l = '#fff') => `<g transform="translate(${x} ${y}) scale(${s / 32})">${r(0, 0, 32, 32, 8, f)}${r(17.5, 17.5, 9, 9, 2, '#ffca58')}${r(5.5, 5.5, 9, 9, 2, l)}${r(17.5, 5.5, 9, 9, 2, l)}${r(5.5, 17.5, 9, 9, 2, l)}</g>`;
const socket = (x, y) => r(x, y, 22, 22, 4, '#f4f1ea') + r(x + 9.5, y + 4, 3, 6, 1, '#333') + r(x + 4, y + 13, 5, 3, 1, '#333') + r(x + 13, y + 13, 5, 3, 1, '#333');
const powerBox = (w, h, n) => ln(`M${w * .2} 16Q${w * .2} 5 ${w * .27} 5H${w * .73}Q${w * .8} 5 ${w * .8} 16`, '#1d2226', 8) + r(0, 14, w, h - 18, 14, u('shell')) + r(10, h - 6, 18, 6, 2, '#1d2226') + r(w - 28, h - 6, 18, 6, 2, '#1d2226') + r(10, 26, w - 20, h * .42, 8, u('ink')) + r(w / 2 - 24, 33, 48, h * .42 - 14, 4, '#10181c') + [0, 1, 2, 3].map(i => r(w / 2 - 18 + i * 9.5, 40, 6.5, h * .42 - 28, 1.5, '#ffca58')).join('') + Array.from({ length: n }, (_, i) => socket(12 + i * 27, h * .42 + 36)).join('') + mark(w - 34, h * .42 + 36, 20) + r(0, h - 17, w, 6, 0, '#e8401c');
const ART = {
  box1: [140, 116, powerBox(140, 116, 2)],
  box2: [196, 142, powerBox(196, 142, 4)],
  box3: [262, 196, ln('M60 20V6H202V20', '#1d2226', 7) + powerBox(262, 178, 6).replace(/^/, '') + c(36, 180, 16, '#1d2226') + c(36, 180, 6, '#8f9ba4') + c(226, 180, 16, '#1d2226') + c(226, 180, 6, '#8f9ba4')],
  gen: [210, 160, ln('M50 26Q56 8 74 8H140Q158 8 164 26', '#1d2226', 10) + p('M8 150V62Q8 28 44 26H162Q202 28 202 66V150Z', u('red')) + p('M8 112H202V150H8Z', '#1d2226') + r(20, 48, 64, 52, 8, '#1d2226') + [0, 1, 2, 3, 4].map(i => r(27, 55 + i * 9, 50, 4, 2, '#59636b')).join('') + r(98, 48, 92, 52, 8, u('shell')) + socket(106, 56) + socket(133, 56) + mark(162, 57, 20) + c(116, 90, 4, '#e8401c') + r(20, 150, 34, 10, 3, '#1d2226') + r(156, 150, 34, 10, 3, '#1d2226')],
  solar: [230, 150, ln('M40 148L70 40M190 148L160 40', '#1d2226', 5) + p('M30 6H200L228 126H2Z', '#1d2226') + p('M37 13H112L111 119H12Z', '#24507a') + p('M118 13H193L218 119H117Z', '#1c4368') + ln('M62 13L45 119M87 13L78 119M143 13L152 119M168 13L185 119M31 40H112M25 66H112M18 93H112M118 40H200M118 66H206M118 93H212', '#6fa3cd', 1.5) + p('M37 13H75L40 119H12Z', '#fff', 'opacity=".12"')],
  ups: [56, 62, r(0, 6, 56, 56, 12, u('shell')) + c(28, 30, 9, 'none', 'stroke="#e8401c" stroke-width="3"') + ln('M28 18V28', '#e8401c') + r(20, 48, 16, 4, 2, '#7fae8c')],
  bank: [42, 80, r(0, 2, 42, 78, 9, u('red')) + ln('M10 2V-6Q10 -14 21 -14Q32 -14 32 -6V2', '#1d2226', 4) + mark(12, 14, 18) + [0, 1, 2, 3].map(i => c(11 + i * 7, 68, 2, '#fff')).join('')],
  lantern: [70, 104, ln('M16 26Q16 4 35 4Q54 4 54 26', '#1d2226', 5) + r(8, 22, 54, 12, 6, u('ink')) + p('M10 34H60Q70 58 60 82H10Q0 58 10 34Z', u('glow')) + p('M18 40Q12 58 18 76', 'none', 'stroke="#fff" stroke-width="5" stroke-linecap="round"') + r(6, 80, 58, 24, 8, u('shell')) + r(6, 95, 58, 4, 0, '#e8401c')],
  torch: [112, 36, p('M0 4Q0 0 6 0H26L42 8H104Q112 8 112 18Q112 28 104 28H42L26 36H6Q0 36 0 32Z', u('ink')) + p('M0 4Q-6 18 0 32Z', '#ffca58') + r(52, 8, 6, 20, 0, '#e8401c') + [0, 1, 2, 3, 4].map(i => r(66 + i * 7, 11, 3, 14, 1, '#6d7880')).join('')],
  head: [84, 62, ln('M12 44Q-2 8 42 6Q86 8 72 44', '#e8401c', 10) + ln('M18 40Q8 16 42 14Q76 16 66 40', '#a82f10', 3) + r(20, 30, 44, 32, 10, u('ink')) + c(42, 46, 11, '#ffca58') + c(42, 46, 6, '#fff3c4')],
  candles: [112, 86, [[0, 34, 30], [36, 6, 36], [78, 24, 32]].map(([x, y, w]) => p(`M${x + w / 2} ${y - 6}q6 8 0 13q-6 -5 0 -13Z`, '#ffb52e') + r(x, y + 8, w, 78 - y, 4, u('shell')) + `<ellipse cx="${x + w / 2}" cy="${y + 11}" rx="${w / 2 - 3}" ry="4" fill="#ffe3a0"/>`).join('')],
  throw: [140, 66, r(0, 34, 140, 32, 14, u('red')) + r(4, 4, 132, 34, 15, u('red')) + ln('M12 21H128M12 51H128', '#fff', 2) + ln('M96 40Q118 60 126 44', '#1d2226', 3) + r(114, 30, 20, 26, 6, u('ink')) + c(124, 39, 3, '#ffca58')],
  blanket: [140, 72, r(0, 48, 140, 24, 11, u('wool')) + r(2, 25, 136, 25, 11, u('wool')) + r(0, 2, 140, 25, 11, u('wool')) + [16, 26, 108, 118].map(x => r(x, 2, 5, 70, 0, '#e8401c', 'opacity=".75"')).join('') + r(0, 27, 140, 2, 0, '#6e8694') + r(0, 49, 140, 2, 0, '#6e8694')],
  hwb: [78, 124, r(29, 0, 20, 14, 4, '#1d2226') + p('M26 12H52V26Q78 28 78 48V104Q78 124 58 124H20Q0 124 0 104V48Q0 28 26 26Z', u('red')) + [44, 62, 80, 98].map(y => ln(`M8 ${y}l10 8l10 -8l10 8l10 -8l10 8l10 -8`, '#ffd9c9', 3)).join('')],
  flask: [54, 138, r(8, 0, 38, 32, 7, u('steel')) + r(4, 32, 46, 8, 2, '#1d2226') + r(0, 38, 54, 100, 9, u('grass')) + ln('M50 52Q66 52 66 70V96Q66 112 50 112', '#1d2226', 6) + mark(16, 66, 22) + r(0, 122, 54, 5, 0, '#e8401c')],
  meals: [100, 82, [[34, 0, 'sand'], [0, 8, 'red'], [58, 12, 'grass']].map(([x, y, g]) => p(`M${x} ${y}H${x + 42}L${x + 40} 82H${x + 2}Z`, u(g)) + r(x + 2, y + 5, 38, 2, 0, '#fff', 'opacity=".6"') + c(x + 21, y + 36, 11, '#fffdf8') + ln(`M${x + 15} ${y + 38}q6 5 12 0`, '#1d2226', 2.5)).join('')],
  stove: [130, 62, r(0, 26, 130, 30, 8, u('blue')) + r(8, 54, 18, 8, 2, '#1d2226') + r(104, 54, 18, 8, 2, '#1d2226') + ln('M22 24V14H92V24M40 14V24M74 14V24', '#1d2226', 4) + [34, 48, 62, 76].map(x => p(`M${x} 14q5 -8 0 -14q-6 6 0 14Z`, '#5fb4ea')).join('') + c(112, 40, 8, '#f4f1ea') + r(111, 33, 2.5, 7, 1, '#1d2226')],
  can: [104, 124, r(66, 0, 22, 14, 4, '#e8401c') + p('M12 24Q12 12 26 12H92Q104 12 104 26V110Q104 124 90 124H14Q0 124 0 110V44Q0 36 12 24Z', u('blue')) + p('M24 26H56V38H20Z', '#d5e8f4') + ln('M16 56L88 112M88 56L16 112', '#8fc0e0', 5) + r(34, 70, 36, 26, 5, '#fffdf8') + p('M52 74q9 11 0 17q-9 -6 0 -17Z', '#2d6ea3')],
  filter: [36, 104, r(8, 0, 20, 14, 4, '#1d2226') + r(3, 12, 30, 12, 4, u('red')) + r(0, 22, 36, 82, 9, '#bfe0f2') + r(0, 52, 36, 52, 9, '#6cb2dc') + r(12, 24, 12, 38, 3, u('ink')) + r(4, 28, 4, 66, 2, '#fff', 'opacity=".6"')],
  thermo: [44, 48, r(0, 0, 44, 48, 9, u('shell')) + p('M8 30A14 14 0 0 1 36 30Z', '#8fc0e0') + p('M22 30L31 19A14 14 0 0 1 36 30Z', '#e8401c') + ln('M22 30L16 20', '#1d2226') + r(10, 37, 24, 4, 2, '#b9b2a4')],
  co: [92, 58, r(0, 0, 92, 58, 12, u('shell')) + r(12, 12, 40, 22, 4, '#1d2226') + `<text x="32" y="29" font-family="monospace" font-size="17" font-weight="700" text-anchor="middle" fill="#ffca58">0</text>` + c(72, 23, 10, '#e8401c') + [0, 1, 2, 3, 4].map(i => r(14 + i * 9, 42, 5, 6, 2, '#b9b2a4')).join('')],
  aid: [106, 76, ln('M36 12V4H70V12', '#1d2226', 6) + r(0, 10, 106, 66, 12, u('grass')) + r(0, 40, 106, 3, 0, '#2f5a3f') + c(53, 42, 20, '#fffdf8') + r(49, 30, 8, 24, 1, '#4d7d5d') + r(41, 38, 24, 8, 1, '#4d7d5d')],
  fire: [62, 92, r(0, 0, 62, 78, 7, u('red')) + r(8, 9, 46, 26, 3, '#fffdf8') + p('M31 12q11 11 0 20q-11 -9 0 -20Z', '#e8401c') + r(10, 44, 42, 4, 2, '#fff') + r(10, 53, 30, 4, 2, '#fff') + r(14, 76, 9, 16, 2, '#1d2226') + r(39, 76, 9, 16, 2, '#1d2226')],
  radio: [124, 84, ln('M108 18L122 -26', '#8f9ba4', 3) + ln('M26 16Q26 4 40 4H84Q98 4 98 16', '#1d2226', 6) + r(0, 14, 124, 70, 13, u('red')) + r(18, 9, 60, 7, 2, '#24507a') + c(38, 50, 24, u('ink')) + [0, 1, 2, 3].map(i => r(22, 37 + i * 8, 32, 3, 1.5, '#7b868e')).join('') + r(72, 28, 42, 18, 4, '#ffe9b0') + ln('M80 32V41M88 32V41M96 32V41M104 32V41', '#1d2226', 1.5) + c(82, 63, 8, '#f4f1ea') + c(104, 63, 8, '#f4f1ea')],
  frio: [84, 58, r(0, 4, 84, 54, 9, u('blue')) + p('M0 14Q0 4 10 4H74Q84 4 84 14V24Q42 40 0 24Z', '#1c4a70') + ln('M42 34V52M34 38L50 48M50 38L34 48', '#fff', 3)],
  warmer: [46, 98, p('M17 0h12l2 14h-16Z', '#efd0a0') + r(9, 12, 28, 12, 4, '#fffdf8') + r(11, 22, 24, 30, 3, '#fff8ea') + r(0, 40, 46, 58, 10, u('sand')) + ln('M14 60q5 5 0 10q-5 5 0 10M23 60q5 5 0 10q-5 5 0 10M32 60q5 5 0 10q-5 5 0 10', '#e8401c', 2.5)],
  games: [92, 66, p('M52 6L84 14L72 62L40 54Z', '#fffdf8', 'stroke="#c8c0b0"') + `<text x="62" y="42" font-size="26" text-anchor="middle" fill="#e8401c">♥</text>` + p('M0 18Q22 60 60 50L56 66Q6 66 0 18Z', '#ffca58') + r(14, 30, 24, 24, 4, u('sand')) + `<text x="26" y="49" font-family="Figtree,sans-serif" font-size="18" font-weight="800" text-anchor="middle" fill="#1d2226">O</text>`]
};
const pic = id => { const [w, h, d] = ART[id], s = Math.max(w, h) + 24; return `<svg class="pic" viewBox="${(w - s) / 2} ${h - s + 12} ${s} ${s}" aria-hidden="true"><ellipse cx="${w / 2}" cy="${h}" rx="${w * .52}" ry="5" fill="#000" opacity=".16"/>${d}</svg>`; };

/* A group photo of a kit: big things at the back, small things in front. */
function scene(items, [wall, floor], label = '', wide) {
  const W = wide ? 1200 : 640, D = wide ? 40 : 0;
  const ids = Object.keys(items).filter(i => items[i] > 0 && ART[i]);
  const big = ids.filter(i => ART[i][1] >= 98 && ART[i][0] >= 78 || ['solar', 'flask'].includes(i)).sort((a, b) => ART[b][0] - ART[a][0]).slice(0, 4);
  if (big.length > 2) big.splice(1, 0, big.pop());
  const small = ids.filter(i => !big.includes(i)).slice(0, wide ? 11 : big.length ? 7 : 6);
  const row = (list, base, max, room, tall) => {
    if (!list.length) return '';
    const gap = 14, sum = list.reduce((a, i) => a + ART[i][0], 0), hi = Math.max(...list.map(i => ART[i][1]));
    const k = Math.min(max, (room - gap * (list.length - 1)) / sum, tall / hi); let x = (W - sum * k - gap * (list.length - 1)) / 2;
    return list.map(i => { const [w, h, d] = ART[i], s = `<g transform="translate(${x.toFixed(1)} ${(base - h * k).toFixed(1)}) scale(${k.toFixed(3)})"><path d="M4 ${h - 5}H${w - 2}L${w + 22} ${h + 5}H18Z" fill="#000" opacity=".17"/>${d}</g>`; x += w * k + gap; return s; }).join('');
  };
  return `<svg class="scene${wide ? ' wide' : ''}" viewBox="0 0 ${W} ${480 - D}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}">${r(0, 0, W, 480, 0, wall)}<path d="M${W * .52} 0H${W * .95}L${W * .73} ${336 - D}H${W * .19}Z" fill="#fff" opacity=".13"/>${r(0, 336 - D, W, 160, 0, floor)}${row(big, (small.length ? 366 : 410) - D, 2, W - 80, 268 - D)}${row(small, 446 - D, big.length ? 1.25 : 2, W - 50, big.length ? 112 : 220)}</svg>`;
}

/* The house in the hero. s = {hour, light, wifi, fridge, lamp, tv, phone} */
const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
function house(s) {
  const t = (18 + s.hour) % 24, day = Math.max(0, Math.min(1, t < 12 ? (t - 5.5) / 2.5 : (20 - t) / 3));
  const sky = mix('#15334f', '#a8d8f0', day), low = mix('#3c6384', day < .95 && day > .05 ? '#ffc3a1' : '#e3f3fa', day), far = mix('#1b3c56', '#7fb09a', day), near = mix('#12293c', '#5d9477', day);
  const room = on => on ? '#ffe3a1' : mix('#22394e', '#b9cbd3', day), sx = 120 + ((t + 24 - 6) % 12) / 12 * 960, sy = 150 - Math.sin(((t + 24 - 6) % 12) / 12 * Math.PI) * 95;
  const night = t >= 18 || t < 6, dim = on => on ? 1 : .55, cone = (x, y) => c(x, y, 58, '#fff6d6', 'opacity=".55"');
  const small = (x, y, w, h) => r(x, y, w, h, 0, near) + p(`M${x - 12} ${y}L${x + w / 2} ${y - 56}L${x + w + 12} ${y}Z`, mix('#0d1f2e', '#416d58', day)) + [0, 1].map(i => r(x + w * .2 + i * w * .36, y + 26, w * .22, 30, 2, mix('#1a3449', '#a7c9d6', day))).join('');
  return `<svg viewBox="-500 0 2200 470" preserveAspectRatio="xMidYMax slice" role="img" aria-label="A house cut open to show its rooms, ${s.hour} hours into a power cut">
  <defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset="1" stop-color="${low}"/></linearGradient><clipPath id="rooms"><rect x="368" y="194" width="226" height="94"/><rect x="368" y="300" width="180" height="100"/><rect x="560" y="300" width="272" height="100"/></clipPath></defs>${r(-500, 0, 2200, 470, 0, 'url(#sky)')}
  <g opacity="${1 - day}">${[[60, 60], [170, 130], [250, 40], [330, 96], [440, 30], [700, 34], [790, 80], [905, 44], [980, 130], [1090, 66], [1150, 150], [560, 60], [-60, 50], [-180, 120], [-300, 60], [-420, 110], [1290, 60], [1400, 130], [1520, 50], [1630, 110]].map(([x, y], i) => c(x, y, i % 3 ? 1.6 : 2.6, '#fff')).join('')}</g>
  ${night ? p(`M${sx} ${sy - 24}A24 24 0 1 0 ${sx + 24} ${sy + 6}A20 20 0 0 1 ${sx} ${sy - 24}Z`, '#f6f1dc') : c(sx, sy, 32, '#ffe08a')}
  ${p('M-500 310Q-250 230 0 320Q150 240 320 300T660 290T980 280T1200 310Q1450 230 1700 300V470H-500Z', far)}
  ${small(-430, 304, 130, 106)}${small(-250, 322, 100, 88)}${small(-105, 296, 116, 114)}${small(1235, 316, 104, 94)}${small(1385, 298, 126, 112)}${small(1560, 312, 110, 98)}${small(60, 300, 120, 110)}${small(212, 318, 104, 92)}${small(900, 306, 116, 104)}${small(1050, 292, 124, 118)}
  ${p('M-500 400H1700V470H-500Z', mix('#0d1f2e', '#47785e', day))}
  ${p('M334 190L600 58L866 190Z', '#c8432a')}${p('M600 58L866 190H640Z', '#a33220')}${r(740, 84, 40, 70, 3, '#a33220')}
  ${r(356, 184, 488, 222, 4, '#fffaf0')}
  ${r(368, 194, 226, 94, 2, room(s.light))}${r(606, 194, 226, 94, 2, room(s.wifi))}${r(368, 300, 180, 100, 2, room(s.light || s.fridge))}${r(560, 300, 272, 100, 2, room(s.lamp || s.light))}
  <g clip-path="url(#rooms)">${s.light ? cone(560, 256) + cone(450, 344) : ''}${s.lamp ? cone(800, 336) : ''}</g>
  <g opacity="${dim(s.light)}">${r(384, 250, 130, 38, 6, '#4b8fc4')}${r(384, 232, 8, 56, 3, '#8c5b39')}${r(394, 240, 34, 14, 6, '#fff')}${r(536, 268, 46, 20, 3, '#8c5b39')}<g transform="translate(548 242) scale(.25)">${s.light ? ART.lantern[2] : ART.lantern[2].replace('url(#g-glow)', '#8f9ba4')}</g></g>
  <g opacity="${dim(s.wifi)}">${r(640, 256, 110, 6, 2, '#8c5b39')}${r(648, 262, 5, 26, 0, '#8c5b39')}${r(738, 262, 5, 26, 0, '#8c5b39')}${r(672, 228, 44, 28, 3, '#1d2226')}${r(676, 232, 36, 20, 1, s.wifi ? '#bfe6ff' : '#46525b')}${r(780, 244, 34, 10, 3, '#1d2226')}${r(774, 254, 46, 34, 2, '#c9a877')}${s.wifi ? ln('M789 236q8 -8 16 0M783 229q14 -14 28 0', '#e8401c', 3) : ''}</g>
  <g opacity="${dim(s.light || s.fridge)}">${r(382, 318, 46, 82, 5, '#eef2f4')}${r(382, 346, 46, 2, 0, '#8f9ba4')}${r(420, 324, 3, 16, 1, '#8f9ba4')}${r(420, 354, 3, 20, 1, '#8f9ba4')}${c(392, 332, 4, s.fridge ? '#3fae6a' : '#e8401c')}${r(438, 362, 100, 38, 2, '#7fae8c')}${r(434, 356, 108, 7, 2, '#fffaf0')}<g transform="translate(510 324) scale(.24)">${ART.flask[2]}</g>${s.light ? `<g transform="translate(444 332) scale(.23)">${ART.lantern[2]}</g>` : ''}</g>
  <g opacity="${dim(s.lamp || s.light)}">${r(572, 322, 74, 42, 3, '#1d2226')}${r(576, 326, 66, 34, 1, s.tv ? '#8fd0f0' : '#39444c')}${s.tv ? p('M576 360L600 340L618 352L630 344L642 356V360Z', '#5d9477') : ''}${r(566, 376, 86, 24, 2, '#8c5b39')}${r(664, 352, 104, 34, 9, '#e8401c')}${r(658, 366, 116, 26, 8, '#c33613')}${r(666, 392, 8, 8, 0, '#1d2226')}${r(758, 392, 8, 8, 0, '#1d2226')}
  ${c(704, 344, 9, '#7a4a2e')}${p('M692 372V362Q692 353 704 353Q716 353 716 362V372Z', '#ffca58')}${c(736, 346, 8, '#e9b48f')}${p('M725 372V363Q725 355 736 355Q747 355 747 363V372Z', '#4b8fc4')}
  ${r(799, 340, 4, 58, 0, '#1d2226')}${r(788, 396, 26, 4, 2, '#1d2226')}${p('M788 340L794 320H808L814 340Z', s.lamp ? '#ffca58' : '#8f9ba4')}</g>
  ${s.box ? `<g transform="translate(616 ${400 - ART[s.box][1] * .27}) scale(.27)">${ART[s.box][2]}</g>` : ''}
  ${r(356, 400, 488, 8, 0, '#c9a877')}</svg>`;
}
