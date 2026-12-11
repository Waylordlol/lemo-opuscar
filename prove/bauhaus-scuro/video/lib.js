// Motore comune dei video ABACO, Bauhaus su fondo verde scuro («Pieni attenuati»).
import {PALETTE} from '../palette.js';
export const P = PALETTE.v1;
export const W = 1080, H = 1920;
// area sicura: x 84–924, y 250–1340. Sottotitoli fissi in basso a sinistra (y ~1440–1540), mai sopra le forme.
export const SAFE = {x0: 84, x1: 924, y0: 250, y1: 1340};
// Scala di brand: 140.000 € = quadrato di 360 px (area = cifra)
export const lato = (euro) => 360 * Math.sqrt(euro / 140000);

export const cl = (x) => Math.max(0, Math.min(1, x));
function bez(x1, y1, x2, y2) {
  return (t) => {
    if (t <= 0) return 0; if (t >= 1) return 1;
    let lo = 0, hi = 1, u = t;
    for (let i = 0; i < 30; i++) { u = (lo + hi) / 2; const x = 3 * (1 - u) ** 2 * u * x1 + 3 * (1 - u) * u * u * x2 + u ** 3; if (x < t) lo = u; else hi = u; }
    return 3 * (1 - u) ** 2 * u * y1 + 3 * (1 - u) * u * u * y2 + u ** 3;
  };
}
export const rev = bez(.16, 1, .3, 1), mov = bez(.65, 0, .35, 1), usc = bez(.5, 0, .75, 0);
export const ph = (t, a, b) => cl((t - a) / (b - a));
export const lerp = (a, b, k) => a + (b - a) * k;
// entrata (rivelazione) e uscita: k = 0..1 entrata, x = 0..1 uscita
export const io = (t, a, b, da = 0.6, db = 0.45) => ({k: rev(ph(t, a, a + da)), x: b == null ? 0 : usc(ph(t, b, b + db))});

export class Scena {
  constructor() { this.h = ''; this.n = 0; }
  add(s) { this.h += s; }
  // testo che sale da una fessura (entrata) e ci ricade (uscita). Mai dissolvenze.
  testo(t, a, b, x, y, size, w, txt, o = {}) {
    if (t < a) return; const {k, x: e} = io(t, a, b, o.d || 0.6);
    if (e >= 1) return;
    const dy = (1 - k) * size * 1.15 + e * size * 1.15;
    const id = 'c' + (this.n++);
    const anchor = o.anchor || 'start', ls = o.ls ?? 0, fill = o.fill || P.inchiostro;
    this.add(`<clipPath id="${id}"><rect x="0" y="${y - size * 1.02}" width="${W}" height="${size * 1.32}"/></clipPath>`);
    this.add(`<text clip-path="url(#${id})" x="${x}" y="${y + dy}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}" letter-spacing="${ls}"${o.op ? ` fill-opacity="${o.op}"` : ''}>${txt}</text>`);
  }
  etichetta(t, a, b, x, y, txt, o = {}) { this.testo(t, a, b, x, y, o.size || 24, 600, txt.toUpperCase(), {ls: o.ls ?? 4, ...o}); }
  numero(t, a, b, x, y, txt, o = {}) { const s = o.size || 190; this.testo(t, a, b, x, y, s, 800, txt, {ls: -0.04 * s, ...o}); }
  // linea che si traccia (mov) e si ritira dallo stesso capo verso l'altro
  linea(t, a, b, x1, y1, x2, y2, w, c, d = 0.6) {
    const k = mov(ph(t, a, a + d)); const r = b == null ? 0 : mov(ph(t, b, b + d));
    if (k <= 0 || r >= 1) return;
    const sx = lerp(x1, x2, r), sy = lerp(y1, y2, r), ex = lerp(x1, x2, k), ey = lerp(y1, y2, k);
    this.add(`<line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="${c}" stroke-width="${w}" stroke-linecap="butt"/>`);
  }
  griglia(t, a, b, righe) { righe.forEach(([x1, y1, x2, y2], i) => this.linea(t, a + i * 0.06, b == null ? null : b + i * 0.04, x1, y1, x2, y2, 2, P.costruzione, 0.7)); }
  rect(x, y, w, h, fill) { if (w > 0.2 && h > 0.2) this.add(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`); }
  rectO(x, y, w, h, c, sw) { this.add(`<rect x="${x + sw / 2}" y="${y + sw / 2}" width="${w - sw}" height="${h - sw}" fill="none" stroke="${c}" stroke-width="${sw}"/>`); }
  disco(cx, cy, r, fill) { if (r > 0.2) this.add(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`); }
  tri(pts, fill) { this.add(`<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="${fill}"/>`); }
}

// Sottotitoli: dai tempi parola per parola della trascrizione ElevenLabs (già confrontata con lo script).
// Blocchi brevi chiusi alla punteggiatura; angolo fisso in basso a sinistra; parola detta in 600, le altre 500.
export function blocchi(parole) {
  const out = []; let cur = [];
  const chiudi = () => { if (cur.length) { out.push(cur); cur = []; } };
  parole.forEach((p, i) => {
    cur.push({...p, i});
    const fine = /[.?!:]$/.test(p.w), virg = /,$/.test(p.w);
    const len = cur.map(c => c.w).join(' ').length;
    if (fine || (virg && len > 14) || len > 30) chiudi();
  });
  chiudi();
  return out.map((b, j) => ({parole: b, a: b[0].s, b: j + 1 < out.length ? out[j + 1][0].s : b[b.length - 1].e + 1.2}));
}
export function sottotitoli(S, t, blocs) {
  const y = 1470, size = 44, x = 84;
  for (const bl of blocs) {
    if (t < bl.a - 0.05 || t >= bl.b) continue;
    const k = rev(ph(t, bl.a - 0.05, bl.a + 0.3));
    const dy = (1 - k) * size * 1.15;
    const id = 'sub' + (S.n++);
    S.add(`<clipPath id="${id}"><rect x="0" y="${y - size * 1.05}" width="${W}" height="${size * 1.4}"/></clipPath>`);
    let sp = '';
    bl.parole.forEach((p, j) => {
      const att = t >= p.s && t < (bl.parole[j + 1]?.s ?? bl.b);
      const w = att ? 600 : 500;
      const op = t >= p.s ? 1 : 0.75;
      sp += `<tspan font-weight="${w}" fill-opacity="${op}">${p.w}</tspan> `;
    });
    S.add(`<text clip-path="url(#${id})" x="${x}" y="${y + dy}" font-size="${size}" fill="${P.inchiostro}">${sp}</text>`);
  }
}

// Cover 1080×1440: figura in alto, titolo sotto (prima linea di base y 1146), margini 10%, Manrope 800 crema, −0,04 em
export function titoloCover(S, r1, r2) {
  for (const [y, r] of [[1146, r1], [1256, r2]]) S.add(`<text class="titolo" x="108" y="${y}" font-size="100" font-weight="800" letter-spacing="-4" fill="${P.inchiostro}">${r}</text>`);
}
