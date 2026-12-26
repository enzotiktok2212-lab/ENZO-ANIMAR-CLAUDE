# Hojas de control con los fotogramas DEFINITIVOS (renders/frames): 3 por plano. uso: python3 kontrolle.py salida_prefijo [plano_ini plano_fin]
import re, glob, sys, os
from PIL import Image, ImageDraw, ImageFont
os.chdir(os.path.dirname(os.path.abspath(__file__))); D = 113.1
A = sorted({float(m) for f in glob.glob('src/p/[1-7]_*.js') for m in re.findall(r'^shot\(([\d.]+)', open(f).read(), re.M)}); E = A[1:] + [D]
a, b = (int(sys.argv[2]), int(sys.argv[3])) if len(sys.argv) > 3 else (1, len(A)); w, h, C, N = 240, 427, 9, 4   # 9 columnas = 3 planos por fila
T = [(i, k) for i in range(a, b + 1) for k in (.22, .52, .82)]; f = ImageFont.load_default(size=22); out = []
for s in range(0, len(T), C * N):
    P = T[s:s + C * N]; im = Image.new('RGB', (C * w, ((len(P) + C - 1) // C) * h)); d = ImageDraw.Draw(im)
    for j, (i, k) in enumerate(P):
        n = int((A[i - 1] + (E[i - 1] - A[i - 1]) * k) * 30); p = f'renders/frames/f{n:05d}.jpg'; x, y = (j % C) * w, (j // C) * h
        if os.path.exists(p): q = Image.open(p); q.draft('RGB', (540, 960)); im.paste(q.resize((w, h), Image.LANCZOS), (x, y))
        d.rectangle((x, y, x + 74, y + 26), fill=0); d.text((x + 4, y), f'{i} {n}', fill=(255, 255, 0), font=f)
    o = f'{sys.argv[1]}{s // (C * N) + 1}.jpg'; im.save(o, quality=86); out.append(o)
print(len(A), 'planos', out)
