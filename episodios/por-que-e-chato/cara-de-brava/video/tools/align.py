import re, json, subprocess, sys
src = sys.argv[1]; out = sys.argv[2]
log = subprocess.run(['ffmpeg','-i',src,'-af','silencedetect=n=-38dB:d=0.12','-f','null','-'],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: ([0-9.]+)',log)]; en=[float(x) for x in re.findall(r'silence_end: ([0-9.]+)',log)]
dur=float(re.findall(r'Duration: (\d+):(\d+):([0-9.]+)',log)[0][2])+60*int(re.findall(r'Duration: (\d+):(\d+):([0-9.]+)',log)[0][1])
# speech segments
segs=[]; cur=0.0
if st and st[0]<0.05: cur=en[0]; st=st[1:]; en=en[1:]
for s,e in zip(st,en):
    if s-cur>0.05: segs.append([cur,s,e-s])
    cur=e
if dur-cur>0.05: segs.append([cur,dur,0])
lines=[l.strip() for l in open('tools/script.txt') if l.strip()]
words=[]
for li,l in enumerate(lines):
    ws=l.split()
    for wi,w in enumerate(ws): words.append(dict(w=w,line=li,last=wi==len(ws)-1))
UN=['zero','um','dois','três','quatro','cinco','seis','sete','oito','nove','dez','onze','doze','treze','catorze','quinze','dezesseis','dezessete','dezoito','dezenove']
DZ=['','','vinte','trinta','quarenta','cinquenta','sessenta','setenta','oitenta','noventa']
CN=['','cento','duzentos','trezentos','quatrocentos','quinhentos','seiscentos','setecentos','oitocentos','novecentos']
def n2w(n):
    # spoken PT-BR words for an integer (enough to estimate how long it takes to say)
    if n<20: return UN[n]
    if n<100: return DZ[n//10]+('' if n%10==0 else ' e '+UN[n%10])
    if n==100: return 'cem'
    if n<1000: return CN[n//100]+('' if n%100==0 else ' e '+n2w(n%100))
    if n<1000000: k=n//1000; return ('mil' if k==1 else n2w(k)+' mil')+('' if n%1000==0 else ' e '+n2w(n%1000))
    m=n//1000000; return ('um milhão' if m==1 else n2w(m)+' milhões')+('' if n%1000000==0 else ' '+n2w(n%1000000))
def spoken(w):
    x=w.lower().strip('.,?!:;"()')
    m=re.fullmatch(r'(\d[\d.]*)(?:,(\d+))?(%?)',x)
    if not m: return None
    out=n2w(int(m.group(1).replace('.','')))
    if m.group(2): out+=' vírgula '+n2w(int(m.group(2)))
    if m.group(3): out+=' por cento'
    return out
def syl(w):
    sp=spoken(w)
    if sp: w=sp
    w=w.lower()
    v=len(re.findall(r'[aeiouáéíóúâêôãõà]+',w)); return max(1,v)+ (0.4 if re.search(r'[,.?:]$',w) else 0)
wt=[syl(x['w']) for x in words]
N=len(words); M=len(segs)
tot=sum(s[1]-s[0] for s in segs); rate=tot/sum(wt)
pre=[0]
for x in wt: pre.append(pre[-1]+x)
INF=1e18
# dp[j][i]: first j segs cover first i words
dp=[[INF]*(N+1) for _ in range(M+1)]; bk=[[0]*(N+1) for _ in range(M+1)]
dp[0][0]=0
for j in range(1,M+1):
    d=segs[j-1][1]-segs[j-1][0]
    for i in range(1,N+1):
        best=INF;bi=0
        for k in range(max(0,i-25),i):
            if dp[j-1][k]>=INF: continue
            pd=(pre[i]-pre[k])*rate
            c=((d-pd)/max(0.35,pd**0.5))**2
            if not words[i-1]['last'] and not re.search(r'[,:]$',words[i-1]['w']): c+=1.5 if j<M else 0
            v=dp[j-1][k]+c
            if v<best: best=v;bi=k
        dp[j][i]=best;bk[j][i]=bi
i=N;assign=[]
for j in range(M,0,-1):
    k=bk[j][i]; assign.append((j-1,k,i)); i=k
assign.reverse()
res=[]
for j,k,i in assign:
    s0,s1,_=segs[j]; W=pre[i]-pre[k]; acc=0
    for q in range(k,i):
        a=s0+(s1-s0)*acc/W; acc+=wt[q]; b=s0+(s1-s0)*acc/W
        res.append(dict(w=words[q]['w'],line=words[q]['line'],t=round(a,3),end=round(b,3)))
    print(f'{s0:7.2f}-{s1:7.2f} | '+' '.join(words[q]['w'] for q in range(k,i)))
json.dump(dict(duration=dur,words=res,lines=lines),open(out,'w'),ensure_ascii=False,indent=0)
