// ABACO · grammatica Bauhaus su fondo verde scuro, palette «Pieni attenuati» (v1).
// Motore comune ai tre video: SVG ridisegnato a ogni fotogramma, deterministico in t.
export const P = {
  fondo: '#0F2929', crema: '#F4F2EF', suPieno: '#0F2929',
  protagonista: '#208F4C', manca: '#BC6F6F', perno: '#C69D71', campo: '#4F9075', secondario: '#B5FFCF',
  griglia: 'rgba(244,242,239,0.14)',
  evid: '#6BBC95', // parola detta nei sottotitoli: menta ABACO (11/12/2026, richiesta di Gianluca)
};
if (typeof location !== 'undefined') { const q = new URLSearchParams(location.search).get('evid'); if (q) P.evid = '#' + q; }
// Scala del brand: 140.000 € = quadrato di 360 px (area = cifra)
export const PX2_PER_EURO = 360 * 360 / 140000;
export const lato = eur => Math.sqrt(eur * PX2_PER_EURO);
export const raggio = eur => Math.sqrt(eur * PX2_PER_EURO / Math.PI);

export const cl = x => Math.max(0, Math.min(1, x));
function bez(x1, y1, x2, y2) {
  return t => { if (t <= 0) return 0; if (t >= 1) return 1; let lo = 0, hi = 1, u = t;
    for (let i = 0; i < 28; i++) { u = (lo + hi) / 2; const x = 3 * (1 - u) ** 2 * u * x1 + 3 * (1 - u) * u * u * x2 + u ** 3; if (x < t) lo = u; else hi = u; }
    return 3 * (1 - u) ** 2 * u * y1 + 3 * (1 - u) * u * u * y2 + u ** 3; };
}
export const rev = bez(.16, 1, .3, 1), mov = bez(.65, 0, .35, 1), usc = bez(.5, 0, .75, 0);
export const ph = (t, a, b) => cl((t - a) / (b - a));
// presenza: entra in [a, a+di] con la rivelazione, esce in [b, b+du] con l'uscita; 0..1
export const vita = (t, a, b = 1e9, di = 0.6, du = 0.45) => rev(ph(t, a, a + di)) * (1 - usc(ph(t, b, b + du)));
export const lerp = (a, b, k) => a + (b - a) * k;

export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
let H = '', CID = 0;
export const begin = () => { H = ''; CID = 0; };
export const out = () => H;
export const add = s => { H += s; };

export const rect = (x, y, w, h, f) => { if (w > 0.2 && h > 0.2) add(`<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}" fill="${f}"/>`); };
export const disc = (cx, cy, r, f) => { if (r > 0.2) add(`<circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="${r.toFixed(2)}" fill="${f}"/>`); };
export const poly = (pts, f) => add(`<polygon points="${pts.map(p => p.map(v => v.toFixed(2)).join(',')).join(' ')}" fill="${f}"/>`);
export const seg = (x1, y1, x2, y2, w, c) => add(`<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="butt"/>`);
// linea che si traccia in [a,b] e si ritira da un capo all'altro in [c,d]
export function linea(t, a, b, x1, y1, x2, y2, w, col, c = 1e9, d = 1e9 + 1) {
  const k = mov(ph(t, a, b)), r = mov(ph(t, c, d)); if (k <= 0 || r >= 1) return;
  seg(lerp(x1, x2, r), lerp(y1, y2, r), lerp(x1, x2, k), lerp(y1, y2, k), w, col);
}
// testo che sale da una fessura sulla sua linea di base, e ci ridiscende all'uscita (mai dissolvenze)
export function scritta(t, a, x, y, size, w, txt, o = {}) {
  const b = o.out ?? 1e9;
  const kin = rev(ph(t, a, a + (o.di ?? 0.55))), kout = usc(ph(t, b, b + 0.4));
  const k = kin * (1 - kout); if (k <= 0.001) return;
  const dy = (1 - k) * size * 1.15;
  const id = 'c' + (CID++);
  const ls = o.ls ?? (w >= 800 ? -0.04 * size : w === 600 ? 0.14 * size : 0);
  add(`<clipPath id="${id}"><rect x="-10" y="${(y - size * 1.1).toFixed(1)}" width="1100" height="${(size * 1.42).toFixed(1)}"/></clipPath>`);
  add(`<text clip-path="url(#${id})" x="${x}" y="${(y + dy).toFixed(2)}" font-size="${size}" font-weight="${w}" fill="${o.fill || P.crema}" text-anchor="${o.anchor || 'start'}" letter-spacing="${ls.toFixed(2)}">${esc(txt)}</text>`);
}

// —— misura del testo (per i sottotitoli e per le cover) ——
const cv = document.createElement('canvas').getContext('2d');
export function larghezza(txt, size, w, ls = 0) { cv.font = `${w} ${size}px Manrope`; return cv.measureText(txt).width + ls * txt.length; }

// —— sottotitoli: dai tempi parola per parola della trascrizione ElevenLabs ——
// angolo fisso in basso a sinistra, sotto l'area della grafica; Manrope 500, parola detta 600; barra protagonista sul bordo sinistro
const SUB = { x: 108, y1: 1452, y2: 1508, size: 40, maxW: 800 };
export function blocchiSottotitoli(words, off) {
  const ws = words.filter(w => w.type === 'word').map(w => ({ ...w, start: w.start + off, end: w.end + off }));
  const blocks = []; let cur = [];
  const len = arr => arr.map(w => w.text).join(' ').length;
  const flush = () => { if (cur.length) blocks.push(cur); cur = []; };
  for (const w of ws) {
    cur.push(w);
    const endS = /[.?!:]$/.test(w.text), endC = /[,;]$/.test(w.text);
    if (endS && len(cur) > 12) flush();
    else if (endC && len(cur) > 30) flush();
    else if (len(cur) > 62) flush();
  }
  flush();
  // impagina ogni blocco su 1 o 2 righe, larghezze misurate al peso 600 (la parola evidenziata non sposta le altre)
  return blocks.map((b, i) => {
    const sp = larghezza(' ', SUB.size, 600);
    const lines = [[]]; let wcur = 0;
    for (const w of b) { const ww = larghezza(w.text, SUB.size, 600);
      if (wcur > 0 && wcur + sp + ww > SUB.maxW) { lines.push([]); wcur = 0; }
      lines[lines.length - 1].push({ ...w, x: wcur, ww }); wcur += (wcur > 0 ? 0 : 0) + ww + sp; }
    const t0 = b[0].start - 0.05, next = blocks[i + 1] ? blocks[i + 1][0].start + off * 0 - 0.05 : 1e9;
    const t1 = Math.min(b[b.length - 1].end + 0.6, next);
    return { t0, t1, lines, text: b.map(w => w.text).join(' ') };
  });
}
export function sottotitoli(t, blocks) {
  const b = blocks.find(b => t >= b.t0 && t < b.t1); if (!b) return;
  const n = b.lines.length, top = n === 1 ? SUB.y1 : SUB.y1, bottom = n === 1 ? SUB.y1 : SUB.y2;
  rect(84, top - SUB.size * 0.82, 6, bottom - top + SUB.size * 1.02, P.protagonista);
  b.lines.forEach((ln, i) => ln.forEach(w => {
    const on = t >= w.start - 0.02 && t < w.end + 0.08;
    add(`<text x="${(SUB.x + w.x).toFixed(1)}" y="${i ? SUB.y2 : SUB.y1}" font-size="${SUB.size}" font-weight="${on ? 600 : 500}" fill="${on ? P.evid : P.crema}">${esc(w.text)}</text>`);
  }));
}
export function srt(blocks) {
  const f = s => { const ms = Math.round(s * 1000), h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, se = Math.floor(ms / 1000) % 60, r = ms % 1000;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(se).padStart(2, '0')},${String(r).padStart(3, '0')}`; };
  return blocks.map((b, i) => `${i + 1}\n${f(b.t0)} --> ${f(b.t1)}\n${b.lines.map(l => l.map(w => w.text).join(' ')).join('\n')}\n`).join('\n');
}

// —— pagina ——
// le scene sono scritte sui tempi della prima voce: con una voce nuova si rimappa il tempo parola per parola
export function mappa(nuove, vecchie) {
  const A = nuove.filter(w => w.type === 'word').map(w => w.start), B = vecchie.filter(w => w.type === 'word').map(w => w.start);
  A.push(nuove[nuove.length - 1].end); B.push(vecchie[vecchie.length - 1].end);
  return t => { if (t <= A[0]) return t - A[0] + B[0]; const n = A.length - 1; if (t >= A[n]) return t - A[n] + B[n];
    let i = 0; while (A[i + 1] < t) i++; return B[i] + (t - A[i]) * (B[i + 1] - B[i]) / (A[i + 1] - A[i]); };
}
export async function avvia({ dur, words, vecchie, off = 0.25, scena, w = 1080, h = 1920 }) {
  if (vecchie) { const m = mappa(words, vecchie), coda = dur - off - vecchie[vecchie.length - 1].end;
    dur = Math.round((off + words[words.length - 1].end + coda) * 30) / 30; const sc = scena; scena = (tv, t) => sc(m(tv), t); }
  const svg = document.getElementById('s');
  svg.setAttribute('width', w); svg.setAttribute('height', h); svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  await Promise.all([300, 500, 600, 800].map(p => document.fonts.load(`${p} 40px Manrope`)));
  const blocks = words ? blocchiSottotitoli(words, off) : [];
  window.DUR = dur; window.SRT = srt(blocks); window.BLOCKS = blocks;
  window.render = t => {
    begin(); rect(0, 0, w, h, P.fondo);
    scena(t - off, t);
    if (words) sottotitoli(t, blocks);
    svg.innerHTML = out();
  };
  window.render(0); window.READY = true;
}
