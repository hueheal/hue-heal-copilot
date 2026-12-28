# Offgrid Bundles

A static shop: no build step, no dependencies. Open `index.html`, or serve this folder.
It is separate from the Hue & Heal Co-pilot app in the rest of this repository.

| File | What it holds |
|---|---|
| `catalogue.js` | Products, prices, bundles and discount levels. Edit this for most changes. |
| `art.js` | Logo, icons, bundle group photos and the gift card |
| `img/p/`, `img/l/` | Product cutouts and home photos |
| `app.js` | Pages, sums, basket and gift cards |
| `styles.css` | Look and feel, light and dark |

**Not connected yet:** payment, delivery, stock and gift card emails. Checkout stops with a notice.

**How run times are worked out:** battery size × 85% ÷ average watts of the chosen devices (`DEVICES`), non-stop.

**Colours:** forest `#123c2c`, leaf `#c5f25c`, lake `#1c5d78`, sky `#cfe8f1`, mist `#eaf2ee`, white. Type is Red Hat Display and Red Hat Text.

**Gift card colours** follow the amount (`TIERS` in `catalogue.js`): sky from £10, leaf from £60, lake from £125, forest from £400.

**To swap a home photo,** replace the file in `img/l/` with the same name.

See `SOURCING.md` for the real products behind each item.

## Brand suite

`brand/` holds the logo pack, print files, social images and `brand/index.html`, the guide that explains them.
The logo is four window panes: three dark, the bottom right one lit. Keep it that way in every version.

To remake everything, from `brand/`: `python3 make_logos.py source/RedHatDisplay.ttf`, then `node source/make.cjs`.
Box labels read their names, contents and hours from the shop, so run it again after changing `catalogue.js`.
`brand/preview/` holds small copies used only by the guide.
