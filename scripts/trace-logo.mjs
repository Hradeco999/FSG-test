// Working trace of the provisional V1 FSG logo from the brand-guidelines raster (01 Cover.png).
// Replace with the original vector curves once supplied by the client (see ASSETS.md).
import sharp from 'sharp';
import potrace from 'potrace';
import fs from 'node:fs';
const [src, out] = process.argv.slice(2);
const S = 8;
async function trace(r, name, th = 128, bl = 0.55) {
  const { data, info } = await sharp(src).extract(r).removeAlpha()
    .resize(r.width * S, r.height * S, { kernel: 'lanczos3' }).raw().toBuffer({ resolveWithObject: true });
  const px = Buffer.alloc(info.width * info.height);
  for (let i = 0; i < px.length; i++) {
    const l = 0.2126 * data[i*3] + 0.7152 * data[i*3+1] + 0.0722 * data[i*3+2];
    px[i] = 255 - Math.max(0, Math.min(255, (l - 55) * 255 / (240 - 55))); // logo -> black
  }
  const png = await sharp(px, { raw: { width: info.width, height: info.height, channels: 1 } }).blur(S * bl).png().toBuffer();
  const svg = await new Promise((res, rej) => potrace.trace(png, { threshold: th, turdSize: 40, optTolerance: 1.2, alphaMax: 1.2 }, (e, s) => e ? rej(e) : res(s)));
  fs.writeFileSync(`${out}/${name}.raw.svg`, svg);
  await sharp(Buffer.from(svg)).png().toFile(`${out}/${name}.check.png`);
  console.log(name, svg.length, info.width, info.height);
}
await trace({ left: 90, top: 88, width: 175, height: 145 }, 'symbol');
await trace({ left: 90, top: 88, width: 550, height: 155 }, 'logo', 185, 0.4);
