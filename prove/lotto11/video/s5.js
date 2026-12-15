// 5 · BREVE · R4.6 · L'inflazione è uguale per tutti? Rubrica «Falsi miti», struttura A.
// Domanda unica: nel 2022 i prezzi sono saliti allo stesso modo per tutte le famiglie italiane? → no: dal 7,2% per il
// quinto che spende di più al 12,1% per quello che spende meno. Scheda D-R4.6-001 (ISTAT, IPCA per classi di spesa,
// medie annue 2022): 7,2 · 8,5 · 9,4 · 10,5 · 12,1; energia: peso 6,7% contro 14,6%, rincaro 60,5% per chi spende meno.
// Forme: gradini sabbia = rincaro di ogni quinto (altezza in scala: 50 px per punto); il disco crema sale di gradino in
// gradino (corsia: la fascia appena sopra i gradini, y 630–930, nessuna scritta lì); dischi menta = peso dell'energia
// nella spesa (area in scala); piano inclinato: la linea che unisce i gradini. Scritte dei gruppi sotto la base (y 1332).
import { P, scritta, rect, disc, mov, ph, lerp, linea } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W, titolo, etichetta, numero, k, dur, apri, chiudi, voce, anello } from './lib9.js';
export const DUR = dur(27.52, 1.2);
const BASE = 1290, CW = 150, X0 = 129, HP = p => p * 50;
const V = [7.2, 8.5, 9.4, 10.5, 12.1], PE = [6.7, 9.6, 11.2, 13.2, 14.6];
const TV = [[0.16, 1.56], [10.6, 11.68], [12.24, 13.76], [14.32, 15.52], [17.0, 18.56]];
const cx = i => X0 + CW * i + CW / 2, re = w => 34 * Math.sqrt(w / 6.7);
export function scena(t) {
  titolo(t, 'PREZZI IN ITALIA · 2022', 1e9);
  etichetta(t, 0.16, 'RINCARO IN UN ANNO · CHI SPENDE DI PIÙ', 9.36); numero(t, 0.16, '7,2%', 10.6);
  etichetta(t, 9.36, 'QUINTO SUCCESSIVO', 12.0); numero(t, 10.6, '8,5%', 12.24);
  etichetta(t, 12.0, 'TERZO QUINTO', 14.0);      numero(t, 12.24, '9,4%', 14.32);
  etichetta(t, 14.0, 'QUARTO QUINTO', 15.6);     numero(t, 14.32, '10,5%', 16.96);
  etichetta(t, 15.6, 'CHI SPENDE MENO', 18.64);  numero(t, 16.96, '12,1%', 18.64);
  etichetta(t, 18.64, "PESO DELL'ENERGIA NELLA SPESA", 21.6); numero(t, 20.48, 'più del doppio', 21.6);
  etichetta(t, 21.6, "RINCARO DELL'ENERGIA PER CHI SPENDE MENO", 23.68); numero(t, 22.6, 'oltre la metà', 23.68);
  etichetta(t, 23.68, 'ITALIA · 2022 · FAMIGLIE DIVISE IN CINQUE QUINTI', 1e9);
  scritta(t, 0.4, X0, 1334, 20, 600, 'CHI SPENDE DI PIÙ', { di: 0.3 });
  scritta(t, 17.0, X0 + 5 * CW, 1334, 20, 600, 'CHI SPENDE MENO', { di: 0.3, anchor: 'end' });

  apri(t, 504, 1000, { a: 23.68, b: DUR - 0.25, max: 0.05 });
  linea(t, 0.2, 1.2, X, BASE, X + W, BASE, 5, P.crema);
  // gradini: crescono con la voce, uno per quinto
  for (let i = 0; i < 5; i++) {
    const h = HP(V[i]) * mov(voce(t, TV[i][0], TV[i][1] + 0.2)); if (h <= 0) continue;
    rect(X0 + CW * i + 3, BASE - h, CW - 6, h, P.perno);
  }
  // peso dell'energia: un disco menta per quinto, area in scala (6,7% → raggio 34 px)
  for (let i = 0; i < 5; i++) {
    const kk = mov(ph(t, 18.8 + (4 - i) * 0.25, 19.4 + (4 - i) * 0.25)); if (kk <= 0) continue;
    disc(cx(i), BASE - 70, re(PE[i]) * kk, P.secondario);
  }
  // rincaro dell'energia per chi spende meno: l'anello del rincaro (area +60,5%) attorno al suo disco
  const kr = mov(ph(t, 22.4, 23.5));
  if (kr > 0) anello(cx(4), BASE - 70, re(PE[4]) * lerp(1, Math.sqrt(1.605), kr), 3, P.crema);
  // piano inclinato: la linea che unisce la cima dei gradini, nella conclusione
  linea(t, 23.8, 25.2, X0 + CW / 2, BASE - HP(V[0]) - 46, X0 + CW * 4.5, BASE - HP(V[4]) - 46, 4, P.crema);
  // il disco sale di gradino in gradino
  let s = 0; for (let i = 1; i < 5; i++) s = lerp(s, i, mov(ph(t, TV[i][1] - 0.2, TV[i][1] + 0.5)));
  const j = Math.min(3, Math.floor(s)), f = s - j;
  const top = lerp(BASE - HP(V[j]), BASE - HP(V[Math.min(4, j + 1)]), f);
  const kd = k(t, 1.6, 1e9, 0.4);
  if (kd > 0) disc(lerp(cx(j), cx(Math.min(4, j + 1)), f), top - 24 - 30 * Math.sin(Math.PI * f), 20 * kd, P.crema);
  chiudi();
}
