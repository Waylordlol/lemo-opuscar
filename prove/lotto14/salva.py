# uso: python3 salva.py N  < testo con [[testo,start,end],...]  -> voce/N.json (tag filtrati, type word)
import sys,json,re
n=sys.argv[1]; raw=json.loads(sys.stdin.read())
ws=[]; 
for t,s,e in raw:
    if t.startswith('[') or t.endswith(']'): continue
    ws.append({'text':t,'type':'word','start':s,'end':e})
json.dump({'words':ws},open(f'/home/user/l14/voce/{n}.json','w'),ensure_ascii=False)
print(n,len(ws),'parole, fine',ws[-1]['end'])
