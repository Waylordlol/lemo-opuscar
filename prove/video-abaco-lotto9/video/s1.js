// 1 · BREVE · R2.3 · Quanto costa muoversi? Leva: margine. Regole del 14/12 + «sempre in movimento».
// Schede D-R2.3-001 (ISTAT 31_740, voce 07: trasporti 294,06 € al mese, 2025), D-R2.3-002 (voce 1214: assicurazione
// dei mezzi 53,93 €, conteggiata nella divisione 12), D-R2.3-003 [C] (insieme 347,99 € = 12,5% di 2.782,36 €: un euro ogni otto).
// Scala dichiarata (solo questo video): area = euro; vicino 294 € = quadrato di 400 px; lontano (dopo lo zoom) 2.782 € = 600 px.
// Movimento: il quadrato cresce mentre la voce dice la cifra; l'assicurazione arriva «da parte» e si unisce; mossa forte:
// zoom indietro sul quadrato di tutta la spesa del mese; la figura si risolve in 8 colonne uguali, una è il muoversi.
// Tutta la figura respira piano (apri/chiudi) e nella coda si avvicina lentissima: mai fotogrammi fermi.
import { P, add, rect, seg, scritta, rev, mov, ph, lerp, linea } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, titolo, etichetta, numero, k, dur, apri, chiudi, voce, traccia } from './lib9.js';
export const DUR = dur(24.64, 1.2);
const Q = Math.sqrt;
const U = 400 / Q(294.06);                 // px per radice di euro, vista vicina
const sT = 400, sA = U * Q(53.93), sS = U * Q(347.99), sTot = U * Q(2782.36);   // 400 · 171 · 435 · 1230
const BX = 124, BY = 1300;                 // angolo in basso a sinistra (vista vicina)
const FX = 204, FY = 1320, Z = 600 / sTot; // vista lontana: il quadrato totale va in x 204–804, y 720–1320
export function scena(t) {
  titolo(t, 'FAMIGLIE ITALIANE · SPESA AL MESE', 1e9);
  // —— afferma: nel 2025 quasi 300 € al mese per i trasporti ——
  etichetta(t, 0.08, 'IN ITALIA, NEL 2025', 4.0);
  etichetta(t, 4.0, 'TRASPORTI · IN MEDIA AL MESE', 7.92);
  numero(t, 4.0, 'quasi 300 €', 12.68);
  // —— complica: l'assicurazione dei mezzi non c'è, si conta a parte ——
  etichetta(t, 7.92, "L'ASSICURAZIONE DEI MEZZI · A PARTE", 14.72);
  numero(t, 12.68, '+ 54 €', 15.88);
  // —— rivela: quasi 350 € al mese, un euro ogni otto spesi ——
  etichetta(t, 14.72, 'TRASPORTI E ASSICURAZIONE', 18.1);
  numero(t, 15.88, 'quasi 350 €', 18.24);
  etichetta(t, 18.1, 'SU TUTTA LA SPESA DEL MESE', 20.0);
  numero(t, 18.24, '1 € ogni 8', 20.0);
  // —— conclusione: nella media anche chi non ha l'auto; per chi guida la cifra sale ——
  etichetta(t, 20.0, "NELLA MEDIA ANCHE CHI NON HA L'AUTO", 22.75);
  etichetta(t, 22.75, 'PER CHI GUIDA, LA CIFRA SALE', 1e9);

  apri(t, 504, 1020, { a: 24.64, b: DUR - 0.25, max: 0.05 });
  // camera: dalla vista vicina a quella lontana (mossa forte, 18.1–19.4); mondo → schermo
  const z = lerp(1, Z, mov(ph(t, 18.1, 19.4)));
  const px = lerp(BX, FX, mov(ph(t, 18.1, 19.4))), py = lerp(BY, FY, mov(ph(t, 18.1, 19.4)));
  const sx = x => px + (x - BX) * z, sy = y => py + (y - BY) * z;
  // assi che si tracciano mentre la voce apre (0,1–2,8)
  const ka = 1 - rev(ph(t, 18.0, 18.6));
  if (ka > 0) { linea(t, 0.1, 1.6, BX - 30, BY, BX + 760, BY, 2, P.griglia); linea(t, 0.6, 2.4, BX, BY + 30, BX, BY - 520, 2, P.griglia); }
  // quadrato della spesa totale (si traccia allo zoom, resta fino alla fine)
  if (t > 18.1) {
    const kt = rev(ph(t, 19.0, 19.7));
    if (kt > 0) rect(sx(BX), sy(BY) - sTot * z * kt, sTot * z, sTot * z * kt, P.griglia);
    traccia(t, 18.9, 19.9, sx(BX), sy(BY - sTot), sTot * z, sTot * z, 3, P.crema);
  }
  // —— trasporti: cresce con la voce (area proporzionale alle parole dette) ——
  const g = voce(t, 2.24, 5.76), merge = mov(ph(t, 15.0, 16.1));
  let lT = lerp(sT * Q(g), sS, merge);
  // colonna: nella conclusione il quadrato diventa 1 colonna su 8 (stessa area)
  const col = mov(ph(t, 20.2, 21.6));
  if (lT > 0.5) {
    const w = lerp(lT * z, 600 / 8, col), h = lerp(lT * z, 600, col);
    rect(sx(BX), sy(BY) - h, w, h, P.protagonista);
  }
  scritta(t, 5.3, BX, BY + 44, 22, 600, 'TRASPORTI', { out: 14.9, di: 0.3 });
  // —— assicurazione: contorno «a parte» (7,9–8,9), si riempie con la voce (12,7–13,4), poi raggiunge i trasporti ——
  const ax0 = 690, ay0 = 760, vA = mov(ph(t, 13.8, 14.65));
  const ax = lerp(ax0, BX + sT, vA), ay = lerp(ay0, BY - sA, vA);
  if (t < 15.0) traccia(t, 7.9, 8.9, ax, ay, sA, sA, 3, P.crema);
  if (t < 13.8) linea(t, 9.0, 11.9, ax0 - 40, ay0 + sA + 28, ax0 + sA + 40, ay0 + sA + 28, 2, P.griglia);
  const fA = voce(t, 12.68, 13.44) * (1 - merge);
  if (fA > 0) { const s = sA * Q(fA); rect(lerp(ax + (sA - s) / 2, BX + lT, merge), ay + (sA - s), s, s, P.perno); }
  scritta(t, 9.4, ax0, ay0 + sA + 70, 22, 600, 'A PARTE', { out: 13.7, di: 0.3 });
  scritta(t, 16.0, BX, BY + 44, 22, 600, 'INSIEME', { out: 18.0, di: 0.3 });
  // —— conclusione: le 8 colonne si tracciano, la prima è il muoversi ——
  if (t > 19.9) {
    for (let i = 1; i < 8; i++) linea(t, 20.0 + i * 0.12, 20.6 + i * 0.12, FX + i * 75, FY, FX + i * 75, FY - 600, 2, P.crema);
    scritta(t, 21.0, FX, FY + 44, 22, 600, 'MUOVERSI: 1 SU 8', { di: 0.3 });
    // per chi guida la cifra sale: una linea sale piano dalla colonna, senza numeri
    linea(t, 23.1, DUR - 0.25, FX + 37, FY - 604, FX + 37, FY - 760, 5, P.crema);
  }
  chiudi();
}
