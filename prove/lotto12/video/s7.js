// 7 · BREVE · P3.1 · L'inflazione è sempre più o meno la stessa? Rubrica «Controintuitivo», struttura B, leva inflazione.
// Domanda unica: quanto salivano i prezzi in Italia ogni anno, decennio per decennio? → 14% negli anni 70, quasi 10 negli
// 80, quasi 4 nei 90, 2 nei 2000, 1 nei 2010, di nuovo 3,5 dal 2020 al 2025.
// Scheda D-P3.1-003 (OCSE, indice dei prezzi al consumo Italia, medie annue; crescita media composta per decennio:
// 13,8 · 9,6 · 3,8 · 2,2 · 1,0 · 3,6%), calcolo calcoli/p31.py.
// Forme: un semicerchio per decennio sulla linea (area in scala: r = 28,5·√%); triangolo sabbia = il tempo che scorre;
// arco crema = un piano di trent'anni che abbraccia tre decenni.
// Corsie: il triangolo corre sulla fascia y 1010–1050 sopra i semicerchi (nessuna scritta lì); decenni sotto la linea.
import { P, scritta, poly, mov, ph, lerp, linea, add } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, k, dur, apri, chiudi, voce, semi } from './lib9.js';
export const DUR = dur(23.92, 1.2);
const V = [13.79, 9.64, 3.75, 2.17, 1.0, 3.6], LAB = ['70', '80', '90', '2000', '2010', '2020–25'];
const TV = [[0.16, 0.9], [9.4, 10.2], [11.64, 12.3], [14.0, 14.4], [1.28, 1.8], [16.4, 17.1]];
const LY = 1250, rr = v => 28.5 * Math.sqrt(v);
const CX = (() => { const o = []; let x = X + 6; V.forEach(v => { const r = rr(v); o.push(x + r); x += 2 * r + 14; }); return o; })();
export function scena(t) {
  titolo(t, 'ITALIA · QUANTO SALIVANO I PREZZI, IN MEDIA OGNI ANNO', 1e9);
  etichetta(t, 0.16, 'DAGLI ANNI 70 AGLI ANNI 2010', 8.24); numero(t, 0.16, 'da 14% a 1%', 8.24);
  etichetta(t, 8.24, 'ANNI 80', 10.72); numero(t, 9.40, 'quasi 10%', 10.72);
  etichetta(t, 10.72, 'ANNI 90', 12.88); numero(t, 11.64, 'quasi 4%', 12.88);
  etichetta(t, 12.88, 'ANNI 2000', 14.70); numero(t, 14.0, '2%', 14.70);
  etichetta(t, 14.70, 'DAL 2020 AL 2025', 17.6); numero(t, 16.4, '3,5%', 17.6);
  etichetta(t, 17.6, 'MEDIA ANNUA PER DECENNIO · INDICE DEI PREZZI OCSE', 1e9);
  apri(t, 504, 1100, { a: 20.8, b: DUR - 0.25, max: 0.05 });
  linea(t, 0.2, 1.0, X, LY, X + W, LY, 4, P.crema);
  V.forEach((v, i) => { const kk = mov(voce(t, TV[i][0], TV[i][1])); if (kk > 0) semi(CX[i], LY, rr(v) * kk, true, i === 5 ? P.perno : P.protagonista); });
  // il tempo che scorre: triangolo sabbia che passa sopra i decenni, poi abbraccia un piano di trent'anni (anni 80–2000)
  const kt = k(t, 17.6, 1e9, 0.4);
  if (kt > 0) {
    const x = lerp(CX[0], CX[5], mov(ph(t, 17.7, 20.6))) + 6 * Math.sin(t * 2);
    poly([[x - 16 * kt, 1010], [x + 16 * kt, 1010], [x, 1010 + 30 * kt]], P.perno);
  }
  // arco di trent'anni: da metà anni 80 a metà anni 2000 (tre decenni)
  const ka = mov(ph(t, 18.4, 20.0));
  if (ka > 0) {
    const x1 = CX[1], x2 = CX[3], r = (x2 - x1) / 2, cxA = (x1 + x2) / 2, cyA = LY - 150;
    const a0 = Math.PI, a1 = Math.PI + Math.PI * ka;
    const p0 = [cxA + r * Math.cos(a0), cyA + r * 0.35 * Math.sin(a0)], p1 = [cxA + r * Math.cos(a1), cyA + r * 0.35 * Math.sin(a1)];
    add(`<path d="M${p0[0].toFixed(2)},${p0[1].toFixed(2)} A${r.toFixed(2)},${(r * 0.35).toFixed(2)} 0 0 1 ${p1[0].toFixed(2)},${p1[1].toFixed(2)}" fill="none" stroke="${P.crema}" stroke-width="4"/>`);
  }
  chiudi();
  LAB.forEach((s, i) => scritta(t, TV[i][0], CX[i], 1296, 19, 600, s, { anchor: 'middle', di: 0.3 }));
}
