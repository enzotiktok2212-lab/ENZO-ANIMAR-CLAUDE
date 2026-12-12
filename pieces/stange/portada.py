# python3 portada.py [--zonas out.png] : portada de Stange (1080x1920) a partir de entrega/escena-portada.png
# (render de blender/portada.py 1.0 -4.4 2.2). Estilo miniatura profesional: protagonista grande, viñeta y franjas oscuras,
# título corto en tres líneas (Titan One, contorno oscuro, relieve 3D, degradado; una palabra en dorado) y una sola etiqueta.
# Zonas seguras de TikTok: todo lo importante entre y≈280 y 1480, nada clave en x>940.
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
import sys, os
HERE = os.path.dirname(os.path.abspath(__file__))
W, H = 1080, 1920
F = os.path.join(HERE, '../../plugins/roblox-shorts/skills/roblox-shorts/template/fonts/TitanOne-Regular.ttf')

im = Image.open(os.path.join(HERE, 'entrega/escena-portada.png')).convert('RGB').resize((W, H), Image.LANCZOS)
im = im.filter(ImageFilter.UnsharpMask(2, 130, 2)); im = ImageEnhance.Color(im).enhance(1.3); im = ImageEnhance.Contrast(im).enhance(1.08)
# cielo nocturno arriba (sustituye la franja de campo vacío) y franjas oscuras arriba/abajo
g = Image.new('RGBA', (W, H), (0, 0, 0, 0)); gd = ImageDraw.Draw(g)
for y in range(H):
    a = 0
    if y < 560: a = int(250 * (1 - y / 560) ** 1.2)
    if y > 1150: a = max(a, int(215 * min(1, (y - 1150) / 420) ** 1.1))
    gd.line((0, y, W, y), fill=(6, 10, 30, a))
im = Image.alpha_composite(im.convert('RGBA'), g)
# viñeta
v = Image.new('L', (W, H), 0); d = ImageDraw.Draw(v)
for i in range(60): d.ellipse((-W * .35 + i * 6, -H * .1 + i * 8, W * 1.35 - i * 6, H * 1.1 - i * 8), fill=int(255 * min(1, i / 50)))
v = v.filter(ImageFilter.GaussianBlur(80))
im = Image.composite(im.convert('RGB'), Image.new('RGB', (W, H), (3, 4, 14)), v.point(lambda a: int(110 + a * 145 / 255))).convert('RGBA')

def titulo(im, t, size, cy, top, bot, maxw=880):
    f = ImageFont.truetype(F, size); w = ImageDraw.Draw(im).textlength(t, font=f)
    if w > maxw: f = ImageFont.truetype(F, int(size * maxw / w)); w = ImageDraw.Draw(im).textlength(t, font=f)
    x, y = (W - w) / 2, cy - f.size * .6
    L = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ld = ImageDraw.Draw(L)
    ld.text((x + 6, y + 16), t, font=f, fill=(0, 0, 0, 170), stroke_width=18, stroke_fill=(0, 0, 0, 170))  # sombra
    L = L.filter(ImageFilter.GaussianBlur(6)); ld = ImageDraw.Draw(L)
    for k in range(10, 0, -1): ld.text((x, y + k), t, font=f, fill=(20, 12, 40, 255), stroke_width=14, stroke_fill=(20, 12, 40, 255))  # relieve
    ld.text((x, y), t, font=f, fill=(255, 255, 255, 255), stroke_width=14, stroke_fill=(14, 8, 30, 255))
    # degradado dentro de las letras
    m = Image.new('L', (W, H), 0); ImageDraw.Draw(m).text((x, y), t, font=f, fill=255)
    gr = Image.new('RGBA', (W, H)); grd = ImageDraw.Draw(gr); y0, y1 = int(y), int(y + f.size * 1.2)
    for yy in range(y0, y1):
        k = (yy - y0) / max(1, y1 - y0); grd.line((0, yy, W, yy), fill=tuple(int(top[i] + (bot[i] - top[i]) * k) for i in range(3)) + (255,))
    L.paste(gr, (0, 0), m)
    return Image.alpha_composite(im, L)

WHITE, SILVER = (255, 255, 255), (196, 214, 240)
GOLD_T, GOLD_B = (255, 238, 120), (255, 160, 20)
im = titulo(im, 'ICH SCHWEBE', 124, 1110, WHITE, SILVER)
im = titulo(im, 'IM SCHLAF', 124, 1245, WHITE, SILVER)
im = titulo(im, 'DAVON!', 168, 1385, GOLD_T, GOLD_B)

# una sola etiqueta arriba: «3 UHR NACHTS»
f = ImageFont.truetype(F, 58); t = '3 UHR NACHTS'; d = ImageDraw.Draw(im); w = d.textlength(t, font=f)
x0, y0 = (W - w) / 2 - 34, 300
d.rounded_rectangle((x0 + 5, y0 + 8, x0 + w + 68 + 5, y0 + 96 + 8), 30, fill=(0, 0, 0, 160))
d.rounded_rectangle((x0, y0, x0 + w + 68, y0 + 96), 30, fill=(214, 30, 40, 255), outline=(255, 255, 255, 255), width=5)
d.text((x0 + 34, y0 + 14), t, font=f, fill=(255, 255, 255))

im = im.convert('RGB')
os.makedirs(os.path.join(HERE, 'entrega'), exist_ok=True)
im.save(os.path.join(HERE, 'entrega/portada.png')); im.save(os.path.join(HERE, 'entrega/portada.jpg'), quality=94)
if '--zonas' in sys.argv:
    o = Image.new('RGBA', (W, H), (0, 0, 0, 0)); od = ImageDraw.Draw(o)
    od.rectangle((0, 0, W, 240), fill=(255, 0, 0, 90)); od.rectangle((0, H - 420, W, H), fill=(255, 0, 0, 90)); od.rectangle((940, 240, W, H - 420), fill=(255, 140, 0, 60))
    Image.alpha_composite(im.convert('RGBA'), o).convert('RGB').save(sys.argv[-1])
print('ok')
