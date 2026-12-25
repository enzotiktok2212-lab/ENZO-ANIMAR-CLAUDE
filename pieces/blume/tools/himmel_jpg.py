# python3 himmel_jpg.py entrada.bin W H elMin elMax salida [gold] : panorama HDR → dos mitades JPG (gamma 2.2, hombro suave) + entorno 256×128 float32 para IBL
import numpy as np, sys
from PIL import Image
f, W, H, e0, e1, o = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), float(sys.argv[4]), float(sys.argv[5]), sys.argv[6]; gold = len(sys.argv) > 7 and sys.argv[7] == 'gold'; sterne = len(sys.argv) > 7 and sys.argv[7] == 'sterne'
a = np.memmap(f, np.float32, 'c', shape=(H, W, 4))
if sterne:  # estrellas con tamaño y color, y una vía láctea suave, tapadas por las nubes
    r = np.random.default_rng(7); n = 5200; E = np.arcsin(r.uniform(np.sin(np.radians(2)), 1, n)); az = r.uniform(0, W, n); b = r.pareto(1.55, n) * .11 + .05
    mw = (r.random(n) < .45); az[mw] = (W * .62 + (np.degrees(E[mw]) - 40) * W * .0032 + r.normal(0, W * .022, mw.sum())) % W
    y = ((e1 - np.degrees(E)) / (e1 - e0) * H).astype(int); col = np.stack([r.uniform(.75, 1.05, n), r.uniform(.8, 1, n), r.uniform(.85, 1.15, n)], 1)
    for i in range(n):
        R = 2.0 + min(3.4, b[i] * 2.2); q = int(R * 3 + 2); st = 1 / max(.12, np.cos(E[i])); qx = int(q * st) + 1; yy, xx = np.mgrid[-q:q + 1, -qx:qx + 1]; g = np.exp(-(yy ** 2 + (xx / st) ** 2) / (R * R * .55)) * min(1.5, b[i] * 2.0 + .12)
        ys = np.clip(y[i] + yy, 0, H - 1); xs = (int(az[i]) + xx) % W; fa = np.clip((np.degrees(E[i]) - 2) / 16, 0, 1); a[ys, xs, :3] += (g * fa)[..., None] * col[i] * (1 - np.clip(a[ys, xs, 3:4] * 1.6, 0, 1))
def grade(x):
    x = np.clip(x, 0, None)
    if gold:
        l = x.mean(-1, keepdims=True); k = np.clip((l - .22) / .6, 0, 1); k = k * k * (3 - 2 * k); x = x * (np.array([.98, .80, 1.12], np.float32) * (1 - k) + np.array([1.2, .90, .78], np.float32) * k)
    return x
def ldr(x): A = .72; x = np.where(x < A, x, A + (1 - A) * np.tanh((x - A) / (1 - A) * .8)); return (np.clip(x, 0, 1) ** (1 / 2.2) * 255 + np.random.default_rng(1).random(x.shape, np.float32)).clip(0, 255).astype(np.uint8)
for h in (0, 1): Image.fromarray(np.concatenate([ldr(grade(np.array(a[y:y + 256, h * W // 2:(h + 1) * W // 2, :3]))) for y in range(0, H, 256)])).save(f'{o}{h}.jpg', quality=90, subsampling=0)
s = 16; sm = np.stack([np.array(a[y:y + s, :, :3]).reshape(s, W // s, s, 3).mean((0, 2)) for y in range(0, H - s + 1, s)]); sm = grade(sm); hh, ww = sm.shape[:2]
E = np.zeros((128, 256, 4), np.float32); v, u = np.mgrid[0:128, 0:256]; el = ((v + .5) / 128 - .5) * np.pi; ph = ((u + .5) / 256 - .5) * 2 * np.pi; dx, dz = np.cos(ph), np.sin(ph); az = np.arctan2(dx, dz) % (2 * np.pi); X = (az / (2 * np.pi) * ww).astype(int) % ww; Y = ((1 - (np.degrees(el) - e0) / (e1 - e0)) * hh).clip(0, hh - 1).astype(int); c = sm[Y, X]
up = sm.mean((0, 1)); g = np.array([.42, .46, .30]) * (up * .9 + .22); low = np.clip(-el / .12, 0, 1)[..., None] if e0 > -20 else np.zeros_like(el)[..., None]; E[..., :3] = c * (1 - low) + g * low; E[..., 3] = 1; E.tofile(o + '_env.bin'); print(o, up)
