// 3 · BREVE · P9.5 · Fino a che età deve durare un piano per la pensione? Rubrica «Quanto ti serve?», struttura A,
// leva orizzonte. Domanda unica: a 65 anni, in Italia, quante probabilità ci sono di arrivare a 90? → uomo 3 su 10,
// donna più di 4 su 10, coppia (almeno uno dei due) 6 su 10; a 95, per la coppia, 1 su 4.
// Scheda D-P9.5-001 (Eurostat demo_mlifetable 2024, probabilità di sopravvivenza; coppia come eventi indipendenti,
// calcoli/D-P9.5-001.py).
// Forme: dieci cerchi = dieci persone (o coppie) di 65 anni; pieno verde = arriva a 90 (la parte frazionaria come
// spicchio); due anelli intrecciati = la coppia; triangolo = l'età che avanza su una linea 65→95.
// Corsie: il triangolo corre sulla linea dell'età (y 1250–1290), le età scritte sopra la linea, fuori dalla corsia.
import { P, scritta, disc, poly, mov, ph, lerp, linea } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, etichetta, numero, k, dur, apri, chiudi, voce, spicchio, anello } from './lib9.js';
import { pic } from './lib13.js';
export const DUR = dur(23.52, 1.2);
const CXs = i => 214 + (i % 5) * 145, CYs = i => 880 + Math.floor(i / 5) * 160, R = 60;
// quota (su 10) che arriva all'età indicata, nel tempo
const V = [[0, 0], [6.96, 3.01], [9.92, 4.40], [14.88, 6.08], [17.52, 2.64], [18.8, 6.08]];
const LY = 1270, ax = a => X + 40 + (a - 65) / 30 * (W - 80);
export function scena(t) {
  scritta(t, 0.0, X, 330, 24, 600, 'ITALIA · 2024 · CHI HA 65 ANNI', { di: 0.3 });
  etichetta(t, 0.08, 'UOMO · ARRIVA A 90 ANNI', 8.24); numero(t, 6.96, '3 su 10', 8.24);
  etichetta(t, 8.24, 'DONNA · ARRIVA A 90 ANNI', 11.76); numero(t, 9.92, 'più di 4 su 10', 11.76);
  etichetta(t, 11.76, 'COPPIA · ALMENO UNO ARRIVA A 90', 16.15); numero(t, 14.88, '6 su 10', 16.15);
  etichetta(t, 16.15, 'COPPIA · ALMENO UNO ARRIVA A 95', 18.8); numero(t, 17.52, '1 su 4', 18.8);
  etichetta(t, 18.8, 'IL PIANO DURA QUANTO LA VITA PIÙ LUNGA', 1e9);
  apri(t, 504, 1000, { a: 18.8, b: DUR - 0.25, max: 0.05 });
  // quota corrente (interpolata)
  let q = 0; for (let j = 1; j < V.length; j++) { const a = V[j - 1], b = V[j]; if (t >= b[0]) q = b[1]; else { q = lerp(a[1], b[1], mov(ph(t, b[0], b[0] + 0.9))); break; } }
  const coppia = mov(ph(t, 11.76, 12.6));
  for (let i = 0; i < 10; i++) {
    const kk = k(t, 0.3 + i * 0.06, 1e9, 0.4); if (kk <= 0) continue;
    const cx = CXs(i), cy = CYs(i), f = Math.max(0, Math.min(1, q - i));
    // da singolo a coppia: il cerchio si divide in due anelli intrecciati
    const dx = 14 * coppia;
    anello(cx - dx, cy, R * kk, 3, P.crema); if (dx > 0.5) anello(cx + dx, cy, R * kk, 3, P.crema);
    if (f > 0) { const rot = -Math.PI / 2; spicchio(cx, cy, (R - 6) * kk, rot, rot + 2 * Math.PI * f, t < 9.92 ? P.protagonista : t < 11.76 ? P.campo : P.protagonista); }
  }
  // linea dell'età con il triangolo che avanza
  linea(t, 0.4, 1.3, ax(65), LY, ax(95), LY, 3, P.crema);
  const age = t < 5.6 ? 65 : t < 17.52 ? lerp(65, 90, mov(ph(t, 5.6, 6.9))) : t < 18.8 ? lerp(90, 95, mov(ph(t, 17.52, 18.4))) : lerp(95, 90, mov(ph(t, 18.8, 19.6)));
  const kt = k(t, 0.6, 1e9, 0.4);
  if (kt > 0) poly([[ax(age) - 18, LY + 30], [ax(age) + 18, LY + 30], [ax(age), LY + 6]], P.perno);
  chiudi();
  [65, 90, 95].forEach((a, i) => pic(t, 0.7 + i * 0.1, ax(a), LY - 20, String(a), { anchor: 'middle' }));
}
