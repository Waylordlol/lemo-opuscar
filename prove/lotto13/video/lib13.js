// Lotto 13 (20/12/2026): aiuti in più sopra lib9 (due numeri affiancati, etichette piccole).
import { scritta, larghezza } from '/prove/video-abaco-breve/lib/abaco.js';
import { X, W } from './lib9.js';
const prima = out => (out > 1e8 ? out : out - 0.4);
// due numeri sulla stessa riga: sinistra allineato a X, destra allineato a X+W; stessa dimensione
export function num2(t, a, l, r, out, max = 150, aR = a) {
  let s = max; while (s > 40 && larghezza(l, s, 800, -0.04 * s) + larghezza(r, s, 800, -0.04 * s) > W - 60) s -= 2;
  if (l) scritta(t, a, X, 570, s, 800, l, { out: prima(out), di: 0.3 });
  if (r) scritta(t, aR, X + W, 570, s, 800, r, { out: prima(out), di: 0.3, anchor: 'end' });
}
// etichetta piccola Manrope 600 (spaziatura 0,14 em) in un punto qualsiasi
export const pic = (t, a, x, y, txt, o = {}) => scritta(t, a, x, y, o.size ?? 21, 600, txt, { out: o.out ?? 1e9, di: 0.3, anchor: o.anchor ?? 'start', fill: o.fill });
// etichetta a destra sulla riga delle etichette
export const etDx = (t, a, txt, out) => scritta(t, a, X + W, 392, 24, 600, txt, { out: prima(out), di: 0.3, anchor: 'end' });
