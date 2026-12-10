/* ============================================================
   ART — small drawings made in code instead of saved images,
   so they stay sharp at any size and use the site's own fonts.
   Use one from content.js with  coverArt: 'tgate-pixel'.
   ============================================================ */

/* AlN T-gate MESFET cross-section as pixel art (1000 × 1250, 4:5) */
function tgatePixel() {
  const P = 20; // one "pixel" of the drawing
  const px = (x, y, w, h, c) => `<rect x="${x * P}" y="${y * P}" width="${w * P}" height="${h * P}" fill="${c}"/>`;
  const blocks = [
    // substrate, with a lighter top edge
    px(4, 43, 42, 9, '#3a3a3e'), px(4, 43, 42, 1, '#55555b'),
    // n-AlN channel mesa, highlight, and the depletion pocket under the gate
    px(8, 34, 34, 9, '#6fb8ab'), px(8, 34, 34, 1, '#9fe0d3'), px(23, 34, 4, 2, '#3f8577'), px(24, 36, 2, 1, '#3f8577'),
    // source and drain contacts
    px(10, 31, 9, 3, '#9a9da6'), px(10, 31, 9, 1, '#c8cbd2'), px(31, 31, 9, 3, '#9a9da6'), px(31, 31, 9, 1, '#c8cbd2'),
    // T-gate: wide head, narrow foot
    px(20, 23, 10, 3, '#e0a823'), px(20, 23, 10, 1, '#ffd766'), px(24, 26, 2, 8, '#e0a823'), px(24, 26, 1, 8, '#ffd766'),
  ].join('');
  return `<svg class="art" viewBox="0 0 1000 1250" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" role="img" aria-label="Pixel-art cross-section of an AlN T-gate MESFET: T-shaped gate between source and drain on an n-AlN channel over an AlN substrate">
    <rect width="1000" height="1250" fill="#141414"/>${blocks}
    <g font-family="'Pixelify Sans', monospace" fill="#f2f2f2">
      <text x="80" y="140" font-size="46">AlN T-gate MESFET</text>
      <text x="80" y="190" font-size="28" fill="#8a8a8a">spring 2027</text>
      <text x="500" y="430" font-size="34" text-anchor="middle" fill="#ffd766">G</text>
      <text x="290" y="590" font-size="34" text-anchor="middle" fill="#c8cbd2">S</text>
      <text x="710" y="590" font-size="34" text-anchor="middle" fill="#c8cbd2">D</text>
      <text x="500" y="790" font-size="32" text-anchor="middle" fill="#0f2b27">n-AlN channel</text>
      <text x="500" y="965" font-size="32" text-anchor="middle" fill="#a3a3a8">AlN substrate</text>
    </g>
  </svg>`;
}

export const ART = { 'tgate-pixel': tgatePixel };
