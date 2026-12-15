// Lotto 9 · aiuti comuni (copia di lib8) + «sempre in movimento» (Gianluca, 14/12/2026). t = secondi della voce.
import { P, add, rect, disc, scritta, rev, usc, ph, cl, lerp, mov, larghezza } from '/prove/video-abaco-breve/lib/abaco.js';
export { P };
export const X = 84, W = 840;                 // area sicura x 84–924
const F = { di: 0.3 };
// scritta che si adatta alla larghezza utile (mai oltre 840 px)
export function fit(txt, max, w, min = 14) {
  let s = max; const ls = k => (w >= 800 ? -0.04 * k : w === 600 ? 0.14 * k : 0);
  while (s > min && larghezza(txt, s, w, ls(s)) > W) s -= 1; return s;
}
export const titolo = (t, txt, out) => scritta(t, 0.0, X, 330, fit(txt, 26, 600), 600, txt, { out, ...F });
const prima = out => (out > 1e8 ? out : out - 0.4);   // l'uscita finisce quando entra la scritta successiva
export const etichetta = (t, a, txt, out) => scritta(t, a, X, 392, fit(txt, 24, 600), 600, txt, { out: prima(out), ...F });
export const numero = (t, a, txt, out, max = 160) => scritta(t, a, X, 570, fit(txt, max, 800), 800, txt, { out: prima(out), ...F });
export function chiusura(t, a, righe, out) {
  const s = Math.min(...righe.map(r => fit(r, 110, 800)));
  righe.forEach((r, i) => scritta(t, a + i * 0.12, X, 570 + i * Math.round(s * 1.1), s, 800, r, { out, di: 0.25 }));
}
// presenza di una forma: entra in [a, a+d], esce in [b, b+0.35]
export const k = (t, a, b = 1e9, d = 0.45) => rev(ph(t, a, a + d)) * (1 - usc(ph(t, b, b + 0.35)));
// quadrato che cresce dal centro
export const quad = (x, y, s, kk, c) => { const q = s * kk; rect(x + (s - q) / 2, y + (s - q) / 2, q, q, c); };
export const bordo = (x, y, s, w, c) => add(`<rect x="${(x + w / 2).toFixed(2)}" y="${(y + w / 2).toFixed(2)}" width="${(s - w).toFixed(2)}" height="${(s - w).toFixed(2)}" fill="none" stroke="${c}" stroke-width="${w}"/>`);
// griglia 10×10: ogni cella parte vuota (griglia) e prende il colore dello strato più recente già entrato
// strati: [{ da, a, c, t0, dt }] celle da..a-1 colorate a partire da t0 (+ dt per cella)
export function griglia100(t, y0, ent, out, strati, s = 56, g = 8) {
  const x0 = X + (W - (10 * s + 9 * g)) / 2;
  for (let i = 0; i < 100; i++) {
    const x = x0 + (i % 10) * (s + g), y = y0 + Math.floor(i / 10) * (s + g);
    const kk = k(t, ent + i * 0.006, out + (99 - i) * 0.003, 0.35); if (kk <= 0) continue;
    quad(x, y, s, kk, P.griglia);
    for (const st of strati) if (i >= st.da && i < st.a) {
      const kc = rev(ph(t, st.t0 + (i - st.da) * (st.dt ?? 0.012), st.t0 + (i - st.da) * (st.dt ?? 0.012) + 0.3));
      if (kc > 0) quad(x, y, s, kk * kc, st.c);
    }
  }
}
export const semidisco = (cx, cy, r, f) => { if (r > 0.2) add(`<path d="M ${(cx - r).toFixed(2)} ${cy.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 ${(cx + r).toFixed(2)} ${cy.toFixed(2)} Z" fill="${f}"/>`); };
export const anello = (cx, cy, r, w, c) => { if (r > w) add(`<circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="${(r - w / 2).toFixed(2)}" fill="none" stroke="${c}" stroke-width="${w}"/>`); };
// durata: fine voce + coda; nella coda la figura conclusiva continua ad avvicinarsi lentissima (niente fermo)
export const dur = (fine, coda = 1.2) => Math.round((0.25 + fine + coda) * 30) / 30;

// —— sempre in movimento (14/12/2026): la grafica non sta mai ferma ——
// respiro: la figura ondeggia piano (scala ±amp, deriva orizzontale ±dx) con due periodi diversi, così non è mai ferma;
// spinta: avvicinamento lento a partire da a (fino a +max alla fine). Tutto dentro <g>, i testi restano fuori.
const TAU = Math.PI * 2;
export function apri(t, cx, cy, o = {}) {
  const amp = o.amp ?? 0.02, per = o.per ?? 6.4, dx = o.dx ?? 9;
  const s = (1 + amp * Math.sin(TAU * t / per)) * (1 + (o.max ?? 0.05) * cl((t - (o.a ?? 1e9)) / ((o.b ?? 1e9 + 1) - (o.a ?? 1e9))));
  const x = dx * Math.sin(TAU * t / (per * 1.37) + 1.1);
  add(`<g transform="translate(${(cx + x).toFixed(2)} ${cy}) scale(${s.toFixed(5)}) translate(${-cx} ${-cy})">`);
}
export const chiudi = () => add('</g>');
// crescita con la voce: 0→1 lineare mentre la voce dice le parole tra a e b
export const voce = (t, a, b) => cl((t - a) / (b - a));
// contorno di un rettangolo che si traccia in [a, b] (quattro lati in fila)
export function traccia(t, a, b, x, y, w, h, sw, c) {
  const k = mov(ph(t, a, b)) * 4; if (k <= 0) return;
  const L = [[x, y, x + w, y], [x + w, y, x + w, y + h], [x + w, y + h, x, y + h], [x, y + h, x, y]];
  L.forEach((l, i) => { const q = cl(k - i); if (q > 0) add(`<line x1="${l[0].toFixed(2)}" y1="${l[1].toFixed(2)}" x2="${lerp(l[0], l[2], q).toFixed(2)}" y2="${lerp(l[1], l[3], q).toFixed(2)}" stroke="${c}" stroke-width="${sw}" stroke-linecap="square"/>`); });
}

// —— repertorio di forme (Gianluca, 15/12/2026): spicchi, semicerchi su e giù, archi, croce del compasso ——
import { add as _add, seg as _seg } from '/prove/video-abaco-breve/lib/abaco.js';
const _p = (cx, cy, r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
export function spicchio(cx, cy, r, a0, a1, f) {
  if (r < 0.3 || a1 - a0 < 0.001) return;
  if (a1 - a0 >= Math.PI * 2 - 1e-4) { _add(`<circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="${r.toFixed(2)}" fill="${f}"/>`); return; }
  const [x0, y0] = _p(cx, cy, r, a0), [x1, y1] = _p(cx, cy, r, a1);
  _add(`<path d="M${cx.toFixed(2)},${cy.toFixed(2)} L${x0.toFixed(2)},${y0.toFixed(2)} A${r.toFixed(2)},${r.toFixed(2)} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1.toFixed(2)},${y1.toFixed(2)} Z" fill="${f}"/>`);
}
// semicerchio appoggiato alla linea y: su = sopra la linea, altrimenti sotto
export function semi(cx, cy, r, su, f) { if (r > 0.3) _add(`<path d="M${(cx - r).toFixed(2)},${cy.toFixed(2)} A${r.toFixed(2)},${r.toFixed(2)} 0 0 ${su ? 1 : 0} ${(cx + r).toFixed(2)},${cy.toFixed(2)} Z" fill="${f}"/>`); }
export const croce = (x, y, c, s = 12) => { _seg(x - s, y, x + s, y, 2, c); _seg(x, y - s, x, y + s, 2, c); };
// —— lotto 11: contorno di rettangolo (fantasma di una barra) ——
export const bordoR = (x, y, w, h, sw, c) => { if (w > sw && h > sw) _add(`<rect x="${(x + sw / 2).toFixed(2)}" y="${(y + sw / 2).toFixed(2)}" width="${(w - sw).toFixed(2)}" height="${(h - sw).toFixed(2)}" fill="none" stroke="${c}" stroke-width="${sw}"/>`); };
