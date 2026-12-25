# python3 hoja2.py dirA dirB salida ini fin : hojas de 8 planos (arriba dirA, abajo dirB) con el número de plano
import sys, os
from PIL import Image, ImageDraw, ImageFont
a, b, out, i0, i1 = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]), int(sys.argv[5]); os.makedirs(out, exist_ok=True)
F = ImageFont.load_default(30); N = list(range(i0, i1 + 1))
for k in range(0, len(N), 8):
    S = Image.new('RGB', (270 * 8, 960))
    for j, n in enumerate(N[k:k + 8]):
        for r, d in enumerate((a, b)):
            f = f'{d}/s{n:03d}.png'
            if os.path.exists(f): S.paste(Image.open(f).convert('RGB').resize((270, 480)), (j * 270, r * 480))
        ImageDraw.Draw(S).text((j * 270 + 6, 4), str(n), fill='#fff', stroke_width=3, stroke_fill='#000', font=F)
    S.save(f'{out}/h{N[k]:03d}.jpg', quality=86)
