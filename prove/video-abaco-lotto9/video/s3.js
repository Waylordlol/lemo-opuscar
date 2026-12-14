// 3 · BREVE · P6.2 · Cosa pesa di più quando si perde il lavoro? Leva: protezione. Regole del 14/12 + «sempre in movimento».
// Schede D-P6.2-001 (Eurostat une_rt_m: disoccupazione 6,5% a ottobre 2026; BCE CES C4030: mediana percepita 7,2%)
// e D-P6.2-002 (Eurostat une_ltu_a 2025: disoccupati da almeno un anno 50,3% in Italia, 31,5% UE).
// Scala dichiarata: 1% = 100 px (6,5% = 650 px, 7,2% = 720 px). Un cerchio = un disoccupato (10 in Italia, 9 in UE).
// Movimento: le barre crescono con la voce; poi la linea del tempo e il triangolo (tempo) che avanza; i cerchi lo seguono,
// metà in Italia e un terzo in UE oltre il segno «1 anno». La figura si risolve: chi resta oltre l'anno diventa
// una barra lunga dopo il segno. Tutta la figura respira piano: mai fotogrammi fermi.
import { P, add, rect, poly, disc, scritta, rev, mov, ph, lerp, linea } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, etichetta, numero, titolo, k, dur, apri, chiudi, voce } from './lib9.js';
export const DUR = dur(23.52, 1.2);
const U = 100, Y1 = 800, Y2 = 980, H = 120, YB = 1150;
const AX = 1000, MK = 520, XE = 900;          // linea del tempo: y, segno «1 anno», fine
const YI = 870, YU = 1130, RC = 26;
export function scena(t) {
  titolo(t, 'LAVORO · ITALIA', 1e9);
  etichetta(t, 0.08, 'IN ITALIA, A OTTOBRE · DISOCCUPAZIONE', 5.0);
  numero(t, 3.12, '6,5%', 8.12);
  etichetta(t, 5.0, 'MA PER METÀ DEGLI INTERVISTATI', 9.44);
  numero(t, 8.12, 'oltre 7%', 11.28);
  etichetta(t, 9.44, 'POI, QUANTO DURA', 11.28);
  etichetta(t, 11.28, 'NEL 2025 · CERCAVA DA PIÙ DI UN ANNO', 16.08);
  numero(t, 13.44, '1 su 2', 17.36);
  etichetta(t, 16.08, 'NELLA MEDIA EUROPEA', 18.48);
  numero(t, 17.36, '1 su 3', 18.48);
  etichetta(t, 18.48, 'NON SOLO PERDERE IL LAVORO', 21.52);
  etichetta(t, 21.52, 'MA RESTARNE SENZA A LUNGO', 1e9);

  apri(t, 504, 1000, { a: 23.52, b: DUR - 0.25, max: 0.05 });
  // —— misurata e stimata: righello che si traccia, barre che crescono con la voce ——
  const via = mov(ph(t, 9.5, 10.4));
  if (via < 1) {
    const kk = 1 - via;
    linea(t, 0.1, 2.6, X, YB, X + 8 * U, YB, 2, P.griglia);
    for (let i = 0; i <= 8; i++) linea(t, 0.3 + i * 0.25, 0.7 + i * 0.25, X + i * U, YB, X + i * U, YB - 24, 2, P.griglia);
    rect(X, Y1, 650 * voce(t, 3.12, 4.6) * kk, H, P.protagonista);
    rect(X, Y2, 720 * voce(t, 7.72, 9.16) * kk, H, P.perno);
    if (t < 7.8) linea(t, 5.3, 6.9, X, Y2 + H, X + 720, Y2 + H, 3, P.crema);
    scritta(t, 4.0, X, Y1 - 20, 22, 600, 'MISURATA', { out: 9.5, di: 0.3 });
    scritta(t, 5.6, X, Y2 - 20, 22, 600, 'STIMATA', { out: 9.5, di: 0.3 });
  }
  // —— quanto dura: linea del tempo, segno «1 anno», triangolo che avanza ——
  if (t > 9.5) {
    linea(t, 9.6, 10.8, X, AX, XE + 24, AX, 5, P.crema);
    linea(t, 10.4, 11.0, MK, AX - 150, MK, AX + 150, 3, P.crema);
    scritta(t, 10.6, MK - 40, AX - 166, 22, 600, '1 ANNO', { di: 0.3 });
    const tx = lerp(X, XE, mov(ph(t, 10.2, 18.3)));      // il tempo avanza fino alla conclusione
    const kt = k(t, 10.0, 1e9, 0.4) * (1 - mov(ph(t, 18.6, 19.4)));
    if (kt > 0) poly([[tx - 18 * kt, AX + 34], [tx + 18 * kt, AX + 34], [tx, AX + 6]], P.perno);
  }
  // —— i cerchi: Italia 10 (5 oltre l'anno), UE 9 (3 oltre l'anno) ——
  const fondi = mov(ph(t, 19.0, 20.6));
  const riga = (n, oltre, y, a, b, e, lab, out) => {
    for (let i = 0; i < n; i++) {
      const kk = k(t, a + i * 0.05, out, 0.35); if (kk <= 0) continue;
      const pasa = i >= n - oltre;                       // gli ultimi «oltre» superano il segno
      const xf = pasa ? MK + 40 + (i - (n - oltre)) * ((XE - MK - 40) / Math.max(1, oltre - 1)) : X + 30 + i * ((MK - 70 - X) / Math.max(1, n - oltre - 1));
      const x = lerp(X + 30 + i * 7, xf, mov(ph(t, b + i * 0.06, e + i * 0.06)));
      const red = pasa ? rev(ph(t, e - 0.3, e + 0.2)) : 0;
      const r = RC * kk;
      if (pasa && y === YI) { disc(lerp(x, lerp(MK, XE, (i - (n - oltre) + 0.5) / oltre), fondi), y, r * (1 - fondi), red > 0 ? P.manca : P.griglia); continue; }
      disc(x, y, r * (y === YI ? 1 - fondi : 1), P.griglia);
      if (red > 0) disc(x, y, r * red, P.manca);
    }
    scritta(t, a, X, y - 40, 22, 600, lab, { out, di: 0.3 });
  };
  if (t > 11.0) {
    riga(10, 5, YI, 11.28, 13.9, 15.9, 'ITALIA', 1e9);
    riga(9, 3, YU, 16.08, 16.4, 18.1, 'MEDIA UE', 18.6);
  }
  // —— la figura si risolve: chi resta oltre l'anno diventa una barra lunga dopo il segno; il punto di partenza resta ——
  const kb = fondi;
  if (kb > 0) rect(MK, YI - 22, (XE - MK) * kb, 44, P.manca);
  if (t > 19.0) {
    const ks = rev(ph(t, 19.2, 19.8));
    if (ks > 0) disc(X + 30, YI, 26 * ks, P.perno);
    scritta(t, 19.4, X, YI + 70, 22, 600, 'PERDERE IL LAVORO', { di: 0.3 });
    scritta(t, 21.6, MK + 14, YI + 70, 22, 600, 'RESTARNE SENZA A LUNGO', { di: 0.3 });
  }
  chiudi();
}
