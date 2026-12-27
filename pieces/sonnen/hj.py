# python3 hj.py dir salida.jpg ancho columnas : hoja de todas las capturas s*.png de una carpeta
import sys, glob; from PIL import Image
d, o, w, c = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); f = sorted(glob.glob(d + '/s*.png')); h = w * 16 // 9
S = Image.new('RGB', (w * c, h * ((len(f) + c - 1) // c)))
for i, n in enumerate(f): S.paste(Image.open(n).convert('RGB').resize((w, h), Image.LANCZOS), (i % c * w, i // c * h))
S.save(o, quality=88)
