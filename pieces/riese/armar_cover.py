# python3 armar_cover.py : src/index.js + src/cover/z_cover.js -> src/index_cover.js (no toca el render)
s = open('src/index.js').read(); open('src/index_cover.js', 'w').write(s.replace('//@@COVER@@', open('src/cover/z_cover.js').read()))
