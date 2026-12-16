# Cover 1080×1920 lotto 12: figura conclusiva (da cover.mjs) + titolo-tesi Manrope 800 crema, blocco centrato su y 960,
# dentro x 108–972 e fascia 3:4 (y 240–1680). Niente numeri. Uso: python3 cover.py <cartella figure> <cartella uscita>
import sys
from PIL import Image, ImageFont, ImageDraw, ImageChops
src, dst = sys.argv[1], sys.argv[2]
FONT = 'prove/video-abaco-breve/lib/Manrope.ttf'
BG, CREMA = (15, 41, 41), (244, 242, 239)
TIT = {1: ['Il cambio conta poco', 'sui rendimenti?'], 2: ['Una rata piccola', 'costa poco?'], 3: ['Le case costano', 'sempre di più?'],
       4: ['Uscire dalla borsa', 'nei crolli protegge?'], 5: ['Gli esperti avevano', "visto l'inflazione?"], 6: ['La casa pesa', 'uguale su tutti?'],
       7: ["L'inflazione è", 'sempre la stessa?'], 8: ['Un anno buono', 'è un anno tranquillo?'], 9: ['Entrare a rate', 'è più prudente?'],
       10: ["L'inflazione che senti", 'è quella vera?']}
def font(s):
    f = ImageFont.truetype(FONT, s)
    try: f.set_variation_by_axes([800])
    except Exception: pass
    return f
def larg(f, s, txt):   # −0,04 em di spaziatura
    return sum(f.getlength(c) for c in txt) - 0.04 * s * (len(txt) - 1)
for v, righe in TIT.items():
    fig = Image.open(f'{src}/figura{v}.png').convert('RGB').crop((0, 600, 1080, 1420))
    bb = ImageChops.difference(fig, Image.new('RGB', fig.size, BG)).point(lambda x: 255 if x > 18 else 0).getbbox()
    fig = fig.crop(bb)
    sc = min(864 / fig.width, 720 / fig.height, 1.35); fig = fig.resize((round(fig.width * sc), round(fig.height * sc)), Image.LANCZOS)
    s = 100
    while s > 88 and max(larg(font(s), s, r) for r in righe) > 864: s -= 2
    f = font(s); lh = round(s * 1.08); gap = 90
    th = lh * len(righe); H = fig.height + gap + th; y0 = round(960 - H / 2)
    assert y0 >= 240 and y0 + H <= 1680 and max(larg(f, s, r) for r in righe) <= 864, (v, y0, H)
    im = Image.new('RGB', (1080, 1920), BG); im.paste(fig, ((1080 - fig.width) // 2, y0))
    d = ImageDraw.Draw(im)
    for i, r in enumerate(righe):
        x = (1080 - larg(f, s, r)) / 2; y = y0 + fig.height + gap + i * lh
        for c in r: d.text((x, y), c, font=f, fill=CREMA, anchor='ls' if False else 'la'); x += f.getlength(c) - 0.04 * s
    im.save(f'{dst}/{v}_cover.png'); print(v, 'titolo', s, 'px · blocco y', y0, '–', y0 + H, '· figura', fig.size)
