const fs = require('node:fs');
const sharp = require('sharp');

async function main() {
  const monogram = fs.readFileSync('public/images/sc-monogram.svg', 'utf8');
  const letters = monogram.match(/<path transform="[^"]+" fill="[^"]+" d="[^"]+"\s*\/>/)?.[0];
  if (!letters) throw new Error('SC monogram letterforms were not found');
  const goldLetters = letters.replace('fill="#987a4e"', 'fill="#dfc496" stroke="#dfc496" stroke-width=".45" stroke-linejoin="round"');
  // Uniform 1.2x enlargement about the centre preserves the original SC proportions.
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="16" fill="#152b35"/><g transform="translate(-10 -10) scale(1.2)">${goldLetters}</g></svg>`;
  fs.writeFileSync('app/icon.svg', svg);
  await sharp(Buffer.from(svg)).resize(180).png().toFile('app/apple-icon.png');
  const sizes = [16, 32, 48];
  const images = await Promise.all(sizes.map(size => sharp(Buffer.from(svg)).resize(size).png().toBuffer()));
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach((buffer, index) => {
    const entry = 6 + index * 16;
    header[entry] = sizes[index];
    header[entry + 1] = sizes[index];
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(buffer.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += buffer.length;
  });
  fs.writeFileSync('app/favicon.ico', Buffer.concat([header, ...images]));
}
main().catch(error => { console.error(error); process.exitCode = 1; });
