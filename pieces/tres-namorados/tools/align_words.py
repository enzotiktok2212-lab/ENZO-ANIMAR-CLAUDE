import json, re, unicodedata, difflib
toks=json.load(open('tokens.json'))
# ASR words
aw=[]
for tok,ts in toks:
    if tok.startswith(' ') or not aw: aw.append([tok.strip(),ts])
    else: aw[-1][0]+=tok
aw=[w for w in aw if w[0]]
def norm(s):
    s=unicodedata.normalize('NFD',s.lower()); s=''.join(c for c in s if c.isalnum()); return s
NUM={'7':'sete','2':'dois','3':'tres','1':'um','pros':'para','pra':'para','khalifa':'califa','chamoun':'shamun','beirute':'beirut','chef':'chefe'}
sw=open('script.txt').read().split()
sn=[NUM.get(norm(w),norm(w)) for w in sw]
an=[norm(w[0]) for w in aw]
sm=difflib.SequenceMatcher(None,sn,an,autojunk=False)
t0=[None]*len(sw)
for a,b,n in sm.get_matching_blocks():
    for k in range(n): t0[a+k]=aw[b+k][1]
# also fuzzy-match replace blocks of equal length
for tag,i1,i2,j1,j2 in sm.get_opcodes():
    if tag=='replace':
        for k in range(i2-i1):
            if j1+k<j2: t0[i1+k]=aw[j1+k][1]
# interpolate
for i in range(len(sw)):
    if t0[i] is None:
        j=i
        while j<len(sw) and t0[j] is None: j+=1
        a=t0[i-1]; b=t0[j] if j<len(sw) else a+0.5
        for k in range(i,j): t0[k]=a+(b-a)*(k-i+1)/(j-i+1)
missing=[sw[i] for i in range(len(sw)) if t0[i] is None]
# word ends: next start, capped; sentence-final words get +0.35
ends=[]
for i,w in enumerate(sw):
    nxt=t0[i+1] if i+1<len(sw) else t0[i]+0.6
    ends.append(min(nxt, t0[i]+0.15+0.075*len(norm(w))))
words=[{'w':w,'t0':round(t0[i],3),'t1':round(max(ends[i],t0[i]+0.12),3)} for i,w in enumerate(sw)]
# caption groups: max 3 words, break after punctuation
g=0;cnt=0
for i,w in enumerate(words):
    w['g']=g; cnt+=1
    if re.search(r'[.,?!:]["»]?$',w['w']) or cnt>=3 or (i+1<len(words) and words[i+1]['t0']-w['t0']>0.6):
        g+=1;cnt=0
json.dump(words,open('words.json','w'),ensure_ascii=False)
line=''
for w in words: print(f"{w['t0']:6.2f} {w['w']}", end=' |' if w['w'][-1] in '.?!:' else '  ')
print()
