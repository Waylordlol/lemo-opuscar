// 5 · BREVE · P3.3 · Gli esperti avevano previsto l'inflazione del 2022? Rubrica «Controintuitivo», struttura B,
// leva comportamento. Domanda unica: quanto prevedevano gli economisti per l'inflazione 2022 nell'area euro, e quando ci
// sono arrivati? → 1,9% a ottobre 2021 contro 8,4% arrivato; poi 3, 6, 7,3 e solo a ottobre 2022 8,3.
// Scheda D-P3.3-003 (BCE, Survey of Professional Forecasters, media delle previsioni puntuali per il 2022; HICP area euro
// media 2022 = 8,4%).
// Forme: barre sabbia = previsione di ogni trimestre (60 px per punto); linea crema = l'inflazione arrivata; fantasma =
// contorno della barra che sarebbe servita; disco crema = la previsione che sale di barra in barra, in ritardo.
// Corsie: il disco corre sopra le barre (fascia y 780–1200), nessuna scritta lì; date sotto la base y 1300.
import { P, scritta, rect, disc, mov, ph, lerp, linea } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, k, dur, apri, chiudi, voce, bordoR } from './lib9.js';
export const DUR = dur(27.52, 1.2);
const BASE = 1300, HP = v => v * 60, CW = 140, X0 = 114, PASSO = 168;
const V = [1.93, 3.04, 5.99, 7.31, 8.29], TV = [[0.08, 1.4], [14.0, 14.9], [15.9, 16.5], [17.9, 18.8], [20.5, 21.4]];
const DATA = ['OTT 2021', 'GEN 2022', 'APR 2022', 'LUG 2022', 'OTT 2022'];
const cx = i => X0 + PASSO * i + CW / 2;
export function scena(t) {
  titolo(t, 'INFLAZIONE 2022 · AREA EURO', 1e9);
  etichetta(t, 0.08, 'PREVISIONE DI OTTOBRE 2021', 2.40); numero(t, 0.08, '1,9%', 2.40);
  etichetta(t, 2.40, 'MEDIA DEL 2022, MISURATA', 7.88); numero(t, 2.40, '8,4%', 7.88);
  etichetta(t, 7.88, 'SURVEY OF PROFESSIONAL FORECASTERS · BCE', 12.87);
  etichetta(t, 12.87, 'PREVISIONE DI GENNAIO 2022', 15.44); numero(t, 14.84, '3%', 15.44);
  etichetta(t, 15.44, 'PREVISIONE DI APRILE 2022', 17.2); numero(t, 16.4, '6%', 17.2);
  etichetta(t, 17.2, 'PREVISIONE DI LUGLIO 2022', 19.36); numero(t, 18.0, '7,3%', 19.36);
  etichetta(t, 19.36, 'PREVISIONE DI OTTOBRE 2022', 22.08); numero(t, 20.64, '8,3%', 22.08);
  etichetta(t, 22.08, 'PREVISIONI PER IL 2022, TRIMESTRE PER TRIMESTRE', 1e9);
  apri(t, 504, 1000, { a: 22.08, b: DUR - 0.25, max: 0.05 });
  linea(t, 0.1, 0.9, X, BASE, X + W, BASE, 4, P.crema);
  linea(t, 2.4, 3.6, X, BASE - HP(8.4), X + W, BASE - HP(8.4), 4, P.crema);
  for (let i = 0; i < 5; i++) {
    const kg = mov(ph(t, i ? TV[i][0] - 0.6 : 2.6, (i ? TV[i][0] - 0.6 : 2.6) + 0.6));
    if (kg > 0) bordoR(X0 + PASSO * i + 3, BASE - HP(8.4) * kg, CW - 6, HP(8.4) * kg, 2, P.crema);
    const h = HP(V[i]) * mov(voce(t, TV[i][0], TV[i][1])); if (h > 0) rect(X0 + PASSO * i + 6, BASE - h, CW - 12, h, P.perno);
  }
  // la previsione che insegue: un disco sale di barra in barra
  let s = 0; for (let i = 1; i < 5; i++) s = lerp(s, i, mov(ph(t, TV[i][0], TV[i][1] + 0.3)));
  const j = Math.min(3, Math.floor(s)), f = s - j;
  const top = lerp(BASE - HP(V[j]), BASE - HP(V[Math.min(4, j + 1)]), f);
  const kd = k(t, 1.5, 1e9, 0.4);
  if (kd > 0) disc(lerp(cx(j), cx(Math.min(4, j + 1)), f), top - 24 - 40 * Math.sin(Math.PI * f), 20 * kd, P.crema);
  chiudi();
  DATA.forEach((d, i) => scritta(t, i ? TV[i][0] : 0.3, cx(i), 1340, 21, 600, d, { anchor: 'middle', di: 0.3 }));
}
