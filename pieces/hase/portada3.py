# python3 portada3.py : portada 3 (entrega/portada-3.png) a partir de entrega/escena-3.png (node c3.mjs, src/cover/hase3.js)
# zonas de TikTok respetadas: arriba (0–280) y abajo (1480–1920) solo fondo oscurecido; texto en la franja media‑baja, fuente Montserrat
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
W, H = 1080, 1920; FB = '../../recursos/roblox/fonts/Montserrat-Bold.ttf'; FS = '../../recursos/roblox/fonts/Montserrat-SemiBold.ttf'
im = Image.open('entrega/escena-3.png').convert('RGB').resize((W, H), Image.LANCZOS)
im = im.filter(ImageFilter.UnsharpMask(2, 120, 2)); im = ImageEnhance.Contrast(im).enhance(1.08); im = ImageEnhance.Color(im).enhance(1.15)
# márgenes: degradado oscuro arriba y abajo (la interfaz de TikTok los tapa)
sh = Image.new('L', (W, H), 0); d = ImageDraw.Draw(sh)
for y in range(H):
    a = 0
    if y < 300: a = 200 * (1 - y / 300) ** 1.4
    if y > 1250: a = max(a, 235 * min(1, (y - 1250) / 420) ** 1.2)
    d.line((0, y, W, y), fill=int(a))
im = Image.composite(Image.new('RGB', (W, H), (8, 6, 16)), im, sh)
o = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(o)
# anillo fino alrededor de la silueta y etiqueta con línea
cx, cy, r = 552, 700, 156
d.ellipse((cx - r, cy - r, cx + r, cy + r), outline=(235, 40, 40, 255), width=9)
lx0, ly0 = cx + r * .72, cy - r * .7; lx1, ly1 = 800, 470
d.line((lx0, ly0, lx1, ly1, 905, ly1), fill=(255, 255, 255, 235), width=4)
f = ImageFont.truetype(FS, 34)
for i, t in enumerate(['11 JAHRE LEER.', 'BIS GESTERN.']):
    w = d.textlength(t, font=f); d.text((905 - w, ly1 - 92 + i * 42), t, font=f, fill=(255, 255, 255, 255), stroke_width=3, stroke_fill=(0, 0, 0, 200))
im = Image.alpha_composite(im.convert('RGBA'), o)
# texto principal: franja media-baja (y ≈ 1300–1470), centrado, con sombra suave
t1, t2 = 'WER IST', 'PATRICK?'
f1 = ImageFont.truetype(FS, 64); f2 = ImageFont.truetype(FB, 150)
sd = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(sd)
def lay(dd, off=0, c1=(255, 255, 255), c2=(255, 196, 80)):
    w1 = dd.textlength(t1, font=f1) + 18 * (len(t1) - 1); x = (W - w1) / 2
    for ch in t1: dd.text((x + off, 1225 + off), ch, font=f1, fill=c1); x += dd.textlength(ch, font=f1) + 18
    w2 = dd.textlength(t2, font=f2); dd.text(((W - w2) / 2 + off, 1277 + off), t2, font=f2, fill=c2)
lay(d, 0, (0, 0, 0, 230), (0, 0, 0, 230)); sd = sd.filter(ImageFilter.GaussianBlur(14))
im = Image.alpha_composite(im, sd); im = Image.alpha_composite(im, sd)
tx = Image.new('RGBA', (W, H), (0, 0, 0, 0)); lay(ImageDraw.Draw(tx)); im = Image.alpha_composite(im, tx).convert('RGB')
im.save('entrega/portada-3.png'); im.save('entrega/portada-3.jpg', quality=94)
# revisión con las zonas de TikTok dibujadas
rv = im.copy(); d = ImageDraw.Draw(rv, 'RGBA'); d.rectangle((0, 0, W, 240), fill=(255, 0, 0, 70)); d.rectangle((0, 1500, W, H), fill=(255, 0, 0, 70)); d.rectangle((940, 240, W, 1500), fill=(255, 0, 0, 50)); d.line((0, 280, W, 280), fill=(0, 255, 0, 200), width=3); d.line((0, 1480, W, 1480), fill=(0, 255, 0, 200), width=3)
rv.resize((540, 960)).save('/tmp/claude-0/s/272338899348/scratchpad/p3_zonas.png'); print('ok')
