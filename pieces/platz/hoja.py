# python3 hoja.py dir [ancho] [columnas] [por hoja] : hojas de revisión con número de plano
import sys, glob, os; from PIL import Image, ImageDraw, ImageFont
d = sys.argv[1]; w = int(sys.argv[2]) if len(sys.argv) > 2 else 480; c = int(sys.argv[3]) if len(sys.argv) > 3 else 4; n = int(sys.argv[4]) if len(sys.argv) > 4 else 8; h = w * 16 // 9; F = sorted(glob.glob(d + '/s*.jpg')); ft = ImageFont.truetype(sorted(glob.glob('/usr/share/fonts/**/*Bold*.ttf', recursive=True))[0], 26)
for q in glob.glob(d + '/hoja*.jpg'): os.remove(q)
for k in range(0, len(F), n):
    G = F[k:k + n]; S = Image.new('RGB', (w * c, h * ((len(G) + c - 1) // c)))
    for i, f in enumerate(G): S.paste(Image.open(f).convert('RGB').resize((w, h)), (i % c * w, i // c * h)); D = ImageDraw.Draw(S); D.rectangle([i % c * w, i // c * h, i % c * w + 92, i // c * h + 34], fill='black'); D.text((i % c * w + 6, i // c * h + 2), os.path.basename(f)[1:-4], font=ft, fill='yellow')
    S.save(f'{d}/hoja{k // n + 1}.jpg', quality=86); print(f'{d}/hoja{k // n + 1}.jpg')
