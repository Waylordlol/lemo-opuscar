// Due palette ABACO per la grammatica Bauhaus. Cambia solo questo file.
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
};
