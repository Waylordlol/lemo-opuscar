// 1 · BREVE · P7.4 · Quanto vale davvero una pensione? Rubrica «Quanto ti serve?», struttura B (risultato in apertura).
// Leva: tappe della vita. Schede D-P9.1-001 (Eurostat demo_mlexpec, Italia 2024: 21,4 anni a 65 anni) e D-P7.4-001 [C]
// (15.600 € l'anno × 21,4 = 333.840 €; al 2% reale 269.435 €).
// Scala del brand: 140.000 € = quadrato di 360 px (area = euro): 1.200 € = 33 px, 333.840 € = 556 px, 269.435 € = 499 px.
// Un anno di pensione (15.600 €) = colonna di 26 × 556 px, quindi 21,4 colonne riempiono esattamente il quadrato.
// Movimento: il quadrato cresce con la voce; si svuota e la linea del tempo misura gli anni; le colonne lo riempiono
// mentre il triangolo (tempo) avanza; mossa forte: il quadrato si restringe a 270.000 e la fascia lasciata è il rendimento;
// la figura si risolve: risparmi accanto alla pensione, un contorno solo. Tutto respira piano: mai fotogrammi fermi.
import { P, rect, poly, scritta, rev, mov, ph, lerp, linea, lato } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, titolo, etichetta, numero, k, dur, apri, chiudi, voce, traccia, bordo } from './lib9.js';
export const DUR = dur(26.48, 1.2);
const S0 = lato(333840), S2 = lato(269435), s1 = lato(1200);   // 556 · 499 · 33
const B = 1270;                                               // base delle forme
const AN = 21.4, CW = S0 / AN;                                // colonna di un anno
export function scena(t) {
  titolo(t, 'PENSIONE · ITALIA', 1e9);
  // —— B: il risultato subito ——
  etichetta(t, 0.08, 'PENSIONE AL MESE', 2.4);
  numero(t, 0.08, '1.200 €', 2.88);
  etichetta(t, 2.4, 'VALE UN CAPITALE DI', 5.28);
  numero(t, 2.88, 'oltre 330.000 €', 5.28);
  // —— contesto: quanti anni ——
  etichetta(t, 5.28, 'IN ITALIA, NEL 2024 · A 65 ANNI', 11.49);
  numero(t, 9.8, 'più di 21 anni', 11.49);
  // —— dimostrazione: numeri di passaggio a schermo ——
  etichetta(t, 11.49, '13 MENSILITÀ PER OGNI ANNO', 13.947);
  numero(t, 11.49, "15.600 € l'anno", 13.0);
  numero(t, 13.0, '× 21,4 anni', 14.48);
  etichetta(t, 13.947, 'IN EURO DI OGGI', 15.36);
  numero(t, 14.48, 'oltre 330.000 €', 15.36);
  // —— scenario ——
  etichetta(t, 15.36, 'MA CON UN RENDIMENTO IPOTETICO', 18.4);
  numero(t, 17.08, "2% l'anno", 18.4);
  etichetta(t, 18.4, 'NE BASTEREBBERO', 21.36);
  numero(t, 19.52, 'quasi 270.000 €', 21.36);
  // —— conclusione ——
  etichetta(t, 21.36, 'CHI CONTA SOLO I RISPARMI', 24.28);
  etichetta(t, 24.28, 'LASCIA FUORI UNA PARTE DELLA RICCHEZZA', 1e9);
  numero(t, 24.28, 'risparmi + pensione', 1e9, 110);

  apri(t, 504, 1010, { a: 26.48, b: DUR - 0.25, max: 0.05 });
  // la figura scivola a destra nella conclusione per fare posto ai risparmi
  const dx = lerp(0, 352 - X, mov(ph(t, 21.43, 22.71)));
  const x0 = X + dx, y0 = B - S0;
  // —— 1 · il quadrato cresce con la voce dal quadratino di 1.200 € ——
  const ks = k(t, 0.16, 5.3, 0.4);
  const g = voce(t, 3.32, 4.4), sv = mov(ph(t, 5.36, 6.1));    // crescita, poi svuotamento
  const sg = lerp(s1, S0, rev(g));
  if (g > 0 && sv < 1) rect(x0, B - sg * (1 - sv), sg, sg * (1 - sv), P.protagonista);
  traccia(t, 3.32, 4.6, x0, y0, S0, S0, 3, P.crema);           // il contorno del capitale resta fino alla fine
  if (ks > 0) rect(x0, B - s1 * ks, s1 * ks, s1 * ks, P.perno);
  scritta(t, 0.4, x0 + s1 + 16, B - 6, 22, 600, 'AL MESE', { out: 3.0, di: 0.3 });
  // —— 2 · la linea del tempo, lunga quanto il lato: 65 → 86,4 anni ——
  const fine = mov(ph(t, 15.4, 16.1));                        // la linea si ritira all'inizio dello scenario
  linea(t, 6.0, 10.6, x0, B + 14, x0 + S0, B + 14, 5, P.crema, 15.4, 16.1);
  for (let i = 1; i <= 21; i++) linea(t, 6.0 + i * 0.2, 6.3 + i * 0.2, x0 + i * CW, B + 14, x0 + i * CW, B + 30, 2, P.crema, 15.4, 16.1);
  // le scritte stanno fuori dalla corsia del triangolo (y B+20…B+50): a destra della linea, mai sotto (15/12, Gianluca)
  scritta(t, 7.52, x0 + S0 + 44, B + 22, 22, 600, 'DA 65 A 86,4', { out: 15.4, di: 0.3 });
  scritta(t, 10.4, x0 + S0 + 44, B + 54, 22, 600, 'ANNI DI ETÀ', { out: 15.4, di: 0.3 });
  const kt = k(t, 7.5, 15.4, 0.4);
  const tx = x0 + S0 * mov(ph(t, 11.6, 14.9));                // il tempo avanza con le colonne
  if (kt > 0) poly([[tx - 16 * kt, B + 50], [tx + 16 * kt, B + 50], [tx, B + 20]], P.perno);
  // —— 3 · le colonne: un anno = 15.600 € = una colonna; 21,4 colonne riempiono il quadrato ——
  const unisci = mov(ph(t, 14.95, 15.6));                      // gli spazi tra le colonne si chiudono
  const scen = mov(ph(t, 18.46, 20.29));                        // 4 · mossa forte: da 556 a 499 px
  if (t > 11.5) {
    if (scen > 0) rect(x0, y0, S0, S0, P.campo);              // la fascia lasciata scoperta: il rendimento ipotetico
    if (unisci < 1) {
      for (let i = 0; i < 22; i++) {
        const w = Math.min(CW, S0 - i * CW), a = 11.6 + i * 0.14;
        const kc = rev(ph(t, a, a + 0.4)); if (kc <= 0 || w <= 0) continue;
        const gap = 3 * (1 - unisci);
        rect(x0 + i * CW + gap / 2, B - S0 * kc, w - gap, S0 * kc, P.protagonista);
      }
    } else {
      const s = lerp(S0, S2, scen);
      rect(x0, B - s, s, s, P.protagonista);
    }
    scritta(t, 19.26, x0, y0 - 22, 22, 600, 'LA FASCIA: LA COPRE IL RENDIMENTO', { out: 21.43, di: 0.3 });
    bordo(x0, y0, S0, 3, P.crema);
  }
  // —— 5 · la figura si risolve: risparmi accanto alla pensione, un solo contorno attorno a entrambi ——
  if (t > 21.84) {
    const SR = 180, rx = X + 20, ry = B - SR;                 // i risparmi: forma senza cifra
    const kr = rev(ph(t, 23.56, 24.13));
    if (kr > 0) rect(rx + SR * (1 - kr) / 2, ry + SR * (1 - kr), SR * kr, SR * kr, P.perno);
    scritta(t, 23.56, rx, ry - 22, 22, 600, 'RISPARMI', { di: 0.3 });
    scritta(t, 21.96, x0, y0 - 22, 22, 600, 'PENSIONE', { di: 0.3 });
    traccia(t, 24.28, 25.78, X, y0 - 60, 840, S0 + 76, 3, P.secondario);
  }
  chiudi();
}
