def L(h):
    h=h.lstrip('#');c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    c=[x/12.92 if x<=0.03928 else ((x+0.055)/1.055)**2.4 for x in c]
    return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]
def cr(a,b):
    a,b=L(a),L(b);return (max(a,b)+0.05)/(min(a,b)+0.05)
cols={'crema':'#F4F2EF','menta campo':'#6BBC95','protagonista':'#26B759','perno':'#F9BE85','secondario':'#B5FFCF','manca':'#FF8A8A','verde2':'#1D3F39','danger':'#FF1B1B','warning':'#F39A46'}
for bg in ['#0F2929','#F4F2EF']:
    print('fondo',bg)
    for n,c in cols.items(): print(f'  {n:14s}{c}  {cr(bg,c):.2f}')
print('adiacenze')
for a,b in [('#26B759','#6BBC95'),('#B5FFCF','#F4F2EF'),('#26B759','#FF8A8A'),('#F9BE85','#F4F2EF'),('#6BBC95','#B5FFCF'),('#F9BE85','#6BBC95')]:
    print(' ',a,b,f'{cr(a,b):.2f}')
