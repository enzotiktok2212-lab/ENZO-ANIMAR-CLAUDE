# python3 armar_cover.py : src/main.js + src/welt.js + ayudas + portadas (src/cover/z_cover.js) -> src/index_cover.js
s = open('src/main.js').read(); w = open('src/welt.js').read()
import re
ab = open('src/p/4_abend.js').read(); hu = open('src/p/5_huegel.js').read()
b = open('src/p/0_helfer.js').read() + ab[ab.index('const OBEN'):ab.index("shot(78.24")] + hu[hu.index('const hy'):hu.index('shot(82.85')] + "\nshot(0, '', null, L => {});\n"
open('src/index_cover.js', 'w').write(s.replace('//@@WELT@@', w).replace('//@@PLANOS@@', b).replace('//@@COVER@@', open('src/cover/z_cover.js').read()))
