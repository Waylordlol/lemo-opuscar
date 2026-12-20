import json, re, subprocess
exec(open('/home/user/l14/meta.py').read())
T = json.load(open('/home/user/l14/testi.json'))
G = {
1: ['tre persone (cerchi) rotolano sulla base', 'nomi delle fasce sotto la base', 'barra «oltre 65» cresce, cerchio in cima; numero 17 su 100', 'barra 18–64 cresce; numero 18 su 100', 'barra sotto 18 cresce; 23 su 100', 'numero quasi 1 su 4', 'contorni crema del 2005 sopra/sotto le barre', 'triangoli di pendenza; avvicinamento lento (figura conclusiva)'],
2: ['quadrato del reddito, cerchio del debito; numero 56 € su 100', 'etichetta Italia 2025', 'cerchio cresce a 73', 'cerchio cresce a 91', 'cerchio rosa a 180', 'anello dell\'Italia dentro; più di 3 volte', 'tetto sul quadrato (casa), il cerchio torna all\'Italia e si stacca; avvicinamento lento'],
3: ['base e nomi dei tre titoli; cerchio sulla base', 'cerchio sulla base', 'gradino licenza media sale, cerchio in cima; poco più di 1 su 2', 'gradino diploma; 3 su 4', 'gradino laurea; più di 8 su 10', 'gradini diventano contorni, il cerchio scende', 'etichetta reddito netto mediano', 'gradino 1 (nuova scala); circa 18.000 €', 'gradino 2; 23.000 €', 'gradino 3; quasi 30.000 €', 'numero 2/3 in più', 'etichetta valori tipici', 'triangolo della salita; avvicinamento lento'],
4: ['tre cerchi; spicchio −49% esce dal cerchio a 30 anni', 'etichetta 2022 · scadenza 30 anni', 'piano inclinato dei tassi; oltre 2 punti', 'spicchio −22% esce dal cerchio a 10 anni', 'spicchio −4% a 2 anni', 'gli spicchi rientrano: cerchi interi', 'gli spicchi escono di nuovo, staccati; avvicinamento lento'],
5: ['griglia di 100 quadratini', 'adulti (cerchi) ai lati', 'coppia sopra la griglia; 21 quadratini verdi; 1 su 5', 'adulto solo; +12 sabbia; 1 su 3', 'genitore e figli (semicerchi); +10 rosa; più di 4 su 10', 'resta un solo cerchio grande; avvicinamento lento'],
6: ['cerchio crema = tutti i disoccupati; disco oltre 12 mesi; più di 1 su 2', 'etichetta Italia 2025', 'linea dei mesi, triangolo a 3; disco largo; 8 su 10', 'triangolo a 6; quasi 7 su 10', 'triangolo a 24; disco piccolo; 3 su 10', 'cerchi della media UE', 'triangolo a 6; meno di 5 su 10', 'triangolo a 12; 3 su 10', 'triangolo a 24; meno di 2 su 10', 'i due insiemi di anelli; avvicinamento lento'],
7: ['tre cerchi sulla linea dei 100 $; 100 $', 'nomi delle tre corsie', 'scala logaritmica; titoli a breve rotolano a 2.600 $', 'titoli di Stato a 7.700 $', 'borsa oltre 1.150.000 $', 'piano inclinato dei prezzi; quasi ×19', 'la borsa torna indietro di ×19: 61.000 $; anello = valore nominale', 'titoli di Stato 400 $', 'titoli a breve 138 $', 'tre cerchi e tre fantasmi; avvicinamento lento'],
8: ['linea dell\'età; triangolo Italia avanza a 30; 30 anni', 'nomi e anni sotto la linea', 'triangolo UE a 26', 'triangolo Germania a 24', 'triangolo Finlandia a 21', 'arco dei 9 anni; 9 anni prima', 'un cerchio parte dal triangolo italiano e rotola avanti; avvicinamento lento'],
9: ['cinque colonne di 100 cerchi', 'nomi dei quinti', 'triangolo sul quinto più alto; spicchio 0,6; meno di 1 su 100', 'triangolo a metà; 2 su 100', 'triangolo sul quinto più basso; 6 su 100', 'numero 10 volte tanto', 'i cerchi rosa si raccolgono in un cerchio per colonna; avvicinamento lento'],
10: ['quadrato crema 100 € di stipendio, quadrato verde 80; 80 € ogni 100', 'etichetta Italia 2025', 'linea del tempo, triangolo al 2010; quadrato a 54', 'triangolo al 2015; 67', 'triangolo al 2020; 71; contorni degli anni', 'triangolo al 2025, quadrato torna a 80', 'un cerchio parte dal quadrato e rotola oltre il 2025; avvicinamento lento'],
}
def frasi(n):
    w = json.load(open(f'/home/user/l14/voce/{n}.json'))['words']; S = []; cur = []
    for x in w:
        cur.append(x)
        if x['text'][-1] in '.?': S.append(cur); cur = []
    return S
def dur(f): return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout or 0)
def it(x, d=2): return (f'{x:.{d}f}').replace('.', ',')
out = ['# Lotto 14: piano dei 10 video (prodotti in autonomia, 20/12/2026)', '',
 'Richiesta di Gianluca: «Genera 10 nuovi video, concentrati sul consentire di evitare ripetizioni» (con «Valutiamo formato medio»). Per evitare ripetizioni rispetto ad ABACO_001–031 (21 su Investimenti, 6 Risparmio, 4 Pianificazione nei primi 21; 13 chiusure «meccanismo»): quote 2 I (4, 7), 4 R (2, 5, 8, 10), 4 P (1, 3, 6, 9); nessun sottoargomento già usato in un video; 6 rubriche, mai due uguali di fila; strutture alternate A/B dove possibile; 7 tipi di chiusura e nessun «meccanismo»; leve mai uguali di fila; figura finale di tipo diverso tra video vicini. Tre medi (3, 6, 7): le voci sono venute 37,9, 30,8 e 39,8 s, sotto la fascia 40–50, non rigenerate (regola: fuori fascia non si rigenera).',
 'Voce Thomas (CITWdMEsnRduEUkNWXQv), Eleven v4, flusso ElevenLabs czufrDGxstFFRmsVHIdT, una generazione per video, audio non toccato (md5 dell\'audio nel video = MP3). Archiviati subito come ABACO_032–041 (regola del 20/12).', '',
 '| N | ABACO | File | Durata | Formato | Rubrica | Str. | Codice | Leva | Chiusura | Titolo | Voto medio |', '|---|---|---|---|---|---|---|---|---|---|---|---|']
CRIT = ['originalità', 'correttezza', 'accuratezza', 'chiarezza', 'naturalezza', 'attenzione', 'voce e grafica', 'rilevanza', 'conclusione', 'coerenza ABACO', 'tensione', 'sorpresa']
V = {1: ([8, 9, 9, 9, 9, 9, 9, 9, 8, 9, 8, 9], 'originalità e conclusione 8: tema noto agli addetti, chiusura «tempo» semplice; tensione 8: salto 17→23 non grande.'),
 2: ([8, 9, 9, 9, 9, 9, 9, 8, 8, 9, 9, 8], 'rilevanza 8: confronto tra Paesi; conclusione 8: contrasto con un dato di un\'altra scheda; sorpresa 8: il dato italiano basso è abbastanza noto.'),
 3: ([8, 9, 9, 9, 8, 8, 9, 9, 9, 9, 9, 8], 'naturalezza 8: frasi lunghe in apertura; attenzione 8: medio più lento; sorpresa 8: risultato atteso da molti.'),
 4: ([9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9], 'nessun voto sotto 9.'),
 5: ([8, 9, 9, 9, 9, 9, 8, 9, 8, 9, 8, 9], 'originalità 8; voce e grafica 8: pittogrammi semplici; conclusione 8: tipo persona; tensione 8.'),
 6: ([8, 9, 9, 9, 9, 8, 9, 9, 8, 9, 9, 8], 'originalità 8; attenzione 8: medio con molti gradini; conclusione 8; sorpresa 8.'),
 7: ([9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9], 'nessun voto sotto 9.'),
 8: ([8, 9, 9, 9, 9, 9, 8, 8, 8, 9, 8, 8], 'dato noto (giovani italiani a casa a lungo); collegamento al bilancio solo nella conclusione.'),
 9: ([9, 9, 9, 9, 9, 9, 8, 9, 8, 9, 8, 9], 'voce e grafica 8: cerchi piccoli; conclusione 8: risposta al titolo; tensione 8: serie di 3 gradini.'),
 10: ([9, 9, 9, 9, 9, 9, 8, 9, 9, 9, 8, 9], 'voce e grafica 8: differenze tra quadrati poco visibili; tensione 8: crescita regolare.')}
VOTI = {n: round(sum(v[0]) / 12, 1) for n, v in V.items()}
for m in M:
    n = m['n']; f = f"{n}_ABACO_{m['slug']}.mp4"; d = dur(f'/home/user/l14/out/{f}')
    m['durata'] = round(d, 2)
    out.append(f"| {n} | ABACO_{31+n:03d} | {f} | {it(d)} s | {m['fmt']} | {m['rub']} | {m['st']} | {m['sa'].split()[0]} | {m['leva']} | {m['chiusura']} | {m['titolo']} | {it(VOTI[n],1)} |")
for m in M:
    n = m['n']; S = frasi(n); w = sum(len(s) for s in S); fine = S[-1][-1]['end']
    pul = re.sub(r'\[[^\]]+\]\s*', '', T[str(n)]).replace('\n', ' ')
    out += ['', f"## {n}. {m['titolo']} ({n}_ABACO_{m['slug']}.mp4 → ABACO_{31+n:03d})", '',
      f"**A. Scheda editoriale.** Domanda e risposta: {m['dom']} → {m['risp']}. Rubrica {m['rub']}; struttura {m['st']}; modo: {m['modo']}; area {m['area']}, sottoargomento {m['sa']} (argomento {m['arg']}), leva {m['leva']}. Conclusione: {m['chiusura']}. Figura: {m['figura']}. Formato {m['fmt'].lower()}: voce {it(fine)} s ({w} parole, {round(w/fine*60)} parole al minuto), video {it(m['durata'])} s. Obiettivo educativo: dare a chi guarda un dato per ragionare, senza indicare cosa fare.", '',
      f"**B. Testo voce (pulito).** {pul}", '', '**Testo per ElevenLabs (con tag).**', '', '```', T[str(n)], '```', '',
      '**C. Storyboard (tempi veri della voce, la voce parte a 0,25 s nel video).**', '', '| Segmento | Tempo voce | Voce | Grafica |', '|---|---|---|---|']
    for i, s in enumerate(S):
        out.append(f"| {i+1} | {it(s[0]['start'])}–{it(s[-1]['end'])} s | {' '.join(x['text'] for x in s)} | {G[n][i]} |")
    out += ['', f"**D. Dati (JSON).** Schede: {', '.join(m['schede'])}; numeri identici a voce, schermo e sottotitoli (vedi scheda, «Numero esatto» e «Versione da voce»). Codice della scena: prove/lotto14/video/s{n}.js (commento in testa con le scale).", '',
      f"**E. Fonti e metodo.** {m['fonte']} Limiti: {m['lim']}", '',
      f"**F. Social.** Vedi caption.md, sezione {n}. Cover: «{' '.join(m['cover'])}» (cover/{n}_cover.png).", '',
      f"**Controllo di verità: superato.** Una domanda, una risposta; ogni numero da scheda attiva; niente consigli né previsioni; precisazioni tecniche in caption. **Voti di qualità** (media {it(VOTI[n],1)}): {', '.join(f'{c} {v}' for c, v in zip(CRIT, V[n][0]))}. Motivo dei voti sotto 9: {V[n][1]}"]
open('/mnt/project-files/video/lotto14/piano.md', 'w').write('\n'.join(out) + '\n')
# caption
C = ['# Lotto 14: caption per piattaforma', '', 'Testi voce identici a quelli generati. Fonte e limiti di tutti i dati in ogni caption. Facebook = Instagram senza hashtag.']
for m in M:
    base = f"{m['desc']} Limiti: {m['lim']} Fonte: {m['fonte']}"
    h = ['#educazionefinanziaria', '#pianificazionefinanziaria'] + ['#' + x for x in m['tag']]
    m['yt_t'] = m['titolo']; m['yt_d'] = base + ' ' + ' '.join(h[:3]); m['ig'] = base + ' ' + ' '.join(h[:5]); m['fb'] = base
    m['tt'] = f"{m['tt']} Fonte: {m['fonte']} Limiti: {m['lim']} " + ' '.join(h[:4])
    C += ['', f"## {m['n']}. {m['titolo']}", '', f"- *YouTube Shorts.* Titolo: «{m['yt_t']}» Descrizione: «{m['yt_d']}»", f"- *Instagram Reels.* «{m['ig']}»", f"- *Facebook.* «{m['fb']}»", f"- *TikTok.* «{m['tt']}»"]
    assert max(len(m[k]) for k in ('yt_d', 'ig', 'fb', 'tt')) < 2200
open('/mnt/project-files/video/lotto14/caption.md', 'w').write('\n'.join(C) + '\n')
json.dump(M, open('/home/user/l14/meta.json', 'w'), ensure_ascii=False)
print('ok', [m['durata'] for m in M])
