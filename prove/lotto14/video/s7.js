// 7 · MEDIO · I4.1 · Tenere i soldi al sicuro li protegge? Rubrica «E se…?», struttura A, leva rendimento.
// Domanda unica: 100 $ del 1928 in titoli a breve, titoli di Stato a 10 anni o borsa USA: quanto valgono a fine 2025, e
// quanto in dollari di allora? → 2.600, 7.700, oltre 1.150.000; prezzi quasi ×19; in dollari del 1928 61.000, 400, 138.
// Scheda D-I4.1-001 (Damodaran histretSP, calcoli/D-I4.1-001.py: 2.578 / 7.718 / 1.157.009; CPI ×18,74; 138 / 412 / 61.733).
// Forme: tre corsie orizzontali con scala logaritmica dichiarata (186 px per ogni ×10, da 100 $ a x 104); cerchi = i
// 100 $ che rotolano fino al valore; anelli crema = fantasmi dei valori nominali; piano inclinato sabbia = i prezzi ×19
// (log 18,74 = 237 px), la stessa distanza di cui ogni cerchio torna indietro. Corsie: y 752–808, 912–968, 1072–1128
// senza scritte; nomi sopra ogni corsia (y 730, 890, 1050), scala sotto (y 1290).
import { P, disc, poly, seg, mov, ph, lerp, linea } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, etichetta, numero, k, dur, apri, chiudi, anello } from './lib9.js';
import { pic } from './lib13.js';
export const DUR = dur(39.76, 1.2);
const DEC = 186, lx = v => 124 + (Math.log10(v) - 2) * DEC, CPI = 18.74, RB = 30;
const A = [ // nome, corsia y, nominale, tempo nominale, tempo reale, colore
  { n: 'TITOLI A BREVE', y: 800, v: 2578, a: 13.32, b: 32.8, c: P.campo },
  { n: 'TITOLI DI STATO A 10 ANNI', y: 960, v: 7718, a: 16.48, b: 30.45, c: P.perno },
  { n: 'BORSA', y: 1120, v: 1157009, a: 19.2, b: 27.84, c: P.protagonista },
];
export function scena(t) {
  numero(t, 0.08, '100 $', 8.32);
  etichetta(t, 1.2, 'STATI UNITI · 1928', 8.32);
  etichetta(t, 8.32, 'FINE 2025 · DOLLARI CORRENTI', 22.0);
  numero(t, 13.32, '2.600 $', 15.2); numero(t, 16.48, '7.700 $', 18.32); numero(t, 19.2, 'oltre 1.150.000 $', 22.0);
  etichetta(t, 22.0, 'PREZZI 1928 → 2025', 25.84); numero(t, 24.32, 'quasi ×19', 25.84);
  etichetta(t, 25.84, 'IN DOLLARI DEL 1928', 34.16);
  numero(t, 27.84, '61.000 $', 29.28); numero(t, 30.45, '400 $', 31.6); numero(t, 32.8, '138 $', 34.16);
  etichetta(t, 34.16, 'QUASI 100 ANNI · DOLLARI DEL 1928', 1e9);
  apri(t, 504, 1000, { a: 34.16, b: DUR - 0.25, max: 0.05 });
  // linea dei 100 $ di partenza e scala logaritmica in basso
  linea(t, 0.3, 1.0, 124, 740, 124, 1250, 3, P.crema);
  linea(t, 8.4, 9.4, 104, 1250, X + W, 1250, 3, P.crema);
  A.forEach((s, i) => {
    linea(t, 3.2 + i * 0.4, 4.2 + i * 0.4, 104, s.y + 2, X + W, s.y + 2, 2, P.griglia);
    const ke = k(t, 0.2 + i * 0.15, 1e9, 0.5);
    // corsa nominale: il cerchio rotola da 100 $ al suo valore mentre la voce dice la cifra
    const kn = mov(ph(t, s.a - 1.2, s.a + 0.6)), kr = mov(ph(t, s.b - 0.6, s.b + 0.6));
    const xn = lerp(lx(100), lx(s.v), kn), x = lerp(xn, lx(s.v / CPI), kr);
    if (kr > 0) anello(lx(s.v), s.y - RB, RB, 3, P.crema);
    disc(x, s.y - RB, RB * ke, s.c);
  });
  // i prezzi ×19: piano inclinato lungo la scala (stessa misura logaritmica)
  const kp = mov(ph(t, 22.2, 24.9));
  if (kp > 0) { const w = Math.log10(CPI) * DEC * kp; poly([[124, 1236], [124 + w, 1236], [124 + w, 1236 - 70 * kp]], P.secondario); }
  chiudi();
  A.forEach((s, i) => pic(t, 3.4 + i * 0.4, 144, s.y - 82, s.n, { size: 19 }));
  [[100, '100 $'], [1000, '1.000'], [10000, '10.000'], [100000, '100.000'], [1000000, '1 MILIONE']].forEach(([v, l], i) =>
    pic(t, 8.6 + i * 0.12, lx(v), 1292, l, { anchor: i === 0 ? 'start' : 'middle', size: 18 }));
}
