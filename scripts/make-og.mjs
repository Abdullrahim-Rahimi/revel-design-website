// Generates public/og-default.jpg (1200×630) from the owner's logo symbol (the same paths as
// src/components/Logo.astro, taken from Logo.ai). Run: node scripts/make-og.mjs
import sharp from 'sharp';

// The symbol is 2503.93 × 682.89 units; drawn 380 px wide, centred.
const scale = 380 / 2503.93;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F7EEE6"/>
  <g transform="translate(410 215) scale(${scale})">
    <g transform="matrix(1 0 0 -1 -1199.3018 1752.411)">
      <g fill="none" stroke="#222222" stroke-width="32.519" stroke-linecap="round" stroke-linejoin="round">
        <path transform="translate(1443.1913 1736.1515)" d="M0 0C-125.716 0-227.63-101.913-227.63-227.63V-650.37"/>
        <path transform="translate(2548.8208 1736.1515)" d="M0 0-325.185-650.37-650.37 0"/>
        <path transform="translate(3686.969 1085.7814)" d="M0 0C-125.717 0-227.63 101.913-227.63 227.63V650.37"/>
      </g>
      <path transform="translate(3182.9109 1638.5959)" fill="#006859" stroke="#006859" stroke-width="1.53" d="M0 0H-390.18C-402.267 0-410.128 12.72-404.723 23.531L-372.204 88.568C-369.45 94.076-363.82 97.556-357.662 97.556H32.519C44.605 97.556 52.467 84.836 47.061 74.025L14.543 8.988C11.789 3.48 6.158 0 0 0Z"/>
    </g>
  </g>
  <text x="600" y="420" text-anchor="middle" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-weight="300" font-size="44" letter-spacing="6" fill="#222222">Revēl Architecture</text>
</svg>`;

await sharp(Buffer.from(svg)).jpeg({ quality: 86 }).toFile('public/og-default.jpg');
console.log('public/og-default.jpg written');
