const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');

async function main() {
  const root = path.resolve(__dirname, '..');
  const imageDir = path.join(root, 'public/images');
  const monogram = fs.readFileSync(path.join(imageDir, 'sc-monogram.svg'), 'utf8');
  const logoPaths = monogram.slice(monogram.indexOf('>') + 1, monogram.lastIndexOf('</svg>'))
    .replaceAll('#987a4e', '#d0b68c');
  const photo = (await sharp(path.join(imageDir, 'legal-chamber-hero.webp')).png().toBuffer()).toString('base64');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="blend"><stop offset="0" stop-color="#152b35"/><stop offset=".44" stop-color="#152b35"/><stop offset=".69" stop-color="#152b35" stop-opacity=".72"/><stop offset="1" stop-color="#152b35" stop-opacity=".12"/></linearGradient>
    <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#152b35" stop-opacity=".4"/><stop offset=".65" stop-color="#152b35" stop-opacity="0"/><stop offset="1" stop-color="#152b35"/></linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#152b35"/>
  <image href="data:image/png;base64,${photo}" x="480" y="0" width="720" height="630" preserveAspectRatio="xMidYMid slice"/>
  <rect width="1200" height="630" fill="url(#blend)"/>
  <rect width="1200" height="630" fill="url(#shade)"/>
  <svg x="72" y="60" width="102" height="85" viewBox="-10 0 120 100">${logoPaths}</svg>
  <text x="198" y="101" font-family="Georgia, serif" font-size="37" fill="#f7f5ee">Sanjeev Chopra</text>
  <text x="200" y="133" font-family="Arial, sans-serif" font-size="20" letter-spacing="3" fill="#d0b68c">&amp; ASSOCIATES</text>
  <path d="M76 184H1124" stroke="#d0b68c" stroke-opacity=".32"/>
  <g font-family="Georgia, serif" font-size="76" fill="#f7f5ee">
    <text x="72" y="284">Every client.</text>
    <text x="72" y="365" font-style="italic" fill="#d0b68c">Every matter.</text>
    <text x="72" y="446">Matters.</text>
  </g>
  <text x="76" y="493" font-family="Arial, sans-serif" font-size="20" letter-spacing="2" fill="#c6d0d2">STRATEGIC LEGAL COUNSEL</text>
  <path d="M76 535H1124" stroke="#d0b68c" stroke-opacity=".32"/>
  <text x="76" y="578" font-family="Arial, sans-serif" font-size="22" fill="#dce1df">advocatesanjeevchopra.com</text>
  <text x="1124" y="578" text-anchor="end" font-family="Arial, sans-serif" font-size="20" fill="#d0b68c">New Delhi · Across India</text>
  </svg>`;
  await sharp(Buffer.from(svg)).png().toFile(path.join(imageDir, 'social-preview-v2.png'));
  console.log('Generated social-preview-v2.png (1200 × 630).');
}

main().catch(error => { console.error(error); process.exitCode = 1; });
