// 3 · MEDIO · P5.4 · In Italia la laurea non serve? Rubrica «Falsi miti», struttura A, leva orizzonte.
// Domanda unica: a ogni titolo di studio in più, lavoro e reddito salgono? → occupati 25–64 anni 2025: licenza media poco
// più di 1 su 2 (56,1%), diploma 3 su 4 (74,6%), laurea più di 8 su 10 (85,3%); reddito netto mediano 18–64 anni:
// circa 18.000 €, 23.000 €, quasi 30.000 € (due terzi in più). Schede D-P5.4-002 (lfsa_ergaed) e D-P5.4-003 (ilc_di08).
// Forme: tre gradini (rettangoli) in scala, primo blocco 6 px per punto di occupazione, secondo blocco 0,018 px per euro
// (nuova scala); cerchio = chi sale i gradini (rotola da un gradino all'altro); fantasma = contorni dei gradini del primo
// blocco; triangolo sabbia = pendenza della salita sulla conclusione. Corsie: colonne dei gradini (y 700–1290) senza
// scritte; nomi dei titoli sotto la base (y 1335).
import { P, rect, disc, poly, mov, ph, lerp, linea } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, etichetta, numero, k, dur, apri, chiudi, voce, bordoR } from './lib9.js';
import { pic } from './lib13.js';
export const DUR = dur(37.92, 1.2);
const B = 1290, GW = 240, GX = [104, 364, 624], R = 30;
const OCC = [56.1, 74.6, 85.3].map(v => v * 6), RED = [17765, 23196, 29419].map(v => v * 0.018);
const TO = [10.72, 13.92, 16.16], TR = [22.44, 25.24, 27.32];
const NOMI = ['LICENZA MEDIA', 'DIPLOMA', 'LAUREA'];
export function scena(t) {
  etichetta(t, 0.08, 'ITALIA · TITOLO DI STUDIO', 6.8);
  etichetta(t, 6.8, 'OCCUPATI · 25–64 ANNI · 2025', 17.92);
  numero(t, 10.72, 'poco più di 1 su 2', 13.02); numero(t, 13.92, '3 su 4', 15.26); numero(t, 16.16, 'più di 8 su 10', 17.92);
  etichetta(t, 19.12, 'REDDITO NETTO MEDIANO · 18–64 ANNI', 30.4);
  numero(t, 22.44, 'circa 18.000 €', 24.3); numero(t, 25.24, '23.000 €', 26.46); numero(t, 27.32, 'quasi 30.000 €', 28.96);
  numero(t, 28.96, '2/3 in più', 30.4);
  etichetta(t, 30.4, 'VALORI TIPICI DI TUTTA ITALIA', 34.16);
  etichetta(t, 34.16, 'CONTORNO = LAVORO · PIENO = REDDITO', 1e9);
  apri(t, 504, 1000, { a: 34.16, b: DUR - 0.25, max: 0.05 });
  linea(t, 0.4, 1.3, X, B + 3, X + W, B + 3, 3, P.crema);
  // pendenza: un triangolo sotto la salita dei tre gradini del reddito
  const kp = mov(ph(t, 34.16, 35.6));
  if (kp > 0) poly([[GX[0] + GW / 2, B - RED[0] - 8], [lerp(GX[0] + GW / 2, GX[2] + GW / 2, kp), B - RED[0] - 8],
    [lerp(GX[0] + GW / 2, GX[2] + GW / 2, kp), lerp(B - RED[0] - 8, B - RED[2] - 8, kp)]], P.perno);
  const ksec = mov(ph(t, 17.92, 19.0));   // i gradini del lavoro diventano fantasmi
  let top = B, cx = GX[0] - 10 + GW / 2;
  for (let i = 0; i < 3; i++) {
    const g = mov(voce(t, TO[i] - 0.5, TO[i] + 0.6)), h = OCC[i] * g;
    if (ksec < 1) rect(GX[i], B - h * (1 - ksec), GW, h * (1 - ksec), i === 2 && t < 17.92 ? P.protagonista : P.campo);
    if (ksec > 0 && h > 0) bordoR(GX[i], B - h, GW, h, 3, P.crema);
    const g2 = mov(voce(t, TR[i] - 0.5, TR[i] + 0.6)), h2 = RED[i] * g2;
    rect(GX[i] + 10, B - h2, GW - 20, h2, i === 2 ? P.protagonista : P.campo);
    if (g > 0.02 && t < 17.92) { top = B - h; cx = lerp(cx, GX[i] + GW / 2, mov(ph(t, TO[i] - 0.5, TO[i] + 0.3))); }
    if (g2 > 0.02) { top = B - h2; cx = lerp(cx, GX[i] + GW / 2, mov(ph(t, TR[i] - 0.5, TR[i] + 0.3))); }
  }
  // chi sale: il cerchio rotola in cima al gradino del momento (prima dei gradini sta sulla base)
  if (t >= 17.92 && t < 21.0) { const kd = mov(ph(t, 18.0, 19.0)); top = lerp(B - OCC[2], B, kd); cx = lerp(GX[2] + GW / 2, GX[0] + GW / 2, kd); }
  disc(cx, top - R, R * k(t, 0.3, 1e9, 0.5), P.perno);
  chiudi();
  NOMI.forEach((n, i) => pic(t, 0.6 + i * 0.3, GX[i] + GW / 2, B + 45, n, { anchor: 'middle', size: 20 }));
}
