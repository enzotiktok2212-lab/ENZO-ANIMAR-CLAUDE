# python3 armar_cover.py : src/main.js + src/welt.js + ayudas + portadas (src/cover/z_cover.js) -> src/index_cover.js
import glob   # todas las ayudas de la pieza: 0_helfer.js y las que se añadan (0b_…, 0_z_…)
s = open('src/main.js').read(); w = open('src/welt.js').read(); b = '\n'.join(open(f).read() for f in sorted(glob.glob('src/p/0*.js') + ['src/p/1_szene.js'])) + "\nshot(0, '', null, L => {});\n"
open('src/index_cover.js', 'w').write(s.replace('//@@WELT@@', w).replace('//@@PLANOS@@', b).replace('//@@COVER@@', open('src/cover/z_cover.js').read()))
