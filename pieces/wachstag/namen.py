# namen.py : efectos usados en src/p que no existen en sfx.LIB
import re, glob, sys
sys.argv=['x']; import importlib.util
sp=importlib.util.spec_from_file_location('sfx','sfx.py'); m=importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
U=set()
for f in glob.glob('src/p/[1-9]_*.js'): U|=set(re.findall(r"\[[\d.]+, '([a-z_0-9]+)', [\d.]+\]",open(f).read()))
print(len(U),'usados; faltan:',sorted(u for u in U if u not in m.LIB)); print(len(m.LIB)); open('/tmp/claude-0/s/142603695008/scratchpad/lib.txt','w').write('\n'.join(sorted(m.LIB)))
