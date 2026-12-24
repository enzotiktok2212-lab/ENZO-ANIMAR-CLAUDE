# python3 hoja.py <dir> [porhoja]: hojas numeradas 7x3
import sys, glob
from PIL import Image, ImageDraw
d = sys.argv[1]; fs = sorted(glob.glob(d + '/s*.png'))
for i in range(0, len(fs), 21):
    I = Image.new('RGB', (7 * 285, 3 * 507))
    for j, f in enumerate(fs[i:i + 21]):
        im = Image.open(f).convert('RGB').resize((285, 507)); ImageDraw.Draw(im).text((6, 6), f[-7:-4], fill='white'); I.paste(im, ((j % 7) * 285, (j // 7) * 507))
    I.save(f'{d}/b{i // 21}.jpg', quality=85)
