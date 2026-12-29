# saltos.py: busca, dentro de cada plano ya renderizado, fotogramas en que algo cruza y tapa la cámara (postes, esquinas). uso: python3 saltos.py → mirar esos fotogramas
from pieza import FPS; import json, glob, numpy as np
from PIL import Image
from multiprocessing import Pool
S = json.load(open('audio/shots.json')); N = len(glob.glob('renders/frames/f*.jpg'))
def l(n):
    im = Image.open(f'renders/frames/f{n:05d}.jpg'); im.draft('RGB', (135, 240)); return np.asarray(im.convert('RGB').resize((36, 64), Image.BOX)).astype(float)
if __name__ == '__main__':
    with Pool(4) as p: A = np.stack(p.map(l, range(N), chunksize=60))
    for i, s in enumerate(S):
        h = [(n, round(float((np.abs(A[n] - A[n - 1]).max(-1) > 45).mean()), 2)) for n in range(int(s[0] * FPS) + 6, min(N, int(s[1] * FPS) - 4))]; h = [x for x in h if x[1] > .3]
        if h: print('P', i + 1, h)
