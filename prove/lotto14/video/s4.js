// 4 · BREVE · I7.1 · I titoli di Stato più sicuri non perdono? Rubrica «Controintuitivo», struttura B, leva rischio.
// Domanda unica: quanto può perdere in un anno un titolo di Stato tra i più sicuri, se i tassi salgono? → nel 2022
// (tassi su di oltre 2 punti) scadenza 30 anni −49%, 10 anni −22%, 2 anni −4%. Scheda D-I7.1-002 (BCE curva AAA,
// zero-coupon teorico, calcoli/D-I7.1-002.py: −48,58 / −21,88 / −3,75).
// Forme: tre cerchi = 100 di valore per scadenza (r 115); spicchio rosa = la perdita (angolo in scala) che esce dal
// cerchio (taglio col compasso) e lascia il buco; anello crema = fantasma del valore pieno; piano inclinato sabbia =
// tassi da fine 2021 a fine 2022 (scala 60 px per punto). Corsie: gli spicchi escono verso il basso a destra di ogni
// cerchio (fino a 60 px); scadenze sotto i cerchi (y 1120); niente scritte sul piano inclinato (y 1170–1300).
import { P, disc, poly, mov, ph, lerp, linea } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, etichetta, numero, k, dur, apri, chiudi, voce, spicchio, anello } from './lib9.js';
import { pic } from './lib13.js';
export const DUR = dur(22.64, 1.2);
const CY = 880, R = 115;
const C = [ // scadenza, perdita, x, tempo
  { n: '30 ANNI', p: 48.58, x: 214, a: 0.16 }, { n: '10 ANNI', p: 21.88, x: 504, a: 13.4 }, { n: '2 ANNI', p: 3.75, x: 794, a: 15.6 },
];
const A0 = -Math.PI / 2;
export function scena(t) {
  etichetta(t, 0.16, 'TITOLI DI STATO AAA · AREA EURO', 3.28);
  numero(t, 0.16, '−49%', 9.36);
  etichetta(t, 3.28, '2022 · SCADENZA 30 ANNI', 9.36);
  etichetta(t, 9.36, 'TASSI · FINE 2021 → FINE 2022', 12.3); numero(t, 10.84, 'oltre 2 punti', 12.3);
  etichetta(t, 12.3, 'SCADENZA 10 ANNI', 14.56); numero(t, 13.4, '−22%', 14.56);
  etichetta(t, 14.56, 'SCADENZA 2 ANNI', 16.8); numero(t, 15.6, '−4%', 16.8);
  etichetta(t, 16.8, 'TENUTO FINO ALLA FINE', 20.0);
  etichetta(t, 20.0, 'VENDUTO PRIMA', 1e9);
  apri(t, 504, 960, { a: 20.0, b: DUR - 0.25, max: 0.05 });
  // a scadenza il valore torna intero (16,8–19,6), poi la perdita resta staccata accanto al cerchio
  const kr = mov(ph(t, 16.8, 18.2)), kv = mov(ph(t, 20.0, 21.4));
  C.forEach((c, i) => {
    const ke = k(t, 0.3 + i * 0.4, 1e9, 0.5);
    const kp = i === 0 ? mov(voce(t, 0.16, 1.5)) : mov(voce(t, c.a - 0.3, c.a + 0.8));
    const a1 = A0 + 2 * Math.PI * c.p / 100 * kp;
    anello(c.x, CY, R * ke, 3, P.crema);
    // il pezzo perso esce dal cerchio (taglio col compasso) e rientra quando il titolo arriva a scadenza
    const fuori = mov(ph(t, c.a + 0.8, c.a + 1.6)) * (1 - kr) + kv * 0.8;
    const am = (A0 + a1) / 2, dx = Math.cos(am) * 46 * fuori, dy = Math.sin(am) * 46 * fuori;
    disc(c.x, CY, R * ke, P.protagonista);
    if (kp > 0 && (1 - kr + kv) > 0.001) {
      spicchio(c.x, CY, R * ke, A0, a1, fuori > 0.05 ? P.fondo : P.protagonista);
      spicchio(c.x + dx, CY + dy, R * ke, A0, a1, P.manca);
    }
  });
  // tassi: piano inclinato da 0,14% a 2,42% (scadenza 30 anni), 60 px per punto
  const kt = mov(ph(t, 9.36, 11.2));
  if (kt > 0) {
    const x0 = X + 40, x1 = lerp(x0, X + W - 40, kt), y0 = 1300 - 0.14 * 60, y1 = lerp(y0, 1300 - 2.42 * 60, kt);
    poly([[x0, 1300], [x1, 1300], [x1, y1], [x0, y0]], P.perno);
  }
  chiudi();
  C.forEach((c, i) => pic(t, 0.6 + i * 0.4, c.x, CY + R + 70, c.n, { anchor: 'middle', size: 20 }));
}
