// 06 · I11.1 · Sapere e credere di sapere. Schede D-I11.1-001..003 (Consob, Rapporto sulle scelte di investimento delle famiglie 2024).
import { P } from '/prove/video-abaco-breve/lib/abaco.js';
import { titolo, etichetta, numero, chiusura, griglia100, dur } from './lib4.js';
const FINE = 17.2; export const DUR = dur(FINE); const END = FINE + 0.45;
export function scena(t) {
  titolo(t, 'INVESTITORI ITALIANI · TEST CONSOB', END);
  etichetta(t, 0.16, 'SI SOPRAVVALUTANO', 4.4);
  numero(t, 0.16, '26 su 100', 4.4);
  etichetta(t, 4.51, 'TEST SU 2.000 INVESTITORI', 7.4);
  numero(t, 4.51, 'test Consob', 7.4);
  etichetta(t, 7.52, 'SI SOTTOVALUTANO', 10.4);
  numero(t, 7.52, '29 su 100', 10.4);
  etichetta(t, 10.56, 'SI GIUDICANO NEL MODO GIUSTO', 15.0);
  numero(t, 10.84, '44 su 100', 13.4);
  numero(t, 13.56, 'meno di 1 su 2', 15.0);
  griglia100(t, 720, 0.2, 15.0, [
    { da: 0, a: 26, c: P.manca, t0: 1.2, dt: 0.03 },
    { da: 26, a: 55, c: P.perno, t0: 7.6, dt: 0.03 },
    { da: 55, a: 99, c: P.protagonista, t0: 10.9, dt: 0.025 },
  ]);
  chiusura(t, 15.12, ['Sentirsi esperti', 'non basta.'], END);
}
