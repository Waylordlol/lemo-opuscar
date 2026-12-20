// 1 · BREVE · P7.3 · Gli anziani sono i più poveri? Rubrica «Controintuitivo», struttura A, leva tappe della vita.
// Domanda unica: in Italia chi rischia di più la povertà, per età? → 65+ 17 su 100, 18–64 18, sotto i 18 anni 23
// (quasi 1 su 4); nel 2005 gli anziani stavano peggio degli adulti (22,7 contro 16,6). Scheda D-P7.3-002 (Eurostat ilc_li02).
// Forme: tre barre (rettangoli) = quota a rischio, 22 px per punto, con un cerchio in cima (la persona) che sale con la
// barra; contorni crema = fantasma del 2005; triangoli sabbia = pendenza 2005 → 2025. Corsie: colonne delle barre
// (x 124–324, 440–640, 756–956 ristrette a 904) da y 640 a 1250 senza scritte; nomi delle fasce sotto la base (y 1300).
import { P, rect, disc, poly, mov, ph, lerp, linea } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, etichetta, numero, k, dur, apri, chiudi, voce, bordoR } from './lib9.js';
import { pic } from './lib13.js';
export const DUR = dur(23.52, 1.2);
const B = 1250, PX = 22, BW = 180, R = 26;
const C = [ // fascia, valore 2025, valore 2005, x, tempo di crescita
  { n: 'OLTRE 65 ANNI', v: 17.2, o: 22.7, x: 104, a: 7.28 },
  { n: '18–64 ANNI', v: 18.1, o: 16.6, x: 390, a: 12.72 },
  { n: 'SOTTO 18 ANNI', v: 23.2, o: 24.7, x: 676, a: 15.2 },
];
export function scena(t) {
  etichetta(t, 0.08, 'RISCHIO DI POVERTÀ · ITALIA', 5.6);
  etichetta(t, 5.6, 'RISCHIO DI POVERTÀ · ITALIA · 2025', 17.92);
  numero(t, 7.28, '17 su 100', 10.72); numero(t, 12.72, '18 su 100', 13.84);
  numero(t, 15.2, '23 su 100', 16.08); numero(t, 16.08, 'quasi 1 su 4', 17.92);
  etichetta(t, 17.92, 'CONTORNO = 2005 · PIENO = 2025', 1e9);
  apri(t, 540, 1000, { a: 17.92, b: DUR - 0.25, max: 0.05 });
  linea(t, 0.3, 1.2, X, B + 3, X + W, B + 3, 3, P.crema);
  C.forEach((c, i) => {
    const cx = c.x + BW / 2, ke = k(t, 0.6 + i * 0.5, 1e9, 0.5);
    // la persona arriva rotolando sulla base durante la domanda
    const xr = lerp(cx - 60, cx, mov(ph(t, 0.6 + i * 0.5, 1.6 + i * 0.5)));
    const g = mov(voce(t, c.a - 0.4, c.a + 0.9)), h = c.v * PX * g;
    const on = t >= c.a - 0.4 && t < 17.92 && (i === 2 || t < C[i + 1].a - 0.4);
    rect(c.x, B - h, BW, h, on ? P.protagonista : P.campo);
    disc(g > 0 ? cx : xr, B - h - R, R * ke, on ? P.protagonista : P.campo);
    // fantasma 2005
    const kf = mov(ph(t, 17.92 + i * 0.25, 18.9 + i * 0.25));
    if (kf > 0) { const ho = c.o * PX; bordoR(c.x - 6, B - ho * kf, BW + 12, ho * kf, 3, P.crema); }
    // pendenza 2005 → 2025: triangolo che scende (anziani) o sale (adulti, ragazzi)
    const kt = mov(ph(t, 21.36 + i * 0.2, 22.3 + i * 0.2));
    if (kt > 0 && i < 2) {
      const y1 = B - c.o * PX, y2 = B - c.v * PX, xx = c.x + BW + 14, w = 46 * kt;
      poly([[xx, Math.min(y1, y2)], [xx + w, Math.min(y1, y2)], [xx + (y1 < y2 ? 0 : w), Math.max(y1, y2)]], i === 0 ? P.perno : P.secondario);
    }
  });
  chiudi();
  C.forEach((c, i) => pic(t, 1.0 + i * 0.5, c.x + BW / 2, B + 50, c.n, { anchor: 'middle', size: 20 }));
}
