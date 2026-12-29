#!/bin/bash
# ./pr.sh hoja.jpg "1-12" ["fracciones .2 .75"] [columnas] [ancho] : monta, comprueba sintaxis y saca una hoja rápida de esos planos
cd "$(dirname "$0")"; python3 armar.py; cp src/index.js /tmp/_i.mjs; node --check /tmp/_i.mjs 2>&1 | head -6; [ -f renders/shots.json ] && [ -z "$NEU" ] || true
python3 - "$2" "${3:-.2 .75}" > /tmp/_t <<'P'
import sys,json,re,subprocess
# segundos de cada plano: los calcula un navegador (shots.mjs) solo si cambian los planos
import hashlib,os,glob
h=hashlib.md5(b''.join(open(f,'rb').read() for f in sorted(glob.glob('src/p/*.js'))+['audio/words.json','pieza.json'])).hexdigest(); c='renders/shots.json'; os.makedirs('renders',exist_ok=True)
d=json.load(open(c)) if os.path.exists(c) else {}
if d.get('h')!=h:
    r=subprocess.run(['node','shots.mjs'],capture_output=True,text=True,timeout=200)
    if not r.stdout.startswith('['): sys.stderr.write((r.stdout+r.stderr)[:1500]); sys.exit(1)
    d={'h':h,'s':json.loads(r.stdout)}; json.dump(d,open(c,'w'))
S=d['s']; L=[]
for q in sys.argv[1].split(','):
    a,*b=map(int,q.split('-')); L+=range(a,(b[0] if b else a)+1)
print(' '.join(f"{S[n-1][0]+(S[n-1][1]-S[n-1][0])*float(f):.3f}" for n in L if n<=len(S) for f in sys.argv[2].split()))
P
./alle.sh $1 "$(cat /tmp/_t)" ${4:-6} ${5:-320} 2>&1 | grep -v "^$" | cut -c1-500 | head -20
