# python3 armar_cover.py : src/main.js + src/welt.js + ayudas (src/p/0*.js) + portadas (src/cover/z_cover.js) -> src/index_cover.js
import glob
s = open('src/main.js').read(); w = open('src/welt.js').read(); b = '\n'.join(open(p).read() for p in sorted(glob.glob('src/p/0*.js'))) + "\nshot(0, '', null, L => {});\n"
open('src/index_cover.js', 'w').write(s.replace('//@@WELT@@', w).replace('//@@PLANOS@@', b).replace('//@@COVER@@', open('src/cover/z_cover.js').read()))
