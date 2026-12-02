# python3 portadas.py <c_0.png> <c_4.png> <salida_dir> : dos portadas 1080×1920 (texto arriba, lo importante entre y=240 y 1680)
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
a, b, out = sys.argv[1:4]
F = '../../recursos/roblox/fonts/LilitaOne-Regular.ttf'

def base(p, zoom=1.0, cy=.5, dy=0):
    im = Image.open(p).convert('RGB')
    if dy: c0 = im.resize((1, 1), box=(0, 0, im.width, 40)).getpixel((0, 0)); im2 = Image.new('RGB', im.size, c0); im2.paste(im.crop((0, 0, im.width, im.height - dy)), (0, dy)); im = im2
    if zoom != 1:
        w, h = im.size; nw, nh = int(w / zoom), int(h / zoom); x = (w - nw) // 2; y = int((h - nh) * cy); im = im.crop((x, y, x + nw, y + nh)).resize((w, h), Image.LANCZOS)
    im = im.filter(ImageFilter.UnsharpMask(2, 140, 2)); im = ImageEnhance.Color(im).enhance(1.4); im = ImageEnhance.Contrast(im).enhance(1.08)
    # viñeta
    v = Image.new('L', im.size, 0); d = ImageDraw.Draw(v); W, H = im.size
    for i in range(60): d.ellipse((-W * .25 + i * 6, -H * .12 + i * 8, W * 1.25 - i * 6, H * 1.12 - i * 8), fill=int(255 * min(1, i / 50)))
    v = v.filter(ImageFilter.GaussianBlur(60)); dark = Image.new('RGB', im.size, (10, 6, 20))
    return Image.composite(im, dark, v.point(lambda x: int(90 + x * 165 / 255)))

def texto(im, lines, y0, colors, size=118, stroke=14):
    d = ImageDraw.Draw(im); y = y0
    for t, c in zip(lines, colors):
        f = ImageFont.truetype(F, size); w = d.textlength(t, font=f)
        if w > 980: f = ImageFont.truetype(F, int(size * 980 / w)); w = d.textlength(t, font=f)
        d.text(((1080 - w) / 2 + 6, y + 8), t, font=f, fill=(0, 0, 0))
        d.text(((1080 - w) / 2, y), t, font=f, fill=c, stroke_width=stroke, stroke_fill=(20, 10, 30)); y += f.size * 1.08
    return im

def circulo(im, cx, cy, r, w=16):
    d = ImageDraw.Draw(im)
    for k in range(w): d.ellipse((cx - r - k / 2, cy - r - k / 2, cx + r + k / 2, cy + r + k / 2), outline=(235, 20, 30))

# 1: ich colgando el último, con la mano de mamá encima; círculo rojo en él
p1 = base(a, 1.0)
p1 = texto(p1, ['1.200 MENSCHEN', 'ICH BIN DER LETZTE'], 250, [(255, 255, 255), (226, 253, 7)])
circulo(p1, 690, 1430, 320)
p1.save(out + '/portada-1.png'); p1.save(out + '/portada-1.jpg', quality=93)
# 2: de noche, mamá suelta — «Ein Wort hat alles verändert»
p2 = base(b, 1.0)
p2 = texto(p2, ['EIN EINZIGES WORT', 'HAT ALLES VERÄNDERT'], 250, [(255, 255, 255), (255, 70, 80)])
p2.save(out + '/portada-2.png'); p2.save(out + '/portada-2.jpg', quality=93)
print('ok')
