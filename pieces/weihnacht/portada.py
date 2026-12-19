# python3 portada.py : monta las portadas (2160×3840 y 1080×1920) sobre fotogramas limpios de grab.mjs. Zona útil y 280–1480 (en 1080×1920).
from PIL import Image, ImageDraw, ImageFont, ImageFilter
S = 2  # escala respecto a 1080×1920
F = lambda n, s: ImageFont.truetype(f'fonts/{n}', int(s * S))
def bands(im):  # franjas oscuras arriba/abajo + viñeta suave
    w, h = im.size; g = Image.new('L', (1, h))
    for y in range(h):
        t = y / h; a = max(0, (.3 - t) / .3) * 190 if t < .3 else max(0, (t - .72) / .28) * 200; g.putpixel((0, y), int(a))
    im.paste(Image.new('RGB', im.size, (0, 0, 0)), (0, 0), g.resize(im.size)); return im
def title(im, txt, cy, size, font, top, bot, stroke=(20, 8, 0), depth=10, rot=0, maxw=980):
    f = F(font, size); d0 = ImageDraw.Draw(im); tw = d0.textlength(txt, font=f)
    if tw > maxw * S: f = F(font, size * maxw * S / tw); tw = d0.textlength(txt, font=f)
    bb = f.getbbox(txt); th = bb[3] - bb[1]; pad = 60 * S; L = Image.new('RGBA', (int(tw) + 2 * pad, th + 2 * pad + depth * S), (0, 0, 0, 0)); d = ImageDraw.Draw(L); x0, y0 = pad, pad - bb[1]
    sh = Image.new('RGBA', L.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).text((x0, y0 + (depth + 8) * S), txt, font=f, fill=(0, 0, 0, 200), stroke_width=14 * S, stroke_fill=(0, 0, 0, 200)); L = Image.alpha_composite(L, sh.filter(ImageFilter.GaussianBlur(10 * S))); d = ImageDraw.Draw(L)
    for k in range(depth * S, 0, -1): d.text((x0, y0 + k), txt, font=f, fill=stroke, stroke_width=12 * S, stroke_fill=stroke)   # relieve 3D
    d.text((x0, y0), txt, font=f, fill=stroke, stroke_width=12 * S, stroke_fill=stroke)
    m = Image.new('L', L.size, 0); ImageDraw.Draw(m).text((x0, y0), txt, font=f, fill=255); gr = Image.new('RGBA', L.size)
    for y in range(L.size[1]):
        t = min(1, max(0, (y - y0 - bb[1]) / th)); c = tuple(int(top[i] + (bot[i] - top[i]) * t) for i in range(3)); ImageDraw.Draw(gr).line([(0, y), (L.size[0], y)], fill=c + (255,))
    L.paste(gr, (0, 0), m); hl = Image.new('L', L.size, 0); ImageDraw.Draw(hl).text((x0, y0 - 3 * S), txt, font=f, fill=70); L.paste(Image.new('RGBA', L.size, (255, 255, 255, 255)), (0, 0), Image.composite(hl, Image.new('L', L.size, 0), m.point(lambda v: 0 if v < 128 else 255)).filter(ImageFilter.GaussianBlur(1)).point(lambda v: v // 3))
    if rot: L = L.rotate(rot, resample=Image.BICUBIC, expand=True)
    im.paste(L, (int(540 * S - L.size[0] / 2), int(cy * S - L.size[1] / 2)), L)
def tag(im, txt, cy, size, bg, fg, font='chewy.woff2', rot=0):
    f = F(font, size); d0 = ImageDraw.Draw(im); tw = d0.textlength(txt, font=f); bb = f.getbbox(txt); th = bb[3] - bb[1]; px, py = 34 * S, 22 * S
    L = Image.new('RGBA', (int(tw + 2 * px + 40 * S), th + 2 * py + 40 * S), (0, 0, 0, 0)); d = ImageDraw.Draw(L); r = (20 * S, 20 * S, 20 * S + tw + 2 * px, 20 * S + th + 2 * py)
    sh = Image.new('RGBA', L.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).rounded_rectangle((r[0], r[1] + 10 * S, r[2], r[3] + 10 * S), 26 * S, fill=(0, 0, 0, 170)); L = Image.alpha_composite(L, sh.filter(ImageFilter.GaussianBlur(8 * S))); d = ImageDraw.Draw(L)
    d.rounded_rectangle((r[0] - 6 * S, r[1] - 6 * S, r[2] + 6 * S, r[3] + 6 * S), 30 * S, fill=(17, 10, 6)); d.rounded_rectangle(r, 24 * S, fill=bg); d.text((r[0] + px, r[1] + py - bb[1]), txt, font=f, fill=fg)
    if rot: L = L.rotate(rot, resample=Image.BICUBIC, expand=True)
    im.paste(L, (int(540 * S - L.size[0] / 2), int(cy * S - L.size[1] / 2)), L)
def ring(im, x, y, r):
    d = ImageDraw.Draw(im); d.ellipse(((x - r) * S, (y - r) * S, (x + r) * S, (y + r) * S), outline=(17, 10, 6), width=30 * S); d.ellipse(((x - r) * S, (y - r) * S, (x + r) * S, (y + r) * S), outline=(255, 30, 30), width=18 * S)
def place(src, sc, dx, dy):  # reencuadra (escala sc, desplazamiento en px de 1080×1920) sobre un fondo desenfocado de la misma imagen
    im = Image.open(src).convert('RGB'); w, h = im.size; bg = im.resize((w // 8, h // 8)).filter(ImageFilter.GaussianBlur(6)).resize((w, h))
    f = im.resize((int(w * sc), int(h * sc)), Image.LANCZOS); bg.paste(f, (int((w - f.size[0]) / 2 + dx * S), int((h - f.size[1]) / 2 + dy * S))); return bg
def save(im, n): im.save(f'renders/portada-{n}.png'); im.resize((1080, 1920), Image.LANCZOS).save(f'renders/portada-{n}.jpg', quality=95)
# 1: el gran árbol de noche con la luna; caja de bolas rojas abajo (círculo). «IN DIESER STADT / IST SEIT 4 JAHREN / WEIHNACHTEN»
im = bands(place('renders/cov/g13.6.png', 1.0, 0, -400))
title(im, 'IN DIESER STADT', 330, 82, 'carter-one-latin-400-normal.woff2', (255, 255, 255), (220, 236, 255), stroke=(6, 14, 34), depth=8)
title(im, 'IST SEIT 4 JAHREN', 440, 92, 'carter-one-latin-400-normal.woff2', (255, 255, 255), (210, 225, 245), stroke=(6, 14, 34), depth=9, rot=1)
title(im, 'WEIHNACHTEN', 580, 150, 'carter-one-latin-400-normal.woff2', (255, 236, 140), (255, 160, 20), stroke=(40, 12, 0), depth=14, rot=1)
ring(im, 762, 1150, 135)
tag(im, '…wegen einer roten Kugel', 1420, 56, (214, 26, 34), (255, 255, 255), rot=-2)
save(im, 1)
# 2: el alcalde levanta la bola roja. «EINE KUGEL / IST ROT» + «In dieser Stadt»
im = bands(place('renders/cov/g117.5.png', 1.25, -120, 380))
title(im, 'IN DIESER STADT', 330, 80, 'bungee.woff2', (255, 255, 255), (255, 240, 220), stroke=(30, 0, 0), depth=8)
title(im, 'EINE KUGEL', 450, 128, 'bungee.woff2', (255, 255, 255), (230, 230, 230), stroke=(30, 0, 0), depth=12, rot=-2)
title(im, 'IST ROT', 590, 160, 'bungee.woff2', (255, 120, 110), (200, 0, 10), stroke=(40, 0, 0), depth=14, rot=-2)
tag(im, 'und keiner weiß, wer sie aufhängt', 1430, 50, (255, 206, 40), (30, 18, 0), rot=2)
save(im, 2)
