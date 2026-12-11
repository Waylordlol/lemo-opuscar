import json
from contrast import cr
BG='#0F2929'
def mix(c,a,bg=BG):
    f=lambda h:[int(h.lstrip('#')[i:i+2],16) for i in (0,2,4)]
    x,y=f(c),f(bg); return '#'+''.join(f'{round(a*p+(1-a)*q):02X}' for p,q in zip(x,y))
V={
 'v1':dict(nome='Pieni attenuati', protagonista=mix('#26B759',.72), manca=mix('#FF8A8A',.72), perno=mix('#F9BE85',.78), campo=mix('#6BBC95',.70)),
 'v2':dict(nome='Menta guida', protagonista='#6BBC95', manca=mix('#FF8A8A',.60), perno=mix('#F9BE85',.62), campo=mix('#6BBC95',.38), suCampo='#F4F2EF'),
 'v3':dict(nome='Tinte spente', protagonista=mix('#6BBC95',.80), manca=mix('#FF8A8A',.58), perno=mix('#F9BE85',.52), campo='#1D3F39', suCampo='#F4F2EF'),
 'v4':dict(nome='Quasi monocromo', protagonista='#6BBC95', manca=mix('#F4F2EF',.40), perno=mix('#F4F2EF',.60), campo='#1D3F39', suCampo='#F4F2EF'),
}
for k,v in V.items():
    print(k,v['nome'], {r:(v[r],round(cr(BG,v[r]),2)) for r in ['protagonista','manca','perno','campo']}, 'cop/manca',round(cr(v['protagonista'],v['manca']),2))
json.dump(V,open('varianti.json','w'),indent=1)
