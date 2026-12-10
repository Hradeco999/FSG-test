// Generates colour variants of the traced logo + mask/favicon/OG assets from src/assets/brand.
import fs from 'node:fs'; import sharp from 'sharp';
const C = { forest: '#193D36', ivory: '#F4F1E9', black: '#000' };
const sym = fs.readFileSync('src/assets/brand/fsg-symbol.svg', 'utf8');
const logo = fs.readFileSync('src/assets/brand/fsg-logo-horizontal.svg', 'utf8');
const paint = (svg, c) => svg.replace('fill="currentColor"', `fill="${c}"`);
fs.writeFileSync('public/logos/fsg-logo-horizontal-forest.svg', paint(logo, C.forest));
fs.writeFileSync('public/logos/fsg-logo-horizontal-ivory.svg', paint(logo, C.ivory));
fs.writeFileSync('public/logos/fsg-symbol-forest.svg', paint(sym, C.forest));
fs.writeFileSync('public/logos/fsg-symbol-ivory.svg', paint(sym, C.ivory));
fs.writeFileSync('public/brand/fsg-symbol-mask.svg', paint(sym, C.black).replace(/<title>.*?<\/title>/, ''));
fs.writeFileSync('public/favicon.svg', paint(sym, C.forest).replace(/<title>.*?<\/title>/, ''));
const vb = sym.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
const d = sym.match(/ d="([^"]+)"/)[1];
// apple touch icon: ivory symbol on forest
const touch = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180"><rect width="180" height="180" fill="${C.forest}"/><g transform="translate(36 47) scale(${108/vb[2]}) translate(${-vb[0]} ${-vb[1]})"><path fill="${C.ivory}" fill-rule="evenodd" d="${d}"/></g></svg>`;
await sharp(Buffer.from(touch)).png().toFile('public/apple-touch-icon.png');
// Open Graph: forest field, monumental symbol cropped right, horizontal logo left
const lvb = logo.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
const ld = logo.match(/ d="([^"]+)"/)[1];
const s = 760 / vb[3], ls = 420 / lvb[2];
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="${C.forest}"/>
<g transform="translate(700 60) scale(${s}) translate(${-vb[0]} ${-vb[1]})"><path fill="#20483F" fill-rule="evenodd" d="${d}"/></g>
<g transform="translate(80 255) scale(${ls}) translate(${-lvb[0]} ${-lvb[1]})"><path fill="${C.ivory}" fill-rule="evenodd" d="${ld}"/></g></svg>`;
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile('public/og-image.png');
console.log('ok');
