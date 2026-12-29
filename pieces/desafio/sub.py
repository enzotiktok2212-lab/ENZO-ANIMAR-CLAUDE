# python3 sub.py archivo.js < cambios : cada bloque «@@ texto-único» sustituye la línea que empieza por shot( y contiene ese texto
import sys,re
f=sys.argv[1]; L=open(f).read().split('\n'); B=re.split(r'^@@ ',sys.stdin.read(),flags=re.M)[1:]
for b in B:
    k,n=b.split('\n',1); n=n.strip('\n'); c=[i for i,l in enumerate(L) if l.startswith('shot('+k)]
    if len(c)!=1: print('!!',k,len(c)); continue
    L[c[0]]=n
open(f,'w').write('\n'.join(L))
