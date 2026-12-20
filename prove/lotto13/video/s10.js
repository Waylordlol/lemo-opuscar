// 10 · BREVE · I5.5 · Le azioni proteggono dall'inflazione? Rubrica «Falsi miti», struttura B, leva inflazione.
// Domanda unica: com'è andata la borsa USA, al netto dell'inflazione, secondo quanto salivano i prezzi quell'anno?
// → inflazione sotto il 4%: anno tipico (mediana) circa +15%; tra 4 e 6%: +6%; sopra il 6%: −9%, in perdita 10 anni
// su 15 (2 su 3). Scheda D-I5.5-001 (Damodaran histretSP 1928–2025: S&P 500 con dividendi, inflazione CPI USA;
// rendimento reale = (1+r)/(1+i) − 1; calcoli/D-I5.5-001.py).
// Forme: quindici cerchi = i quindici anni con inflazione oltre il 6% (sabbia = in perdita); semicerchi sull'asse
// dello zero = rendimento tipico per fascia (sopra se positivo, sotto se negativo, area in scala: r = 38·√punti);
// triangolo = inflazione che sale sulla sua linea. Corsie: triangolo su y 1296–1322, valori sotto (y 1360 → 1340).
import { P, disc, poly, mov, ph, lerp, linea, scritta } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, etichetta, numero, k, dur, apri, chiudi, voce, anello, semi } from './lib9.js';
import { pic } from './lib13.js';
export const DUR = dur(23.12, 1.2);
const AX = 1000, LY = 1290;
const F = [ { v: 14.7, a: 10.04, b: 12.96, x: 250, i0: 0, i1: 4 }, { v: 5.8, a: 14.46, b: 15.84, x: 520, i0: 4, i1: 6 }, { v: -8.8, a: 16.47, b: 17.56, x: 770, i0: 6, i1: 10 } ];
const ix = i => X + 60 + i / 10 * (W - 120);
export function scena(t) {
  scritta(t, 0.0, X, 330, 24, 600, 'BORSA USA · AL NETTO DELL’INFLAZIONE', { di: 0.3 });
  etichetta(t, 0.16, 'ANNI CON INFLAZIONE OLTRE IL 6% · IN PERDITA', 8.4); numero(t, 0.16, '2 anni su 3', 8.4);
  etichetta(t, 8.4, 'DAL 1928 · INFLAZIONE SOTTO IL 4%', 14.46); numero(t, 12.96, 'circa +15%', 14.46);
  etichetta(t, 14.46, 'INFLAZIONE TRA 4% E 6%', 17.1); numero(t, 15.7, '+6%', 17.1);
  etichetta(t, 17.1, 'INFLAZIONE OLTRE IL 6%', 18.64); numero(t, 17.56, '−9%', 18.64);
  etichetta(t, 18.64, 'NEI DECENNI · NELL’ANNO', 1e9);
  apri(t, 504, 1000, { a: 18.64, b: DUR - 0.25, max: 0.05 });
  // quindici anni con inflazione oltre il 6%: dieci in perdita (sabbia), cinque no
  const kg = 1 - mov(ph(t, 8.4, 9.3));
  if (kg > 0) for (let i = 0; i < 15; i++) {
    const x = 184 + (i % 5) * 160, y = 820 + Math.floor(i / 5) * 130;
    const g = mov(ph(t, 0.16 + i * 0.11, 0.56 + i * 0.11)) * kg;
    const tx = lerp(F[2].x, x, kg), ty = lerp(AX, y, kg);
    if (i < 10) disc(tx, ty, 50 * g * (1 + 0.04 * Math.sin(t * 1.8 + i)), P.perno); else anello(tx, ty, 50 * g, 3, P.crema);
  }
  // asse dello zero (al netto dell'inflazione) e semicerchi del rendimento tipico per fascia
  linea(t, 9.0, 9.8, X, AX, X + W, AX, 3, P.crema);
  for (const f of F) {
    const g = mov(voce(t, f.a, f.b + 1.0)), r = 38 * Math.sqrt(Math.abs(f.v)) * g * (1 + 0.012 * Math.sin(t * 1.4 + f.x));
    semi(f.x, AX, r, f.v > 0, f.v > 0 ? P.protagonista : P.campo);
  }
  // linea dell'inflazione con il triangolo
  linea(t, 9.6, 10.4, ix(0), LY, ix(10), LY, 3, P.crema);
  let p = 0;
  let q = 0; for (const f of F) { if (t >= f.a) p = lerp(q, (f.i0 + f.i1) / 2, mov(ph(t, f.a, f.a + 1.2))); q = (f.i0 + f.i1) / 2; }
  if (t >= 18.64) p = 8 - 6 * (1 - Math.cos((t - 18.64) * 0.8)) / 2;
  const kt = k(t, 10.04, 1e9, 0.4), xx = ix(p);
  if (kt > 0) poly([[xx - 16, LY + 30], [xx + 16, LY + 30], [xx, LY + 8]], P.perno);
  chiudi();
  pic(t, 10.1, ix(0), LY - 22, 'INFLAZIONE 0%', { size: 18 });
  pic(t, 14.5, ix(4), LY - 22, '4%', { anchor: 'middle', size: 18 });
  pic(t, 14.6, ix(6), LY - 22, '6%', { anchor: 'middle', size: 18 });
}
