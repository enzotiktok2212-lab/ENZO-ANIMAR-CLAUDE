import re,glob
from pieza import DUR
T=[]
for f in sorted(glob.glob('src/p/*.js')):
    for m in re.finditer(r"^shot\(([\d.]+), '(\w?)', '(\w*)'",open(f).read(),re.M): T.append((float(m[1]),m[2],m[3]))
T.sort()
for i,(a,b,z) in enumerate(T):
    e=T[i+1][0] if i+1<len(T) else DUR
    print(f'P{i+1}:{a:.2f}{b or "-"}{z} {e-a:.2f}',end=' | ')
print(); print(len(T), round(DUR/len(T),3), 'min', min((T[i+1][0] if i+1<len(T) else DUR)-T[i][0] for i in range(len(T))))
