// Reparto con el acabado de la referencia: cabeza-bola blanca, contorno violeta grueso,
// ojos ovalados, sin nariz, manos blancas de guante, cuerpo pequeño. Pies en (0,0).
const INK='2f1a63',OL=5;
const ST={
 tu:{leg:74,torso:92,arm:80,r:86,W:47,top:'hood',c:['19a89a','5fe0c8','0c6e73'],pants:['34406f','222a50'],shoe:['fffaf2','ff7a3d'],hair:'tu',hc:['5a3226','8d5238']},
 amigo:{leg:76,torso:90,arm:80,r:84,W:45,top:'tee',c:['8b5cf0','b594ff','5a34b4'],pants:['d9b06a','a87f42'],shoe:['3b3560','ffc93c'],hair:'afro',hc:['2c1b3d','56386e'],gl:1},
 mama:{leg:142,torso:116,arm:102,r:80,W:46,top:'cardi',c:['ffb92e','ffdf7e','d17f12'],pants:['c2486b','8a2a50'],shoe:['8a4a3a','5c2c2c'],hair:'mama',hc:['8c3b2a','c4633f'],fem:1},
 senor:{leg:118,torso:112,arm:100,r:78,W:48,top:'cardi',c:['7c8a5e','a9b886','535f3c'],pants:['5b5470','3c3650'],shoe:['5a3a30','3b2420'],hair:'gorra',hc:['ddd6e6','ffffff'],old:1},
 mujer:{leg:124,torso:106,arm:96,r:78,W:43,top:'tee',c:['f2557a','ff97ad','b52c54'],pants:['3b6f9e','254b73'],shoe:['fffaf2','e08a3a'],hair:'mono',hc:['3a2148','6b4580'],fem:1},
 joven:{leg:124,torso:108,arm:98,r:78,W:46,top:'hood',c:['3f73f0','7fb0ff','2546ac'],pants:['4a4458','2f2b3b'],shoe:['fffaf2','3f73f0'],hair:'tu',hc:['e08b2e','ffc168']}};
const oP=(d,f,w=OL)=>{const p=typeof d=='string'?new Path2D(d):d;C.fillStyle=col(f);C.fill(p);C.strokeStyle='#'+INK;C.lineWidth=w;C.lineJoin=C.lineCap='round';C.stroke(p);return p};
const ln=(d,c=INK,w=4)=>P(d,null,c,w);
const oel=(x,y,w,h,f,l=OL)=>{el(x,y,w,h,f);C.strokeStyle='#'+INK;C.lineWidth=l;C.stroke()};
const rib=(pts,wf,f,n=22,o=OL)=>{ribbon(pts,u=>wf(u)+o/2,INK,n);ribbon(pts,u=>wf(u)-o/2,f,n)};
function mano(x,y,r,g,f,s=1,pt=0){at(x,y,r,s*.86,()=>{C.scale(f,1);const W0='fffdfb',sh='d9cbea',op=sat(1-g*2.4),pu=sat((g-.5)*2.2),len=[21,26,25,19.5],D=[];
 for(let i=0;i<4;i++){const a=(i-1.5)*mix(.045,.27,op)+mix(-.02,0,op),l=(pt&&i==0?24:len[i]*mix(1,.36,pu)),X=-10.8+i*7.2,Y=-9+abs(i-1.3)*1.6,c=mix(-.42,0,sat(op+pu))*(pt&&i==0?0:1);
  D.push([[X,Y+6],[X+sin(a)*l*.55,Y-l*.5],[X+sin(a+c*.6)*l,Y-cos(a+c*.6)*l]])}
 const th=pu>.5?[[-13,3],[-14,-6],[-3,-9]]:[[-11,6],[-19,mix(1,-1,op)],[mix(-19,-26,op),mix(-10,-8,op)]];
 const palma=e=>{C.beginPath();C.roundRect(-15-e,-11-e,30+2*e,24+2*e,10+e);C.fill()},w=(i,e)=>u=>(i==3?4.6:5.3)-.5*u+e,E=2.7;
 C.fillStyle='#'+INK;palma(E);D.forEach((d,i)=>ribbon(d,w(i,E),INK,9));ribbon(th,u=>5.8-.6*u+E,INK,9);
 C.fillStyle='#'+W0;palma(0);D.forEach((d,i)=>ribbon(d,w(i,0),W0,9));
 C.save();C.beginPath();C.roundRect(-15,-11,30,24,10);C.clip();el(10,14,17,13,sh);C.restore();
 for(let i=0;i<3;i++){const a=D[i],b=D[i+1],q=mix(.62,.0,op)+pu*.4;const x0=(a[0][0]+b[0][0])/2,y0=(a[0][1]+b[0][1])/2-3;ln(`M${x0} ${y0-(pu>.5?1:2)}L${mix(x0,(a[2][0]+b[2][0])/2,q)} ${mix(y0-3,(a[2][1]+b[2][1])/2,q)}`,INK,2.1)}
 ribbon(th,u=>5.8-.6*u+(pu>.5?E*.8:0),pu>.5?INK:W0,9);if(pu>.5)ribbon(th,u=>5.8-.6*u,W0,9);else ln(`M-6 -1Q-9 3 -7 8`,INK,2);
 if(op>.6)ln('M-4 5Q3 0 10 3',hex('b79fd0',.9),2)})}
function brazo(st,sx,sy,hx,hy,side,o={}){const S0=[sx,sy];const L=st.arm/2,d=min(L*2-1,max(18,hypot(hx-sx,hy-sy))),a=atan2(hy-sy,hx-sx);hx=sx+cos(a)*d;hy=sy+sin(a)*d;const h=sqrt(max(0,L*L-d*d/4)),k=b=>[sx+cos(a)*d/2-sin(a)*h*b,sy+sin(a)*d/2+cos(a)*h*b];
 let b=o.eb;if(!b){const A=k(1),B=k(-1),v=z=>z[1]*.8+z[0]*side;b=v(A)>v(B)?1:-1}const[ex,ey]=k(b),r=atan2(hy-ey,hx-ex),cx=hx-cos(r)*11,cy=hy-sin(r)*11,[c0,c1,c2]=st.c,tee=st.top=='tee';
 o={g:.4,...o};const pt=[[sx,sy],[mix(sx,ex,.7),mix(sy,ey,.7)],[mix(ex,cx,.3),mix(ey,cy,.3)],[cx,cy]];
 mano(hx,hy,o.hr??r+PI/2,o.g??.4,o.f??(side<0?-1:1),1,o.pt);
 if(tee){rib(pt,u=>10.5-1.5*u,'fffdfb');const m=[pt[0],[mix(sx,ex,.4),mix(sy,ey,.4)],[mix(sx,ex,.78),mix(sy,ey,.78)]];rib(m,u=>16+2.5*u,o.back?c2:c0,12);}
 else{rib(pt,u=>16.5-3.8*u+1.2*sin(u*PI*2),o.back?c2:c0);C.save();C.globalAlpha=.75;ribbon(pt.slice(0,4).map((z,i)=>[z[0]-3,z[1]-6]),u=>3.2-u*1.4,o.back?c0:c1);C.restore();
  at(ex,ey,atan2(cy-sy,cx-sx),1,()=>ln('M-6 -10Q-1 -2 -6 6M4 -9Q8 -1 4 7',INK,2.8));at(cx,cy,r,1,()=>{rr(-8,-15.5,15,31,6,INK);rr(-5.2,-12.7,9.4,25.4,4,o.back?c0:c1);for(let i=-2;i<3;i++)ln(`M-4 ${i*4.6}H3`,hex(c2,.8),1.8)});
  C.save();C.globalAlpha=.55;at(mix(sx,ex,.8),mix(sy,ey,.8),atan2(ey-sy,ex-sx),1,()=>ln('M-9 12Q2 9 6 3',c2,3));C.restore()}
 if(tee&&st.gl&&side<0)at(mix(ex,cx,.75),mix(ey,cy,.75),r,1,()=>{rr(-6,-13,12,26,4,INK);rr(-3.5,-10.5,7,21,3,'ff6a4d');el(0,0,6.5,6.5,INK);el(0,0,4.2,4.2,'d8fff0')});
 // el hombro nace del torso: se borra el contorno interior
 el(S0[0]-side*7,S0[1]+3,11.5,13,o.back?c2:c0);}
function pierna(st,hx,hy,fx,fy,bend,ang,back){const L=(st.leg-25)*.503,ax=fx+sin(ang)*16-cos(ang)*4,ay=fy-cos(ang)*19,d=hypot(ax-hx,ay-hy),a=atan2(ay-hy,ax-hx),h=sqrt(max(0,L*L-d*d/4)),kx=(hx+ax)/2-sin(a)*h*bend,ky=(hy+ay)/2+cos(a)*h*bend,sk=st.fem&&st.hair=='mama',c=sk?(back?'e6dcf2':'fffdfb'):st.pants[back?1:0];
 at(fx,fy,ang,1,()=>{oP('M-19 -12Q-16 -25 2 -24Q10 -23 14 -16Q38 -16 40 -4Q41 1 36 1H-18Q-24 -2 -19 -12Z',st.shoe[0],5);rr(-21,-4,62,8,4,INK);rr(-18,-2,56,4.5,2,st.shoe[1]);P('M22 -14Q38 -14 38.5 -3H20Q18 -10 22 -14Z',cmix(st.shoe[0],'b9a6cf',.35));ln('M22 -14Q18 -9 20 -3',INK,2.2);ln('M4 -21L13 -14M9 -22L17 -15M-15 -8Q-6 -13 2 -5',st.shoe[1],3);ln('M4 -14L12 -21',hex(INK,.55),1.8)});
 const pt=[[hx,hy],[mix(hx,kx,.75),mix(hy,ky,.75)],[mix(kx,ax,.25),mix(ky,ay,.25)],sk?[ax,ay]:[ax+sin(-ang)*-9,ay-cos(ang)*9]];rib(pt,u=>sk?12-2*u:19-2.5*u,c);if(!sk){C.save();C.globalAlpha=.3;ribbon(pt.map(z=>[z[0]-6,z[1]]),u=>3-u,'9fb0ff');C.restore();at(kx,ky,atan2(ay-hy,ax-hx),1,()=>ln('M-3 -9Q4 -5 2 3M7 -8Q11 -4 9 1',hex(INK,.8),2.2));if(!back)ln(`M${mix(hx,kx,.2)+11} ${mix(hy,ky,.2)}L${mix(kx,ax,.55)+9} ${mix(ky,ay,.55)}`,hex('ffd9a0',.55),1.8);at(ax,ay,ang,1,()=>{rr(-20,-6,40,15,5,INK);rr(-16.5,-2.6,33,8,2.5,cmix(st.pants[back?1:0],'ffffff',back?.08:.22));for(let i=-3;i<4;i++)ln(`M${i*4.6-1} 1.4h2`,hex('ffd9a0',.7),1.3)})}}
function cara(st,p){const t=p.turn||0,[lx,ly]=p.look||[0,0],sh=p.shut||0,wd=p.wide||0,R=st.r;
 for(const i of[-1,1]){const v=i*t;if(st.hair=='mama'||st.hair=='afro'||v>.55)continue;const q=i*(R-1)-t*10*(v<0?1:.4);oel(q,10,11,15,'fbf3fb',4.4);ln(`M${q+i*3} 3q${-i*7} 5 ${-i*1} 13`,'c79fc4',2.8)}
 el(0,0,R,R,rg(R*.22,-R*.3,R*1.42,'ffffff','ffffff','fbf4fb','dccbea'));C.save();C.beginPath();C.arc(0,0,R,0,TAU);C.clip();const cs=new Path2D();cs.rect(-R-9,-R-9,R*2+18,R*2+18);cs.arc(R*.17,-R*.15,R*1.06,0,TAU);C.fillStyle=hex('b9a3dc',.42);C.fill(cs,'evenodd');el(R*.42,-R*.12,R*.3,R*.42,rg(R*.42,-R*.12,R*.42,hex('ffffff',.9),hex('ffffff',0)));C.restore();C.beginPath();C.arc(0,0,R,0,TAU);C.strokeStyle='#'+INK;C.lineWidth=OL;C.stroke();
 C.save();C.translate(t*30,6+(p.nod||0)*9);C.scale(1-.16*abs(t),1);
 for(const i of[-1,1]){const x=i*27;for(let j=0;j<3;j++)ln(`M${i*47-8+j*7} 33l-4 9`,'ff8fa8',3);
  at(x,2,0,1,()=>{const hh=mix(20,24,wd)*(1-sh);
   if(hh<5){ln(p.happy?'M-14 4Q0 -13 14 4':'M-14 -1Q0 11 14 -1',INK,6)}
   else if(wd>.35){oel(0,0,18+wd*2,hh+1,'ffffff',5);const X=lx*8,Y=ly*8;el(X,Y,10.5-3*wd,13-3*wd,INK);el(X-3,Y-5,3.6,4,'fff')}
   else{const X=lx*7,Y=ly*7;el(X,Y,12.5,hh,lg(0,-hh,0,hh,'1d0f45',INK,'7a4bc9'));el(X-3.5,Y-hh*.38,4.8,5.6*(1-sh*.5),'fff');el(X+4,Y+hh*.4,2.6,2.6,'e2c8ff');ln(`M${X-13} ${Y-hh*.45}Q${X} ${Y-hh*1.3} ${X+13} ${Y-hh*.45}`,INK,4);if(st.fem)ln(`M${X+i*9} ${Y-hh*.62}l${i*9} -6M${X+i*12} ${Y-hh*.3}l${i*8} -3`,INK,4);if(p.lid){ln(`M${X-17} ${Y-hh+2}H${X+17}`,INK,6)}}
   if(p.tear){const q=(T*1.3+i*.3+1)%1;el(0,hh+1,13,6,'bfeaff');at(i*5,hh+12+q*22,0,1,()=>oP('M0 -11Q9 2 0 8Q-9 2 0 -11Z','7fd8ff',3))}});
  const b=p.brow||0,by=-34-9*wd-b*2+(p.bl?p.bl*i*7:0);ln(`M${x-14} ${by+2-i*b*5}Q${x} ${by-6} ${x+14} ${by+2+i*b*5}`,st.old?'8f86a3':INK,st.fem?5.5:7);
  if(st.gl){C.strokeStyle='#'+INK;C.lineWidth=11;C.beginPath();C.ellipse(x,2,25,26,0,0,TAU);C.stroke();C.strokeStyle='#ffc93c';C.lineWidth=5;C.stroke();ln(`M${x-15} -10l9 -7`,'ffffff',4)}}
 if(st.gl){ln('M-4 0Q0 -4 4 0',INK,10);ln('M-4 0Q0 -4 4 0','ffc93c',4.5)}
 if(st.old)oP('M-30 41Q-16 24 0 35Q16 24 30 41Q12 50 0 42Q-12 50 -30 41Z','f1ecf6',4.5);
 else{const m=p.mouth||'smile';if(m=='smile')ln('M-12 38Q0 51 12 38',INK,6);if(m=='flat')ln('M-9 43H9',INK,6);if(m=='sad')ln('M-12 48Q0 36 12 48',INK,6);
  if(m=='big'){oP('M-19 34Q0 40 19 34Q17 60 0 60Q-17 60 -19 34Z','8c1f4d',5);el(0,54,9,5,'ff7d93')}if(m=='o'){oel(0,46,8+3*wd,9+5*wd,'8c1f4d',5);el(0,50+2*wd,5,4,'ff7d93')}
  if(m=='cry'){oP('M-20 58Q-20 34 0 34Q20 34 20 58Q0 48 -20 58Z','8c1f4d',5);el(0,49,8,4,'ff7d93')}}
 C.restore()}
function pelo(st,p,fr){const[c0,c1]=st.hc,t=p.turn||0,R=st.r,w=(i,a=3)=>sin(T*3.3+i*1.4)*a-(p.vx||0)*a*4,k=st.hair;
 if(k=='tu'&&fr){const q=w(1,3);oP(`M-58 -62C-66 -92 -44 -106 -34 -112Q-30 -100 -22 -98Q${-16+q} -128 ${8+q*1.5} -138Q4 -114 16 -104Q${30+q} -122 ${50+q*1.4} -122Q42 -104 54 -92C70 -84 74 -66 68 -50C56 -66 44 -62 40 -48C28 -66 8 -66 4 -50C-8 -66 -28 -66 -34 -46C-42 -58 -50 -60 -58 -62Z`,lg(0,-130,0,-50,c1,c0));ln('M-36 -96Q-32 -78 -26 -66M-20 -96Q-12 -84 -10 -70M8 -124Q0 -98 12 -72M18 -102Q22 -88 26 -74M46 -112Q36 -92 46 -70M54 -90Q56 -78 60 -68',INK,2.4);C.save();C.globalAlpha=.85;ln(`M-46 -80Q-20 -96 14 -94T58 -78`,'c98757',5);C.restore();ln('M-6 -118Q-8 -104 -4 -96M36 -110Q30 -100 32 -92','e0a472',3)}
 if(k=='afro'){if(!fr){const b=new Path2D();for(let i=0;i<12;i++){const a=PI*.98+i/11*PI*1.04;b.moveTo(cos(a)*78-t*8+31,sin(a)*68-20);b.ellipse(cos(a)*78-t*8,sin(a)*68-20,31,31,0,0,TAU)}C.strokeStyle='#'+INK;C.lineWidth=OL*2;C.stroke(b);C.fillStyle='#'+c0;C.fill(b)}
  else{const b=new Path2D();for(let i=0;i<8;i++){const u=i/7,x=mix(-62,62,u)+t*6,y=-54-20*sin(u*PI)-(i%2)*5;b.moveTo(x+18,y);b.ellipse(x,y,18,16,0,0,TAU)}C.save();C.beginPath();C.rect(-140,-62,280,140);C.clip();C.strokeStyle='#'+INK;C.lineWidth=OL*1.6;C.stroke(b);C.restore();C.fillStyle='#'+c0;C.fill(b);el(t*5,-78,58,24,c0);for(let i=0;i<13;i++){const x=-74+i*12.5,y=-72-34*sin((i+.5)/13*PI)+(i%3)*15;ln(`M${x-6} ${y}q6 -10 12 0`,c1,4)}}}
 if(k=='mama'){if(!fr){const q=w(2,5);oP(`M-86 -10C-96 40 ${-98+q} 80 ${-88+q*1.6} 132Q${-66+q} 146 ${-44+q} 128L-10 60L40 128Q${62+q} 148 ${84+q*1.6} 130C${98+q} 80 98 40 86 -10Q60 -90 0 -90T-86 -10Z`,lg(0,-60,0,130,c0,'5f2432'));ln(`M-74 40Q${-82+q} 80 ${-70+q} 118M72 40Q${80+q} 80 ${68+q} 118`,c1,5)}
  else{oP(`M-88 22C-104 -72 -56 -104 0 -103C58 -104 104 -72 88 22C80 -10 62 -34 26 -52C-2 -26 -62 -24 -88 22Z`,lg(0,-104,0,10,c1,c0));ln('M22 -58C-6 -44 -46 -38 -66 -10M-10 -92C-44 -86 -66 -62 -74 -34M38 -84Q66 -64 74 -30',INK,3);ln('M-24 -88Q-52 -74 -62 -52',  'ffb08a',6);
   at(64,-52,0,1,()=>{for(let i=0;i<5;i++)oel(cos(i*TAU/5)*12,sin(i*TAU/5)*12,8.5,8.5,'ffffff',4);for(let i=0;i<5;i++)el(cos(i*TAU/5)*11,sin(i*TAU/5)*11,8,8,'ffffff');el(0,0,6.5,6.5,'ffb92e')})}}
 if(k=='mono'){if(!fr){oel(-14*t,-104,36,32,c0);ln(`M${-14*t-20} -108Q${-14*t} -126 ${-14*t+18} -110`,c1,5)}else{oP('M-82 2C-92 -78 -46 -92 0 -91C46 -92 92 -78 82 2C72 -28 44 -52 0 -52C-44 -52 -72 -28 -82 2Z',lg(0,-90,0,0,c1,c0));ln('M-52 -52Q-24 -78 6 -78',c1,6)}}
 if(k=='gorra'&&fr){oP('M-80 -30C-84 -108 84 -108 80 -30Q0 -56 -80 -30Z','a98a5c');oP(`M${t*30-64} -32Q${t*50} -66 ${t*56+72} -34Q${t*50} -18 ${t*30-64} -32Z`,'7f6340',5);ln('M-46 -64Q-6 -90 40 -70','d6b988',5)}}
function mochila(x,y,r=0){at(x,y,r,1,()=>{ln('M-12 -54Q0 -76 14 -54',INK,14);ln('M-12 -54Q0 -76 14 -54','d9541e',6);oP('M-42 -40C-46 -70 42 -70 42 -40L46 40Q44 54 0 54Q-46 54 -46 40Z',lg(-40,-50,46,50,'ffab52','ff7a2e','d9541e'));oP('M-32 4Q0 -4 32 4V38Q0 46 -32 38Z','ff9440',4.5);ln('M-26 18H26',INK,3.4);el(12,22,4,6,'ffe07a');ln('M-36 -10Q0 -22 36 -10',INK,2.6);ln('M-26 27H26M-28 -4H28',hex('ffe0b0',.8),1.6);at(-14,34,-.15,1,()=>star5(0,0,8,'ffe07a'));ln('M-30 -34Q-24 -50 -8 -52','ffd9a0',5)})}
function star5(x,y,r,c){const p=new Path2D();for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,q=i%2?r*.45:r;p[i?'lineTo':'moveTo'](x+cos(a)*q,y+sin(a)*q)}p.closePath();P(p,c)}
function persona(n,p){const st=ST[n];at(p.x,p.y,p.rot||0,p.k||1,()=>{C.scale(p.flip?-1:1,1);
 const l=p.lean||0,b=p.bob||0,t=p.turn||0,hp=[p.hx||0,-st.leg+b],nk=[hp[0]+sin(l)*st.torso,hp[1]-cos(l)*st.torso-(p.br||0)],R=st.r,hd=[nk[0]+sin(l)*40+t*8,nk[1]-R+12],f=p.feet||[[-22,0],[22,0]],fa=p.fa||[0,0],kb=p.kb||[-1,-1],W2=st.W,A=p.hands||[[-W2-13,-st.leg+9],[W2+13,-st.leg+9]],o=p.ho||[{},{}],sh=[[nk[0]-W2+12+t*8,nk[1]+28],[nk[0]+W2-12-t*6,nk[1]+29]],[c0,c1,c2]=st.c,x=nk[0],y=nk[1],X=hp[0],Y=hp[1]+4,sw=sin(T*4)*3-(p.vx||0)*12;
 if(p.pack)mochila(x-t*50,y+48+(p.packb||0),l);
 const H=fr=>at(hd[0],hd[1],l*.35+(p.tilt||0),1,()=>{fr?(cara(st,p),pelo(st,p,1)):pelo(st,p,0)});H(0);
 if(t>.15)brazo(st,...sh[1],...A[1],1,{back:1,...o[1]});
 pierna(st,X-19,Y+2,...f[0],kb[0],fa[0],1);pierna(st,X+19,Y+2,...f[1],kb[1],fa[1],0);
 if(n=='mama'){oP(`M${X-40} ${Y-14}C${X-58} ${Y+24} ${X-74+sw} ${Y+54} ${X-80+sw} ${Y+84}Q${X+sw} ${Y+104} ${X+80+sw} ${Y+84}C${X+74} ${Y+54} ${X+58} ${Y+24} ${X+40} ${Y-14}Z`,lg(X-80,0,X+80,0,'ea6a8a','c2486b','8a2a50'));ln(`M${X-73+sw} ${Y+72}Q${X+sw} ${Y+91} ${X+73+sw} ${Y+72}`,'ffd3a8',4);for(let i=0;i<9;i++){const u=i/8*2-1;el(X+u*62+sw*.8,Y+62+10*(1-u*u),3,3,'ffe9d6')}el(X-4,Y+2,56,16,hex('4a1030',.3));ln(`M${X-20} ${Y+20}Q${X-28+sw} ${Y+60} ${X-32+sw} ${Y+90}M${X+20} ${Y+20}Q${X+28+sw} ${Y+60} ${X+32+sw} ${Y+90}`,INK,3)}
 const d=new Path2D(`M${x-26} ${y+4}C${x-W2-8} ${y+12} ${X-W2-3} ${mix(y,Y,.5)} ${X-W2-4} ${Y+4}Q${X} ${Y+17} ${X+W2+4} ${Y+4}C${X+W2+3} ${mix(y,Y,.5)} ${x+W2+8} ${y+12} ${x+26} ${y+4}Z`);
 oP(d,lg(x-W2,y,x+W2,Y,c1,c0,c0,c2));C.save();C.clip(d);
 if(st.top=='cardi'){const q=x+t*16,Q=X+t*16;P(`M${q-15} ${y-4}L${Q-17} ${Y+24}H${Q+17}L${q+15} ${y-4}Z`,'fffaf4');ln(`M${q-15} ${y}L${Q-17} ${Y+22}M${q+15} ${y}L${Q+17} ${Y+22}`,INK,4)}
 if(n=='amigo')for(let i=0;i<2;i++){const v=mix(y,Y,.48+i*.27);ln(`M${X-70} ${v}Q${X} ${v+12} ${X+70} ${v}`,i?'ffd84a':'d9c6ff',11)}
 if(st.top=='hood'){ln(`M${X-70} ${Y-3}Q${X} ${Y+10} ${X+70} ${Y-3}`,INK,3);const q=X+t*18;oP(`M${q-22} ${Y-36}H${q+22}L${q+31} ${Y-6}H${q-31}Z`,c0,3.4)}
 if(n=='tu'){for(const i of[-1,1])ln(`M${X+t*18+i*22} ${Y-34}L${X+t*18+i*30} ${Y-12}`,hex('d8fff6',.75),1.7);for(let i=0;i<22;i++)ln(`M${X-55+i*5.2} ${Y+1+4*sin(i/21*PI)}v9`,hex(c2,.9),1.8);at(x+t*20-25,y+50,-.1,.9,()=>{P('M3 -11L-7 2H-1L-4 11L8 -3H1Z','ffd84a',INK,2.2);P('M3 -11L-7 2H-1L-4 11L8 -3H1Z','ffd84a')});ln(`M${X-30} ${mix(y,Y,.62)}q12 7 26 4M${X+36} ${mix(y,Y,.5)}q-9 9 -20 9`,hex(c2,.9),2.6)}
 if(st.top=='cardi'){const q=t*16;for(let i=0;i<4;i++){const v=.26+i*.2,bx=mix(x,X,v)+q-17-v*3,by=mix(y,Y,v);oel(bx-3,by,3.6,3.6,'fff3cf',1.8)}for(let i=0;i<20;i++)ln(`M${X-55+i*5.6} ${Y-1+3*sin(i/19*PI)}v12`,hex(c2,.8),1.7);ln(`M${X-60} ${Y-5}Q${X} ${Y+8} ${X+60} ${Y-5}`,hex(c2,.9),2);const k=X+t*10+33;P(`M${k-11} ${Y-34}h22v17q-11 7 -22 0Z`,hex(c1,.55),c2,2.4);if(n=='mama'){ln(`M${x+q-11} ${y+16}Q${x+q} ${y+44} ${x+q+11} ${y+16}`,'e0a030',2);at(x+q,y+37,0,1,()=>P('M0 6C-9 -1 -5 -8 0 -3C5 -8 9 -1 0 6Z','ff5a78',INK,1.6));for(let i=0;i<2;i++)el(x+q,y+56+i*16,2.2,2.2,'d8c4d8')}}
 if(n=='amigo'){const k=X+t*16+24;P(`M${k-10} ${y+30}h20v14l-10 6l-10 -6Z`,hex(c1,.7),INK,2);ln(`M${X-60} ${Y+4}Q${X} ${Y+15} ${X+60} ${Y+4}`,hex(c1,.9),2)}
 // sombra que la cabeza proyecta sobre la ropa y lado en sombra
 el(hd[0]-6,hd[1]+13,R*.93,R,hex(INK,.3));P(`M${x+W2+20} ${y}L${x+W2-6} ${y+20}Q${X+W2-20} ${mix(y,Y,.6)} ${X+W2-12} ${Y+30}H${X+W2+30}Z`,hex(c2,.55));
 ln(`M${x-W2+4} ${mix(y,Y,.45)}Q${X-W2+16} ${mix(y,Y,.7)} ${X-W2+6} ${Y-6}`,INK,2.8);C.restore();
 if(p.pack)for(const i of t<.6?[-1,1]:[-1]){const q=x+i*24+t*8;ln(`M${q} ${y+8}Q${q+i*9} ${y+34} ${q+i*6} ${y+68}`,INK,17);ln(`M${q} ${y+8}Q${q+i*9} ${y+34} ${q+i*6} ${y+68}`,'ff8f3f',9)}
 if(st.top=='hood'){oP(`M${x-48} ${y+4}Q${x-44} ${y-22} ${x} ${y-22}Q${x+44} ${y-22} ${x+48} ${y+4}Q${x+30} ${y+24} ${x+t*10} ${y+29}Q${x-30} ${y+24} ${x-48} ${y+4}Z`,lg(0,y-10,0,y+28,c2,c0));ln(`M${x-36} ${y+2}Q${x-10} ${y+17} ${x+t*8-5} ${y+20}M${x+36} ${y+2}Q${x+22} ${y+14} ${x+13+t*8} ${y+17}`,INK,2.4);for(const i of[-1,1]){const q=x+i*13+t*12,z=q+i*2+sw*.5;ln(`M${q} ${y+22}Q${q+i*4} ${y+38} ${z} ${y+52}`,INK,8);ln(`M${q} ${y+22}Q${q+i*4} ${y+38} ${z} ${y+52}`,'ffe07a',3.6);oel(q,y+21,3.6,3.6,'fff3cf',1.8);ln(`M${z} ${y+48}v6`,'fffaf0',3.8)}}
 else ln(`M${x-24} ${y+6}Q${x+t*6} ${y+20} ${x+24} ${y+6}`,INK,4);
 H(1);brazo(st,...sh[0],...A[0],-1,{...(t>.5?{f:1}:{}),...o[0]});if(t<=.15)brazo(st,...sh[1],...A[1],1,{...o[1]});if(p.prop)p.prop(A)})}
function paso(ph,len,leg,run){const F=q=>{q=((q%1)+1)%1;const s=run?.38:.58;if(q<s){const u=q/s;return[mix(len,-len,u),0,run?mix(-.15,.5,u):mix(-.25,.35,u)]}const u=(q-s)/(1-s);return[mix(-len,len,sm(u)),-sin(u*PI)*(run?48:16)*(1+(run?.3*(1-u):0)),mix(run?1.1:.5,-.25,u)]},a=F(ph),b=F(ph+.5),c=cos(ph*TAU);
 return{feet:[[a[0]-6,a[1]],[b[0]+6,b[1]]],fa:[a[2],b[2]],bob:run?-abs(sin(ph*TAU+.6))*16+6:-abs(c)*5+3,hands:run?[[-22-c*50,-leg-30-c*24],[24+c*50,-leg-30+c*24]]:[[-30-c*30,-leg+4],[32+c*30,-leg+4]],...(run?{ho:[{g:.9},{g:.9}]}:{})}}
// PERRO de tres cuartos, mira a la derecha
function perro(x,y,k,o={}){at(x,y,o.rot||0,k,()=>{const b='f0a04b',d='c9702a',l='fff1dc',w=sin(T*22)*.5,up=o.up||0,br=sin(T*9)*3;
 at(-84,-92,-.5+w,1,()=>{rib([[0,0],[-30,-22],[-42,-58],[-22,-84]],u=>13+8*sin(u*PI),b);el(-24,-82,8,9,l)});
 for(const[X,c]of[[-62,d],[44,d]])rib([[X,-60],[X-(X<0?10:-3),-34],[X+2,-9]],u=>18-6*u,c);
 oP('M-98 -76C-104 -128 -40 -128 16 -128C64 -132 92 -108 84 -70C78 -40 36 -34 -10 -36C-54 -34 -94 -38 -98 -76Z',lg(0,-130,0,-36,'ffc27a',b,d));P('M-40 -40Q0 -56 60 -46Q30 -38 -10 -40Z',l);ln('M-64 -104q-8 8 -3 18M-36 -110q-8 8 -3 18M-2 -108q-8 8 -3 18',d,5);
 for(const[X,i]of[[-42,0],[66,1]]){const u=up*i,q=[[X,-64],[X+6+u*26,-36-u*26],[X+2+u*48,-9-u*62]];rib(q,u=>19-6*u,b);oel(X+7+u*48,-7-u*64,18,10,l,5)}
 rib([[48,-108],[76,-92],[98,-104]],u=>11,'f2435a');oel(88,-80,11,11,'ffd24a',4.5);
 at(88,-152+br*.4,o.tilt||-.08,1,()=>{oel(0,0,60,54,rg(-8,-22,96,'ffc27a',b,'dd8636'));P('M8 -52Q34 -50 52 -26Q40 6 14 0Q2 -26 8 -52Z',l);oel(32,20,36,25,l,5);P('M10 4Q40 -8 58 8V20H8Z',l);
  rib([[-30,-36],[-62,-14+br],[-60,26+br*2]],u=>13+9*sin(u*PI),d);oel(58,8,14,10.5,INK,2);el(54,4,4.5,3,'fff');
  if(o.tongue!==0){oP(`M36 36Q34 ${62+br*2} 46 ${62+br*2}Q58 ${60+br*2} 54 34Z`,'ff7d93',4.5);ln(`M45 40V${52+br*2}`,'d64a6a',3)}ln('M56 20Q52 36 32 34M56 20Q62 32 70 27',INK,5);
  for(const X of[-6,32])if(o.shut)ln(`M${X-11} -12Q${X} -25 ${X+11} -12`,INK,6);else{el(X,-14,10,14,lg(0,-28,0,0,'1d0f45',INK));el(X-2.5,-19,4,4.8,'fff');el(X+3,-8,2,2,'e2c8ff')}ln('M-16 -36Q-6 -42 4 -37M24 -37Q32 -42 40 -36',INK,5)})})}
// CIFRA flotante: holograma con relieve y etiqueta DÍAS
function cifra(txt,x,y,s,c,o={}){const a=o.a??1;if(a<=0)return;const cs={v:['eafff0','5dffa0','0d9a62'],a:['fffbe6','ffd24a','c27a08'],r:['ffe9e4','ff4a3c','a3081c']}[c],bob=sin(T*3+x)*5*(o.bob??1);
 C.save();C.globalAlpha=a;C.translate(x,y+bob);C.scale(s,s);C.rotate(o.rot||0);glow(0,-30,o.g||190,cs[1],.5*(o.gl??1));
 C.font='700 120px Fredoka';C.textAlign='center';C.lineJoin='round';for(let i=7;i>0;i--){C.fillStyle='#'+cs[2];C.fillText(txt,i*.6,i*1.5)}
 C.strokeStyle=hex('2a1030',.55);C.lineWidth=0;C.fillStyle=lg(0,-90,0,4,cs[0],cs[1],cs[1]);C.fillText(txt,0,0);C.strokeStyle='#fff';C.lineWidth=2.5;C.globalAlpha=a*.75;C.strokeText(txt,0,0);C.globalAlpha=a;
 if(o.lab!==0){C.font='600 38px Fredoka';C.lineWidth=9;C.strokeStyle='#'+cs[2];const L=txt=='1'?'DÍA':'DÍAS';C.strokeText(L,0,46);C.fillStyle='#fff';C.fillText(L,0,46)}C.restore()}
const sombra=(x,y,w,h=w*.17,a=.42)=>{C.save();C.translate(x,y);C.scale(1,h/w);el(0,0,w,w,rg(0,0,w,hex('1a1238',a),hex('1a1238',a*.75),hex('1a1238',0)));C.restore()};

const capas={};
function enCapa(id,fn,k,w=640,h=1000){const c=capas[id]||(capas[id]=Object.assign(document.createElement('canvas'),{width:w,height:h}).getContext('2d'));c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h);const pv=C;C=c;C.translate(w/2,h-40);C.scale(k,k);fn();C=pv;return c.canvas}
const parpadeo=(t,s=0)=>{let v=0;for(const b of[.9,2.7,3.0,5.1,7.2])v=max(v,exp(-(((t-b-s)/.055)**2)));return v};
