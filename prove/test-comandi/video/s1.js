// 1 · BREVE · P7.4 · Quanto vale davvero una pensione? Rubrica «Quanto ti serve?», struttura B. v5 (15/12/2026):
// una sola domanda per tutto il video, «quanti risparmi servirebbero per avere la stessa pensione?».
// Schede D-P9.1-001 (Eurostat demo_mlexpec, Italia 2024: 21,4 anni a 65 anni) e D-P7.4-001 [C]
// (15.600 € l'anno × 21,4 = 333.840 €; capitale che rende il 2% reale l'anno: 269.435 €).
// Scala del brand: 140.000 € = quadrato di 360 px (area = euro): 1.200 € = 33 px, 333.840 € = 556 px, 269.435 € = 499 px.
// Un anno di pensione (15.600 €) = colonna di 26 × 556 px: 21,4 colonne riempiono il quadrato da 333.840 €.
// Filo: si apre sul quadrato da 270.000 (risposta); le colonne degli anni lo superano fino a 330.000; mossa forte:
// il quadrato torna a 270.000 e la fascia lasciata è ciò che fa il rendimento; la figura si risolve: i risparmi sul
// conto accanto alla pensione, un solo contorno. Corsie: le scritte della linea del tempo stanno a destra, fuori dal
// percorso del triangolo. Tutto respira piano: mai fotogrammi fermi.
import { P, rect, poly, scritta, rev, mov, ph, lerp, linea, lato } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, titolo, etichetta, numero, k, dur, apri, chiudi, voce, traccia, bordo } from './lib9.js';
export const DUR = dur(30.88, 1.2);
const S0 = lato(333840), S2 = lato(269435), s1 = lato(1200);   // 556 · 499 · 33
const B = 1270, AN = 21.4, CW = S0 / AN;
export function scena(t) {
  titolo(t, 'PENSIONE · ITALIA', 1e9);
  // —— B: la risposta subito ——
  etichetta(t, 0.08, 'PER AVERE DA SOLI, DAI 65 ANNI', 4.16);
  numero(t, 1.12, '1.200 € al mese', 5.32);
  etichetta(t, 4.16, 'SERVIREBBERO', 7.6);
  numero(t, 5.32, 'quasi 270.000 €', 7.6);
  // —— contesto: quanti anni ——
  etichetta(t, 7.6, 'IN ITALIA, NEL 2024 · A 65 ANNI', 13.84);
  numero(t, 12.08, 'più di 21 anni', 13.84);
  // —— dimostrazione: a schermo i numeri di passaggio ——
  etichetta(t, 13.84, '13 MENSILITÀ PER OGNI ANNO', 18.96);
  numero(t, 13.84, "15.600 € l'anno", 15.0);
  numero(t, 15.0, '× 21,4 anni', 16.84);
  numero(t, 16.84, 'oltre 330.000 €', 20.28);
  // —— perché ne basta meno ——
  etichetta(t, 18.96, 'UN CAPITALE CHE RENDE', 23.09);
  numero(t, 20.28, "2% l'anno", 23.56);
  etichetta(t, 23.09, 'QUINDI NE BASTA MENO', 24.72);
  numero(t, 23.56, 'quasi 270.000 €', 28.68);
  // —— conclusione ——
  etichetta(t, 24.72, 'UNA PENSIONE COSÌ VALE QUANTO', 28.68);
  etichetta(t, 28.68, 'RISPARMI CHE NON SI VEDONO SUL CONTO', 1e9);
  numero(t, 28.68, 'risparmi + pensione', 1e9, 110);

  apri(t, 504, 1010, { a: 30.88, b: DUR - 0.25, max: 0.05 });
  const dx = lerp(0, 352 - X, mov(ph(t, 25.0, 26.2)));        // la figura scivola a destra per fare posto ai risparmi
  const x0 = X + dx, y0 = B - S0;
  // —— 1 · il quadratino di 1.200 € e il quadrato da 270.000 che cresce con la voce ——
  const ks = k(t, 1.12, 7.6, 0.4);
  if (ks > 0) rect(x0, B - s1 * ks, s1 * ks, s1 * ks, P.perno);
  scritta(t, 1.4, x0 + s1 + 16, B - 6, 22, 600, 'AL MESE', { out: 5.0, di: 0.3 });
  const g = voce(t, 5.32, 6.56), sv = mov(ph(t, 13.4, 14.0));  // cresce, poi si svuota (resta il contorno)
  const sg = lerp(s1, S2, rev(g));
  if (g > 0 && sv < 1) rect(x0, B - sg * (1 - sv), sg, sg * (1 - sv), P.protagonista);
  traccia(t, 5.32, 6.8, x0, B - S2, S2, S2, 3, P.secondario);   // il contorno da 270.000 resta come riferimento
  // —— 2 · la linea del tempo, lunga quanto il lato da 330.000: 65 → 86,4 anni ——
  linea(t, 8.4, 12.8, x0, B + 14, x0 + S0, B + 14, 5, P.crema, 18.8, 19.5);
  for (let i = 1; i <= 21; i++) linea(t, 8.4 + i * 0.2, 8.7 + i * 0.2, x0 + i * CW, B + 14, x0 + i * CW, B + 30, 2, P.crema, 18.8, 19.5);
  scritta(t, 9.96, x0 + S0 + 44, B + 22, 22, 600, 'DA 65 A 86,4', { out: 18.8, di: 0.3 });
  scritta(t, 12.4, x0 + S0 + 44, B + 54, 22, 600, 'ANNI DI ETÀ', { out: 18.8, di: 0.3 });
  const kt = k(t, 9.9, 18.8, 0.4);
  const tx = x0 + S0 * mov(ph(t, 14.0, 17.6));
  if (kt > 0) poly([[tx - 16 * kt, B + 50], [tx + 16 * kt, B + 50], [tx, B + 20]], P.perno);
  // —— 3 · le colonne: un anno = una colonna; superano il contorno da 270.000 fino a 330.000 ——
  const unisci = mov(ph(t, 17.6, 18.3));
  const scen = mov(ph(t, 21.4, 23.0));                        // 4 · mossa forte: torna a 270.000
  if (t > 13.84) {
    traccia(t, 13.84, 15.0, x0, y0, S0, S0, 3, P.crema);
    if (scen > 0) rect(x0, y0, S0, S0, P.campo);              // la fascia: ciò che fa il rendimento
    if (unisci < 1) {
      for (let i = 0; i < 22; i++) {
        const w = Math.min(CW, S0 - i * CW), a = 14.0 + i * 0.155;
        const kc = rev(ph(t, a, a + 0.4)); if (kc <= 0 || w <= 0) continue;
        const gap = 3 * (1 - unisci);
        rect(x0 + i * CW + gap / 2, B - S0 * kc, w - gap, S0 * kc, P.protagonista);
      }
    } else {
      const s = lerp(S0, S2, scen);
      rect(x0, B - s, s, s, P.protagonista);
    }
    if (t > 15.0) bordo(x0, y0, S0, 3, P.crema);
    if (t < 18.3) bordo(x0, B - S2, S2, 3, P.secondario);     // il riferimento da 270.000 resta visibile sopra le colonne
    scritta(t, 22.4, x0, y0 - 22, 22, 600, 'LA FASCIA: IL RENDIMENTO IPOTETICO', { out: 25.0, di: 0.3 });
  }
  // —— 5 · la figura si risolve: i risparmi sul conto accanto alla pensione, un solo contorno ——
  if (t > 25.4) {
    const SR = 180, rx = X + 20, ry = B - SR;
    const kr = rev(ph(t, 28.68, 29.3));
    if (kr > 0) rect(rx + SR * (1 - kr) / 2, ry + SR * (1 - kr), SR * kr, SR * kr, P.perno);
    scritta(t, 28.8, rx, ry - 22, 22, 600, 'SUL CONTO', { di: 0.3 });
    scritta(t, 25.6, x0, y0 - 22, 22, 600, 'PENSIONE', { di: 0.3 });
    traccia(t, 29.4, 30.8, X, y0 - 60, 840, S0 + 76, 3, P.secondario);
  }
  chiudi();
}
