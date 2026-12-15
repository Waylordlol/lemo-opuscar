// 3 · BREVE · I4.2 · I dividendi sono solo spiccioli? Rubrica «I numeri raccontano», struttura A.
// Domanda unica: quanto aggiungono i dividendi reinvestiti rispetto ai soli prezzi, a seconda degli anni? → da un quinto
// in più (10 anni) a quasi quattro volte (50 anni). Scheda D-I4.2-001 (Shiller, finestre che finiscono a settembre 2024):
// rapporto 1,19 · 1,46 · 1,73 · 2,40 · 3,87.
// Forme: anello crema = i soli prezzi (vale 1, raggio 120 px, dentro campo); disco verde = con i dividendi, area in scala al rapporto.
// A ogni orizzonte il disco cresce e lascia l'anello del passo prima (anelli concentrici). Il triangolo del tempo avanza
// sotto la linea degli anni (corsia y 1282–1312, nessuna scritta: gli anni stanno sopra la linea, a y 1250). Nella
// conclusione piccoli dischi sabbia (i dividendi) entrano nel disco e lo fanno crescere.
import { P, scritta, disc, poly, mov, ph, lerp, linea } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, k, dur, apri, chiudi, voce, anello } from './lib9.js';
export const DUR = dur(24.88, 1.2);
const CX = 504, CY = 920, R0 = 120, rr = q => R0 * Math.sqrt(q);
const Q = [1.19, 1.46, 1.73, 2.40, 3.87], ANNI = [10, 20, 30, 40, 50];
const TQ = [[0.08, 1.307], [9.68, 11.05], [12.027, 13.37], [14.4, 15.606], [16.72, 18.57]];
const TL = 1268, xa = a => X + 60 + (W - 120) * (a - 10) / 40;
export function scena(t) {
  titolo(t, 'BORSA USA · FINO AL 2024', 1e9);
  etichetta(t, 0.08, 'IN 10 ANNI, CON I DIVIDENDI REINVESTITI', 8.64); numero(t, 0.08, 'un quinto in più', 8.64);
  etichetta(t, 8.64, 'IN 20 ANNI', 11.12); numero(t, 9.68, 'quasi la metà in più', 11.12);
  etichetta(t, 11.12, 'IN 30 ANNI', 13.44); numero(t, 12.027, 'quasi tre quarti', 13.44);
  etichetta(t, 13.44, 'IN 40 ANNI', 15.68); numero(t, 14.4, 'più del doppio', 15.68);
  etichetta(t, 15.68, 'IN 50 ANNI', 18.64); numero(t, 16.72, 'quasi 4 volte', 18.64);
  etichetta(t, 18.64, 'ANELLO: SOLI PREZZI · DISCO: CON I DIVIDENDI', 1e9);

  // linea degli anni: tacche e numeri sopra la linea, il triangolo sotto
  linea(t, 1.4, 3.0, X + 40, TL, X + W - 40, TL, 5, P.crema);
  ANNI.forEach((a, i) => { linea(t, 1.8 + i * 0.15, 2.2 + i * 0.15, xa(a), TL - 12, xa(a), TL, 3, P.crema);
    scritta(t, 2.0 + i * 0.15, xa(a), TL - 22, 22, 600, a === 50 ? '50 ANNI' : String(a), { di: 0.3, anchor: 'middle' }); });
  let pa = 10; for (let i = 1; i < 5; i++) pa = lerp(pa, ANNI[i], mov(ph(t, TQ[i][0] - 1.0, TQ[i][0] - 0.1)));
  const kt = k(t, 2.4, 1e9, 0.4), tx = xa(pa);
  if (kt > 0) poly([[tx - 15 * kt, TL + 42], [tx + 15 * kt, TL + 42], [tx, TL + 14]], P.perno);

  apri(t, CX, CY, { a: 18.64, b: DUR - 0.25, max: 0.05 });
  // disco con i dividendi: cresce con la voce a ogni orizzonte; i passi lasciati diventano anelli sottili
  let r = rr(Q[0]) * mov(voce(t, TQ[0][0], TQ[0][1] + 0.3));
  for (let i = 1; i < 5; i++) r = lerp(r, rr(Q[i]), mov(voce(t, TQ[i][0], TQ[i][1])));
  // dividendi che rientrano (conclusione): dischi sabbia che arrivano dal bordo e si fondono nel disco
  for (let j = 0; j < 10; j++) {
    const a0 = 18.9 + j * 0.38, q = mov(ph(t, a0, a0 + 0.9)); if (q <= 0 || q >= 1) continue;
    const ang = j * 2.4, d = lerp(rr(Q[4]) + 40, rr(Q[4]) - 40, q);
    disc(CX + d * Math.cos(ang), CY + d * Math.sin(ang), 16 * (1 - q * 0.6), P.perno);
  }
  if (r > 0.5) disc(CX, CY, r, P.protagonista);
  // dentro l'anello dei soli prezzi il disco è campo: il verde pieno fuori dall'anello è la parte in più
  if (r > 0.5) disc(CX, CY, Math.min(r, R0), P.campo);
  for (let i = 0; i < 4; i++) if (t > TQ[i + 1][0]) anello(CX, CY, rr(Q[i]), 3, P.fondo);
  // i soli prezzi: anello crema fisso (vale 1)
  const ka = k(t, 0.3, 1e9, 0.5);
  if (ka > 0) anello(CX, CY, R0 * ka, 6, P.crema);
  chiudi();
}
