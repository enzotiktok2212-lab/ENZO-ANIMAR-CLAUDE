# Aligns voice/script.txt to faster-whisper word times (voice/asr_words.json) -> voice/words.json + src/words.js
import json, re, unicodedata, difflib
aw=json.load(open('voice/asr_words.json'))[8:]   # first 8 = prompt hallucination at t=0
m=[]
for w,a,b in aw:
    if not w.startswith(' ') and m: m[-1][0]+=w; m[-1][2]=b
    else: m.append([w.strip(),a,b])
aw=m
def norm(s):
    s=unicodedata.normalize('NFD',s.lower()); return ''.join(c for c in s if c.isalnum())
sw=open('voice/script.txt').read().split()
sn=[norm(w) for w in sw]; an=[norm(w[0]) for w in aw]
sm=difflib.SequenceMatcher(None,sn,an,autojunk=False)
t0=[None]*len(sw); t1=[None]*len(sw)
for tag,i1,i2,j1,j2 in sm.get_opcodes():
    if tag in('equal','replace'):
        for k in range(i2-i1):
            if j1+k<j2: t0[i1+k]=aw[j1+k][1]; t1[i1+k]=aw[j1+k][2]
miss=0
for i in range(len(sw)):
    if t0[i] is None:
        miss+=1; j=i
        while j<len(sw) and t0[j] is None: j+=1
        a=t1[i-1]; b=t0[j] if j<len(sw) else a+0.5
        for k in range(i,j): t0[k]=a+(b-a)*(k-i)/(j-i); t1[k]=a+(b-a)*(k-i+1)/(j-i)
for i in range(1,len(t0)):
    if t0[i]<t0[i-1]: t0[i]=t0[i-1]+0.05
words=[{'w':w,'t0':round(t0[i],3),'t1':round(max(t1[i],t0[i]+0.1),3)} for i,w in enumerate(sw)]
g=0;cnt=0
for i,w in enumerate(words):
    w['g']=g; cnt+=1
    if re.search(r'[.,?!:…]["»]?$',w['w']) or cnt>=3 or (i+1<len(words) and words[i+1]['t0']-w['t1']>0.35): g+=1;cnt=0
json.dump(words,open('voice/words.json','w'),ensure_ascii=False)
open('src/00-words.js','w').write('// voice/voice.wav word times (faster-whisper + tools/align.py): w, t0, t1, g = caption group\nconst WORDS = '+json.dumps(words,ensure_ascii=False)+';\n')
print('interpolated',miss,'of',len(sw))
for w in words: print(f"{w['t0']:6.2f} {w['w']}", end='\n' if w['w'][-1] in '.?!:' else '  ')
