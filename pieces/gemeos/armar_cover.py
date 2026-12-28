# python3 armar_cover.py : src/main.js + src/welt.js + ayudas + portadas (src/cover/z_cover.js) -> src/index_cover.js
s = open('src/main.js').read(); w = open('src/welt.js').read(); b = '\n'.join(open(f'src/p/{f}.js').read() for f in ['0_helfer', '0_objetos', '0_z_cena']) + "\nshot(0, '', null, L => {});\n"
open('src/index_cover.js', 'w').write(s.replace('//@@WELT@@', w).replace('//@@PLANOS@@', b).replace('//@@COVER@@', open('src/cover/z_cover.js').read()))
