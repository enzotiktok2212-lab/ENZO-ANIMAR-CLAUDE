# python3 hoja_t.py "0-23" ".2,.8" : tiempos de cada plano (para zeig.mjs), leyendo los cortes de src/p
import sys,re,glob,json
W=json.load(open('audio/words.json')); D=json.load(open('pieza.json'))['dur']; c=[]
for f in sorted(glob.glob('src/p/*.js')):
    for m in re.finditer(r"^shot\(([\d.]+)",open(f).read(),re.M): c.append(float(m[1]))
c=sorted(c)+[D]; a,b=map(float,sys.argv[1].split('-')); fr=[float(x) for x in sys.argv[2].split(',')]
print(','.join(f"{c[i]+(min(c[i+1],c[i]+3)-c[i])*q:.2f}" for i in range(len(c)-1) if a<=c[i]<b for q in fr))
