# Tre video ABACO, versione A (11/12/2026)

Bauhaus su fondo #0F2929, palette «Pieni attenuati» (v1), Manrope (OFL, `lib/Manrope.ttf`). Voce Thomas da ElevenLabs; `lib/w?.json` = tempi parola per parola (eleven_scribe_v1), identici agli script approvati.

- `lib/abaco.js`: palette, scala (140.000 € = 360 px), curve del brand, scritte dalla fessura, sottotitoli dai tempi della trascrizione.
- `v1/`, `v2/`, `v3/`: una pagina per video (`scena.js`, t = secondi della voce; la voce parte a 0,25 s). Video 2 è inquadrato 3,5× la scala del brand (un solo importo, 9.000 €).
- `cover/index.html?v=1|2|3`: cover 1080×1440.

Render dalla radice della libreria (serve ffmpeg 7):
`node core/render/video.mjs prove/video-abaco-a/v1 --size 1080x1920 --fps 30 --out v1.mp4`
`sh core/render/mux.sh v1.mp4 mix1.wav finale.mp4 30 0` (mix = voce con 0,25 s di attacco, compressione leggera).

**Voce v4 (11/12/2026).** Le voci in uso sono Thomas su Eleven v4 con Audio Tag; `lib/n?.json` = tempi parola per parola. Le scene restano scritte sui tempi della prima voce (`lib/w?.json`) e `mappa()` in `abaco.js` le rimappa parola per parola sulla voce nuova. L'audio si monta senza toccarlo: `ffmpeg -i video.mp4 -itsoffset 0.25 -i voce.mp3 -map 0:v -map 1:a -c copy out.mp4`.
