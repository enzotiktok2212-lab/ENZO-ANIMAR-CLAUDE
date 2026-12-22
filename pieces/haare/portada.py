# python3 portada.py : monta las portadas (2160×3840 y 1080×1920) sobre las escenas de portada (renders/cov/c*.png de cover.mjs). Zona útil y 280–1480 (en 1080×1920).
import json
from PIL import Image, ImageDraw, ImageFont, ImageFilter
exec(open('../weihnacht/portada.py').read().split('# 1: escena propia')[0].split('from PIL import')[1].join(['from PIL import', '']) if False else '')
S = 2
F = lambda n, s: ImageFont.truetype(f'fonts/{n}', int(s * S))
src = open('../weihnacht/portada.py').read(); defs = src[src.index('def bands'):src.index('# 1: escena propia')]; exec(defs)
def multtag(im, txt, x, y, col, size=60):   # etiqueta ×N como en el vídeo (pastilla oscura con borde de color)
    f = F('bungee.woff2', size); d0 = ImageDraw.Draw(im); tw = d0.textlength(txt, font=f); bb = f.getbbox(txt); th = bb[3] - bb[1]; px, py = 30 * S, 20 * S
    L = Image.new('RGBA', (int(tw + 2 * px + 40 * S), th + 2 * py + 40 * S), (0, 0, 0, 0)); d = ImageDraw.Draw(L); r = (20 * S, 20 * S, 20 * S + tw + 2 * px, 20 * S + th + 2 * py)
    gl = Image.new('RGBA', L.size, (0, 0, 0, 0)); ImageDraw.Draw(gl).rounded_rectangle(r, 22 * S, outline=col + (255,), width=16 * S); L = Image.alpha_composite(L, gl.filter(ImageFilter.GaussianBlur(10 * S))); d = ImageDraw.Draw(L)
    d.rounded_rectangle(r, 22 * S, fill=(14, 16, 28, 235), outline=col, width=7 * S); d.text((r[0] + px, r[1] + py - bb[1]), txt, font=f, fill=col)
    im.paste(L, (int(x * S - L.size[0] / 2), int(y * S - L.size[1] / 2)), L)
# 1: el Kerker: yo con la espada negra de runas y el dragón detrás
im = bands(Image.open('renders/cov/c0.png').convert('RGB'))
title(im, 'IN DIESER STADT', 318, 74, 'bungee.woff2', (255, 255, 255), (230, 230, 240), stroke=(20, 4, 6), depth=8)
title(im, 'MEIN SCHWERT', 436, 112, 'bungee.woff2', (255, 255, 255), (230, 226, 236), stroke=(20, 4, 6), depth=10, rot=-1.5)
title(im, 'HAT KEIN LIMIT', 576, 116, 'bungee.woff2', (255, 120, 110), (215, 20, 30), stroke=(30, 0, 4), depth=13, rot=-1.5)
multtag(im, 'VON ×0,3 AUF ×500', 540, 790, (255, 70, 70), 52)
save(im, 1)
# 2: la plaza: yo con la espada oxidada ×0,3 junto al rey y su espada de oro ×40.000
im = bands(Image.open('renders/cov/c1.png').convert('RGB')); P = json.load(open('renders/cov/c1.json'))
title(im, 'IN DIESER STADT', 318, 74, 'carter-one-latin-400-normal.woff2', (255, 255, 255), (255, 244, 225), stroke=(34, 14, 0), depth=8)
title(im, 'JEDE WAFFE HAT', 430, 104, 'carter-one-latin-400-normal.woff2', (255, 255, 255), (245, 240, 230), stroke=(34, 14, 0), depth=10, rot=1.5)
title(im, 'EINEN MULTIPLIKATOR', 560, 92, 'carter-one-latin-400-normal.woff2', (255, 236, 140), (255, 160, 20), stroke=(40, 14, 0), depth=12, rot=1.5)
multtag(im, '×0,3', P['hsw'][0] - 40, P['hsw'][1] + 40, (255, 80, 80), 56)
multtag(im, '×40.000', min(860, P['ksw'][0] + 120), P['ksw'][1] + 130, (255, 214, 60), 56)
save(im, 2)
