# python3 armar_cover.py : src/main.js + src/welt.js + ayudas + portadas (src/cover/z_cover.js) -> src/index_cover.js
s = open('src/main.js').read(); w = open('src/welt.js').read(); b = open('src/p/0_helfer.js').read() + open('src/p/0_z_ajuda.js').read() + '\n'.join(open('src/p/1_abre.js').read().split('\n')[:4]) + "\nshot(0, '', null, L => {});\n"
open('src/index_cover.js', 'w').write(s.replace('//@@WELT@@', w).replace('//@@PLANOS@@', b).replace('//@@COVER@@', open('src/cover/z_cover.js').read()))
