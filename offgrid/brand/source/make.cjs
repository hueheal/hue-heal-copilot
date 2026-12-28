/* Makes the print, social and pattern files. Run: node make.cjs  (needs playwright; run ../make_logos.py first) */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const here = __dirname, url = f => 'file://' + path.join(here, f);
/* A street of windows: mostly dark, a few lit. Fixed seed, so it comes out the same each time. */
let s = 11; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
let cells = ''; for (let y = 0; y < 5; y++) for (let x = 0; x < 15; x++) { const lit = [[2, 3], [6, 1], [9, 3], [12, 2]].some(([a, b]) => a === x && b === y); cells += `<rect x="${x * 100 + 5}" y="${y * 100 + 5}" width="90" height="90" rx="22" fill="${lit ? '#c5f25c' : ['#1a4d3a', '#1f5743', '#174636'][Math.floor(rnd() * 3)]}"/>`; }
fs.writeFileSync(path.join(here, 'pattern.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1500 500"><rect width="1500" height="500" fill="#123c2c"/>${cells}</svg>`);
fs.copyFileSync(path.join(here, 'pattern.svg'), path.join(here, '../print/pattern.svg'));
/* Packing tape: one 300mm repeat, 50mm wide */
const inner = f => fs.readFileSync(path.join(here, '../logo', f), 'utf8').replace(/^<svg[^>]*viewBox="0 0 ([\d.]+) ([\d.]+)"[^>]*>(<title>.*?<\/title>)?/, '').replace('</svg>', '');
fs.writeFileSync(path.join(here, '../print/tape-repeat.svg'), `<svg xmlns="http://www.w3.org/2000/svg" width="300mm" height="50mm" viewBox="0 0 300 50"><rect width="300" height="50" fill="#123c2c"/><g transform="translate(18 14.5) scale(.19)">${inner('horizontal/logo-colour-on-forest.svg')}</g><g transform="translate(236 14.5) scale(.21)">${inner('symbol/symbol-colour-on-forest.svg')}</g></svg>`);
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 900 } }); p.setDefaultTimeout(8000); p.on('pageerror', e => console.log('ERROR', e.message));
  await p.goto(url('../../index.html') + '#bundles'); await p.waitForSelector('.card .facts');
  const data = await p.evaluate(() => [...document.querySelectorAll('.card:not(.own)')].map(c => { const id = c.getAttribute('href').slice(1), b = BUNDLES.find(b => b.id === id), f = c.querySelector('.facts span'); return { name: b.name, line: b.line, hours: f.querySelector('b').textContent, what: f.lastChild.textContent, items: Object.entries(b.items).map(([i, n]) => [n, PRODUCTS[i].name]) }; }));
  await p.addInitScript(d => { window.BUNDLE_DATA = d; }, data);
  const open = async n => { await p.goto(url('collateral.html') + '?n=' + n); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150); };
  for (const [n, w, h] of [['open-first-card', 111, 154], ['box-labels', 156, 106], ['seal-sticker', 66, 66], ['business-card', 91, 61], ['letterhead', 210, 297]]) {
    await open(n); await p.pdf({ path: path.join(here, `../print/${n}.pdf`), width: w + 'mm', height: h + 'mm', printBackground: true, pageRanges: '' });
    const all = await p.$$('.p'); for (let i = 0; i < Math.min(2, all.length); i++) await all[i].screenshot({ path: path.join(here, `preview-${n}-${i + 1}.png`) }); }
  const g = await b.newPage({ viewport: { width: 920, height: 580 } }); await g.goto(url('../../index.html') + '#gift-cards'); await g.waitForSelector('#gc .gcard');
  const card = await g.evaluate(() => { const css = [...document.styleSheets].filter(s => s.href?.endsWith('styles.css')).map(s => { try { return [...s.cssRules].map(r => r.cssText).join(''); } catch { return ''; } }).join(''); return { css, html: giftCard(60, { to: 'Priya and Sam' }) }; }); await g.close();
  const css = fs.readFileSync(path.join(here, '../../styles.css'), 'utf8').split('\n').filter(l => /^(\.gcard|\.hi|\.low|\.logo)/.test(l)).join('\n');
  for (const n of ['post-hours', 'post-home', 'post-gift', 'story', 'link-preview', 'cover']) {
    await p.setViewportSize({ width: 1600, height: 1950 }); await open(n);
    if (n === 'post-gift') { await p.addStyleTag({ content: css + '.gcard{border-radius:44px!important}.gcard .logo,.gcard{font-family:D!important}' }); await p.evaluate(h => { document.querySelector('#g').innerHTML = h; }, card.html); }
    await p.waitForTimeout(150); await (await p.$('.p')).screenshot({ path: path.join(here, `../social/${n}.png`) }); }
  await b.close();
})();
