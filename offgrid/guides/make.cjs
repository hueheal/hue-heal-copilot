/* Makes the offline page and the PDFs from ../guides.js. Run: node guides/make.cjs  (needs playwright) */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const box = {}; vm.createContext(box); vm.runInContext(read('guides.js') + ';this.G = GUIDES; this.page = guidePage; this.body = guideBody; this.tel = callRow', box);
fs.writeFileSync(path.join(__dirname, 'index.html'), box.page(true));
const font = f => `file://${root}/brand/source/${f}.ttf`, logo = read('brand/logo/horizontal/logo-colour-on-forest.svg');
const css = `@font-face{font-family:D;src:url(${font('RedHatDisplay')});font-weight:300 900}@font-face{font-family:T;src:url(${font('RedHatText')});font-weight:300 700}
@page{size:A5;margin:11mm 12mm 13mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact}body{margin:0;font:10pt/1.45 T;color:#12241c}h1,h2{font-family:D;font-weight:500;letter-spacing:-.02em;margin:0;line-height:1.1}
.g{break-before:page}.g:first-child{break-before:auto}.g>header{background:#123c2c;color:#fff;border-radius:7mm;padding:6mm;margin-bottom:5.5mm}.g>header svg{height:6mm;width:auto;display:block;margin-bottom:7mm}h1{font-size:24pt}.g>header p{color:#cfe0d7;margin:2mm 0 0}
section{margin-bottom:4.6mm}section:has(dl),.warn,li{break-inside:avoid}h2{font-size:14pt;margin-bottom:2mm;break-after:avoid}p{margin:0;orphans:3;widows:3}ul,ol,dl{list-style:none;margin:0;padding:0}li{position:relative;padding-left:6.5mm;margin-bottom:1mm}section ol{counter-reset:n}section ol li{counter-increment:n}section ol li::before{content:counter(n);position:absolute;left:0;font-weight:700;color:#1d6b47}section ul li::before{content:"";position:absolute;left:0;top:1.9mm;width:2mm;height:2mm;border-radius:.6mm;background:#1d6b47}
dl div{display:flex;justify-content:space-between;gap:5mm;padding:1.6mm 0;border-bottom:.25mm solid #cfdcd5}dd{margin:0;font-weight:600;text-align:right}.warn{background:#d9ecf3;border-radius:4mm;padding:3.5mm 4.5mm;font-weight:500}.from{font-size:8.5pt;color:#53665d}a{color:inherit}
.tel{display:grid;grid-template-columns:1fr 1fr;gap:2.5mm;margin-bottom:5mm}.tel li{padding:0;margin:0}.tel a{display:block;height:100%;background:#eaf2ee;border-radius:4mm;padding:3mm 4mm;text-decoration:none;font-size:9.5pt;line-height:1.35}.tel b{display:block;font:600 15pt/1.2 D}.tel li:first-child a{background:#c5f25c}`;
const one = g => `<article class="g"><header>${logo}<h1>${g.name}</h1><p>${g.line}</p></header>${g.urgent ? box.tel : ''}${box.body(g)}</article>`;
const cover = `<article class="g"><header style="padding-bottom:9mm">${logo}<h1 style="font-size:34pt;margin-top:12mm">Guides you can use in the dark</h1><p>Save this file on your phone. Print a copy for the drawer.</p></header>${box.tel}<section><h2>Inside</h2><ul>${box.G.map(g => `<li>${g.name}</li>`).join('')}</ul></section></article>`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage(), tmp = path.join(__dirname, '.tmp.html');
  const make = async (name, title, html) => { fs.writeFileSync(tmp, `<!DOCTYPE html><html lang="en-GB"><meta charset="utf-8"><title>${title}</title><style>${css}</style>${html}</html>`); await p.goto('file://' + tmp); await p.evaluate(() => document.fonts.ready);
    await p.pdf({ path: path.join(__dirname, name + '.pdf'), preferCSSPageSize: true, printBackground: true, tagged: true, outline: true, displayHeaderFooter: true, headerTemplate: '<i></i>', footerTemplate: `<div style="width:100%;padding:0 12mm;font:7pt sans-serif;color:#53665d;display:flex;justify-content:space-between"><span>Offgrid Bundles. ${title}</span><span class="pageNumber"></span></div>` }); };
  for (const g of box.G) await make(g.id, g.name, one(g));
  await make('all-guides', 'All guides', cover + box.G.map(one).join(''));
  fs.unlinkSync(tmp); await b.close();
  /* a new version number whenever a file changes, so phones fetch the update */
  const files = ['index.html', 'styles.css', 'catalogue.js', 'info.js', 'guides.js', 'art.js', 'app.js', 'guides/index.html'], v = crypto.createHash('sha1').update(files.map(read).join('')).digest('hex').slice(0, 8);
  fs.writeFileSync(path.join(root, 'sw.js'), read('sw.js').replace(/const V = '.*?'/, `const V = 'offgrid-${v}'`));
})();
