// 07 · P1.1 · Il piano che quasi nessuno scrive. Schede D-P1.1-002..004 (Consob, Rapporto 2024, pianificazione).
import { P } from '/prove/video-abaco-breve/lib/abaco.js';
import { titolo, etichetta, numero, chiusura, griglia100, dur } from './lib4.js';
const FINE = 15.92; export const DUR = dur(FINE); const END = FINE + 0.45;
export function scena(t) {
  titolo(t, 'INVESTITORI ITALIANI · CONSOB 2024', END);
  etichetta(t, 0.16, 'UN PIANO FINANZIARIO PER I PROSSIMI ANNI', 6.3);
  numero(t, 0.16, '10 su 100', 4.4);
  numero(t, 4.88, 'gli altri 90, no', 6.3);
  etichetta(t, 6.4, 'UN OBIETTIVO DI RISPARMIO OGNI MESE', 10.3);
  numero(t, 6.4, '23 su 100', 10.3);
  etichetta(t, 10.47, 'UN CONTO DI ENTRATE E USCITE', 13.7);
  numero(t, 10.47, '30 su 100', 13.7);
  griglia100(t, 720, 0.2, 13.7, [
    { da: 0, a: 10, c: P.protagonista, t0: 1.0, dt: 0.05 },
    { da: 10, a: 100, c: P.griglia, t0: 4.88, dt: 0.004 },
    { da: 10, a: 23, c: P.perno, t0: 6.9, dt: 0.04 },
    { da: 23, a: 30, c: P.campo, t0: 11.0, dt: 0.05 },
  ]);
  chiusura(t, 13.86, ['Investire non è', 'pianificare.'], END);
}
