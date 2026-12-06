// Generates small isometric icons (same projection and palette as the hero) as an Astro component.
// Usage: node scripts/iso-icons.cjs src/components/IsoIcon.astro
const fs = require('fs');
const U = 9, C = Math.cos(Math.PI / 6);
const P = (x, y, z) => [(x - y) * C * U, (x + y) * 0.5 * U - z * U];
const f = (n) => Math.round(n * 10) / 10;
const pts = (a) => a.map((p) => P(...p)).map(([x, y]) => `${f(x)},${f(y)}`).join(' ');
const qY = (y, x0, x1, z0, z1) => [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]];
const qX = (x, y0, y1, z0, z1) => [[x, y0, z0], [x, y1, z0], [x, y1, z1], [x, y0, z1]];
const qZ = (z, x0, x1, y0, y1) => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]];

function icon(name, draw) {
  const out = [], all = [];
  const api = {
    poly: (a, fill, extra = '') => { a.forEach((p) => all.push(P(...p))); out.push(`<polygon points="${pts(a)}" fill="${fill}"${extra}/>`); },
    line: (a, b, stroke, w = 1, extra = '') => { const [x1, y1] = P(...a), [x2, y2] = P(...b); out.push(`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"${extra}/>`); },
    raw: (s, bounds = []) => { bounds.forEach((b) => all.push(b)); out.push(s); },
    P,
    box(x0, x1, y0, y1, z0, z1, top, fx, fy) {
      api.poly(qY(y1, x0, x1, z0, z1), fy);
      api.poly(qX(x1, y0, y1, z0, z1), fx);
      api.poly(qZ(z1, x0, x1, y0, y1), top);
    },
  };
  // Shared base tile so all four icons sit on the same ground.
  out.push(`<polygon points="${pts(qZ(-0.6, -0.6, 8.6, -0.6, 8.6).map(([x, y, z]) => [x + 0.8, y + 0.8, z]))}" fill="rgb(10 61 145 / 0.12)" filter="url(#ii-soft)"/>`);
  api.box(0, 8, 0, 8, -0.6, 0, '#eef4fc', '#c6d6eb', '#dce7f4');
  draw(api);
  const xs = all.map((p) => p[0]), ys = all.map((p) => p[1]);
  const pad = 4, x0 = Math.min(...xs) - pad, y0 = Math.min(...ys) - pad;
  const defs = `<defs><filter id="ii-soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3"/></filter><linearGradient id="ii-pv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1d5bc4"/><stop offset="0.45" stop-color="#0f47a8"/><stop offset="1" stop-color="#0a3d91"/></linearGradient></defs>`;
  const body = (defs + out.join('')).replace(/ii-(soft|pv)/g, `ii-$1-${name}`);
  return [name, `<svg viewBox="${f(x0)} ${f(y0)} ${f(Math.max(...xs) - x0 + pad)} ${f(Math.max(...ys) - y0 + pad)}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${body}</svg>`];
}

const tick = (cx, cy, r) => `<circle cx="${f(cx)}" cy="${f(cy)}" r="${r}" fill="#72c12c"/><path d="M${f(cx - r * 0.45)},${f(cy + r * 0.02)} l${f(r * 0.32)},${f(r * 0.32)} l${f(r * 0.6)},${f(-r * 0.62)}" fill="none" stroke="#fff" stroke-width="${f(r * 0.28)}" stroke-linecap="round" stroke-linejoin="round"/>`;

const icons = [
  // Subsidy filed: a stack of application papers with an approval seal.
  icon('subsidy', ({ box, poly, line, raw, P }) => {
    box(1.4, 6.6, 1.2, 6.8, 0, 0.35, '#ffffff', '#d9e3f0', '#e9eff8');
    box(1.1, 6.3, 0.9, 6.5, 0.35, 0.7, '#ffffff', '#dfe7f2', '#edf2f9');
    box(0.8, 6.0, 0.6, 6.2, 0.7, 1.05, '#ffffff', '#e3ebf5', '#f1f5fb');
    poly(qZ(1.06, 1.4, 5.4, 1.1, 1.9), '#0a3d91');
    for (const y of [2.6, 3.3, 4.0, 4.7]) line([1.4, y, 1.06], [4.6, y, 1.06], '#c6d6eb', 1.6);
    const [cx, cy] = P(4.6, 5.0, 1.06);
    raw(tick(cx + 2, cy - 12, 9), [[cx - 8, cy - 22], [cx + 12, cy - 2]]);
  }),
  // Installed in 2-3 days: a desk calendar with three days marked.
  icon('install', ({ box, poly, raw, P }) => {
    box(1.4, 6.6, 3.2, 4.6, 0, 6, '#ffffff', '#d9e3f0', '#ffffff');
    poly(qY(4.6, 1.4, 6.6, 4.7, 6), '#0a3d91');
    poly(qZ(6.001, 1.4, 6.6, 3.2, 4.6), '#0f47a8');
    for (const x of [2.4, 5.6]) poly(qY(4.6, x - 0.15, x + 0.15, 5.6, 6.6), '#94a3b8');
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
      const x = 1.9 + c * 1.2, z = 3.7 - r * 1.15, on = r === 1 && c > 0;
      poly(qY(4.6, x, x + 0.8, z, z + 0.75), on ? '#72c12c' : '#e3ebf5');
    }
  }),
  // Tier-1 panels and inverters: a tilted module on its stand, beside an inverter.
  icon('panels', ({ box, poly, line }) => {
    for (const x of [1.4, 5.1]) { line([x, 2.2, 0], [x, 2.2, 3.4], '#9fb2cc', 2); line([x, 5.6, 0], [x, 5.6, 1.2], '#9fb2cc', 2); }
    poly([[0.8, 1.8, 3.6], [5.8, 1.8, 3.6], [5.8, 6, 1.2], [0.8, 6, 1.2]], 'url(#ii-pv)', ' stroke="#d7e1ee" stroke-width="1.2" stroke-linejoin="round"');
    const L = (t, s) => [0.8 + 5 * t, 1.8 + 4.2 * s, 3.6 - 2.4 * s];
    for (let k = 1; k < 4; k++) line(L(k / 4, 0), L(k / 4, 1), 'rgb(255 255 255 / 0.22)', 0.9);
    for (let k = 1; k < 4; k++) line(L(0, k / 4), L(1, k / 4), 'rgb(255 255 255 / 0.22)', 0.9);
    box(6.4, 7.6, 3.4, 5.2, 0, 2.6, '#ffffff', '#d9e3f0', '#eef3f9');
    poly(qY(5.2, 6.7, 7.3, 1.9, 2.2), '#dbe5f1');
    poly(qY(5.2, 6.8, 7.0, 1.2, 1.4), '#72c12c');
  }),
  // Local after-care: a blue toolbox with a wrench resting on top.
  icon('aftercare', ({ box, poly, line, P, raw }) => {
    box(1.2, 6.8, 2.4, 5.6, 0, 2.6, '#1550b8', '#082f72', '#0a3d91');
    poly(qY(5.6, 1.2, 6.8, 1.85, 2.0), '#1d5bc4');
    poly(qX(6.8, 2.4, 5.6, 1.85, 2.0), '#0f47a8');
    poly(qY(5.6, 3.6, 4.4, 1.35, 1.95), '#c6d6eb');
    for (const x of [2.6, 5.4]) line([x, 4, 2.6], [x, 4, 3.6], '#94a3b8', 2.2);
    line([2.6, 4, 3.6], [5.4, 4, 3.6], '#94a3b8', 2.2);
    const [ax, ay] = P(2.2, 3.0, 2.62), [bx, by] = P(5.6, 3.4, 2.62);
    raw(`<line x1="${f(ax)}" y1="${f(ay)}" x2="${f(bx)}" y2="${f(by)}" stroke="#dbe5f1" stroke-width="3.4" stroke-linecap="round"/><circle cx="${f(bx)}" cy="${f(by)}" r="4.2" fill="#dbe5f1"/><circle cx="${f(bx + 1.5)}" cy="${f(by - 1)}" r="1.8" fill="#1550b8"/>`);
  }),
  // Process 1, energy check: a meter with a live reading, and the survey clipboard beside it.
  icon('survey', ({ box, poly, line }) => {
    box(1.6, 4.6, 2.4, 3.6, 0, 5.4, '#ffffff', '#d9e3f0', '#eef3f9');
    poly(qY(3.6, 2.0, 4.2, 3.2, 4.8), '#0b1b3a');
    line([2.3, 3.6, 4.1], [3.9, 3.6, 4.1], '#72c12c', 2.2);
    line([2.3, 3.6, 3.6], [3.3, 3.6, 3.6], '#5f86c9', 2.2);
    poly(qY(3.6, 2.6, 3.6, 1.4, 2.4), '#e3ebf5');
    box(5.0, 7.6, 3.6, 7.4, 0, 0.18, '#ffffff', '#d9e3f0', '#e9eff8');
    poly(qZ(0.19, 5.8, 6.8, 3.6, 4.2), '#0a3d91');
    for (const y of [4.9, 5.6, 6.3]) line([5.5, y, 0.19], [7.1, y, 0.19], '#c6d6eb', 1.6);
  }),
  // Process 2, design: the roof seen as a plan, panels placed, one dimension marked.
  icon('layout', ({ box, poly, line }) => {
    box(0.8, 7.2, 0.8, 7.2, 0, 0.5, '#ffffff', '#d9e3f0', '#e9eff8');
    for (const y0 of [1.6, 3.7]) for (let k = 0; k < 3; k++) {
      const x0 = 1.5 + k * 1.75;
      poly(qZ(0.52, x0, x0 + 1.5, y0, y0 + 1.8), 'url(#ii-pv)', ' stroke="#d7e1ee" stroke-width="0.8"');
    }
    line([1.5, 6.4, 0.52], [6.75, 6.4, 0.52], '#0a3d91', 1.4);
    line([1.5, 6.1, 0.52], [1.5, 6.7, 0.52], '#0a3d91', 1.4);
    line([6.75, 6.1, 0.52], [6.75, 6.7, 0.52], '#0a3d91', 1.4);
  }),
  // Process 3, install: a row of panels on stands, switched on.
  icon('switchon', ({ poly, line, raw, P }) => {
    for (const x of [1.0, 6.6]) { line([x, 2.4, 0], [x, 2.4, 2.8], '#9fb2cc', 2); line([x, 5.6, 0], [x, 5.6, 1.0], '#9fb2cc', 2); }
    poly([[0.6, 2.0, 3.0], [7.0, 2.0, 3.0], [7.0, 6.0, 0.9], [0.6, 6.0, 0.9]], 'url(#ii-pv)', ' stroke="#d7e1ee" stroke-width="1.2" stroke-linejoin="round"');
    const L = (t, u) => [0.6 + 6.4 * t, 2.0 + 4 * u, 3.0 - 2.1 * u];
    for (let k = 1; k < 5; k++) line(L(k / 5, 0), L(k / 5, 1), 'rgb(255 255 255 / 0.22)', 0.9);
    line(L(0, 0.5), L(1, 0.5), 'rgb(255 255 255 / 0.22)', 0.9);
    const [cx, cy] = P(6.4, 2.2, 3.4);
    raw(tick(cx + 4, cy - 10, 9), [[cx - 6, cy - 20], [cx + 14, cy]]);
  }),
  // Process 4, monitor: a phone standing on the tile, today's output on its screen.
  icon('monitor', ({ box, poly }) => {
    box(2.2, 6.2, 4.0, 4.7, 0, 7.2, '#1d2c4d', '#0b1b3a', '#14244a');
    poly(qY(4.7, 2.5, 5.9, 0.5, 6.7), '#ffffff');
    [1.2, 2.0, 2.8, 3.6].forEach((h, i) => poly(qY(4.701, 2.9 + i * 0.75, 3.4 + i * 0.75, 1.1, 1.1 + h), i === 3 ? '#72c12c' : '#5f86c9'));
    poly(qY(4.701, 2.9, 5.5, 5.6, 5.9), '#c6d6eb');
  }),
];

const map = icons.map(([n, s]) => `  ${n}: \`${s}\`,`).join('\n');
fs.writeFileSync(process.argv[2], `---
// Generated by scripts/iso-icons.cjs: edit the script, not this file.
interface Props { name: string; class?: string }
const { name, class: cls } = Astro.props;
const icons: Record<string, string> = {
${map}
};
---
<span class:list={['iso-icon', cls]} set:html={icons[name]} />
<style>
  .iso-icon { display: block; }
  .iso-icon :global(svg) { display: block; width: 100%; height: auto; overflow: visible; }
</style>
`);
console.log('ok', icons.length);
