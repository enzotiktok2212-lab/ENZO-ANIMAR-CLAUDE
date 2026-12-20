# python3 armar.py : main_head.js + main_tail.js -> src/main.js ; une src/main.js + src/p/*.js (planos) -> src/index.js
import glob
head = open('src/main_head.js').read().rstrip('\n'); tail = open('src/main_tail.js').read()
open('src/main.js', 'w').write(head + '\n\n' + tail)
s = open('src/main.js').read(); body = ''.join(open(f).read() for f in sorted(glob.glob('src/p/*.js')))
open('src/index.js', 'w').write(s.replace('//@@PLANOS@@', body))
