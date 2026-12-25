# python3 armar_cover.py : src/main.js + ayudas + portadas -> src/index_cover.js
s=open('src/main.js').read(); open('src/index_cover.js','w').write(s.replace('//@@PLANOS@@', open('src/p/0_h.js').read()+"\nshot(0,'',null,L=>{});\n").replace('//@@COVER@@', open('src/cover/z_cover.js').read()))
