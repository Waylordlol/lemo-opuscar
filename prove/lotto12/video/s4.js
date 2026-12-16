// 4 · BREVE · I2.4 · Uscire dalla borsa nei momenti brutti protegge? Rubrica «E se…?», struttura A, leva rischio.
// Domanda unica: quanto diventano 100 $ nella borsa USA 2001–2025 se mancano i giorni migliori? → 903 con tutti,
// 409 senza i 10 migliori, 239 senza 20, 102 senza 40; 7 dei 10 migliori a ≤14 giorni da uno dei 20 peggiori.
// Scheda D-I2.4-001 (Kenneth French, Mkt-RF + RF giornalieri, 6.287 giorni), calcolo calcoli/i24.py.
// Forme: disco = valore finale (area in scala: 100 $ = r 40); anello crema = fantasma del valore con tutti i giorni;
// linea del tempo 2001–2025 con triangoli: in su verdi i 10 giorni migliori, in giù sabbia i 20 peggiori (impilati).
// Corsie: il disco cresce e si restringe attorno a (504, 880); triangoli nella fascia y 1110–1330; anni ai lati della linea.
import { P, scritta, disc, poly, mov, ph, lerp, linea } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, k, dur, apri, chiudi, voce, anello } from './lib9.js';
export const DUR = dur(29.12, 1.2);
const rV = v => 40 * Math.sqrt(v / 100);
const B = [0.3112, 0.3128, 0.9709, 0.7691, 0.7679, 0.7705, 0.3288, 0.3146, 0.3274, 0.3158];
const Wd = [0.7682, 0.7678, 0.3166, 0.3114, 0.3097, 0.7674, 0.3108, 0.4239, 0.3154, 0.3153, 0.7777, 0.9703, 0.3105, 0.3122, 0.7684, 0.3221, 0.3145, 0.9702, 0.3137, 0.7677];
const LY = 1220, TX0 = 170, TW = 620, ts = 20;
// impila i triangoli vicini (stessa zona sulla linea)
const pila = arr => { const o = []; arr.forEach((f, i) => { const x = TX0 + TW * f; const n = o.filter(p => Math.abs(p.x - x) < ts * 1.6).length; o.push({ x: x + (n % 2 ? 11 : -11), n: Math.floor(n / 2), i }); }); return o; };
const PB = pila(B), PW = pila(Wd);
export function scena(t) {
  titolo(t, 'BORSA USA · DAL 2001 AL 2025', 1e9);
  etichetta(t, 0.29, 'VALORE DI 100 DOLLARI INVESTITI', 8.16); numero(t, 0.29, 'da 100 a 900', 8.16);
  etichetta(t, 8.16, 'SENZA I 10 GIORNI MIGLIORI, SU OLTRE 6.000', 13.28); numero(t, 12.04, '400', 13.28);
  etichetta(t, 13.28, 'SENZA I 20 GIORNI MIGLIORI', 16.08); numero(t, 14.64, '240', 16.08);
  etichetta(t, 16.08, 'SENZA I 40 GIORNI MIGLIORI', 19.33); numero(t, 17.44, '100', 19.33);
  etichetta(t, 19.33, 'I 10 GIORNI MIGLIORI E I 20 PEGGIORI', 24.0); numero(t, 19.52, '7 dei 10', 24.0);
  etichetta(t, 24.0, '6.287 GIORNI DI BORSA · DIVIDENDI COMPRESI', 1e9);
  apri(t, 504, 1000, { a: 24.0, b: DUR - 0.25, max: 0.05 });
  // valore finale: il disco cresce a 903, poi si restringe giorno migliore dopo giorno migliore
  const kd = k(t, 0.29, 1e9, 0.4);
  let r = lerp(rV(100), rV(903), mov(voce(t, 0.4, 1.6)));
  r = lerp(r, rV(409), mov(voce(t, 11.2, 12.6))); r = lerp(r, rV(239), mov(voce(t, 13.9, 15.2))); r = lerp(r, rV(102), mov(voce(t, 16.5, 17.9)));
  const cy = 880;
  if (kd > 0) disc(504, cy, r * kd, P.protagonista);
  const kg = k(t, 9.4, 1e9, 0.5); if (kg > 0) anello(504, cy, rV(903) * kg, 3, P.crema);   // fantasma: con tutti i giorni
  const k0 = k(t, 17.6, 1e9, 0.5); if (k0 > 0) anello(504, cy, rV(100) + 6 * (1 - k0), 2, P.crema);   // i 100 di partenza
  // linea del tempo e giorni estremi
  linea(t, 19.4, 20.2, TX0, LY, TX0 + TW, LY, 4, P.crema);
  PB.forEach((p, j) => { const kk = mov(ph(t, 19.6 + j * 0.08, 19.9 + j * 0.08)); if (kk <= 0) return;
    const y = LY - 4 - p.n * (ts + 4); poly([[p.x - ts * kk, y], [p.x + ts * kk, y], [p.x, y - ts * 1.6 * kk]], P.protagonista); });
  PW.forEach((p, j) => { const kk = mov(ph(t, 21.4 + j * 0.05, 21.7 + j * 0.05)); if (kk <= 0) return;
    const y = LY + 4 + p.n * (ts * 0.75 + 3); poly([[p.x - ts * 0.6 * kk, y], [p.x + ts * 0.6 * kk, y], [p.x, y + ts * 0.75 * kk]], P.perno); });
  scritta(t, 19.6, TX0 - 16, LY + 8, 22, 600, '2001', { anchor: 'end', di: 0.3 });
  scritta(t, 19.8, TX0 + TW + 16, LY + 8, 22, 600, '2025', { anchor: 'start', di: 0.3 });
  chiudi();
}
