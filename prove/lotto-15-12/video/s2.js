// 2 · BREVE · I8.2 · Quanto pesa un costo del 2%? Rubrica «Il costo invisibile», struttura A (risultato più forte in fondo).
// Leva: costi. Domanda unica: quanta parte del capitale finale si prende un costo annuo? Scheda D-I8.2-001 [C]:
// 10.000 € per 30 anni al 5% lordo ipotetico = 43.219 €; costi 1% = 32.434 € (−25%); costi 2% = 24.273 € (−44%).
// Scala dichiarata (solo questo video): area = euro, 43.219 € = quadrato di 600 px (10.000 € = 289 px,
// 32.434 € = 520 px, 24.273 € = 450 px). Il colore manca (#BC6F6F) è la parte presa dai costi.
// Movimento: il quadrato cresce con la voce mentre il triangolo percorre i 30 anni; i costi rosicchiano il quadrato
// dall'alto e da destra (mossa forte: il 2%); la figura si risolve: dentro resta il contorno dei 10.000 versati,
// la fascia rossa è presa anche dai guadagni. Corsie: le scritte della linea del tempo stanno a destra. Mai fermo.
import { P, rect, poly, scritta, rev, mov, ph, lerp, linea } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, titolo, etichetta, numero, k, dur, apri, chiudi, voce, traccia, bordo } from './lib9.js';
export const DUR = dur(23.12, 1.2);
const L = 600, sc = e => L * Math.sqrt(e / 43219);
const S10 = sc(10000), S1 = sc(32434), S2 = sc(24273);      // 289 · 520 · 450
const B = 1270, x0 = X, y0 = B - L;
export function scena(t) {
  titolo(t, 'INVESTIRE · COSTI', 1e9);
  etichetta(t, 0.16, 'INVESTITI PER 30 ANNI', 3.12);
  numero(t, 0.16, '10.000 €', 4.16);
  etichetta(t, 3.12, 'CON UN RENDIMENTO IPOTETICO', 5.44);
  numero(t, 4.16, "5% l'anno", 6.64);
  etichetta(t, 5.44, 'DOPO 30 ANNI', 8.457);
  numero(t, 6.64, 'oltre 43.000 €', 8.93);
  etichetta(t, 8.457, "CON COSTI DELL'1% L'ANNO", 12.56);
  numero(t, 8.93, '1% di costi', 11.44);
  numero(t, 11.44, 'circa 32.000 €', 14.68);
  etichetta(t, 12.56, 'UN QUARTO IN MENO', 13.84);
  etichetta(t, 13.84, 'CON COSTI DEL 2%', 17.52);
  numero(t, 14.68, '2% di costi', 16.28);
  numero(t, 16.28, 'poco più di 24.000 €', 17.52);
  etichetta(t, 17.52, 'RISPETTO A ZERO COSTI', 19.04);
  numero(t, 17.52, 'quasi metà in meno', 1e9, 140);
  etichetta(t, 19.04, 'OGNI ANNO IL COSTO SI PRENDE', 21.28);
  etichetta(t, 21.28, 'ANCHE I GUADAGNI DEGLI ANNI PRIMA', 1e9);

  apri(t, 384, 970, { a: 23.12, b: DUR - 0.25, max: 0.05 });
  // —— il capitale cresce con la voce: 10.000 → 43.219 ——
  const k10 = k(t, 0.16, 1e9, 0.5);
  const cresci = voce(t, 3.4, 7.52);
  const s = lerp(S10 * k10, L, mov(cresci));
  if (t < 8.6) rect(x0, B - s, s, s, P.protagonista);
  traccia(t, 5.44, 7.6, x0, y0, L, L, 3, P.crema);           // il contorno dei 43.000 resta: misura di quello che manca
  // —— linea del tempo, lunga quanto il lato: 30 anni ——
  linea(t, 1.36, 2.96, x0, B + 14, x0 + L, B + 14, 5, P.crema, 8.4, 9.1);
  for (let i = 1; i <= 30; i++) linea(t, 1.36 + i * 0.05, 1.6 + i * 0.05, x0 + i * L / 30, B + 14, x0 + i * L / 30, B + 30, 2, P.crema, 8.4, 9.1);
  scritta(t, 2.2, x0 + L + 44, B + 38, 22, 600, '30 ANNI', { out: 8.4, di: 0.3 });
  const kt = k(t, 2.4, 8.4, 0.4), tx = x0 + L * mov(cresci);
  if (kt > 0) poly([[tx - 16 * kt, B + 50], [tx + 16 * kt, B + 50], [tx, B + 20]], P.perno);
  // —— i costi: la fascia rossa si mangia il quadrato (1%, poi 2%: mossa forte) ——
  if (t >= 8.6) {
    rect(x0, y0, L, L, P.manca);
    const q = lerp(lerp(L, S1, mov(voce(t, 10.3, 12.4))), S2, mov(ph(t, 15.6, 17.3)));
    rect(x0, B - q, q, q, P.protagonista);
    scritta(t, 10.3, x0, y0 - 22, 22, 600, 'IN ROSSO: LA PARTE PRESA DAI COSTI', { di: 0.3 });
  }
  if (t > 7.6) bordo(x0, y0, L, 3, P.crema);
  // —— la figura si risolve: dentro, il contorno dei 10.000 versati; il resto del verde sono i guadagni ——
  if (t > 19.0) {
    traccia(t, 19.36, 20.5, x0, B - S10, S10, S10, 4, P.crema);
    scritta(t, 19.8, x0 + 16, B - S10 + 36, 22, 600, 'VERSATI', { di: 0.3, fill: P.suPieno });
    scritta(t, 21.7, x0 + S10 + 16, B - S10 + 36, 22, 600, 'GUADAGNI', { di: 0.3, fill: P.suPieno });
  }
  chiudi();
}
