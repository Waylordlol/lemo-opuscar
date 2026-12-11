// Video B · Quanto dura un ribasso (I17.2). t = secondi della voce. Dati: Shiller, rendimento totale reale USA, gen 1871–giu 2023.
import { P, rect, poly, linea, scritta, rev, mov, usc, ph, lerp, lato } from '/prove/video-abaco-lotto2/lib/abaco.js';
export const DUR = 42.9;
const FINE = 41.9;

// —— il capitale: 100.000 € = quadrato a scala del brand (304 px), poi 66.000 € ——
const SX = 84, SB = 904, S100 = lato(100000), S66 = lato(66000);
// —— linea del tempo 1871–2023 ——
const TY = 760, D = 300, xa = y => 84 + (y - 1871) / (2023.5 - 1871) * 840;
const ym = s => { const [a, m] = String(s).split('.'); return +a + ((+(m || '1').padEnd(2, '0')) - 1) / 12; };
const EP = [   // picco, minimo, ritorno, perdita (calcolo su data.json, realTotalReturnPrice)
  ['1906.09', '1907.11', '1909.05', 0.367], ['1916.11', '1920.12', '1924.08', 0.471], ['1929.09', '1932.06', '1936.11', 0.768],
  ['1937.02', '1942.04', '1945.04', 0.483], ['1946.04', '1948.02', '1950.10', 0.354], ['1973.01', '1974.12', '1985.01', 0.501],
  ['2000.08', '2009.03', '2013.05', 0.518]].map(([a, b, c, d]) => ({ a: ym(a), b: ym(b), c: ym(c), d }));
const MES = { rapido: 32, lento: 153 }, PXM = 5.2, th = L => 20 + 0.1 * L;

function capitale(t, a, b) {          // quadrato pieno che perde un terzo: 66.000 € protagonista, il terzo perso «manca»
  const k = mov(ph(t, a, a + 0.8)), q = usc(ph(t, b, b + 0.45)); if (k <= 0 || q >= 1) return;
  const x = lerp(-400, SX, k) - 400 * q, cut = mov(ph(t, Math.max(a, 3.3), Math.max(a, 3.3) + 0.9));
  const s = lerp(S100, S66, cut);
  rect(x, SB - S100, S100, S100 - s, P.manca);            // striscia in alto
  rect(x + s, SB - s, S100 - s, s, P.manca);                // striscia a destra
  rect(x, SB - s, s, s, P.protagonista);
}
function tempo(t, a, b, y, mesi) {     // triangolo del tempo: base = mesi
  const L = mesi * PXM * mov(ph(t, a, a + 0.9)), q = usc(ph(t, b, b + 0.45)); if (L <= 0 || q >= 1) return;
  const Lq = L * (1 - q); poly([[84, y], [84 + Lq, y], [84 + Lq, y - th(Lq)]], P.perno);
}

export function scena(t) {
  // —— aggancio: 100.000 € che diventano 66.000 € ——
  scritta(t, 0.08, 84, 340, 28, 600, 'IN BORSA', { out: 9.8 });
  scritta(t, 0.1, 84, 520, 130, 800, '100.000 €', { out: 3.15 });
  scritta(t, 3.32, 84, 520, 130, 800, '66.000 €', { out: 9.8 });
  capitale(t, 0.1, 9.8);
  scritta(t, 4.68, 84 + S100 + 40, SB - 60, 26, 600, 'QUANTO TEMPO', { out: 9.8 });
  scritta(t, 4.9, 84 + S100 + 40, SB - 24, 26, 600, 'PER TORNARE?', { out: 9.8 });
  scritta(t, 7.6, 84, SB + 70, 26, 600, 'UN OBIETTIVO CON UNA DATA', { out: 9.8 });

  // —— 150 anni di borsa americana: la linea del tempo ——
  scritta(t, 9.88, 84, 340, 28, 600, 'BORSA USA · DAL 1871', { out: 15.5 });
  scritta(t, 13.2, 84, 384, 22, 600, 'AL NETTO DELL’INFLAZIONE · CON I DIVIDENDI', { out: 15.5 });
  linea(t, 10.2, 11.2, 84, TY, 924, TY, 2, P.crema, 35.2, 36.0);
  for (const [y, lab] of [[1871, '1871'], [1900, '1900'], [1950, '1950'], [2000, '2000']]) {
    linea(t, 10.6, 11.0, xa(y), TY - 14, xa(y), TY, 2, P.crema, 35.2, 35.6);
    scritta(t, 10.8, xa(y), TY - 26, 22, 600, lab, { out: 35.2, anchor: y === 1871 ? 'start' : 'middle' });
  }
  // —— le sette perdite di almeno un terzo: profondità = perdita, larghezza = durata ——
  scritta(t, 15.64, 84, 340, 28, 600, 'PERDITE DI ALMENO UN TERZO', { out: 23.1 });
  scritta(t, 18.2, 84, 560, 150, 800, '7 volte', { out: 20.9 });
  scritta(t, 21.08, 84, 560, 96, 800, 'circa 1 ogni 20 anni', { out: 23.1 });
  EP.forEach((e, i) => {
    const a = 16.0 + i * 0.32, k = rev(ph(t, a, a + 0.6)), q = usc(ph(t, 35.2, 35.6));
    if (k <= 0 || q >= 1) return;
    const dep = e.d * D * k * (1 - q);
    poly([[xa(e.a), TY], [xa(e.b), TY + dep], [xa(e.c), TY]], P.manca);
  });

  // —— la svolta: il ritorno non ha un tempo fisso ——
  scritta(t, 23.2, 84, 340, 28, 600, 'IL TEMPO PER TORNARE', { out: 35.2 });
  // il più rapido (1906) e il più lento (2000): la durata si stacca dalla linea e diventa un triangolo di tempo
  const R1 = EP[0], R7 = EP[6];
  const segna = (e, a) => { linea(t, a, a + 0.5, xa(e.a), TY, xa(e.c), TY, 5, P.perno, 35.2, 35.6); };
  segna(R1, 25.9); segna(R7, 28.5);
  tempo(t, 26.24, 35.2, 1110, MES.rapido);
  scritta(t, 27.08, 84 + MES.rapido * PXM + 24, 1104, 34, 500, 'meno di 3 anni', { out: 35.2 });
  tempo(t, 28.56, FINE, 1290, MES.lento);
  scritta(t, 29.32, 84, 1176, 34, 500, 'quasi 13 anni', { out: FINE });
  scritta(t, 31.28, 924, 700, 24, 600, 'AGO 2000 → MAG 2013', { out: 35.2, anchor: 'end' });

  // —— chiusura a cornice: lo stesso capitale, misurato in anni ——
  capitale(t, 35.44, FINE);
  scritta(t, 35.6, 84, 520, 130, 800, '66.000 €', { out: FINE });
  scritta(t, 35.44, 84, 340, 28, 600, 'IN BORSA', { out: FINE });
}
