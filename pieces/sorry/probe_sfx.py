# comprueba que todos los efectos usados existen y suenan (sin silencios ni NaN)
import re, glob, sys, numpy as np; sys.argv = ['x']; import sfx
L = set()
for f in glob.glob('src/p/[1-9]*.js'):
    for m in re.finditer(r"\[[^\[\]']{0,140}?,\s*'([a-z_0-9A-Z]+)'\s*,\s*[\d.]+\s*\]", open(f).read()): L.add(m.group(1))
for n in sorted(L):
    if n not in sfx.LIB: print('FALTA', n); continue
    try: x = np.asarray(sfx.LIB[n][0](7, {}), float); assert np.isfinite(x).all() and np.abs(x).max() > .05, 'mudo'
    except Exception as e: print('ERROR', n, type(e).__name__, str(e)[:120])
print(len(L), 'efectos')
