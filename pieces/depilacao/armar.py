# python3 armar.py [test] : une src/main.js + src/welt.js + src/p/*.js (planos) -> src/index.js ; con «test», src/t/*.js -> src/index_t.js
import glob, sys, os
t = len(sys.argv) > 1 and sys.argv[1] == 'test'
s = open('src/main.js').read(); w = open('src/welt.js').read() if os.path.exists('src/welt.js') else ''
body = '\n'.join(open(f).read() for f in sorted(glob.glob('src/p/0_*.js') + glob.glob('src/t/*.js') if t else glob.glob('src/p/*.js')))
if t and len(sys.argv) > 2 and sys.argv[2] == 'leer': w = ''
open('src/index_t.js' if t else 'src/index.js', 'w').write(s.replace('//@@WELT@@', w).replace('//@@PLANOS@@', body))
