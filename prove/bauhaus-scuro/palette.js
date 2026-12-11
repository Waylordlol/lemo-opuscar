// Palette ABACO per la grammatica Bauhaus. Cambia solo questo file.
// PRINCIPALE: 'v1' Pieni attenuati su fondo scuro (scelta di Gianluca, 11/12/2026). 'scuro' = pieni accesi, 'crema' = alternativa chiara.
export const PRINCIPALE = 'v1'; // «Pieni attenuati», scelta di Gianluca 11/12/2026
// Stessi ruoli, stessi colori pieni: cambia il fondo e il colore di linee e testi.
export const PALETTE = {
  crema: {
    fondo: '#F4F2EF',      // carta, almeno 40% del quadro
    inchiostro: '#0F2929', // solo linee e testi
    campo: '#6BBC95',      // una sola grande area per quadro
    protagonista: '#26B759',
    perno: '#F9BE85',
    secondario: '#B5FFCF',
    manca: '#FF8A8A',
    costruzione: '#C3CDC9', // griglia sottile
    suPieno: '#0F2929',    // testo sopra un pieno (campo, perno, protagonista)
  },
  scuro: {
    fondo: '#0F2929',      // pieno, niente gradiente (lo stile vieta sfumature)
    inchiostro: '#F4F2EF', // crema al posto dell'inchiostro
    campo: '#6BBC95',
    protagonista: '#26B759',
    perno: '#F9BE85',
    secondario: '#B5FFCF',
    manca: '#FF8A8A',
    costruzione: 'rgba(244,242,239,0.14)', // crema 14%, come --ab-line
    suPieno: '#0F2929',    // sui pieni il testo resta verde profondo in entrambe
  },
  // Solo per confronto, NON ABACO: Bauhaus classico (primari su carta)
  classico: {
    fondo: '#F2EBDD', inchiostro: '#1A1A1A', campo: '#F2C230',
    protagonista: '#1F4FA3', perno: '#1A1A1A', secondario: '#E8DCC2',
    manca: '#D6342C', costruzione: '#C9BFA9', suPieno: '#1A1A1A',
  },
  // Solo per confronto, NON ABACO: palette «Klein» della demo bauhaus-shapes
  klein: {
    fondo: '#F8F7F3', inchiostro: '#161C3A', campo: '#2138C8',
    protagonista: '#0E9F7A', perno: '#F4E04D', secondario: '#D5DCEE',
    manca: '#D5DCEE', costruzione: '#D5DCEE', suPieno: '#F8F7F3',
  },
};

// Varianti attenuate della scura (proposte 11/12/2026, da scegliere). Pieni = colori ABACO a opacità ridotta sul verde profondo, precalcolati come tinta piena.
export const ATTENUATE = {
  v1: {"fondo": "#0F2929", "inchiostro": "#F4F2EF", "secondario": "#B5FFCF", "costruzione": "rgba(244,242,239,0.14)", "suPieno": "#0F2929", "protagonista": "#208F4C", "manca": "#BC6F6F", "perno": "#C69D71", "campo": "#4F9075"}, // Pieni attenuati
  v2: {"fondo": "#0F2929", "inchiostro": "#F4F2EF", "secondario": "#B5FFCF", "costruzione": "rgba(244,242,239,0.14)", "suPieno": "#0F2929", "protagonista": "#6BBC95", "manca": "#9F6363", "perno": "#A08562", "campo": "#326152", "suCampo": "#F4F2EF"}, // Menta guida
  v3: {"fondo": "#0F2929", "inchiostro": "#F4F2EF", "secondario": "#B5FFCF", "costruzione": "rgba(244,242,239,0.14)", "suPieno": "#0F2929", "protagonista": "#599F7F", "manca": "#9A6161", "perno": "#897659", "campo": "#1D3F39", "suCampo": "#F4F2EF"}, // Tinte spente
  v4: {"fondo": "#0F2929", "inchiostro": "#F4F2EF", "secondario": "#B5FFCF", "costruzione": "rgba(244,242,239,0.14)", "suPieno": "#0F2929", "protagonista": "#6BBC95", "manca": "#6B7978", "perno": "#98A2A0", "campo": "#1D3F39", "suCampo": "#F4F2EF"}, // Quasi monocromo
};
Object.assign(PALETTE, ATTENUATE);
