# Joins src/*.js (sorted) into index.html: one canvas, window.renderFrame(f) draws frame f.
import glob, sys, os
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.dirname(here)
files = sorted(glob.glob(os.path.join(root, 'src', '*.js')))
extra = sys.argv[1:]  # optional extra files (test harness)
js = '\n'.join(open(f).read() for f in files + extra)
html = '''<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Se você fosse o Doutor Destino</title>
<style>html,body{margin:0;height:100%;background:#000;overflow:hidden}body{display:flex;align-items:center;justify-content:center}
canvas{height:min(100vh,calc(100vw*16/9));width:auto;aspect-ratio:9/16;display:block}
@font-face{font-family:Sub;src:url(fonts/sub-Black.ttf)}@font-face{font-family:SubX;src:url(fonts/sub-ExtraBold.ttf)}@font-face{font-family:Arch;src:url(fonts/ArchivoBlack-Regular.ttf)}</style></head>
<body><canvas id="c" width="1080" height="1920"></canvas><script>
"use strict";
''' + js + '''
cv = document.getElementById('c'); ctx = cv.getContext('2d');
window.renderFrame = (f) => { drawFrame(f / FPS); return true; };
window.ready = document.fonts.load('80px Sub').then(()=>document.fonts.load('80px SubX')).then(()=>document.fonts.load('80px Arch')).then(()=>true);
if (!navigator.webdriver) { let t0 = performance.now(); const loop = () => { drawFrame(((performance.now() - t0) / 1000) % (typeof DURATION !== 'undefined' ? DURATION : 10)); requestAnimationFrame(loop); }; window.ready.then(loop); }
</script></body></html>'''
open(os.path.join(root, 'index.html'), 'w').write(html)
print('index.html', len(html)//1024, 'KB from', len(files + extra), 'files')
