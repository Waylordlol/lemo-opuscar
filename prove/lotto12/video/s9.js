// 9 · BREVE · I3.4 · Entrare a rate è più prudente? Rubrica «E se…?», struttura B, leva orizzonte.
// Domanda unica: quante volte investire tutto subito ha reso più che entrare a rate mensili, guardando dieci anni dopo?
// → 6 rate: 69%; 12: 72%; 24: 79%; 36: 82% delle 1.084 finestre (borsa USA dal 1926; in attesa i soldi rendono come i
// titoli di Stato a breve). Scheda D-I3.4-001 (Kenneth French, mensili Mkt-RF + RF, 1926–2026), calcolo calcoli/i34.py.
// Forme: cerchio campo = tutte le finestre di dieci anni; lancetta crema che spazza = quota in cui «tutto subito» vince
// (spicchio verde, area in scala); sotto, barre: la somma tutta insieme contro le rate che entrano una alla volta
// (la parte ancora fuori è un contorno = fantasma).
// Corsie: la lancetta e lo spicchio restano dentro il cerchio (cy 900, r 220), nessuna scritta lì; barre y 1200–1280.
import { P, scritta, rect, disc, mov, ph, lerp, seg } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, k, dur, apri, chiudi, voce, spicchio, bordoR } from './lib9.js';
export const DUR = dur(25.04, 1.2);
const CX = 504, CY = 880, R = 220, Q = [0.690, 0.723, 0.788, 0.817], TQ = [[0.07, 1.4], [12.96, 13.4], [15.2, 15.7], [17.52, 18.0]];
export function scena(t) {
  titolo(t, 'BORSA USA · DAL 1926 · RISULTATO DIECI ANNI DOPO', 1e9);
  etichetta(t, 0.07, 'TUTTO INSIEME BATTE 6 RATE MENSILI', 11.76); numero(t, 0.07, 'quasi 7 su 10', 11.76);
  etichetta(t, 11.76, 'CONTRO 12 RATE', 14.22); numero(t, 12.96, 'più di 7 su 10', 14.22);
  etichetta(t, 14.22, 'CONTRO 24 RATE', 16.40); numero(t, 15.2, 'quasi 8 su 10', 16.40);
  etichetta(t, 16.40, 'CONTRO 36 RATE', 18.72); numero(t, 17.52, 'più di 8 su 10', 18.72);
  etichetta(t, 18.72, 'A RATE, LA PARTE ANCORA DA INVESTIRE', 21.6);
  etichetta(t, 21.6, '1.084 PERIODI DI DIECI ANNI', 1e9);
  apri(t, 504, 1000, { a: 21.6, b: DUR - 0.25, max: 0.05 });
  const kc = k(t, 0.07, 1e9, 0.45);
  if (kc > 0) disc(CX, CY, R * kc, P.campo);
  let q = 0; for (let i = 0; i < 4; i++) q = lerp(q, Q[i], mov(voce(t, TQ[i][0], TQ[i][1])));
  // area spazzata: lo spicchio è la quota (angolo = quota del cerchio); leggero respiro della lancetta
  const a0 = -Math.PI / 2, a1 = a0 + Math.PI * 2 * q + 0.015 * Math.sin(t * 1.7);
  if (q > 0 && kc > 0) {
    spicchio(CX, CY, R * kc - 2, a0, a1, P.protagonista);
    seg(CX, CY, CX + (R * kc) * Math.cos(a1), CY + (R * kc) * Math.sin(a1), 4, P.crema);
    seg(CX, CY, CX, CY - R * kc, 4, P.crema);
  }
  // somma tutta insieme (barra piena) e rate: 6 pezzi, entrano uno alla volta, gli altri aspettano (contorno)
  const kb = k(t, 18.72, 1e9, 0.4);
  if (kb > 0) {
    rect(X, 1180, W * kb, 40, P.protagonista);
    const pw = W / 6;
    for (let i = 0; i < 6; i++) {
      const dentro = mov(ph(t, 19.4 + i * 0.55, 19.8 + i * 0.55));
      bordoR(X + pw * i + 2, 1240, pw - 4, 40, 2, P.crema);
      if (dentro > 0) rect(X + pw * i + 2, 1240, (pw - 4) * dentro, 40, P.perno);
    }
  }
  chiudi();
}
