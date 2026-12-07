# python3 portadas.py : portadas 1080×1920 de fenster a partir de entrega/escena-c190.5.png (día) y escena-c200.5.png (noche)
# zonas seguras de TikTok: lo importante entre y≈280 y 1480, nada importante en x>940; título arriba
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
import math
F = '../../recursos/roblox/fonts/LilitaOne-Regular.ttf'; W, H = 1080, 1920

def base(p, zoom, cx, cy):
    im = Image.open(p).convert('RGB').resize((W, H), Image.LANCZOS)
    nw, nh = W / zoom, H / zoom; x, y = cx - nw / 2, cy - nh / 2
    im = im.crop((int(x), int(y), int(x + nw), int(y + nh))).resize((W, H), Image.LANCZOS)
    im = im.filter(ImageFilter.UnsharpMask(2, 150, 2)); im = ImageEnhance.Color(im).enhance(1.5); im = ImageEnhance.Contrast(im).enhance(1.06)
    v = Image.new('L', (W, H), 0); d = ImageDraw.Draw(v)
    for i in range(60): d.ellipse((-W * .3 + i * 6, -H * .15 + i * 8, W * 1.3 - i * 6, H * 1.15 - i * 8), fill=int(255 * min(1, i / 50)))
    v = v.filter(ImageFilter.GaussianBlur(70))
    return Image.composite(im, Image.new('RGB', (W, H), (12, 6, 24)), v.point(lambda a: int(110 + a * 145 / 255)))

def rayos(im, cx, cy):
    o = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(o)
    for i in range(40):
        a = i / 40 * 2 * math.pi; r0, r1 = 430 + (i * 37) % 90, 900 + (i * 53) % 300
        d.line((cx + math.cos(a) * r0, cy + math.sin(a) * r0, cx + math.cos(a) * r1, cy + math.sin(a) * r1), fill=(255, 255, 255, 120 + (i * 29) % 90), width=6 + (i * 7) % 12)
    return Image.alpha_composite(im.convert('RGBA'), o).convert('RGB')

def texto(im, lines, y, colors, sizes):
    d = ImageDraw.Draw(im)
    for t, c, s in zip(lines, colors, sizes):
        f = ImageFont.truetype(F, s); w = d.textlength(t, font=f)
        if w > 900: f = ImageFont.truetype(F, int(s * 900 / w)); w = d.textlength(t, font=f)
        x = (W - w) / 2
        d.text((x + 7, y + 10), t, font=f, fill=(0, 0, 0), stroke_width=16, stroke_fill=(0, 0, 0))
        d.text((x, y), t, font=f, fill=c, stroke_width=16, stroke_fill=(25, 8, 35)); y += f.size * 1.08
    return im


p1 = base('entrega/escena-c190.5.png', 1.45, 540, 980)
p1 = texto(p1, ['ALLE DÜRFEN RAUS.', 'NUR ICH NICHT.'], 260, [(255, 255, 255), (226, 253, 7)], [104, 150])
p1.save('entrega/portada-1.png'); p1.save('entrega/portada-1.jpg', quality=94)
p2 = base('entrega/escena-c200.5.png', 1.3, 540, 1020)
p2 = texto(p2, ['KEINER FAND EMIL.', 'NUR ICH WUSSTE ES.'], 260, [(255, 255, 255), (226, 253, 7)], [104, 128])
p2.save('entrega/portada-2.png'); p2.save('entrega/portada-2.jpg', quality=94)
print('ok')
