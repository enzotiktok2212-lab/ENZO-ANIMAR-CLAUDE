"""Align the script's sentences to the voice's speech segments (pauses from ffmpeg silencedetect),
then spread each sentence's words over its segment by syllable weight. Writes timing.json."""
import re, json, subprocess, sys
VOICE = 'audio/voice.mp3'
txt = open('script.md').read().split('```')[1]
txt = re.sub(r'\[[^\]]*\]', ' ', txt)
# sentences: split on . ! ? : and keep "Ruck." as its own
sents = [s.strip() for s in re.split(r'(?<=[.!?:])\s+', ' '.join(txt.split())) if s.strip()]
out = subprocess.run(['ffmpeg','-hide_banner','-i',VOICE,'-af','silencedetect=noise=-40dB:d=0.2','-f','null','-'],capture_output=True,text=True).stderr
st = [float(x) for x in re.findall(r'silence_start: ([0-9.]+)', out)]
en = [float(x) for x in re.findall(r'silence_end: ([0-9.]+)', out)]
dur = float(re.search(r'Duration: (\d+):(\d+):([\d.]+)', out).groups()[2]) + 60*int(re.search(r'Duration: (\d+):(\d+)', out).group(2))
# speech segments between silences
segs=[]; t=0.0
if st and st[0] < 0.05: t = en[0]; st, en = st[1:], en[1:]
for a,b in zip(st,en): segs.append((t,a)); t=b
if t < dur-0.05: segs.append((t,dur))
def syl(w): return max(1, len(re.findall(r'[aeiouäöüy]+', w.lower())))
W=[sum(syl(w) for w in s.split()) for s in sents]
# DP: assign consecutive sentences to consecutive segments (many sentences may share one segment,
# a sentence never spans a pause... unless segments > sentences: then merge segments)
n,m=len(sents),len(segs)
rate = sum(W)/sum(b-a for a,b in segs)
import math
INF=1e18
# state (i,j): first i sentences used first j segments; a group = sentences i..i2 to segments j..j2
best=[[INF]*(m+1) for _ in range(n+1)]; bp=[[None]*(m+1) for _ in range(n+1)]
best[0][0]=0
for i in range(n):
  for j in range(m):
    if best[i][j]>=INF: continue
    for di in range(1,5):
      for dj in range(1,4):
        if i+di>n or j+dj>m or (di>1 and dj>1): continue
        w=sum(W[i:i+di]); d=segs[j+dj-1][1]-segs[j][0]
        c=(w/rate-d)**2/(d+0.5) + 0.3*(di-1)+0.3*(dj-1)
        if best[i][j]+c<best[i+di][j+dj]:
          best[i+di][j+dj]=best[i][j]+c; bp[i+di][j+dj]=(i,j)
i,j=n,m; groups=[]
while (i,j)!=(0,0):
  pi,pj=bp[i][j]; groups.append((pi,i,pj,j)); i,j=pi,pj
groups.reverse()
words=[]; lines=[]
for i0,i1,j0,j1 in groups:
  a=segs[j0][0]; b=segs[j1-1][1]
  ws=[w for s in sents[i0:i1] for w in s.split()]
  tot=sum(syl(w)+0.6 for w in ws); t=a
  for w in ws:
    d=(b-a)*(syl(w)+0.6)/tot; words.append({'w':w,'t0':round(t,3),'t1':round(t+d,3)}); t+=d
  for k in range(i0,i1): lines.append({'text':sents[k],'group':len(lines)})
  print(f"{a:6.2f}-{b:6.2f} [{j1-j0} seg] {' | '.join(sents[i0:i1])}")
json.dump({'duration':dur,'sentences':sents,'groups':[{'t0':segs[g[2]][0],'t1':segs[g[3]-1][1],'text':' '.join(sents[g[0]:g[1]])} for g in groups],'words':words},open('timing.json','w'),indent=1,ensure_ascii=False)
print(len(sents),'sentences',len(segs),'segments','cost',round(best[n][m],2))
