// Utilidades de dibujo: Canvas 2D, determinista por tiempo
const W=1080,H=1920,TAU=Math.PI*2,{sin,cos,abs,min,max,PI,exp,hypot,atan2,sqrt,floor}=Math;
let C,T=0;
const sat=x=>min(1,max(0,x)),mix=(a,b,u)=>a+(b-a)*u,sm=u=>{u=sat(u);return u*u*(3-2*u)};
const E=(a,b,t=T)=>sm((t-a)/(b-a)),G=(a,w,t=T)=>exp(-(((t-a)/w)**2));
const back=u=>{u=sat(u);const c=1.9;return 1+(c+1)*(u-1)**3+c*(u-1)**2};
const spring=(a,f=3,d=6,t=T)=>t<a?0:exp(-d*(t-a))*sin(TAU*f*(t-a));
const rnd=s=>{let x=sin(s*127.1+311.7)*43758.5453;return x-floor(x)};
const hex=(c,a=1)=>{const n=parseInt(c,16);return `rgba(${n>>16},${n>>8&255},${n&255},${a})`};
const cmix=(a,b,u,al=1)=>{const p=parseInt(a,16),q=parseInt(b,16),f=s=>Math.round(mix(p>>s&255,q>>s&255,u));return `rgba(${f(16)},${f(8)},${f(0)},${al})`};
function lg(x,y,X,Y,...c){const g=C.createLinearGradient(x,y,X,Y);c.forEach((k,i)=>g.addColorStop(i/(c.length-1),k[0]=='r'?k:'#'+k));return g}
function rg(x,y,r,...c){const g=C.createRadialGradient(x,y,0,x,y,r);c.forEach((k,i)=>g.addColorStop(i/(c.length-1),k[0]=='r'?k:'#'+k));return g}
const col=f=>typeof f=='string'&&f[0]!='r'?'#'+f:f;
function el(x,y,w,h,f,r=0){C.beginPath();C.ellipse(x,y,abs(w),abs(h),r,0,TAU);C.fillStyle=col(f);C.fill()}
function glow(x,y,r,c,a){C.save();C.globalCompositeOperation='screen';el(x,y,r,r,rg(x,y,r,hex(c,a),hex(c,a*.42),hex(c,a*.13),hex(c,0)));C.restore()}
function P(d,f,s,w){const p=typeof d=='string'?new Path2D(d):d;if(f){C.fillStyle=col(f);C.fill(p)}if(s){C.strokeStyle=col(s);C.lineWidth=w;C.lineCap=C.lineJoin='round';C.stroke(p)}return p}
function rr(x,y,w,h,r,f){C.beginPath();C.roundRect(x,y,w,h,r);C.fillStyle=col(f);C.fill()}
function at(x,y,r,k,fn,ky){C.save();C.translate(x,y);C.rotate(r);C.scale(k,ky===undefined?k:ky);fn();C.restore()}
// curva suave por puntos con grosor variable: brazos, colas, bufandas
function ribbon(pts,wf,f,n=26){const q=[],m=pts.length-1;for(let i=0;i<=n;i++){let u=i/n*m,k=min(m-1,floor(u)),v=u-k;const a=pts[max(0,k-1)],b=pts[k],c=pts[k+1],d=pts[min(m,k+2)];
 q.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*v+(2*a[j]-5*b[j]+4*c[j]-d[j])*v*v+(3*b[j]-a[j]-3*c[j]+d[j])*v**3)))}
 const L=[],R=[];q.forEach((p,i)=>{const a=q[max(0,i-1)],b=q[min(n,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1,w=wf(i/n),x=-(b[1]-a[1])/l*w,y=(b[0]-a[0])/l*w;L.push([p[0]+x,p[1]+y]);R.push([p[0]-x,p[1]-y])});
 const p=new Path2D();L.concat(R.reverse()).forEach((z,i)=>i?p.lineTo(...z):p.moveTo(...z));p.closePath();const e=q[0],z=q[n];C.fillStyle=col(f);C.fill(p);el(...e,wf(0),wf(0),f);el(...z,wf(1),wf(1),f);return q}
// Capas con luz: sombra de forma + luz de contorno
const pool=[];let depth=0;
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c.getContext('2d')};
function lit(fn,o={}){const L=pool[depth]||(pool[depth]=[mk(),mk()]),A=L[0],B=L[1];depth++;
 A.setTransform(1,0,0,1,0,0);A.globalCompositeOperation='source-over';A.clearRect(0,0,W,H);A.setTransform(C.getTransform());const pv=C;C=A;fn();C=pv;depth--;
 A.setTransform(1,0,0,1,0,0);
 const edge=(c,a,dx,dy,bl,op)=>{if(a<=0)return;B.setTransform(1,0,0,1,0,0);B.globalCompositeOperation='source-over';B.filter='none';B.clearRect(0,0,W,H);B.drawImage(A.canvas,0,0);B.globalCompositeOperation='source-in';B.fillStyle='#'+c;B.fillRect(0,0,W,H);B.globalCompositeOperation='destination-out';B.filter=`blur(${bl}px)`;B.drawImage(A.canvas,dx,dy);B.filter='none';
  A.globalCompositeOperation='source-atop';A.globalAlpha=a;if(op){A.save();A.globalCompositeOperation='source-atop'}A.drawImage(B.canvas,0,0);if(op)A.restore();A.globalAlpha=1};
 if(o.tint){A.globalCompositeOperation='source-atop';A.fillStyle=hex(o.tint,o.ta);A.fillRect(0,0,W,H)}
 if(o.shade)edge(o.shade,o.sa??.55,o.sx??18,o.sy??-14,o.sb??16);
 if(o.rim)edge(o.rim,o.ra??.9,o.rx??-7,o.ry??7,o.rb??3);
 C.save();C.setTransform(1,0,0,1,0,0);C.drawImage(A.canvas,0,0);C.restore()}
let noiseT;
function finish(v=.62){if(!noiseT){noiseT=[0,1,2].map(s=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d'),d=x.createImageData(512,512);for(let i=0;i<512*512;i++){const n=128+(rnd(i*1.37+s*999)-.5)*110;d.data.set([n,n,n,255],i*4)}x.putImageData(d,0,0);return c})}
 C.save();C.setTransform(1,0,0,1,0,0);const g=C.createRadialGradient(540,900,560,540,900,1240);g.addColorStop(0,'rgba(6,4,26,0)');g.addColorStop(1,`rgba(6,4,26,${v})`);C.fillStyle=g;C.fillRect(0,0,W,H);
 C.globalCompositeOperation='soft-light';C.globalAlpha=.2;C.fillStyle=C.createPattern(noiseT[floor(T*12)%3],'repeat');C.fillRect(0,0,W,H);C.restore()}
function cam(x,y,z,r,fn){C.save();C.translate(540,940);C.rotate(r);C.scale(z,z);C.translate(-x,-y);fn();C.restore()}
