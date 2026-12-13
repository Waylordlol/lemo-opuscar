// Lotto 7 · aiuti comuni (prova: chiusura sul dato più forte) (breve, medio, lungo; mappa v3). t = secondi della voce.
import { P, add, rect, disc, scritta, rev, usc, ph, larghezza } from '/prove/video-abaco-breve/lib/abaco.js';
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
// coda: l’ultimo dato resta fermo, con la forma completa, fino all’ultimo fotogramma
export const dur = (fine, coda = 1.5) => Math.round((0.25 + fine + coda) * 30) / 30;   // fermo finale sul dato più forte
