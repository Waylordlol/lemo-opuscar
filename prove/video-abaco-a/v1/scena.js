// Video 1 · Il tempo cambia il rischio. t = secondi della voce (tempi dalla trascrizione ElevenLabs).
import { P, rect, disc, poly, linea, scritta, vita, rev, mov, usc, ph, lerp, cl } from '/prove/video-abaco-a/lib/abaco.js';
export const DUR = 43.0;

const HY = 1250;            // orizzonte: base del triangolo-tempo
const X0 = 120;             // vertice sinistro del triangolo
const PXA = 36;             // 1 anno = 36 px di base
const TH = L => 40 + 0.2 * L;

export function scena(t) {
  // —— griglia di costruzione: orizzonte e guide, si traccia e si ritira ——
  linea(t, 0.0, 0.9, 84, HY, 924, HY, 2, P.griglia, 41.6, 42.4);
  linea(t, 0.2, 1.0, 84, 860, 84, HY, 2, P.griglia, 4.6, 5.4);

  // —— aggancio: 150 anni di borsa americana, una tacca per anno ——
  scritta(t, 0.05, 84, 340, 28, 600, 'BORSA AMERICANA', { out: 11.0 });
  scritta(t, 0.25, 84, 560, 170, 800, '150 anni', { out: 5.5 });
  const TY = 800;
  for (let i = 0; i < 150; i++) {
    const x = 84 + i * 5.6, a = 0.5 + i * 0.008, r = 14.2 + i * 0.004;
    const k = mov(ph(t, a, a + 0.35)), q = mov(ph(t, r, r + 0.35)); if (k <= 0 || q >= 1) continue;
    const hgt = i % 10 === 0 ? 34 : 18;
    rect(x, TY - hgt * k * (1 - q), 2, hgt * k * (1 - q), P.crema);
  }
  scritta(t, 12.75, 84, TY - 52, 28, 600, 'DAL 1871', { out: 14.8 });

  // —— il triangolo: il tempo (non ha ancora nome) ——
  let L = PXA;                                             // 1 anno
  L = lerp(L, 10 * PXA, mov(ph(t, 21.72, 23.15)));        // 10 anni
  L = lerp(L, 20 * PXA, mov(ph(t, 25.94, 27.6)));         // 20 anni
  const tk = rev(ph(t, 5.85, 6.6)) * (1 - usc(ph(t, 41.6, 42.3)));
  if (tk > 0) { const h = TH(L) * tk; poly([[X0, HY], [X0 + L * tk, HY], [X0 + L * tk, HY - h]], P.perno); }
  // compri (un punto all'inizio del tempo), controlli (un punto alla fine)
  { const q = usc(ph(t, 17.6, 18.0));
    const k1 = rev(ph(t, 15.35, 15.8)), k2 = rev(ph(t, 16.68, 17.1));
    if (k1 > 0 && q < 1) disc(X0 - 26, HY - 14 - (1 - k1) * 50, 14 * (1 - q), P.protagonista);
    if (k2 > 0 && q < 1) disc(X0 + PXA + 26, HY - 14 - (1 - k2) * 50, 14 * (1 - q), P.protagonista); }
  scritta(t, 16.2, X0 + 1 * PXA, HY + 52, 26, 600, '1 ANNO', { anchor: 'start', out: 21.7 });
  scritta(t, 23.3, X0 + 10 * PXA, HY + 52, 26, 600, '10 ANNI', { anchor: 'end', out: 25.9 });
  scritta(t, 26.2, X0 + 20 * PXA, HY + 52, 26, 600, '20 ANNI', { anchor: 'end', out: 41.6 });

  // —— l'obiettivo: quadrato (pesa, resta) ——
  { const k = mov(ph(t, 8.6, 9.6)), q = mov(ph(t, 11.1, 11.9)); const s = 200;
    if (k > 0 && q < 1) rect(924 - s + (1 - k) * 400 + q * 400, HY - s, s, s, P.campo);
    scritta(t, 10.2, 924 - s, HY - s - 24, 26, 600, 'OBIETTIVO', { out: 11.1 }); }

  // —— 1 anno: 10 partenze, 3 sotto ——
  const fila = (a, out, sotto) => {
    for (let i = 0; i < 10; i++) {
      const k = rev(ph(t, a + i * 0.1, a + i * 0.1 + 0.5)), q = usc(ph(t, out + i * 0.03, out + i * 0.03 + 0.35));
      if (k <= 0 || q >= 1) continue;
      const giu = sotto.includes(i), cy = giu ? 912 : 788;
      disc(132 + i * 84, cy - (1 - k) * 60, 30 * (1 - q), giu ? P.manca : P.protagonista);
    }
    linea(t, a - 0.3, a + 0.4, 84, 850, 924, 850, 2, P.griglia, out, out + 0.5);
  };
  scritta(t, 17.8, 84, 340, 28, 600, 'DOPO 1 ANNO', { out: 21.7 });
  scritta(t, 18.3, 84, 384, 26, 600, 'AL NETTO DELL’INFLAZIONE', { out: 41.6 });
  fila(19.1, 21.75, [2, 5, 8]);
  scritta(t, 19.45, 84, 600, 170, 800, '3 su 10', { out: 21.75 });
  // —— 10 anni: 1 sotto ——
  scritta(t, 23.3, 84, 340, 28, 600, 'DOPO 10 ANNI', { out: 25.95 });
  fila(24.25, 25.95, [6]);
  scritta(t, 24.6, 84, 600, 170, 800, '1 su 10', { out: 25.95 });

  // —— 20 anni: la svolta. oltre 1.500 partenze, una sola sotto (la mossa forte) ——
  scritta(t, 26.2, 84, 340, 28, 600, 'DOPO 20 ANNI', { out: 41.6 });
  const C = 53, R = 30, PIT = 15.85, FX = 92, FY = 580, BAD = 365;   // 1.590 partenze mensili, gen 1871 → giu 2003
  for (let n = 0; n < C * R; n++) {
    if (n === BAD) continue;
    const c = n % C, r = Math.floor(n / C);
    const a = 27.98 + (c + r) * 0.019, q0 = 32.1 + c * 0.03;
    const k = rev(ph(t, a, a + 0.4)), q = usc(ph(t, q0, q0 + 0.4)); if (k <= 0 || q >= 1) continue;
    disc(FX + c * PIT, FY + r * PIT, 5.4 * k * (1 - q), P.protagonista);
  }
  { const c = BAD % C, r = Math.floor(BAD / C), x = FX + c * PIT, y0 = FY + r * PIT, y1 = 520;
    const k = rev(ph(t, 27.98 + (c + r) * 0.019, 27.98 + (c + r) * 0.019 + 0.4));
    const up = mov(ph(t, 30.3, 31.3));
    const y = lerp(y0, y1, up), rr = lerp(5.4, 12, up);
    linea(t, 30.3, 31.3, x, y0, x, y1, 2, P.crema, 32.6, 33.6);
    if (k > 0 && t < 42.3) disc(x, y, rr * k * (1 - usc(ph(t, 41.6, 42.2))), P.manca);
  }
  scritta(t, 30.3, 84, 530, 190, 800, '1', { out: 35.0 });
  scritta(t, 30.55, 210, 520, 46, 300, 'su oltre 1.500', { out: 35.0, ls: 2 });

  // —— il nome tecnico, per ultimo ——
  scritta(t, 35.5, 84, 720, 112, 800, 'Orizzonte', { out: 41.6 });
  scritta(t, 35.85, 84, 840, 112, 800, 'temporale', { out: 41.6 });

  // —— chiusura sul picco: l'obiettivo torna in cima al tempo ——
  { const s = 150, x = 924 - s, apex = HY - TH(20 * PXA);
    const k = mov(ph(t, 39.4, 40.4)), q = usc(ph(t, 41.6, 42.2));
    if (k > 0 && q < 1) rect(x, apex - s - (1 - k) * 700, s, s * (1 - q), P.campo);
    scritta(t, 40.0, x - 22, apex - 60, 26, 600, 'OBIETTIVO', { anchor: 'end', out: 41.6 }); }
}
