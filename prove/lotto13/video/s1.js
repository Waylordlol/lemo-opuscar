// 1 · BREVE · I2.6 · Si recupera quanto si è perso? Rubrica «Controintuitivo», struttura A, leva rischio.
// Domanda unica: dopo un anno di perdita, quanto deve risalire la borsa USA per tornare in pari? → sempre più della
// perdita: −22 → +28 (2002), −26 → +35 (1974), −37 → +58 (2008), −44 → +78 (1931). Scheda D-I2.6-001 (Damodaran
// histretSP, S&P 500 con dividendi; rialzo necessario = 1/(1−p) − 1, calcoli/D-I2.6-001.py).
// Forme: cerchio sinistro = capitale prima (spicchio sabbia = perdita, angolo in scala); cerchio destro = ciò che resta
// (area in scala) con il fantasma crema del capitale di partenza e lo spicchio rosa = rialzo necessario, in percentuale
// del cerchio più piccolo; in basso quattro triangoli = rialzo necessario (2,9 px per punto). Corsie: niente scritte
// tra i cerchi e sopra i triangoli; anni sotto la base.
import { P, scritta, disc, poly, mov, ph, lerp, linea } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, etichetta, k, dur, apri, chiudi, voce, spicchio, anello } from './lib9.js';
import { num2, pic, etDx } from './lib13.js';
export const DUR = dur(29.28, 1.2);
const S = [ // perdita, rialzo, anno, tempi [a perdita, a rialzo, fine passo]
  { p: 21.97, g: 28.2, y: '2002', a: 0.24, b: 4.56, e: 11.52 },
  { p: 25.90, g: 35.0, y: '1974', a: 11.52, b: 14.92, e: 16.32 },
  { p: 36.55, g: 57.6, y: '2008', a: 16.32, b: 18.76, e: 20.24 },
  { p: 43.84, g: 78.1, y: '1931', a: 20.24, b: 22.6, e: 1e9 },
];
const cur = t => { let i = 0; for (let j = 0; j < 4; j++) if (t >= S[j].a - 0.05) i = j; return i; };
const LX = 270, RX = 720, CY = 850, R = 165, TB = 1290, TX = [240, 420, 600, 780];
const it = n => '−' + Math.round(n) + '%', ip = n => '+' + Math.round(n) + '%';
export function scena(t) {
  scritta(t, 0.0, X, 330, 24, 600, 'BORSA USA · ANNI CON LE PERDITE PIÙ GRANDI', { di: 0.3 });
  for (let j = 0; j < 4; j++) {
    const s = S[j], out = j < 3 ? S[j + 1].a : 1e9;
    etichetta(t, s.a, j === 3 ? '1931 · PERDITA' : s.y + ' · PERDITA', j === 3 ? 24.16 : out);
    etDx(t, s.b - 0.2, 'PER TORNARE IN PARI', j === 3 ? 24.16 : out);
    num2(t, s.a, it(s.p), ip(s.g), j === 3 ? 24.16 : out, 150, s.b);
  }
  etichetta(t, 24.16, 'IL RIALZO SI CALCOLA SU CIÒ CHE RESTA', 1e9);
  apri(t, 504, 1000, { a: 24.16, b: DUR - 0.25, max: 0.05 });
  const i = cur(t), s = S[i], prev = i ? S[i - 1] : null;
  // transizione morbida tra un passo e il successivo
  const kk = mov(ph(t, s.a - 0.05, s.a + 0.6));
  const P0 = prev ? prev.p : 0, G0 = prev ? prev.g : 0;
  const pp = prev ? lerp(P0, s.p, kk) : s.p * mov(voce(t, 0.24, 1.8));
  const gk = t < s.b ? (prev ? lerp(G0, 0, kk) : 0) : s.g * mov(voce(t, s.b, s.b + 1.0));
  const ke = k(t, 0.1, 1e9, 0.5);
  // sinistra: capitale di partenza con lo spicchio della perdita
  disc(LX, CY, R * ke, P.protagonista);
  const rot = -Math.PI / 2 + 0.06 * Math.sin(t * 0.7);
  spicchio(LX, CY, R * ke, rot, rot + 2 * Math.PI * pp / 100, P.perno);
  // destra: ciò che resta (area = 1 − perdita), fantasma del capitale di partenza, spicchio del rialzo necessario
  const kr = k(t, 1.0, 1e9, 0.6), rr = R * Math.sqrt(1 - pp / 100) * kr;
  anello(RX, CY, R * kr, 3, P.crema);
  disc(RX, CY, rr, P.protagonista);
  if (gk > 0) spicchio(RX, CY, rr, rot, rot + 2 * Math.PI * Math.min(gk, 99.9) / 100, P.manca);
  // triangoli: rialzo necessario di ciascun anno, 1,6 px per punto
  linea(t, 4.6, 5.4, X, TB, X + W, TB, 3, P.crema);
  for (let j = 0; j < 4; j++) {
    const g = mov(voce(t, S[j].b, S[j].b + 1.0)); if (g <= 0) continue;
    const h = S[j].g * 2.9 * g, x = TX[j];
    poly([[x - 60, TB - 2], [x + 60, TB - 2], [x + 60, TB - 2 - h]], j === i && t < 24.16 ? P.manca : P.campo);
  }
  chiudi();
  for (let j = 0; j < 4; j++) pic(t, S[j].b + 0.1, TX[j], TB + 36, S[j].y, { anchor: 'middle' });
}
