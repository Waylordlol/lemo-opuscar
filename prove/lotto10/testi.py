import re
T={}
T[1]="""[calm] [confident] Tre casi su dieci. In oltre centocinquant'anni di borsa americana, chi comprava in un mese qualsiasi, un anno dopo poteva comprare meno di prima.
[short pause] [curious] Ma allungando l'attesa, il conto cambia. Dopo cinque anni, quasi due su dieci.
[short pause] Dopo dieci, uno solo.
[short pause] Dopo quindici, quattro casi su cento.
[short pause] E dopo vent'anni? Una volta sola, per chi era entrato nel giugno del millenovecentouno.
[short pause] [thoughtful] Dopo trenta, mai.
[short pause] Nella borsa americana il tempo non ha evitato le cadute: ha ridotto quelle che restavano alla fine."""
T[2]="""[calm] [confident] Ottantacinque euro su cento. In Italia, nel duemilaventidue, era la parte dei debiti delle famiglie in mano alla metà che guadagnava di più.
[short pause] [curious] Ma quante famiglie avevano un debito? Ventisei su cento, circa una su quattro.
[short pause] E tra loro, solo sette su cento erano in difficoltà con le rate.
[short pause] [thoughtful] Il debito delle famiglie italiane sta soprattutto dove c'è più reddito per sostenerlo."""
T[3]="""[calm] [confident] Ventimila euro in cinque anni. Senza interessi, servono trecentotrentatré euro al mese.
[short pause] [curious] Ma se i soldi rendono qualcosa? Al tasso medio dei conti correnti in Italia, a ottobre duemilaventisei, la rata scende a trecentotrentuno.
[short pause] Con i depositi vincolati, circa il tre per cento, a trecentonove.
[short pause] [thoughtful] Anche così, più di nove euro su dieci li mette chi risparmia.
[short pause] Su cinque anni, la differenza la fa la rata molto più del tasso."""
T[4]="""[calm] [confident] Diciannove anni su cinquantaquattro. Tante volte l'oro ha chiuso l'anno in perdita, da quando negli anni Settanta il suo prezzo è diventato libero.
[short pause] [curious] Ma la borsa americana, negli stessi anni? Undici volte.
[short pause] E l'anno peggiore? Meno trentatré per cento per l'oro, meno trentasette per la borsa.
[short pause] [thoughtful] Chiamarlo bene rifugio non lo ha reso più stabile: è sceso più spesso delle azioni."""
T[5]="""[calm] [confident] Quarantotto famiglie su cento. In Italia, nel duemilaventicinque, tra quelle senza figli minorenni, tante non riuscivano a mettere da parte nulla.
[short pause] [curious] Ma con tre o più figli si sale a cinquantacinque.
[short pause] E davanti a una spesa imprevista? Non la reggevano ventuno coppie senza figli su cento, trentasette con tre figli o più.
[short pause] [thoughtful] Tra i genitori soli, quarantatré.
[short pause] Dove ci sono più persone da mantenere, resta meno spazio per gli imprevisti."""
T[6]="""[calm] [confident] Centotrentasette dollari. Tanto valevano alla fine del duemilaventicinque, in potere d'acquisto, cento dollari messi nel millenovecentoventotto in titoli di Stato americani a tre mesi.
[short pause] [curious] Ma contati in dollari erano diventati quasi duemilaseicento.
[short pause] Il punto è che nel frattempo i prezzi erano saliti di quasi diciannove volte.
[short pause] [thoughtful] In quasi un secolo, quella liquidità ha difeso il valore dei soldi, e poco di più."""
T[7]="""[calm] [confident] Diciannove persone su cento. In Italia, nel duemilaventicinque, tante erano a rischio di povertà.
[short pause] [curious] Ma tra chi aveva più di sessantacinque anni? Diciassette su cento, un po' meno.
[short pause] E il loro reddito tipico era uguale a quello dei più giovani.
[short pause] [thoughtful] Nella media europea, invece, era più basso di quasi un decimo.
[short pause] Tra le donne anziane, però, si torna a diciannove su cento, come tutti gli altri."""
T[8]="""[calm] [confident] Venti per cento sotto. Lì era la borsa americana alla fine del duemilanove, dopo un anno in cui aveva guadagnato il ventisei.
[short pause] [curious] Ma nel duemilaotto aveva perso il trentasette.
[short pause] E una perdita così non si ripara con un guadagno della stessa misura. Per tornare al punto di partenza serviva quasi il cinquantotto per cento.
[short pause] Nel duemiladieci arriva un altro quindici. Nel duemilaundici, appena il due.
[short pause] [thoughtful] Il livello di prima torna solo nel duemiladodici, quattro anni dopo il crollo.
[short pause] Salite e discese in percentuale non si compensano: ogni perdita chiede un guadagno più grande per essere recuperata."""
T[9]="""[calm] [confident] Duemila euro da restituire. In Italia, a ottobre duemilaventisei, un prestito personale costava in media poco più del nove per cento l'anno.
[short pause] [curious] Ma se gli stessi soldi arrivano dalla carta di credito a rate? Quasi il quattordici.
[short pause] [thoughtful] Se per un anno non si restituisce nulla, sono centottantasei euro di interessi con il prestito, duecentosettantotto con la carta.
[short pause] Lo stesso debito costa di più soltanto perché passa dalla carta."""
T[10]="""[calm] [confident] Più di tredicimilaseicento euro. Tanto costerebbe tra dieci anni quello che oggi costa diecimila, se i prezzi salissero come in Italia tra il duemiladiciannove e il duemilaventicinque.
[short pause] [curious] Ma con prezzi più calmi, il due per cento l'anno, sarebbero dodicimiladuecento.
[short pause] Con il tre per cento, tredicimilaquattrocento.
[short pause] [thoughtful] Diecimila euro tenuti fermi oggi, tra dieci anni, non basterebbero più per la stessa cosa."""
def pulito(t): return re.sub(r'\s+',' ',re.sub(r'\[[^\]]+\]','',t)).strip()
if __name__=='__main__':
  for k,t in T.items():
    p=pulito(t); w=len(p.split())
    print(k, w, 'parole, stima', round(w/135*60,1),'s')
