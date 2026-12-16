// 2 · BREVE · R7.2 · La rata piccola costa poco? Rubrica «Il costo invisibile», struttura A, leva debito.
// Domanda unica: quanto costa saldare 3.000 € presi con la carta a rate, se la rata scende? → 294 € con 200 al mese,
// 653 con 100, 1.894 con 50; con 40 servono 157 mesi (13 anni) e si restituiscono 6.274 €, più del doppio.
// Scheda D-R7.2-004 (BCE MIR, credito esteso su carte di credito alle famiglie, Italia, ottobre 2026: 13,89% annuo),
// calcolo calcoli/r72.py (rata fissa, tasso costante, nessuna spesa né nuovo acquisto).
// Forme: disco crema a contorno = il debito di 3.000 € (r 120, area in scala); disco sabbia = interessi totali (stessa
// scala) che cresce a ogni rata; croce = «più»; barre verdi = mesi per finire di pagare (157 mesi = 840 px);
// area campo = debito che resta, mese per mese, con la rata da 40 € (piano che scende piano).
// Corsie: barre e area nella fascia y 1080–1300, senza scritte; le etichette dei dischi stanno sotto i dischi (y 1030).
import { P, scritta, rect, poly, mov, ph, lerp } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, k, dur, apri, chiudi, voce, anello, croce } from './lib9.js';
import { disc } from '/prove/video-abaco-breve/lib/abaco.js';
export const DUR = dur(26.24, 1.2);
const R0 = 120, rI = v => R0 * Math.sqrt(v / 3000);
const INT = [294, 653, 1894, 3274], MESI = [17, 37, 98, 157], TI = [[0.08, 1.4], [11.68, 12.9], [14.08, 16.0], [18.36, 19.2]];
const BY = [1090, 1140, 1190, 1240];
// debito che resta con la rata da 40 € (tasso mensile da 13,89% annuo)
const im = Math.pow(1.1389, 1 / 12) - 1, RES = []; { let d = 3000; for (let m = 0; m <= 157; m++) { RES.push(Math.max(0, d)); d = d * (1 + im) - 40; } }
export function scena(t) {
  titolo(t, 'CARTA DI CREDITO A RATE · ITALIA, OTTOBRE 2026', 1e9);
  etichetta(t, 0.08, 'INTERESSI · RATA DA 200 € AL MESE', 4.64); numero(t, 0.08, 'poco meno di 300 €', 4.64);
  etichetta(t, 4.64, 'TASSO MEDIO 13,89% L’ANNO', 11.68); numero(t, 5.84, '3.000 €', 11.68);
  etichetta(t, 11.68, 'INTERESSI · RATA DA 100 €', 14.08); numero(t, 12.61, '650 €', 14.08);
  etichetta(t, 14.08, 'INTERESSI · RATA DA 50 €', 17.04); numero(t, 15.12, 'quasi 1.900 €', 17.04);
  etichetta(t, 17.04, 'RATA DA 40 € · 157 MESI', 21.6); numero(t, 18.36, '13 anni', 20.4);
  numero(t, 20.4, 'più del doppio', 21.6);
  etichetta(t, 21.6, 'INTERESSI DEL PRIMO MESE: 33 € SU UNA RATA DA 40 €', 1e9);
  apri(t, 504, 1000, { a: 21.6, b: DUR - 0.25, max: 0.05 });
  // debito: contorno crema, interessi: disco sabbia che cresce di rata in rata
  const kd = k(t, 0.3, 1e9, 0.5); if (kd > 0) anello(300, 840, R0 * kd, 4, P.crema);
  let r = 0; for (let i = 0; i < 4; i++) r = lerp(r, rI(INT[i]), mov(voce(t, TI[i][0], TI[i][1])));
  if (r > 0) disc(708, 840, r, P.perno);
  const kc = k(t, 19.4, 1e9, 0.4); if (kc > 0) croce(504, 840, P.crema, 22 * kc);
  scritta(t, 0.6, 300, 1030, 22, 600, 'DEBITO', { anchor: 'middle', di: 0.3 });
  scritta(t, 1.0, 708, 1030, 22, 600, 'INTERESSI', { anchor: 'middle', di: 0.3 });
  // mesi per finire di pagare: una barra per rata
  for (let i = 0; i < 4; i++) {
    const kb = mov(ph(t, TI[i][0] + 0.2, TI[i][1] + 0.6)) * (1 - mov(ph(t, 21.3, 21.8))); if (kb <= 0) continue;
    rect(X, BY[i], W * MESI[i] / 157 * kb, 36, P.protagonista);
  }
  // conclusione: il debito che resta con la rata da 40 €, mese per mese (3.000 € = 220 px)
  const ka = mov(ph(t, 21.8, 24.6));
  if (ka > 0) {
    const n = Math.max(2, Math.round(157 * ka)), pts = [[X, 1300]];
    for (let m = 0; m <= n; m++) pts.push([X + W * m / 157, 1300 - 220 * RES[m] / 3000]);
    pts.push([X + W * n / 157, 1300]); poly(pts, P.campo);
  }
  chiudi();
}
