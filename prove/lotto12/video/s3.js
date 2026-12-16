// 3 · BREVE · P4.3 · Le case in Italia costano sempre di più? Rubrica «Falsi miti», struttura B, leva tappe della vita.
// Domanda unica: quanto pesano le case sui redditi in Italia, oggi rispetto al 2012? → 26% in meno (2015: −16%,
// 2019: −23%); i prezzi sono quasi fermi (−0,3%), i redditi sono saliti di circa un terzo (+35%).
// Scheda D-P4.3-001 (OCSE, Analytical house prices, Italia: price-to-income 2015=100; 2012 119,4 = massimo dal 1982).
// Forme: barre = rapporto prezzo/reddito per anno (4 px per punto d'indice); fantasma = la barra del 2012 sopra le altre;
// poi la bilancia: triangolo sabbia (perno), quadrato = prezzo (resta), cerchio verde = reddito (cresce, area in scala).
// Corsie: le barre crescono verso l'alto dalla base y 1300; anni scritti sotto la base.
import { P, scritta, rect, poly, mov, ph, lerp, seg } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, k, dur, apri, chiudi, voce, bordoR } from './lib9.js';
import { disc } from '/prove/video-abaco-breve/lib/abaco.js';
export const DUR = dur(25.52, 1.2);
const BASE = 1300, HP = v => v * 4.2;
const COL = [{ a: '2012', v: 119.4, x: 120, t: [6.52, 7.4] }, { a: '2015', v: 100, x: 330, t: [10.4, 11.5] },
  { a: '2019', v: 92.2, x: 540, t: [12.88, 14.2] }, { a: '2025', v: 88.1, x: 750, t: [0.16, 1.5] }];
const CW = 150;
export function scena(t) {
  titolo(t, 'ITALIA · PREZZI DELLE CASE RISPETTO AI REDDITI', 1e9);
  etichetta(t, 0.16, 'NEL 2025 RISPETTO AL 2012', 10.23); numero(t, 0.16, '26% in meno', 10.23);
  etichetta(t, 10.23, 'NEL 2015', 12.72); numero(t, 11.48, '16% in meno', 12.72);
  etichetta(t, 12.72, 'NEL 2019', 15.12); numero(t, 14.2, '23% in meno', 15.12);
  etichetta(t, 15.12, 'PREZZI DELLE CASE · DAL 2012 AL 2025', 17.17); numero(t, 16.0, 'quasi fermi', 17.17);
  etichetta(t, 17.17, 'REDDITI · DAL 2012 AL 2025', 19.84); numero(t, 18.88, 'un terzo in più', 19.84);
  etichetta(t, 19.84, 'PESO DI UNA CASA = PREZZO DIVISO REDDITO', 1e9);
  apri(t, 504, 1050, { a: 22.56, b: DUR - 0.25, max: 0.05 });
  const fuori = 1 - mov(ph(t, 14.9, 15.5));
  if (fuori > 0) {
    seg(X, BASE, X + W * fuori, BASE, 4, P.crema);
    COL.forEach((c, i) => {
      const kk = mov(voce(t, c.t[0], c.t[1])) * fuori; if (kk <= 0) return;
      rect(c.x + 3, BASE - HP(c.v) * kk, CW - 6, HP(c.v) * kk, i === 0 ? P.perno : P.protagonista);
      // fantasma: il livello del 2012 sopra le altre barre
      if (i > 0) { const kg = mov(ph(t, Math.max(c.t[0], 6.6), Math.max(c.t[0], 6.6) + 0.6)) * fuori; if (kg > 0) bordoR(c.x + 3, BASE - HP(119.4) * kg, CW - 6, HP(119.4) * kg - HP(c.v) * kk + 2, 3, P.crema); }
    });
  }
  // bilancia: perno, asta, quadrato (prezzo) e cerchio (reddito); l'asta pende verso il reddito quando cresce
  const kb = k(t, 15.3, 1e9, 0.5);
  if (kb > 0) {
    const cx = 504, ty = 1300, ay = 1150;
    poly([[cx, ay], [cx - 70 * kb, ty], [cx + 70 * kb, ty]], P.perno);
    const kr = mov(voce(t, 17.17, 18.9)), ang = lerp(0, 0.10, kr) + 0.012 * Math.sin(t * 1.3);
    const L = 300 * kb, dx = Math.cos(ang) * L, dy = Math.sin(ang) * L;
    seg(cx - dx, ay - dy, cx + dx, ay + dy, 5, P.crema);
    // quadrato del prezzo appoggiato all'estremo sinistro (lato 200, fermo: i prezzi quasi non cambiano)
    const s = 200 * kb, lx = cx - dx * 0.78, ly = ay - dy * 0.78;
    rect(lx - s / 2, ly - s - 3, s, s, P.perno);
    // cerchio del reddito: stessa area del quadrato nel 2012, poi +35%
    const r0 = 200 / Math.sqrt(Math.PI), r = r0 * Math.sqrt(lerp(1, 1.35, kr)) * kb, rx = cx + dx * 0.78, ry = ay + dy * 0.78;
    disc(rx, ry - r - 3, r, P.protagonista);
  }
  chiudi();
  if (fuori > 0) COL.forEach(c => scritta(t, c.t[0] + 0.1, c.x + CW / 2, 1340, 22, 600, c.a, { anchor: 'middle', di: 0.3, out: 14.9 }));
  scritta(t, 15.6, 324, 1340, 22, 600, 'PREZZO', { anchor: 'middle', di: 0.3 });
  scritta(t, 17.3, 684, 1340, 22, 600, 'REDDITO', { anchor: 'middle', di: 0.3 });
}
