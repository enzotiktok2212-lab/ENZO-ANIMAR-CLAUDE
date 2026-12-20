# Like align_words.py, for the Epstein voice: ASR numerals are expanded into Portuguese words before matching.
import json, re, unicodedata, difflib
toks=json.load(open('tokens.json'))
aw=[]
for tok,ts in toks:
    if tok.startswith(' ') or not aw: aw.append([tok.strip(),ts])
    else: aw[-1][0]+=tok
aw=[w for w in aw if w[0]]
U=['zero','um','dois','tres','quatro','cinco','seis','sete','oito','nove','dez','onze','doze','treze','catorze','quinze','dezesseis','dezessete','dezoito','dezenove']
T=['','','vinte','trinta','quarenta','cinquenta','sessenta','setenta','oitenta','noventa']
C=['','cento','duzentos','trezentos','quatrocentos','quinhentos','seiscentos','setecentos','oitocentos','novecentos']
def pt(n):
    if n<20: return [U[n]]
    if n<100: return [T[n//10]]+(['e',U[n%10]] if n%10 else [])
    if n==100: return ['cem']
    if n<1000: return [C[n//100]]+(['e']+pt(n%100) if n%100 else [])
    th,r=divmod(n,1000); return (['mil'] if th==1 else pt(th)+['mil'])+((['e'] if r<100 or r%100==0 else [])+pt(r) if r else [])
def norm(s):
    s=unicodedata.normalize('NFD',s.lower()); return ''.join(c for c in s if c.isalnum())
NUM={'pros':'para','pra':'para','pro':'para','qatar':'catar','luca':'lucca','ajoelhada':'joelhada','pa':'pai','dos':'do'}
ex=[]
for w,t in aw:
    m=re.fullmatch(r'(\d+)[xX](\d+)\W*',w)
    if m:
        for k,x in enumerate(pt(int(m[1]))+['a']+pt(int(m[2]))): ex.append([x,t+0.12*k])
        continue
    d=re.sub(r'[^\d]','',w)
    if d and d==re.sub(r'[^\w]','',w): 
        for k,x in enumerate(pt(int(d))): ex.append([x,t+0.12*k])
    else: ex.append([w,t])
aw=ex
sw=open('script.txt').read().split()
sn=[NUM.get(norm(w),norm(w)) for w in sw]
an=[NUM.get(norm(w[0]),norm(w[0])) for w in aw]
sm=difflib.SequenceMatcher(None,sn,an,autojunk=False)
t0=[None]*len(sw)
for a,b,n in sm.get_matching_blocks():
    for k in range(n): t0[a+k]=aw[b+k][1]
for tag,i1,i2,j1,j2 in sm.get_opcodes():
    if tag=='replace':
        for k in range(i2-i1):
            if j1+k<j2 and t0[i1+k] is None: t0[i1+k]=aw[j1+k][1]
miss=0
for i in range(len(sw)):
    if t0[i] is None:
        miss+=1; j=i
        while j<len(sw) and t0[j] is None: j+=1
        a=t0[i-1]; b=t0[j] if j<len(sw) else a+0.5
        for k in range(i,j): t0[k]=a+(b-a)*(k-i+1)/(j-i+1)
for i in range(1,len(t0)):
    if t0[i]<t0[i-1]: t0[i]=t0[i-1]+0.05
ends=[]
for i,w in enumerate(sw):
    nxt=t0[i+1] if i+1<len(sw) else t0[i]+0.6
    ends.append(min(nxt, t0[i]+0.15+0.075*len(norm(w))))
words=[{'w':w,'t0':round(t0[i],3),'t1':round(max(ends[i],t0[i]+0.12),3)} for i,w in enumerate(sw)]
g=0;cnt=0
for i,w in enumerate(words):
    w['g']=g; cnt+=1
    if re.search(r'[.,?!:…]["»]?$',w['w']) or cnt>=3 or (i+1<len(words) and words[i+1]['t0']-w['t0']>0.6): g+=1;cnt=0
json.dump(words,open('words.json','w'),ensure_ascii=False)
print('interpolated',miss,'of',len(sw))
for w in words: print(f"{w['t0']:6.2f} {w['w']}", end='\n' if w['w'][-1] in '.?!:' else '  ')
