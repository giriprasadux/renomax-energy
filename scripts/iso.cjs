// Generates the hero illustration: an isometric Coimbatore terrace house with rooftop solar,
// a day/night cycle (sun, moon, stars, lit windows) and a bulb powered by the panels.
// Usage: node scripts/iso.cjs src/components/HeroIllustration.astro
const fs = require('fs');
const U = 22, C = Math.cos(Math.PI / 6);
const P = (x, y, z) => [(x - y) * C * U, (x + y) * 0.5 * U - z * U];
const f = (n) => Math.round(n * 10) / 10;
const pts = (a) => a.map((p) => P(...p)).map(([x, y]) => `${f(x)},${f(y)}`).join(' ');

const scene = [];   // the model (gets dimmed at night)
const lit = [];     // light sources drawn above the dimming layer
const sil = [];     // silhouette shapes for the dimming clip
const all = [];     // points for the viewBox
let layer = scene;
const emit = (s, shape = false) => { layer.push(s); if (shape && layer === scene) sil.push(s.replace(/ (fill|stroke|stroke-width|class|filter|stroke-linejoin|stroke-linecap|stroke-dasharray)="[^"]*"/g, '')); };
const poly = (a, fill, extra = '') => { a.forEach((p) => all.push(P(...p))); emit(`<polygon points="${pts(a)}" fill="${fill}"${extra}/>`, true); };
const line = (a, b, stroke, w = 1, extra = '') => { const [x1, y1] = P(...a), [x2, y2] = P(...b); emit(`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${stroke}" stroke-width="${w}"${extra}/>`); };
function box(x0, x1, y0, y1, z0, z1, top, fx, fy) {
  poly([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], fy);
  poly([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], fx);
  poly([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], top);
}
const qY = (y, x0, x1, z0, z1) => [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]];
const qX = (x, y0, y1, z0, z1) => [[x, y0, z0], [x, y1, z0], [x, y1, z1], [x, y0, z1]];
const ellipseAt = (x, y, z, r) => { const [cx, cy] = P(x, y, z); return [cx, cy, 1.2247 * r * U, 0.7071 * r * U]; };

const COL = {
  slabTop: '#f3f7fc', slabX: '#c6d6eb', slabY: '#dce7f4', path: '#cfdbea',
  wallY: '#fffaf1', wallX: '#eadfcd', rimTop: '#fffdf8', rimIn: '#d9cdb8', roof: '#e6dccb', band: '#f1e7d6', bandX: '#ddd0bb',
  glass: 'url(#glass)', glassX: 'url(#glassX)', door: '#0a3d91', trim: '#c98f4a',
  panel: 'url(#pv)', frame: '#d7e1ee', leg: '#9fb2cc', cell: 'rgb(255 255 255 / 0.16)', shade: 'rgb(10 61 145 / 0.12)',
  tank: '#16243f', tankHi: '#2a3b5c', glow: '#ffd36e',
};

// ---------- Scene ----------
const SX0 = -3.5, SX1 = 17.5, SY0 = -2.5, SY1 = 14.5;
const W = 14, D = 10, H = 6.4, R = 7.0, T = 0.35;

emit(`<polygon points="${pts([[SX0 + 1, SY0 + 2, -0.9], [SX1 + 1.5, SY0 + 2, -0.9], [SX1 + 1.5, SY1 + 1.5, -0.9], [SX0 + 1, SY1 + 1.5, -0.9]])}" fill="rgb(10 61 145 / 0.18)" filter="url(#soft)"/>`);
box(SX0, SX1, SY0, SY1, -0.9, 0, COL.slabTop, COL.slabX, COL.slabY);
// Garden lawn patches either side of the entrance path.
poly([[SX0 + 0.8, D + 0.8, 0], [1.8, D + 0.8, 0], [1.8, SY1 - 1.2, 0], [SX0 + 0.8, SY1 - 1.2, 0]], '#e3efd4');
poly([[W + 0.6, SY0 + 0.8, 0], [SX1 - 1.1, SY0 + 0.8, 0], [SX1 - 1.1, 4, 0], [W + 0.6, 4, 0]], '#e3efd4');
poly([[2.4, D, 0], [4.2, D, 0], [4.2, SY1, 0], [2.4, SY1, 0]], COL.path);
// Kolam at the threshold: rings and dots in rice-flour white.
{
  const [cx, cy, rx, ry] = ellipseAt(3.3, 12.9, 0, 0.72);
  emit(`<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="none" stroke="#fff" stroke-width="1.6"/>`);
  emit(`<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx * 0.5)}" ry="${f(ry * 0.5)}" fill="none" stroke="#fff" stroke-width="1.4"/>`);
  emit(`<path d="M${f(cx - rx)},${f(cy)} L${f(cx)},${f(cy - ry)} L${f(cx + rx)},${f(cy)} L${f(cx)},${f(cy + ry)} Z" fill="none" stroke="#fff" stroke-width="1.2"/>`);
  for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; emit(`<circle cx="${f(cx + Math.cos(a) * rx * 0.78)}" cy="${f(cy + Math.sin(a) * ry * 0.78)}" r="1.5" fill="#fff"/>`); }
}
// Contact shadow of the house.
poly([[0.4, D, 0], [W, D, 0], [W + 0.9, D + 0.9, 0], [1.3, D + 0.9, 0]], 'rgb(10 61 145 / 0.07)');
poly([[W, 0.4, 0], [W + 0.9, 1.3, 0], [W + 0.9, D + 0.9, 0], [W, D, 0]], 'rgb(10 61 145 / 0.07)');

// House: two storeys, flat RCC terrace with parapet.
box(0, W, 0, D, 0, R, COL.rimTop, COL.wallX, COL.wallY);
poly(qY(D, 0, W, 3.1, 3.45), COL.band); poly(qX(W, 0, D, 3.1, 3.45), COL.bandX);
poly(qY(D, 0, W, 6.6, R), COL.band); poly(qX(W, 0, D, 6.6, R), COL.bandX);
emit(`<clipPath id="pit"><polygon points="${pts([[T, T, R], [W - T, T, R], [W - T, D - T, R], [T, D - T, R]])}"/></clipPath>`);
poly([[T, T, R], [W - T, T, R], [W - T, D - T, R], [T, D - T, R]], COL.rimIn);
emit(`<g clip-path="url(#pit)">`);
poly([[T, T, H], [W - T, T, H], [W - T, D - T, H], [T, D - T, H]], COL.roof);
emit(`</g>`);

// Windows (glass now, warm glow + grilles later).
const windows = [
  { f: 'y', a: 5.6, b: 9.4, z0: 0.9, z1: 2.4 },
  { f: 'y', a: 10.6, b: 12.6, z0: 0.9, z1: 2.4 },
  { f: 'y', a: 1.6, b: 5.2, z0: 4.1, z1: 5.6 },
  { f: 'y', a: 7, b: 12.4, z0: 4.1, z1: 5.6 },
  { f: 'x', a: 1.4, b: 4.6, z0: 0.9, z1: 2.4 },
  { f: 'x', a: 1.4, b: 4.6, z0: 4.1, z1: 5.6 },
  { f: 'x', a: 5.8, b: 8.2, z0: 4.1, z1: 5.6 },
];
const wq = (w) => (w.f === 'y' ? qY(D, w.a, w.b, w.z0, w.z1) : qX(W, w.a, w.b, w.z0, w.z1));
for (const w of windows) poly(wq(w), w.f === 'y' ? COL.glass : COL.glassX);
// Main door: blue with a wooden frame, as on many Tamil Nadu homes.
poly(qY(D, 2.25, 4.35, 0, 2.75), COL.trim);
poly(qY(D, 2.45, 4.15, 0, 2.6), COL.door);
poly(qY(D, 3.25, 3.35, 0.1, 2.5), '#08306f');
// Sunshades (chajja) over first-floor windows.
for (const [x0, x1] of [[1.4, 5.4], [6.8, 12.6]]) { poly([[x0, D, 5.85], [x1, D, 5.85], [x1, D + 0.7, 5.85], [x0, D + 0.7, 5.85]], '#fffdf8'); poly(qY(D + 0.7, x0, x1, 5.7, 5.85), '#e6dccb'); }
poly([[W, 0.9, 5.85], [W + 0.7, 0.9, 5.85], [W + 0.7, 8.6, 5.85], [W, 8.6, 5.85]], '#fffdf8'); poly(qX(W + 0.7, 0.9, 8.6, 5.7, 5.85), '#d9cdb8');

// Stair headroom (mumty) at the back corner, with the black water tank on top.
box(T, 3.3, T, 2.7, H, 8.7, '#fffdf8', COL.wallX, COL.wallY);
poly(qY(2.7, 1.2, 2.3, H, 8.1), COL.door);
{
  const [sx, sy0] = P(1.8, 1.5, 8.7), [, sy1] = P(1.8, 1.5, 10.2), r = 0.85, rx = 1.2247 * r * U, ry = 0.7071 * r * U;
  all.push([sx - rx, sy1 - ry]);
  emit(`<path d="M${f(sx - rx)},${f(sy1)} L${f(sx - rx)},${f(sy0)} A${f(rx)},${f(ry)} 0 0 0 ${f(sx + rx)},${f(sy0)} L${f(sx + rx)},${f(sy1)} Z" fill="url(#tankG)"/>`, true);
  for (const t of [0.33, 0.66]) { const y = sy0 + (sy1 - sy0) * t; emit(`<path d="M${f(sx - rx)},${f(y)} A${f(rx)},${f(ry)} 0 0 0 ${f(sx + rx)},${f(y)}" fill="none" stroke="${COL.tankHi}" stroke-width="1"/>`); }
  emit(`<ellipse cx="${f(sx)}" cy="${f(sy1)}" rx="${f(rx)}" ry="${f(ry)}" fill="${COL.tankHi}"/>`, true);
  emit(`<ellipse cx="${f(sx)}" cy="${f(sy1 - 2)}" rx="${f(rx * 0.38)}" ry="${f(ry * 0.38)}" fill="${COL.tank}"/>`);
}

// Panels: three rows of tilted modules on frames, back row first.
function panelRow(yb, yf, x0, n, w, gap) {
  const zb = H + 1.75, zf = H + 0.75;
  for (let i = 0; i < n; i++) {
    const a = x0 + i * (w + gap), b = a + w;
    poly([[a, yb + 0.35, H], [b, yb + 0.35, H], [b, yf + 0.5, H], [a, yf + 0.5, H]], COL.shade);
    for (const x of [a + 0.25, b - 0.25]) { line([x, yb, H], [x, yb, zb], COL.leg, 1.4); line([x, yf, H], [x, yf, zf], COL.leg, 1.4); }
    poly([[a, yb, zb], [b, yb, zb], [b, yf, zf], [a, yf, zf]], COL.panel, ` stroke="${COL.frame}" stroke-width="1.2" stroke-linejoin="round"`);
    const L = (t, s) => [a + (b - a) * t, yb + (yf - yb) * s, zb + (zf - zb) * s];
    for (let k = 1; k < 3; k++) line(L(k / 3, 0), L(k / 3, 1), COL.cell, 0.8);
    for (let k = 1; k < 5; k++) line(L(0, k / 5), L(1, k / 5), COL.cell, 0.8);
  }
}
panelRow(0.8, 2.6, 3.9, 5, 1.8, 0.15);
panelRow(3.6, 5.4, 0.9, 6, 1.95, 0.15);
panelRow(6.4, 8.2, 0.9, 6, 1.95, 0.15);

// Inverter and battery on the shaded wall.
box(W, W + 0.3, 7, 8.2, 1.4, 2.9, '#ffffff', '#ffffff', '#eef3f9');
poly(qX(W + 0.3, 7.2, 8, 2.45, 2.7), '#dbe5f1');
box(W, W + 0.55, 4.6, 5.9, 0, 1.7, '#ffffff', '#f4f7fb', '#e6edf6');
poly(qX(W + 0.55, 4.85, 5.65, 0.2, 1.5), '#dbe5f1');

// Coconut palm in the front garden.
{
  const x = -2.3, y = 12.3, [bx, by] = P(x, y, 0), [tx, ty] = P(x + 0.6, y - 0.6, 9.2);
  all.push([tx - 90, ty - 50]);
  emit(`<ellipse cx="${f(bx)}" cy="${f(by)}" rx="22" ry="9" fill="rgb(10 61 145 / 0.08)"/>`);
  emit(`<path d="M${f(bx - 4)},${f(by)} Q${f(bx - 14)},${f((by + ty) / 2)} ${f(tx - 2)},${f(ty)} L${f(tx + 3)},${f(ty)} Q${f(bx - 6)},${f((by + ty) / 2)} ${f(bx + 4)},${f(by)} Z" fill="#8a7a66"/>`, true);
  for (let k = 1; k < 9; k++) { const yy = by + (ty - by) * (k / 9), xx = bx + (tx - bx) * (k / 9) - 8 * Math.sin((k / 9) * Math.PI); emit(`<line x1="${f(xx - 4)}" y1="${f(yy)}" x2="${f(xx + 4)}" y2="${f(yy - 1)}" stroke="#76685a" stroke-width="1"/>`); }
  for (const [dx, dy, alt] of [[-80, 18, 0], [-62, -26, 1], [-18, -48, 0], [30, -44, 1], [72, -12, 0], [80, 30, 1], [24, 40, 0], [-40, 44, 1]]) {
    const ex = tx + dx, ey = ty + dy + 18, mx = tx + dx * 0.5, my = ty + dy * 0.5 - 14, nx = -dy, ny = dx, nl = Math.hypot(nx, ny), w = 9;
    emit(`<path d="M${f(tx)},${f(ty)} Q${f(mx + (nx / nl) * w)},${f(my + (ny / nl) * w)} ${f(ex)},${f(ey)} Q${f(mx - (nx / nl) * w * 0.4)},${f(my - (ny / nl) * w * 0.4)} ${f(tx)},${f(ty)} Z" fill="${alt ? '#5aa21c' : '#72c12c'}"/>`, true);
  }
  emit(`<circle cx="${f(tx - 3)}" cy="${f(ty + 3)}" r="3.2" fill="#6b5a45"/><circle cx="${f(tx + 3)}" cy="${f(ty + 4)}" r="3.2" fill="#6b5a45"/>`);
}

// Portico over the front door on two pillars.
for (const x of [1.95, 4.35]) box(x, x + 0.3, 11.3, 11.6, 0, 2.75, '#fffdf8', COL.wallX, COL.wallY);
box(1.8, 4.8, D, 11.75, 2.75, 2.97, '#fffdf8', '#e6dccb', '#f1e7d6');

// Tulsi maadam (sacred basil planter) in the courtyard.
box(6.9, 7.8, 12.2, 13.1, 0, 1.25, '#f6ead6', '#d9c6a6', '#ead9bd');
poly(qY(13.1, 7.05, 7.65, 0.35, 0.95), COL.trim);
{
  const [cx, cy] = P(7.35, 12.65, 1.25);
  for (const [dx, dy, c] of [[-9, -10, '#5aa21c'], [8, -12, '#72c12c'], [0, -18, '#5aa21c'], [-4, -6, '#72c12c'], [6, -5, '#5aa21c']]) emit(`<ellipse cx="${f(cx + dx)}" cy="${f(cy + dy)}" rx="6" ry="4" fill="${c}"/>`, true);
}

// Low compound wall with a blue grille gate.
const cw = (x0, x1, y0, y1) => box(x0, x1, y0, y1, 0, 0.9, '#fffdf8', '#e6dccb', '#f4ecdf');
cw(SX1 - 0.6, SX1 - 0.3, SY0 + 0.3, SY1 - 0.3);
cw(SX0 + 0.3, 2.2, SY1 - 0.6, SY1 - 0.3);
cw(4.4, SX1 - 0.3, SY1 - 0.6, SY1 - 0.3);
for (const x of [2.2, 4.1]) box(x, x + 0.3, SY1 - 0.65, SY1 - 0.25, 0, 1.3, '#fffdf8', '#e6dccb', '#f4ecdf');
for (let x = 2.65; x < 4.1; x += 0.28) line([x, SY1 - 0.45, 0.05], [x, SY1 - 0.45, 1.05], '#0a3d91', 1.4);
line([2.5, SY1 - 0.45, 1.05], [4.1, SY1 - 0.45, 1.05], '#0a3d91', 1.6);
line([2.5, SY1 - 0.45, 0.55], [4.1, SY1 - 0.45, 0.55], '#0a3d91', 1.2);

// ---------- Lights (above the night dimming) ----------
layer = lit;
// Window glow at night, then grilles on every window.
for (const w of windows) emit(`<polygon class="glow" points="${pts(wq(w))}" fill="${COL.glow}"/>`);
for (const w of windows) {
  for (let k = 1; k < 4; k++) {
    const t = w.a + ((w.b - w.a) * k) / 4;
    if (w.f === 'y') line([t, D, w.z0], [t, D, w.z1], 'rgb(255 255 255 / 0.75)', 1.2);
    else line([W, t, w.z0], [W, t, w.z1], 'rgb(255 255 255 / 0.6)', 1.2);
  }
  if (w.f === 'y') line([w.a, D, (w.z0 + w.z1) / 2], [w.b, D, (w.z0 + w.z1) / 2], 'rgb(255 255 255 / 0.5)', 1);
}
// Porch light spill on the path at night.
{ const [cx, cy, rx, ry] = ellipseAt(3.3, 11.4, 0, 1.6); emit(`<ellipse class="glow" cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="url(#spill)"/>`); }
// The bulb inside the living-room window, powered by the panels.
{
  const [tx, ty] = P(7.5, D, 2.4), [bx, by] = P(7.5, D, 1.72);
  emit(`<circle class="bulb-halo" cx="${f(bx)}" cy="${f(by)}" r="30" fill="url(#halo)"/>`);
  emit(`<line x1="${f(tx)}" y1="${f(ty)}" x2="${f(bx)}" y2="${f(by - 8)}" stroke="#334155" stroke-width="1.2"/>`);
  emit(`<rect x="${f(bx - 2.2)}" y="${f(by - 8.5)}" width="4.4" height="3.5" rx="0.8" fill="#64748b"/>`);
  emit(`<circle class="bulb" cx="${f(bx)}" cy="${f(by)}" r="6" fill="#fff4c7" stroke="#f2b632" stroke-width="1"/>`);
}
// Energy lines: roof to inverter by day; inverter and battery share the short cable.
emit(`<polyline class="flow flow-day" points="${pts([[13.4, 7.6, H + 0.9], [W, 7.6, R], [W, 7.6, 2.9]])}" fill="none" stroke="#72c12c" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="2 7"/>`);
emit(`<polyline class="flow cable" points="${pts([[W + 0.15, 7.3, 1.4], [W + 0.15, 7.3, 1.1], [W + 0.15, 5.6, 1.1], [W + 0.28, 5.6, 1.7]])}" fill="none" stroke="#72c12c" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 6"/>`);
// Battery level segments and the inverter LED.
for (let i = 0; i < 4; i++) { const z0 = 0.3 + i * 0.3; emit(`<polygon class="batt-seg" style="--i:${i}" points="${pts(qX(W + 0.55, 4.95, 5.55, z0, z0 + 0.22))}" fill="#72c12c"/>`); }
emit(`<polygon class="led" points="${pts(qX(W + 0.3, 7.75, 7.95, 1.7, 1.9))}" fill="#72c12c"/>`);

// ---------- Sky (behind the model) ----------
const xs = all.map((p) => p[0]), ys = all.map((p) => p[1]);
const minX0 = Math.min(...xs), maxX0 = Math.max(...xs), minY0 = Math.min(...ys), maxY0 = Math.max(...ys);
const [hx, hy] = P(7, 5, 6);
const skyR = 300;
const sunX = hx - 0.52 * skyR, sunY = hy - 0.6 * skyR;
// The card behind the illustration is the sky; stars sit in the band above the model.
const stars = [[0.08, 0.1], [0.2, 0.55], [0.5, 0.05], [0.62, 0.45], [0.74, 0.12], [0.86, 0.6], [0.94, 0.2], [0.42, 0.7], [0.03, 0.75]];
const starTop = minY0 - 60;
const sky = [
  `<g class="stars">${stars.map(([a, b], i) => `<circle cx="${f(minX0 + a * (maxX0 - minX0))}" cy="${f(starTop + b * 140)}" r="${i % 3 ? 1.6 : 2.4}" fill="#fff" style="--d:${(i * 0.37) % 2}s"/>`).join('')}</g>`,
  `<g class="sun"><g class="rays">${Array.from({ length: 12 }, (_, k) => { const a = (k / 12) * Math.PI * 2; return `<line x1="${f(sunX + Math.cos(a) * 44)}" y1="${f(sunY + Math.sin(a) * 44)}" x2="${f(sunX + Math.cos(a) * 58)}" y2="${f(sunY + Math.sin(a) * 58)}" stroke="#ffc53d" stroke-width="4" stroke-linecap="round"/>`; }).join('')}</g><circle cx="${f(sunX)}" cy="${f(sunY)}" r="56" fill="url(#sunGlow)"/><circle cx="${f(sunX)}" cy="${f(sunY)}" r="34" fill="#ffc53d"/></g>`,
  `<g class="moon"><circle cx="${f(sunX)}" cy="${f(sunY)}" r="30" fill="#eef3ff" mask="url(#crescent)"/></g>`,
];

const minX = Math.min(minX0, sunX - 60) - 8, maxX = maxX0 + 8;
const minY = Math.min(minY0, sunY - 60, starTop) - 8, maxY = maxY0 + 8;
const w = maxX - minX, h = maxY - minY;
const svg = `<svg class="iso" viewBox="${f(minX)} ${f(minY)} ${f(w)} ${f(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="iso-t">
  <title id="iso-t">{T.title}</title>
  <defs>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14"/></filter>
    <linearGradient id="pv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1d5bc4"/><stop offset="0.45" stop-color="#0f47a8"/><stop offset="1" stop-color="#0a3d91"/></linearGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d6e6fa"/><stop offset="1" stop-color="#a9c4e8"/></linearGradient>
    <linearGradient id="glassX" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bcd2ef"/><stop offset="1" stop-color="#8fb0dc"/></linearGradient>
    <linearGradient id="tankG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a3b5c"/><stop offset="0.5" stop-color="#16243f"/><stop offset="1" stop-color="#0d1830"/></linearGradient>
    <radialGradient id="skyDay"><stop offset="0" stop-color="#ffffff"/><stop offset="0.7" stop-color="#eef5fe"/><stop offset="0.97" stop-color="#e2edfb"/><stop offset="1" stop-color="#e2edfb" stop-opacity="0"/></radialGradient>
    <radialGradient id="skyNight" cx="0.5" cy="0.35"><stop offset="0" stop-color="#1b3a78"/><stop offset="0.75" stop-color="#0f2552"/><stop offset="0.97" stop-color="#0b1b3a"/><stop offset="1" stop-color="#0b1b3a" stop-opacity="0"/></radialGradient>
    <radialGradient id="sunGlow"><stop offset="0.55" stop-color="#ffd76a" stop-opacity="0.55"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></radialGradient>
    <radialGradient id="halo"><stop offset="0" stop-color="#ffe39a" stop-opacity="0.95"/><stop offset="1" stop-color="#ffe39a" stop-opacity="0"/></radialGradient>
    <radialGradient id="spill"><stop offset="0" stop-color="#ffd36e" stop-opacity="0.55"/><stop offset="1" stop-color="#ffd36e" stop-opacity="0"/></radialGradient>
    <mask id="crescent"><circle cx="${f(sunX)}" cy="${f(sunY)}" r="30" fill="#fff"/><circle cx="${f(sunX - 13)}" cy="${f(sunY - 9)}" r="25" fill="#000"/></mask>
    <clipPath id="scene">${sil.join('')}</clipPath>
  </defs>
  ${sky.join('\n  ')}
  <g class="model">
  ${scene.join('\n  ')}
  </g>
  <rect class="dim" x="${f(minX)}" y="${f(minY)}" width="${f(w)}" height="${f(h)}" fill="#0b1b3a" clip-path="url(#scene)"/>
  ${lit.join('\n  ')}
</svg>`;

fs.writeFileSync(process.argv[2], `---
// Generated by scripts/iso.cjs: edit the script, not this file.
import Icon from './Icon.astro';
import { getLang, t as tFor } from '../i18n';
const T = tFor(getLang(Astro.url)).illus;
---
<div class="iso-wrap" data-iso data-phase="day">
  ${svg}
  <div class="iso-controls">
    <div class="iso-toggle" role="group" aria-label={T.toggle}>
      <button type="button" data-set="day" aria-pressed="true"><Icon name="sun" size={18} /> {T.day}</button>
      <button type="button" data-set="night" aria-pressed="false"><Icon name="moon" size={18} /> {T.night}</button>
    </div>
  </div>
</div>

<style>
  .iso-wrap { position: relative; }
  .iso { display: block; width: 100%; height: auto; overflow: visible; }
  .iso :global(*) { transition: opacity 1.2s ease, transform 1.4s cubic-bezier(0.22, 1, 0.36, 1); }

  /* Phase: day is the default; night is driven by data-phase on the wrapper. */
  .iso :global(.sky-night), .iso :global(.stars), .iso :global(.moon), .iso :global(.glow) { opacity: 0; }
  .iso :global(.dim) { opacity: 0; }
  .iso :global(.sun) { transform-box: view-box; }
  .iso :global(.moon) { transform: translateY(30px); }
  .iso :global(.bulb-halo) { opacity: 0.7; }
  [data-phase='night'] .iso :global(.sky-day), [data-phase='night'] .iso :global(.flow-day) { opacity: 0; }
  [data-phase='night'] .iso :global(.sun) { opacity: 0; transform: translateY(60px); }
  [data-phase='night'] .iso :global(.sky-night), [data-phase='night'] .iso :global(.stars) { opacity: 1; }
  [data-phase='night'] .iso :global(.moon) { opacity: 1; transform: none; }
  [data-phase='night'] .iso :global(.glow) { opacity: 0.92; }
  [data-phase='night'] .iso :global(.dim) { opacity: 0.45; }
  [data-phase='night'] .iso :global(.bulb-halo) { opacity: 1; }

  .iso :global(.rays) { transform-box: fill-box; transform-origin: center; animation: iso-spin 40s linear infinite; }
  .iso :global(.flow) { animation: iso-flow 1.6s linear infinite; }
  [data-phase='night'] .iso :global(.cable) { animation-direction: reverse; }
  .iso :global(.led) { animation: iso-led 2.4s ease-in-out infinite; }
  .iso :global(.stars circle) { animation: iso-twinkle 2.6s ease-in-out infinite; animation-delay: var(--d); }
  .iso :global(.batt-seg) { opacity: 0.2; transition: opacity 0.4s ease; transition-delay: calc(var(--i) * 0.5s + 0.6s); }
  [data-phase='day'] .iso :global(.batt-seg) { opacity: 1; }
  [data-phase='night'] .iso :global(.batt-seg) { opacity: 1; transition-delay: calc((3 - var(--i)) * 0.7s + 0.6s); }
  [data-phase='night'] .iso :global(.batt-seg[style*='--i:2']), [data-phase='night'] .iso :global(.batt-seg[style*='--i:3']) { opacity: 0.2; }

  @keyframes iso-flow { to { stroke-dashoffset: -18; } }
  @keyframes iso-led { 50% { opacity: 0.35; } }
  @keyframes iso-spin { to { transform: rotate(360deg); } }
  @keyframes iso-twinkle { 50% { opacity: 0.35; } }

  .iso-controls { display: flex; align-items: center; justify-content: center; gap: 1rem; flex-wrap: wrap; margin-top: 0.5rem; }
  .iso-toggle { display: inline-flex; padding: 3px; border-radius: 999px; background: rgb(255 255 255 / 0.85); border: 1px solid var(--line); }
  .iso-toggle button {
    display: inline-flex; align-items: center; gap: 0.4rem; min-height: 40px; padding: 0 1rem; border: 0; border-radius: 999px;
    background: none; color: var(--slate-700); font: 600 0.9375rem var(--font-body); cursor: pointer;
  }
  .iso-toggle button[aria-pressed='true'] { background: var(--blue-800); color: #fff; }
  .iso-toggle button:focus-visible { outline: 2px solid var(--blue-700); outline-offset: 2px; }

  @media (prefers-reduced-motion: reduce) {
    .iso :global(*) { transition: none !important; animation: none !important; }
  }
</style>

<script>
  document.querySelectorAll<HTMLElement>('[data-iso]').forEach((root) => {
    const buttons = root.querySelectorAll<HTMLButtonElement>('[data-set]');
    // A surrounding card can opt in to follow the phase (its sky changes with the house).
    const scope = root.closest<HTMLElement>('[data-phase-scope]');
    const set = (phase: 'day' | 'night') => {
      root.dataset.phase = phase;
      if (scope) scope.dataset.phase = phase;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.set === phase)));
    };
    let timer: number | undefined;
    let visible = true;
    const cycle = () => {
      timer = window.setTimeout(() => {
        if (visible) set(root.dataset.phase === 'day' ? 'night' : 'day');
        cycle();
      }, root.dataset.phase === 'day' ? 7000 : 5000);
    };
    // Cycle on its own unless the visitor prefers less motion or picks a phase.
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) cycle();
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(root);
    buttons.forEach((b) =>
      b.addEventListener('click', () => {
        clearTimeout(timer);
        set(b.dataset.set as 'day' | 'night');
      })
    );
  });
</script>
`);
console.log('viewBox', f(w), f(h), 'silhouette shapes', sil.length);
