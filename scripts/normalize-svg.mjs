import sharp from 'sharp'; import fs from 'node:fs';
const [inp, out, title] = process.argv.slice(2);
const svg = fs.readFileSync(inp, 'utf8');
const { info } = await sharp(Buffer.from(svg)).flatten({ background: '#fff' }).trim({ threshold: 10 }).toBuffer({ resolveWithObject: true });
const x = -info.trimOffsetLeft, y = -info.trimOffsetTop, w = info.width, h = info.height;
const d = svg.match(/ d="([^"]+)"/)[1];
fs.writeFileSync(out, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" fill="currentColor"><title>${title}</title><path fill-rule="evenodd" d="${d}"/></svg>\n`);
console.log(out, x, y, w, h, (w/h).toFixed(3));
