# Prova: grammatica Bauhaus su fondo verde scuro (ABACO)

**Palette principale: `v1` «Pieni attenuati» su fondo #0F2929, griglia crema 14%** (scelte di Gianluca, 11/12/2026). `scuro` = pieni accesi, `crema` = alternativa chiara (griglia #C3CDC9). `classico` e `klein` servono solo per il confronto e non sono ABACO.

- `palette.js`: palette con gli stessi ruoli; `PRINCIPALE` indica quella usata quando non si passa `pal`. Si cambia solo questo file.
- `scena.html?pal=scuro|crema&t=<secondi>`: fotogramma 1080×1920 di una scena di esempio (copertura di un obiettivo: 140.000 € = quadrato di 360 px, 84.000 € coperti = disco di pari area).
- `scena.html?pal=...&mode=cover`: cover 1080×1440.
- `shot.cjs '<jobs json>'`: render con Playwright (serve `fonts/Manrope.ttf`, Manrope variabile OFL, non incluso).
- `contrast.py`: rapporti di contrasto WCAG delle coppie colore.

Scelte: fondo #0F2929 pieno (niente gradiente: lo stile vieta sfumature); linee e testi crema #F4F2EF; griglia crema 14%; testo sopra i pieni sempre #0F2929.
