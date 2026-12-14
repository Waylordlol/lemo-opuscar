// 2 · BREVE · I9.2 · Da chi prendiamo i consigli sui soldi? Leva: comportamento. Regole del 14/12 + «sempre in movimento».
// Schede D-I9.2-003 (Consob 2024, Fig. 3.1: quasi il 70% mette i motori di ricerca al primo posto per informarsi),
// D-I9.2-002 (3% segue i consigli dei social), D-I9.2-001 (32% segue parenti, amici, colleghi non esperti).
// Un cerchio = una persona (10 e poi 100). Movimento: i cerchi si accendono con la voce; i 100 nascono dai 10;
// mossa forte: i 33 «uno su tre» migrano in un nucleo al centro; la figura si risolve: anello largo e chiaro (la rete,
// con i 3 dei social sopra) e nucleo pieno (chi si conosce). Tutta la figura respira piano: mai fotogrammi fermi.
import { P, add, disc, scritta, rev, mov, ph, lerp, linea, cl } from '/prove/video-abaco-breve/lib/abaco.js';
import { etichetta, numero, titolo, k, dur, apri, chiudi } from './lib9.js';
export const DUR = dur(22.8, 1.2);
const CX = 504, CY = 1000;
// griglia 10×10
const G = 56, R = 21, gx = i => CX + ((i % 10) - 4.5) * G, gy = i => CY + (Math.floor(i / 10) - 4.5) * G;
// 10 cerchi grandi (2×5)
const bx = i => CX + ((i % 5) - 2) * 150, by = i => 900 + Math.floor(i / 5) * 160, RB = 56;
// i 3 dei social e i 33 «uno su tre»: scelta fissa, sparsa nella griglia
const SOC = [23, 58, 86];
const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
const ord = [...Array(100).keys()].filter(i => !SOC.includes(i)).map(i => [rnd(), i]).sort((a, b) => a[0] - b[0]).map(p => p[1]);
const UNO3 = ord.slice(0, 33).sort((a, b) => a - b);
// nucleo: 33 posti in un reticolo esagonale, i più vicini al centro
const HEX = []; for (let r = -4; r <= 4; r++) for (let c = -5; c <= 5; c++) HEX.push([CX + (c + (r & 1) * 0.5) * 46, CY + r * 40]);
HEX.sort((a, b) => Math.hypot(a[0] - CX, a[1] - CY) - Math.hypot(b[0] - CX, b[1] - CY));
const RING = 330, ANG = [-2.2, -0.35, 1.75];
export function scena(t) {
  titolo(t, 'INVESTITORI ITALIANI · CONSIGLI', 1e9);
  etichetta(t, 0.08, 'IN ITALIA, NEL 2024', 4.4);
  numero(t, 2.84, '7 su 10', 7.76);
  etichetta(t, 4.4, 'PER INFORMARSI: MOTORI DI RICERCA', 7.76);
  etichetta(t, 7.76, 'SEGUIVANO I CONSIGLI DEI SOCIAL', 11.28);
  numero(t, 8.24, '3 su 100', 14.16);
  etichetta(t, 11.28, 'I CONSIGLI, DA DOVE ARRIVANO?', 14.16);
  etichetta(t, 14.16, 'PARENTI, AMICI, COLLEGHI NON ESPERTI', 18.78);
  numero(t, 14.56, '1 su 3', 18.78);
  etichetta(t, 18.78, 'CI SI INFORMA IN RETE', 20.08);
  etichetta(t, 20.08, 'SI SEGUE CHI SI CONOSCE', 1e9);

  apri(t, CX, CY, { a: 22.8, b: DUR - 0.25, max: 0.05 });
  // —— 10 cerchi: nascono uno alla volta, 7 si accendono con «quasi sette investitori su dieci» ——
  const toG = mov(ph(t, 7.8, 8.8));                       // i 10 diventano le prime 10 persone della griglia
  for (let i = 0; i < 10 && t < 8.8; i++) {
    const kk = k(t, 0.2 + i * 0.2, 1e9, 0.4); if (kk <= 0) continue;
    const x = lerp(bx(i), gx(i), toG), y = lerp(by(i), gy(i), toG), r = lerp(RB, R, toG) * kk;
    const on = i < 7 ? rev(ph(t, 2.4 + i * 0.19, 2.7 + i * 0.19)) * (1 - toG) : 0;
    disc(x, y, r, P.griglia);
    if (on > 0) disc(x, y, r * on, P.protagonista);
  }
  // per informarsi: la riga sotto i sette si traccia mentre la voce lo dice
  if (t < 7.9) linea(t, 4.8, 7.0, bx(0) - RB, 1110, bx(4) + RB, 1110, 5, P.crema, 7.4, 7.9);
  // —— 100: nascono dai 10 ——
  const via = mov(ph(t, 16.4, 17.4));                     // chi non è «uno su tre» né social si ritira
  for (let i = 10; i < 100; i++) {
    if (SOC.includes(i) || UNO3.includes(i)) continue;
    const kk = k(t, 8.0 + (i - 10) * 0.011, 1e9, 0.35) * (1 - via); if (kk <= 0) continue;
    disc(gx(i), gy(i), R * kk, P.griglia);
  }
  for (let i = 0; i < 10; i++) if (!UNO3.includes(i) && !SOC.includes(i) && t > 8.8) disc(gx(i), gy(i), R * (1 - via), P.griglia);
  // —— 1 su 3: si accendono con «uno su tre», poi migrano nel nucleo (mossa forte) e si fondono in un disco ——
  const mig = mov(ph(t, 15.9, 18.3)), fondi = mov(ph(t, 20.2, 21.5));
  UNO3.forEach((i, j) => {
    if (t < 8.8 && i < 10) return;
    const kk = i < 10 ? 1 : k(t, 8.0 + (i - 10) * 0.011, 1e9, 0.35); if (kk <= 0) return;
    const m = mov(ph(t, 15.9 + j * 0.02, 17.9 + j * 0.02));
    const x = lerp(gx(i), HEX[j][0], m), y = lerp(gy(i), HEX[j][1], m);
    const on = rev(ph(t, 14.16 + j * 0.035, 14.5 + j * 0.035));
    const r = lerp(R, 23, mig) * kk * (1 - fondi);
    disc(x, y, r, P.griglia);
    if (on > 0) disc(lerp(x, CX, fondi), lerp(y, CY, fondi), r * on, P.protagonista);
  });
  const rD = 23 * Math.sqrt(33) * fondi;                  // stessa area dei 33 cerchi
  if (rD > 0.5) disc(CX, CY, rD, P.protagonista);
  // —— 3 dei social: si accendono con «tre su cento», poi scivolano sull'anello della rete ——
  const fuori = mov(ph(t, 11.3, 13.7));
  SOC.forEach((i, j) => {
    const kk = k(t, 8.0 + (i - 10) * 0.011, 1e9, 0.35); if (kk <= 0) return;
    const x = lerp(gx(i), CX + RING * Math.cos(ANG[j]), fuori), y = lerp(gy(i), CY + RING * Math.sin(ANG[j]), fuori);
    disc(x, y, R * kk, P.griglia);
    const on = rev(ph(t, 8.3 + j * 0.25, 8.6 + j * 0.25)); if (on > 0) disc(x, y, R * kk * on, P.perno);
  });
  // —— la figura si risolve: l'anello della rete si traccia intorno al nucleo ——
  const kr = mov(ph(t, 18.8, 20.2));
  if (kr > 0) { const C = 2 * Math.PI * RING;
    add(`<circle cx="${CX}" cy="${CY}" r="${RING}" fill="none" stroke="#F4F2EF" stroke-width="3" stroke-dasharray="${(C * kr).toFixed(1)} ${C}" transform="rotate(-90 ${CX} ${CY})"/>`); }
  scritta(t, 19.6, CX + 250, CY - RING - 24, 22, 600, 'LA RETE', { di: 0.3 });
  scritta(t, 21.2, CX, CY + 200, 22, 600, 'CHI SI CONOSCE', { di: 0.3, anchor: 'middle' });
  chiudi();
}
