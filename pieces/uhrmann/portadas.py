# python3 portadas.py : portadas 1080×1920 a partir de entrega/escena-1.png y escena-2.png (capturas de `node cover.mjs`, calidad alta, sin DOF)
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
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

def texto(im, lines, y, colors, sizes):
    d = ImageDraw.Draw(im)
    for t, c, s in zip(lines, colors, sizes):
        f = ImageFont.truetype(F, s); w = d.textlength(t, font=f)
        if w > 1000: f = ImageFont.truetype(F, int(s * 1000 / w)); w = d.textlength(t, font=f)
        x = (W - w) / 2
        d.text((x + 7, y + 10), t, font=f, fill=(0, 0, 0), stroke_width=16, stroke_fill=(0, 0, 0))
        d.text((x, y), t, font=f, fill=c, stroke_width=16, stroke_fill=(25, 8, 35)); y += f.size * 1.05
    return im

def circulo(im, cx, cy, rx, ry, w=14):
    d = ImageDraw.Draw(im)
    for k in range(w): d.ellipse((cx - rx - k / 2, cy - ry - k / 2, cx + rx + k / 2, cy + ry + k / 2), outline=(240, 20, 30))

def badge(im, cx, cy, n, sc=1.0):
    d = ImageDraw.Draw(im); w, h = 440 * sc, 184 * sc; bg, ed = (110, 30, 120), (255, 255, 255)
    d.rounded_rectangle((cx - w / 2 + 10, cy - h / 2 + 14, cx + w / 2 + 10, cy + h / 2 + 14), 60 * sc, fill=(0, 0, 0))
    d.rounded_rectangle((cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2), 60 * sc, fill=bg, outline=ed, width=int(14 * sc))
    f1 = ImageFont.truetype(F, int(72 * sc)); f2 = ImageFont.truetype(F, int(140 * sc))
    d.text((cx - 95 * sc, cy), 'NEIN', font=f1, fill=(255, 255, 255), anchor='mm')
    d.text((cx + 110 * sc, cy), n, font=f2, fill=(255, 255, 255), anchor='mm', stroke_width=int(10 * sc), stroke_fill=(60, 10, 70))

p1 = base('entrega/escena-1.png', 1.0, 540, 960)
p1 = texto(p1, ['IN DIESER STADT', 'DARFST DU NUR', '10× NEIN SAGEN'], 1270, [(255, 255, 255), (255, 255, 255), (226, 253, 7)], [118, 118, 150])
p1.save('entrega/portada-1.png'); p1.convert('RGB').save('entrega/portada-1.jpg', quality=94)

p2 = base('entrega/escena-2.png', 1.0, 540, 1000)
badge(p2, 540, 300, '0', 1.2)
p2 = texto(p2, ['ER HATTE', 'KEIN NEIN MEHR'], 1590, [(255, 255, 255), (255, 70, 80)], [130, 140])
p2.save('entrega/portada-2.png'); p2.convert('RGB').save('entrega/portada-2.jpg', quality=94)
print('ok')
