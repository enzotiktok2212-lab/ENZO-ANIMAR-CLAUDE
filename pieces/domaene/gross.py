# python3 gross.py <dir> : hojas de 21 (7x3) a 230 px
import sys, glob
from PIL import Image, ImageDraw
d = sys.argv[1]; fs = sorted(glob.glob(d + '/s*.png'))
for i in range(0, len(fs), 21):
    S = Image.new('RGB', (230 * 7, 409 * 3)); D = ImageDraw.Draw(S)
    for j, f in enumerate(fs[i:i + 21]): x, y = (j % 7) * 230, (j // 7) * 409; S.paste(Image.open(f).convert('RGB').resize((230, 409)), (x, y)); D.rectangle((x, y, x + 34, y + 14), fill='black'); D.text((x + 3, y + 1), f[-7:-4], fill='white')
    S.save(f'{d}/g{i // 21}.jpg', quality=88)
