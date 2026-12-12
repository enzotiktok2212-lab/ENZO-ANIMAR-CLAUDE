# python3 portada3.py : portada 3 de fenster, distinta a todas: VISTA POR LOS PRISMÁTICOS.
# Fondo: el pueblo de noche (entrega/escena-c200.5.png) oscuro y desenfocado; en el centro, las dos lentes del Fernglas
# con Emil dormido en el Hochsitz (entrega/escena-c210.5.png), un círculo rojo de rotulador a su alrededor y el texto
# escrito a mano (Permanent Marker), arriba y abajo de las lentes. Zonas seguras de TikTok: todo entre y≈280 y 1480, nada clave en x>940.
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageChops
import math, random, sys
W, H = 1080, 1920
F = '../../recursos/roblox/fonts/PermanentMarker-Regular.ttf'
YEL, RED = (226, 253, 7), (236, 32, 38)
random.seed(7)

# --- fondo: pueblo de noche, oscuro, frío y desenfocado
bg = Image.open('entrega/escena-c200.5.png').convert('RGB').resize((W, H), Image.LANCZOS)
bg = bg.filter(ImageFilter.GaussianBlur(9))
bg = ImageEnhance.Brightness(bg).enhance(.55)
bg = Image.blend(bg, Image.new('RGB', (W, H), (8, 14, 40)), .35)

# --- lentes: dos círculos solapados
R, CY = 272, 800
CX = (412, 668)
mask = Image.new('L', (W, H), 0); md = ImageDraw.Draw(mask)
for cx in CX: md.ellipse((cx - R, CY - R, cx + R, CY + R), fill=255)

# contenido de la lente: Emil centrado en la lente (en la escena está en ~(540, 940))
sc = Image.open('entrega/escena-c210.5.png').convert('RGB')
z = .98; sc = sc.resize((int(W * z), int(H * z)), Image.LANCZOS)
ex, ey = 540 * z, 900 * z
lens = Image.new('RGB', (W, H)); lens.paste(sc, (int(540 - ex), int(CY + 20 - ey)))
lens = lens.filter(ImageFilter.UnsharpMask(2, 140, 2))
lens = ImageEnhance.Color(lens).enhance(1.25); lens = ImageEnhance.Contrast(lens).enhance(1.08)
# viñeta interior de cada lente (borde oscuro, como un prismático real)
vin = Image.new('L', (W, H), 0); vd = ImageDraw.Draw(vin)
for cx in CX:
    for i in range(40):
        r = R - i * 3.2; a = int(255 * min(1, (i / 40) ** .6))
        vd.ellipse((cx - r, CY - r, cx + r, CY + r), fill=a)
vin = vin.filter(ImageFilter.GaussianBlur(14))
lens = Image.composite(lens, Image.new('RGB', (W, H), (0, 0, 0)), vin.point(lambda a: int(70 + a * 185 / 255)))
im = Image.composite(lens, bg, mask)

# aro de las lentes: negro grueso con brillo frío arriba a la izquierda
ring = Image.new('RGBA', (W, H), (0, 0, 0, 0)); rd = ImageDraw.Draw(ring)
outer = Image.new('L', (W, H), 0); od_ = ImageDraw.Draw(outer); lip = Image.new('L', (W, H), 0); ld_ = ImageDraw.Draw(lip)
for cx in CX: od_.ellipse((cx - R - 34, CY - R - 34, cx + R + 34, CY + R + 34), fill=255); ld_.ellipse((cx - R - 6, CY - R - 6, cx + R + 6, CY + R + 6), fill=255)
ring.paste((6, 7, 10, 255), (0, 0), ImageChops.subtract(outer, mask))
ring.paste((44, 50, 62, 255), (0, 0), ImageChops.subtract(lip, mask))
hl = Image.new('RGBA', (W, H), (0, 0, 0, 0)); hd_ = ImageDraw.Draw(hl)
for cx, a0, a1 in ((CX[0], 150, 250), (CX[1], 280, 330)): hd_.arc((cx - R - 22, CY - R - 22, cx + R + 22, CY + R + 22), a0, a1, fill=(170, 190, 220, 200), width=7)
ring.alpha_composite(Image.composite(hl, Image.new('RGBA', (W, H), (0, 0, 0, 0)), ImageChops.subtract(outer, lip)))
# puente del prismático (pieza central arriba entre las lentes) y rueda de enfoque
rd.rounded_rectangle((540 - 60, CY - R - 70, 540 + 60, CY - R + 30), 22, fill=(10, 11, 15, 255), outline=(55, 60, 72, 255), width=4)
for k in range(9): rd.line((540 - 44 + k * 11, CY - R - 58, 540 - 44 + k * 11, CY - R + 18), fill=(48, 52, 62, 255), width=4)
# solape entre las lentes: sombra fina en la unión
hole = Image.new('L', (W, H), 0); hd = ImageDraw.Draw(hole)
hd.ellipse((CX[1] - R, CY - R, CX[1] + R, CY + R), fill=255)
seam = Image.new('L', (W, H), 0); sd = ImageDraw.Draw(seam); sd.arc((CX[0] - R, CY - R, CX[0] + R, CY + R), -60, 60, fill=200, width=6)
seam = ImageChops.multiply(seam, hole).filter(ImageFilter.GaussianBlur(3))
pass
# reflejo suave sobre el cristal
gl = Image.new('RGBA', (W, H), (0, 0, 0, 0)); gd = ImageDraw.Draw(gl)
for cx in CX: gd.ellipse((cx - R * .78, CY - R * .86, cx - R * .1, CY - R * .45), fill=(200, 220, 255, 26))
gl = gl.filter(ImageFilter.GaussianBlur(18))
im = Image.alpha_composite(im.convert('RGBA'), gl)
im = Image.alpha_composite(im, ring)

# --- círculo rojo de rotulador alrededor de Emil (dos trazos irregulares)
mk = Image.new('RGBA', (W, H), (0, 0, 0, 0)); kd = ImageDraw.Draw(mk)
ecx, ecy, rx, ry = 540, CY - 5, 218, 222
for s, (a0, a1, w) in enumerate(((-.35, 2 * math.pi + .25, 14), (.2, 2 * math.pi - .6, 9))):
    pts = []
    for i in range(120):
        a = a0 + (a1 - a0) * i / 119
        j = 1 + .035 * math.sin(a * 3 + s) + .02 * math.sin(a * 7 + 2 * s)
        pts.append((ecx + math.cos(a) * rx * j * (1 + s * .04), ecy + math.sin(a) * ry * j * (1 - s * .03)))
    kd.line(pts, fill=RED + (255,), width=w, joint='curve')
im = Image.alpha_composite(im, mk.filter(ImageFilter.GaussianBlur(.8)))

# --- texto a rotulador, ligeramente girado
def rot_text(im, t, size, color, cy, ang, maxw=900):
    f = ImageFont.truetype(F, size); d0 = ImageDraw.Draw(im)
    w = d0.textlength(t, font=f)
    if w > maxw: f = ImageFont.truetype(F, int(size * maxw / w)); w = d0.textlength(t, font=f)
    l = Image.new('RGBA', (int(w + 200), int(f.size * 1.9)), (0, 0, 0, 0)); ld = ImageDraw.Draw(l)
    ld.text((100 + 8, 30 + 10), t, font=f, fill=(0, 0, 0, 200), stroke_width=15, stroke_fill=(0, 0, 0, 200))
    ld.text((100, 30), t, font=f, fill=color + (255,), stroke_width=13, stroke_fill=(10, 8, 16, 255))
    l = l.rotate(ang, resample=Image.BICUBIC, expand=True)
    im.alpha_composite(l, (int(540 - l.width / 2), int(cy - l.height / 2)))
    return im

im = rot_text(im, 'Ich darf nie raus…', 90, (255, 255, 255), 370, 2.5, 780)
im = rot_text(im, 'ABER ICH', 128, YEL, 1225, -3, 760)
im = rot_text(im, 'SEHE ALLES.', 146, YEL, 1372, -3, 800)

# viñeta exterior y nitidez final
im = im.convert('RGB')
v = Image.new('L', (W, H), 0); d = ImageDraw.Draw(v)
for i in range(60): d.ellipse((-W * .3 + i * 6, -H * .15 + i * 8, W * 1.3 - i * 6, H * 1.15 - i * 8), fill=int(255 * min(1, i / 50)))
v = v.filter(ImageFilter.GaussianBlur(70))
im = Image.composite(im, Image.new('RGB', (W, H), (4, 4, 12)), v.point(lambda a: int(120 + a * 135 / 255)))
im.save('entrega/portada-3.png'); im.save('entrega/portada-3.jpg', quality=94)

if '--zonas' in sys.argv:  # comprobación de zonas seguras de TikTok
    z = im.copy().convert('RGBA'); o = Image.new('RGBA', (W, H), (0, 0, 0, 0)); od = ImageDraw.Draw(o)
    od.rectangle((0, 0, W, 240), fill=(255, 0, 0, 90)); od.rectangle((0, H - 420, W, H), fill=(255, 0, 0, 90)); od.rectangle((940, 240, W, H - 420), fill=(255, 140, 0, 60))
    od.line((0, 280, W, 280), fill=(0, 255, 0, 255), width=3); od.line((0, 1480, W, 1480), fill=(0, 255, 0, 255), width=3)
    Image.alpha_composite(z, o).convert('RGB').save(sys.argv[-1])
print('ok')
