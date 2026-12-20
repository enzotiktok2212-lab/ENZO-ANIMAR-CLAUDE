# python3 sheet2.py dir [cols] -> dir/sheet_N.png (10 por hoja, 5x2) con número de plano
import sys, glob
from PIL import Image, ImageDraw
d = sys.argv[1]; fs = sorted(glob.glob(d + '/s*.png')); n = 10
for k in range(0, len(fs), n):
    o = Image.new('RGB', (5 * 324, 2 * 576), 'black'); dr = ImageDraw.Draw(o)
    for i, f in enumerate(fs[k:k + n]):
        im = Image.open(f).resize((324, 576)); x, y = (i % 5) * 324, (i // 5) * 576; o.paste(im, (x, y)); dr.text((x + 6, y + 6), f.split('/')[-1][1:4], fill='white')
    o.save(f'{d}/sheet_{k // n + 1}.png')
