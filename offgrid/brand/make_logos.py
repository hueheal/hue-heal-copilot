"""Draws every Offgrid logo file from one definition.
Run: python3 make_logos.py <RedHatDisplay variable .ttf>   (needs fonttools, uharfbuzz, cairosvg, pillow)
The idea: four window panes in a power cut. Three are dark. The last one is lit."""
import sys, os, io
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
import uharfbuzz as hb, cairosvg
from PIL import Image

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'logo')
FOREST, LEAF, UNLIT = '#123c2c', '#c5f25c', '#2b664e'
f = instancer.instantiateVariableFont(TTFont(sys.argv[1]), {'wght': 700})
buf = io.BytesIO(); f.save(buf); face = hb.Face(buf.getvalue()); hf = hb.Font(face)
GS, ORDER, X, CAP = f.getGlyphSet(), f.getGlyphOrder(), f['OS/2'].sxHeight, f['OS/2'].sCapHeight

def words(text, size, x0, base, ink, dot, track=-22):
    """Text as outlines, with the dot of the i redrawn as a small pane. Returns svg and right edge."""
    b = hb.Buffer(); b.add_str(text.replace('i', 'ı')); b.guess_segment_properties(); hb.shape(hf, b, {'liga': False})
    k, x, paths, dots = size / 1000, 0, [], ''
    for g, p in zip(b.glyph_infos, b.glyph_positions):
        n = ORDER[g.codepoint]; pen = SVGPathPen(GS, lambda v: f'{v:.2f}'.rstrip('0').rstrip('.'))
        GS[n].draw(TransformPen(pen, (k, 0, 0, -k, x0 + (x + p.x_offset) * k, base))); paths.append(pen.getCommands())
        if n == 'dotlessi':
            s = 172; cx = x + GS[n].width / 2
            dots += f'<rect x="{x0 + (cx - s / 2) * k:.2f}" y="{base - (X + 62 + s) * k:.2f}" width="{s * k:.2f}" height="{s * k:.2f}" rx="{s * .25 * k:.2f}" fill="{dot}"/>'
        x += p.x_advance + track
    return f'<path fill="{ink}" d="{"".join(paths)}"/>{dots}', x0 + (x - track) * k

def symbol(x, y, s, dark, lit, small=False):
    """dark: fill for the three dark panes, or 'outline:<colour>'. lit: fill, or 'outline:<colour>'."""
    g = s * (.13 if small else .1); p = (s - g) / 2; r = p * .25; w = p * (.2 if small else .135); out = ''
    for i, (cx, cy) in enumerate([(0, 0), (1, 0), (0, 1), (1, 1)]):
        c = lit if i == 3 else dark; X0, Y0 = x + cx * (p + g), y + cy * (p + g)
        out += (f'<rect x="{X0 + w / 2:.2f}" y="{Y0 + w / 2:.2f}" width="{p - w:.2f}" height="{p - w:.2f}" rx="{r - w / 2:.2f}" fill="none" stroke="{c[8:]}" stroke-width="{w:.2f}"/>' if c.startswith('outline:')
                else f'<rect x="{X0:.2f}" y="{Y0:.2f}" width="{p:.2f}" height="{p:.2f}" rx="{r:.2f}" fill="{c}"/>')
    return out

# name: (dark panes, lit pane, words, ground it is made for)
WAYS = {
    'colour': (FOREST, LEAF, FOREST, '#ffffff'),            # on white or mist
    'colour-on-forest': (UNLIT, LEAF, '#ffffff', FOREST),   # on forest
    'white-light': (FOREST, '#ffffff', FOREST, '#c5f25c'),  # on leaf, sky or a photo
    'mono-black': ('#000000', 'outline:#000000', '#000000', '#ffffff'),
    'mono-white': ('outline:#ffffff', '#ffffff', '#ffffff', '#000000'),
}
def svg(w, h, body, title): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.2f} {h:.2f}" role="img"><title>{title}</title>{body}</svg>\n'
def save(folder, name, s, widths):
    d = os.path.join(OUT, folder); os.makedirs(d, exist_ok=True); open(os.path.join(d, name + '.svg'), 'w').write(s)
    for w in widths: cairosvg.svg2png(s.encode(), write_to=os.path.join(d, f'{name}-{w}.png' if len(widths) > 1 else f'{name}.png'), output_width=w)

if __name__ == '__main__':
    for way, (dark, lit, ink, _) in WAYS.items():
        save('symbol', f'symbol-{way}', svg(100, 100, symbol(0, 0, 100, dark, lit), 'Offgrid Bundles'), [1024])
        # wordmark alone: the dot of the i is the lit pane
        dot = ink if way.startswith('mono') else lit
        t, r = words('Offgrid Bundles', 100, 0, 76, ink, dot); save('wordmark', f'wordmark-{way}', svg(r, 100, t, 'Offgrid Bundles'), [2000])
        t, r = words('Offgrid', 100, 0, 76, ink, dot); save('wordmark', f'offgrid-{way}', svg(r, 100, t, 'Offgrid'), [1400])
        # lockups: the symbol carries the light, so the dot stays plain
        t, r = words('Offgrid Bundles', 100, 128, 85, ink, ink); save('horizontal', f'logo-{way}', svg(r, 112, symbol(0, 6, 100, dark, lit) + t, 'Offgrid Bundles'), [2000])
        t, r = words('Offgrid', 100, 128, 85, ink, ink); save('horizontal', f'logo-short-{way}', svg(r, 112, symbol(0, 6, 100, dark, lit) + t, 'Offgrid'), [1400])
        a, ra = words('Offgrid', 100, -4, 246, ink, ink); b, rb = words('Bundles', 100, -4, 354, ink, ink)
        save('stacked', f'stacked-{way}', svg(max(ra, rb), 358, symbol(0, 0, 140, dark, lit) + a + b, 'Offgrid Bundles'), [1200])
    # app icon, avatar and favicons
    tile = lambda rx, m, small=False: svg(100, 100, f'<rect width="100" height="100" rx="{rx}" fill="{FOREST}"/>' + symbol(m, m, 100 - 2 * m, UNLIT, LEAF, small), 'Offgrid Bundles')
    save('icon', 'app-icon', tile(0, 23), [1024, 512, 192, 180]); save('icon', 'app-icon-rounded', tile(23, 23), [1024]); save('icon', 'avatar', tile(0, 28), [1080])
    save('icon', 'favicon', tile(24, 17, True), [48, 32, 16])
    Image.open(os.path.join(OUT, 'icon/favicon-48.png')).save(os.path.join(OUT, 'icon/favicon.ico'), sizes=[(16, 16), (32, 32), (48, 48)])
