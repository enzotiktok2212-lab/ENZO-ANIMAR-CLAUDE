// Reparto. Pies en (0,0). Medidas y colores en ST; la actuación entra por `p`.
const ST={
 tu:{leg:104,torso:112,arm:138,hs:1,sk:['e0a077','c98359','a2603d'],top:'jacket',c:['2f8f86','1d6b69','55c4b3'],sl:['fff0d2','e3cba2','ffffff'],pants:['3d4f8c','2a3668'],shoe:['f4f1ea','d9574a'],hair:'tu',hc:['3a2118','53301f','8d5836'],iris:'8a5a2c'},
 amigo:{leg:106,torso:112,arm:138,hs:1,sk:['8f5a3c','75442b','54301f'],top:'tee',c:['8a5bd6','6a3fb0','b792f5'],sl:['8a5bd6','6a3fb0','b792f5'],pants:['c9a66b','a07f4a'],shoe:['3a3f55','f0b429'],hair:'afro',hc:['1d1418','2d2025','5b454b'],iris:'5a3a22',gl:1},
 mama:{leg:172,torso:138,arm:178,hs:.9,sk:['dfa07a','c8845c','a16040'],top:'cardi',c:['f0b13c','cf8a22','ffd67a'],sl:['f0b13c','cf8a22','ffd67a'],pants:['a8475a','7f3145'],shoe:['7a4a35','5a3323'],hair:'mama',hc:['4a241b','683425','a8613c'],iris:'7a4a26',fem:1},
 senor:{leg:158,torso:142,arm:178,hs:.88,sk:['eab491','d1936d','aa6c49'],top:'jacket',c:['7a6a58','584b3e','a3917a'],sl:['7a6a58','584b3e','a3917a'],pants:['454a58','30343f'],shoe:['4a3428','2f2119'],hair:'gorra',hc:['cfc8c0','e8e2da','ffffff'],iris:'4a6a7a',old:1},
 mujer:{leg:166,torso:134,arm:172,hs:.88,sk:['b97a52','9d6040','74422a'],top:'tee',c:['e5637a','bf4460','ff9caa'],sl:['e5637a','bf4460','ff9caa'],pants:['2f5d7c','214459'],shoe:['f0e6d8','b98b5a'],hair:'mono',hc:['221620','33222f','6a4b62'],iris:'4a2c1c',fem:1},
 joven:{leg:168,torso:136,arm:176,hs:.88,sk:['f0c3a0','dba27c','b67a56'],top:'jacket',c:['4a74c9','34549a','86a9ef'],sl:['4a74c9','34549a','86a9ef'],pants:['4b4644','333030'],shoe:['f0f0f0','4a74c9'],hair:'tu',hc:['b5722c','d08d40','f0bd72'],iris:'3f7a6a'}};
function mano(x,y,r,g,f,s,sk,pt=0){at(x,y,r,s,()=>{for(let i=3;i>=0;i--){const a=(i-1.5)*.2*(1-g*.6),l=mix(25,12,g)-(i==3?4:0)-(i==0?2:0),X=-10+i*6.6;ribbon([[X,-6],[X+sin(a)*l*.55,-9-l*.55],[X+sin(a)*l+g*3,-9-l]],u=>4.8-u,i%2?sk[0]:sk[1],8)}
 el(0,-3,15,14,sk[0]);ribbon([[-11*f,2],[-19*f,-6],[mix(-21,-7,g)*f,mix(-19,-13,g)]],u=>5.7-u*1.4,sk[0],8);P('M-7 -8Q0 -4 7 -8',null,hex(sk[2],.6),1.8)})}
function brazo(st,sx,sy,hx,hy,bend,o={}){const L=st.arm/2,d=min(L*2-2,hypot(hx-sx,hy-sy)),a=atan2(hy-sy,hx-sx);hx=sx+cos(a)*d;hy=sy+sin(a)*d;
 const h=sqrt(max(0,L*L-d*d/4)),ex=sx+cos(a)*d/2-sin(a)*h*bend,ey=sy+sin(a)*d/2+cos(a)*h*bend,ux=hx-ex,uy=hy-ey,l=hypot(ux,uy)||1,r=atan2(uy,ux),c=st.sl,tee=st.top=='tee',sk=st.sk;
 const cx=hx-ux/l*15,cy=hy-uy/l*15,k=L/69,ln=[[sx,sy],[mix(sx,ex,.62),mix(sy,ey,.62)],[mix(ex,cx,.22),mix(ey,cy,.22)],[cx,cy]];
 mano(hx,hy,o.hr??r+PI/2,o.grip??0,o.f||1,1.04,sk);
 if(tee){ribbon(ln,u=>(19-8*u+2.5*sin(u*PI*2.1))*mix(1,k,.4),o.back?sk[1]:sk[0]);
  ribbon([ln[0],[mix(sx,ex,.35),mix(sy,ey,.35)],[mix(sx,ex,.66),mix(sy,ey,.66)]],u=>25+1*u,o.back?c[1]:c[0],12);P(`M${mix(sx,ex,.66)+sin(a)*0} ${mix(sy,ey,.66)}`,null);}
 else{ribbon(ln,u=>(26-8*u+3*sin(u*PI*2.1))*mix(1,k,.3),o.back?c[1]:c[0]);C.save();C.globalAlpha=.45;ribbon([[sx+3,sy-8],[mix(sx,ex,.62)+2,mix(sy,ey,.62)-8],[mix(ex,cx,.25)+1,mix(ey,cy,.25)-7],[cx,cy-5]],u=>4.5-u*2,c[2]);C.restore();
  at(ex,ey,atan2(cy-sy,cx-sx),1,()=>P('M-9 -11Q-2 0 -9 11M3 -12Q9 0 3 10',null,hex(st.sl[1],.9),2.6));
  at(cx,cy,r,1,()=>{rr(-8,-18,15,36,7,st==ST.tu?'1d6b69':c[1]);if(st==ST.tu){P('M-1 -17V17',null,'ffcf5e',3)}})}}
function pierna(st,hx,hy,fx,fy,bend,ang,back){const L=st.leg*.56,d=min(L*2-1,hypot(fx-hx,fy-hy)),a=atan2(fy-hy,fx-hx),h=sqrt(max(0,L*L-d*d/4)),kx=(hx+fx)/2-sin(a)*h*bend,ky=(hy+fy)/2+cos(a)*h*bend,sk=st.sk,c=st.pants[back?1:0];
 const ax=fx-sin(ang)*-16,ay=fy-cos(ang)*18,pt=[[hx,hy],[mix(hx,kx,.75),mix(hy,ky,.75)],[mix(kx,ax,.25),mix(ky,ay,.25)],[ax,ay]];
 ribbon(pt,u=>st.fem&&st==ST.mama?15-5*u:26-8*u,st==ST.mama?(back?sk[1]:sk[0]):c);if(st!=ST.mama){C.save();C.globalAlpha=.25;ribbon(pt.map(z=>[z[0]-6,z[1]]),u=>4-u*2,'ffffff');C.restore();at(ax,ay,ang,1,()=>rr(-21,-10,42,13,5,back?st.pants[1]:st.pants[0]))}
 at(fx,fy,ang,1,()=>{const s=st.shoe;P('M-20 -20Q0 -30 17 -20Q24 -12 42 -9Q50 -5 47 2H-21Q-27 -8 -20 -20Z',lg(0,-26,0,3,s[0],cmix(s[0],'554455',.35)));rr(-24,-2,73,9,4,s[1]);P('M10 -18L18 -10M17 -14L25 -7',null,hex(s[1],.9),3)})}
function cara(st,p){const t=p.turn||0,[lx,ly]=p.look||[0,0],sh=p.shut||0,wd=p.wide||0,sk=st.sk,f=st.fem?.95:1;
 P(`M-76 -12C-80 -78 80 -78 76 -12C76 34 ${42*f+t*8} 74 ${t*14} 76C${-42*f+t*8} 74 -76 34 -76 -12Z`,rg(18+t*20,-10,120,sk[0],sk[0],sk[1],sk[1]));
 if(t<.75){el(74+t*8,8,12,17,sk[0]);el(73+t*8,9,6,10,sk[1])}if(t>-.75){el(-74+t*16,8,13,18,sk[1]);el(-73+t*16,9,7,10,sk[2])}
 C.save();C.translate(t*25,4+(p.nod||0)*8);C.scale(1-.14*abs(t),1);
 for(const i of[-1,1]){const x=i*32,s=t*i>0?.93:1;el(i*49,31,17,11,hex('ff5d4a',st.old?.2:.3));at(x,3,0,s,()=>{const hh=((st.old?17:22)+5*wd)*(1-sh);
  if(hh<5)P(p.happy?'M-17 4Q0 -13 17 4':'M-17 -1Q0 12 17 -1',null,'2a1620',5.5);
  else{C.save();C.beginPath();C.ellipse(0,0,17+2*wd,hh,0,0,TAU);C.fillStyle='#fffaf2';C.fill();C.clip();const X=lx*7,Y=ly*8;el(X,Y,14.5-2*wd,16.5-2*wd,rg(X,Y+7,18,cmix(st.iris,'ffffff',.3),st.iris,'24101a'));el(X,Y,7.5,9,'160a12');el(X-5,Y-7,5,5.6,'ffffff');el(X+5,Y+7,2.6,2.6,hex('ffffff',.85));
   if(p.numr){C.globalAlpha=.9;C.font='700 17px Fredoka';C.textAlign='center';C.fillStyle='#ff6a5a';C.fillText(p.numr,X,Y+6);C.globalAlpha=1}
   C.fillStyle=hex('2a1226',.18);C.fillRect(-25,-hh,50,8);if(p.tear){el(0,hh+2,20,7,hex('bfe6ff',.9))}C.restore();
   P(`M${-19-2*wd} ${-hh*.35}Q0 ${-hh*1.32} ${19+2*wd} ${-hh*.35}`,null,'2a1620',st.fem?6.5:5);if(st.fem)P(`M${i*18} ${-hh*.4}l${i*9} -7M${i*14} ${-hh*.72}l${i*7} -8`,null,'2a1620',3.8)}
  if(p.tear){const q=((T*1.1+i*.3)%1+1)%1;P(`M${i*4} 24Q${i*9} ${38+q*8} ${i*7} ${50+q*14}`,null,hex('c8ecff',.85),5);el(i*7,52+q*14,5,7,'dff4ff')}});
  const b=p.brow||0,by=-33-9*wd-b*3;P(`M${x-16} ${by+3-i*b*4}Q${x} ${by-8} ${x+16} ${by+3+i*b*4}`,null,st.old?'e8e2da':st.hc[0],st.fem?5:7);
  if(st.gl){C.strokeStyle='#ffd35a';C.lineWidth=5;C.beginPath();C.roundRect(x-26,-23,52,50,20);C.stroke();P(`M${x-14} -12l10 -6`,null,hex('ffffff',.7),4)}}
 if(st.gl)P('M-7 0Q0 -5 7 0',null,'ffd35a',5);
 P(`M${-5+t*8} 26Q${2+t*10} 33 ${8+t*6} 25`,null,hex(sk[2],.9),4);el(1+t*8,18,5,3,hex('ffffff',.28));
 if(st.old){P('M-28 40Q-14 26 0 35Q14 26 28 40Q12 48 0 42Q-12 48 -28 40Z','efe9e2')}
 else{const m=p.mouth||'smile';if(m=='smile')P('M-17 42Q0 58 17 42',null,'7b2a36',5);
 if(m=='big'){P('M-24 38Q0 45 24 38Q20 66 0 66Q-20 66 -24 38Z','6b1a30');P('M-20 41Q0 47 20 41L17 48Q0 53 -17 48Z','fffaf0');el(0,62,10,5,'ef6a72')}
 if(m=='o'){el(0,49,8+3*wd,9+5*wd,'5d162b');el(0,54+2*wd,5,4,'dd5f6b')}if(m=='sad')P('M-14 53Q0 41 14 53',null,'7b2a36',5);if(m=='flat')P('M-11 48Q0 46 11 48',null,'7b2a36',5);
 if(m=='cry'){P('M-22 60Q-18 38 0 38Q18 38 22 60Q0 50 -22 60Z','6b1a30');P('M-15 44Q0 38 15 44L13 48Q0 43 -13 48Z','fffaf0')}}
 C.restore()}
const mech=(d,c,h)=>{P(d,c);if(h)P(d,null,h,3)};
function pelo(st,p,fr){const[c0,c1,c2]=st.hc,t=p.turn||0,w=(i,a=3)=>sin(T*3.3+i*1.4)*a-(p.vx||0)*a*5,k=st.hair;
 if(k=='tu'){if(!fr){el(-t*10,-14,82,72,c0);for(let i=0;i<7;i++){const a=PI*.75+i/6*PI*.55;el(cos(a)*72-t*14,sin(a)*50-6,22,24,c0)}}
  else{P(`M-80 -8C-96 -78 -48 -112 6 -106C62 -108 98 -66 80 -6C76 -22 70 -34 60 -40C52 -26 40 -24 34 -40C24 -24 6 -22 -4 -40C-16 -22 -34 -22 -40 -38C-52 -30 -66 -26 -80 -8Z`,lg(-40,-110,50,-20,c1,c0));
   for(let i=0;i<5;i++){const x=-52+i*26,q=w(i,4);P(`M${x-13} -86Q${x-6+q} -${126+(i%2)*12} ${x+22+q*1.6} -${124-(i%2)*8}Q${x+12} -104 ${x+20} -84Z`,c1)}
   P(`M-62 -52Q-44 -92 0 -92M-26 -58Q-6 -88 34 -86M22 -58Q38 -80 60 -70`,null,hex(c2,.75),5)}}
 if(k=='afro'){if(!fr)for(let i=0;i<15;i++){const a=PI*.93+i/14*PI*1.14;el(cos(a)*74-t*8+w(i,1),sin(a)*66-26,34,34,i%2?c0:c1)}else{for(let i=0;i<9;i++){const u=i/8;el(mix(-66,66,u)+t*7,-46-24*sin(u*PI)-(i%2)*5,19,17,i%2?c0:c1)}for(let i=0;i<16;i++){const a=rnd(i)*PI+PI,r=58+rnd(i+40)*32;P(`M${cos(a)*r-6} ${sin(a)*r-24}q6 -10 12 0`,null,hex(c2,.6),3)}}}
 if(k=='mama'){if(!fr){const pts=s=>[[s*56,-50],[s*84+w(1,2),0],[s*78+w(2,4),62],[s*90+w(3,8),124],[s*70+w(4,11),168]];P(`M-80 -30Q0 -130 80 -30L74 110Q0 140 -74 110Z`,c0);ribbon(pts(-1),u=>32-17*u,c0);ribbon(pts(1),u=>32-17*u,c0);for(const s of[-1,1])P(`M${s*76} 10Q${s*92+w(2,3)} 70 ${s*78+w(3,7)} 140`,null,hex(c2,.5),5)}
  else{P(`M-82 26C-104 -84 -40 -112 8 -106C70 -106 98 -66 82 26C74 -16 58 -40 20 -62C-8 -34 -58 -28 -82 26Z`,lg(-50,-110,50,0,c1,c0));P(`M18 -66C-10 -44 -54 -34 -70 -4M26 -70C52 -58 68 -36 74 -8M-10 -96C-46 -88 -70 -60 -78 -26`,null,hex(c2,.7),5);el(66,-44,9,9,'ff8fa3');for(let i=0;i<5;i++)el(66+cos(i*TAU/5)*12,-44+sin(i*TAU/5)*12,8,8,'fff1f3');el(66,-44,6,6,'ffc94a')}}
 if(k=='mono'){if(!fr){el(0,-14,82,72,c0);el(-16*t-6,-104,40,36,c1);P('M-34 -108Q-6 -130 22 -106',null,hex(c2,.6),5)}else{P('M-80 4C-94 -84 -40 -98 0 -96C50 -98 94 -78 80 4C70 -26 40 -56 0 -58C-40 -56 -70 -26 -80 4Z',c0);P('M-60 -44Q-30 -80 0 -80Q36 -80 60 -46',null,hex(c2,.6),5)}}
 if(k=='gorra'){if(!fr){el(-t*6,0,82,52,c0)}else{P('M-84 -26C-88 -104 80 -108 84 -26Q0 -58 -84 -26Z',lg(0,-100,0,-26,'8a7a62','62553f'));P(`M${t*30-70} -30Q${t*50} -66 ${t*50+76} -32Q${t*50} -18 ${t*30-70} -30Z`,'50452f');P('M-50 -60Q0 -92 50 -62',null,hex('c0ad8c',.6),4)}}}
function mochila(x,y,r=0){at(x,y,r,1,()=>{P('M-46 -50C-50 -86 50 -86 46 -50L52 42Q50 58 0 58Q-50 58 -52 42Z',lg(-40,-60,50,50,'ff9d4a','ef7a2a','b95218'));rr(-36,-2,72,46,14,'f58a35');P('M-36 12H36M-30 -40Q0 -52 30 -40',null,hex('7a3310',.6),4);el(20,14,5,6,'ffe08a');P('M-14 -74Q0 -98 14 -74',null,'8f3f14',7);at(-20,26,.2,1,()=>star5(0,0,11,'ffe08a'))})}
function star5(x,y,r,c){const p=new Path2D();for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,q=i%2?r*.45:r;p[i?'lineTo':'moveTo'](x+cos(a)*q,y+sin(a)*q)}p.closePath();P(p,c)}
function persona(n,p){const st=ST[n];at(p.x,p.y,p.rot||0,p.k||1,()=>{C.scale(p.flip?-1:1,1);
 const ln=p.lean||0,b=p.bob||0,t=p.turn||0,ad=st.torso/112,hp=[0,-st.leg-8+b],nk=[sin(ln)*st.torso,hp[1]-cos(ln)*st.torso],hr=st.hs,hd=[nk[0]+sin(ln)*30+t*8,nk[1]-68*hr],f=p.feet||[[-26,0],[28,0]],fa=p.fa||[0,0],kb=p.kb||[-1,-1],A=p.hands||[[-74,-st.leg],[74,-st.leg]],o=p.ho||[{},{}],eb=p.eb||[1,-1],[c0,c1,c2]=st.c,W2=48*(ad>1.1?1.05:1),sh=[[nk[0]-W2+14+t*8,nk[1]+30],[nk[0]+W2-14-t*6,nk[1]+32]];
 if(p.pack)mochila(nk[0]-t*54,nk[1]+64+(p.packb||0),-.05+ln);
 at(hd[0],hd[1],ln*.4+(p.tilt||0),hr,()=>pelo(st,p,0));
 if(t>.15)brazo(st,...sh[1],...A[1],eb[1],{f:-1,back:1,...o[1]});
 pierna(st,hp[0]-20,hp[1]+6,f[0][0],f[0][1],kb[0],fa[0],1);pierna(st,hp[0]+20,hp[1]+6,f[1][0],f[1][1],kb[1],fa[1],0);
 const sw=sin(T*4)*3-(p.vx||0)*12,x=nk[0],y=nk[1],X=hp[0],Y=hp[1];
 if(n=='mama'){P(`M${X-44} ${Y-22}C${X-66} ${Y+30} ${X-88+sw} ${Y+80} ${X-92+sw} ${Y+116}Q${X-46+sw} ${Y+132} ${X+sw} ${Y+122}Q${X+46+sw} ${Y+132} ${X+92+sw} ${Y+114}C${X+84} ${Y+70} ${X+64} ${Y+20} ${X+44} ${Y-22}Z`,lg(X-90,0,X+90,0,'c85a6e','a8475a','7f3145'));for(const i of[-2,-1,1,2])P(`M${X+i*15} ${Y+8}Q${X+i*24+sw} ${Y+70} ${X+i*34+sw} ${Y+118}`,null,hex('5f2032',.4),5);for(let i=0;i<14;i++)el(X-60+rnd(i)*120*(.5+rnd(i+9)*.5)+sw*.5,Y+18+rnd(i+20)*88,4,4,hex('ffe3d6',.8))}
 const d=new Path2D(`M${x-32} ${y+4}C${x-W2-12} ${y+18} ${X-W2+2} ${mix(y,Y,.55)} ${X-W2-2} ${Y+14}Q${X} ${Y+28} ${X+W2+2} ${Y+14}C${X+W2-2} ${mix(y,Y,.55)} ${x+W2+12} ${y+18} ${x+32} ${y+4}Z`);
 P(d,lg(x-60,y,x+60,y+40,c2,c0,c0,c1));C.save();C.clip(d);
 if(st.top=='jacket'||st.top=='cardi'){const q=x+t*20,Q=X+t*18;P(`M${q-17} ${y-4}L${Q-(n=='mama'?22:13)} ${Y+30}H${Q+(n=='mama'?22:13)}L${q+17} ${y-4}Z`,n=='tu'?'fff4dd':n=='mama'?'fff3ea':'e8e0d2');P(`M${q-17} ${y}L${Q-(n=='mama'?22:13)} ${Y+30}M${q+17} ${y}L${Q+(n=='mama'?22:13)} ${Y+30}`,null,hex(c1,.9),5);if(n=='tu'){P(`M${X-80} ${Y+11}Q${X} ${Y+24} ${X+80} ${Y+11}`,null,'1d6b69',17);P(`M${X-80} ${Y+11}Q${X} ${Y+24} ${X+80} ${Y+11}`,null,'ffcf5e',3);star5(q-29,y+52,14,'ffcf5e')}}
 else{for(let i=0;i<3;i++)if(n=='amigo')P(`M${X-80} ${mix(y,Y,.38+i*.22)}Q${X} ${mix(y,Y,.46+i*.22)} ${X+80} ${mix(y,Y,.38+i*.22)}`,null,i==1?'ffe07a':'c9a8ff',10)}
 P(`M${x-38} ${mix(y,Y,.4)}Q${X-30} ${mix(y,Y,.7)} ${X-40} ${Y+8}M${x+42} ${mix(y,Y,.45)}Q${X+30} ${mix(y,Y,.75)} ${X+38} ${Y+10}`,null,hex(c1,.75),5);C.restore();
 if(p.pack){P(`M${x-30+t*8} ${y+10}Q${x-40+t*10} ${y+50} ${x-36+t*2} ${y+92}`,null,'d9661f',13);if(t<.6)P(`M${x+30-t*6} ${y+10}Q${x+40-t*8} ${y+50} ${x+36-t*4} ${y+92}`,null,'d9661f',13)}
 ribbon([[x,y+14],[mix(x,hd[0],.5),y-6],[hd[0]-t*6,hd[1]+46*hr]],u=>19-2*u,st.sk[1],8);
 if(n!='mama')P(`M${x-31} ${y+7}Q${x+t*6} ${y+26} ${x+31} ${y+7}`,null,c1,11);else el(x+t*4,y+30,5,5,'ffd76a');
 at(hd[0],hd[1],ln*.4+(p.tilt||0),hr,()=>{cara(st,p);pelo(st,p,1)});
 brazo(st,...sh[0],...A[0],eb[0],{f:1,...o[0]});if(t<=.15)brazo(st,...sh[1],...A[1],eb[1],{f:-1,...o[1]});
 if(p.prop)p.prop(A)})}
// Zancada: devuelve pies, ángulos, manos y rebote
function paso(ph,L,len,leg,run){const F=q=>{q=((q%1)+1)%1;const st=run?.38:.58;if(q<st){const u=q/st;return[mix(len,-len,u),0,run?mix(-.15,.5,u):mix(-.25,.35,u)]}const u=(q-st)/(1-st);return[mix(-len,len,sm(u)),-sin(u*PI)*(run?70:24)*(1+(run?.3*(1-u):0)),mix(run?1.1:.5,-.25,u)]};const a=F(ph),b=F(ph+.5),s=sin(ph*TAU);
 return{feet:[[a[0]-8,a[1]],[b[0]+8,b[1]]],fa:[a[2],b[2]],bob:run?-abs(sin(ph*TAU+.6))*20+8:-abs(cos(ph*TAU))*6+4,hands:run?[[-10-cos(ph*TAU)*70,-leg-70-cos(ph*TAU)*24],[18+cos(ph*TAU)*70,-leg-70+cos(ph*TAU)*24]]:[[-20-cos(ph*TAU)*42,-leg+4],[24+cos(ph*TAU)*42,-leg+4]],eb:run?[1,1]:[1,1]}}
// PERRO greñudo, de tres cuartos, mira a la derecha. Patas en y=0
function perro(x,y,k,o={}){at(x,y,o.rot||0,k,()=>{const b='c98a4a',d='a3672f',l='f0c283',w=sin(T*22)*.5,up=o.up||0,br=sin(T*9)*3;
 at(-96,-104,-.5+w,1,()=>{ribbon([[0,0],[-34,-26],[-52,-66],[-34,-96]],u=>13+9*sin(u*PI),b);for(let i=0;i<5;i++)ribbon([[-22-i*6,-24-i*15],[-46-i*3,-26-i*18]],u=>9-7*u,l,4)});
 for(const[X,c]of[[-74,d],[52,d]])ribbon([[X,-70],[X-(X<0?14:-4),-38],[X+(X<0?-2:4),-8]],u=>21-8*u,c);
 P(`M-108 -88C-116 -146 -40 -148 20 -146C70 -150 98 -120 90 -78C84 -44 40 -38 -10 -42C-60 -38 -102 -46 -108 -88Z`,lg(0,-150,0,-40,'dea05c',b,d));
 for(let i=0;i<9;i++){const X=-92+i*20;ribbon([[X,-54],[X-3,-36],[X-9,-22-(i%3)*4]],u=>12-10*u,i%2?b:l,5)}
 for(let i=0;i<8;i++)P(`M${-82+i*20} ${-126+(i%3)*22}q-9 10 -3 22`,null,hex(i%2?l:d,.65),5);
 for(const[X,i]of[[-52,0],[74,1]]){const u=up*i;ribbon([[X,-74],[X+8+u*30,-40-u*30],[X+2+u*56,-8-u*74]],u=>23-8*u,b);el(X+8+u*56,-6-u*76,20,11,l)}
 P('M52 -132Q86 -96 98 -104L92 -72Q66 -72 40 -106Z',null);
 ribbon([[58,-122],[86,-104],[108,-116]],u=>13,'d8433f');el(98,-88,12,12,'ffd35a');
 at(96,-168+br*.4,(o.tilt||-.1),1,()=>{ribbon([[-36,-40],[-66,-16+br],[-62,30+br*2]],u=>18+8*sin(u*PI),d);el(0,0,62,56,rg(-8,-18,86,'e6ad6a',b,'b0743a'));
  for(let i=0;i<6;i++)ribbon([[-34+i*13,-44],[-30+i*13+br,-66-(i%2)*8]],u=>11-9*u,i%2?l:b,4);
  el(34,20,38,28,l);el(60,6,15,11,'2a1a1c');el(56,2,4,3,hex('ffffff',.8));P('M58 18Q54 34 34 32M58 18Q64 32 72 26',null,'5a2f26',5);
  if(o.tongue!==0){P(`M36 34Q34 ${66+br*2} 48 ${66+br*2}Q60 ${62+br*2} 56 32Z`,'f2707f');P(`M46 38V${56+br*2}`,null,'c94a5e',3)}
  for(const[X,r]of[[-4,13],[36,12]])if(o.shut)P(`M${X-11} -10Q${X} -22 ${X+11} -10`,null,'2a1a1c',5);else{el(X,-14,r,r+2,'fff8ee');el(X+3,-13,r-3,r-1,'2a1710');el(X,-18,4,4.6,'fff')}
  ribbon([[-20,-34],[-6,-38],[8,-32]],u=>6,l,6);ribbon([[28,-34],[38,-38],[48,-32]],u=>5,l,6);ribbon([[34,-46],[62,-18+br],[60,-2]],u=>1,d,4)});
})}
// CIFRA flotante: holograma con relieve y etiqueta DÍAS
function cifra(txt,x,y,s,c,o={}){const a=o.a??1;if(a<=0)return;const cs={v:['eafff0','5dffa0','0d9a62'],a:['fffbe6','ffd24a','c27a08'],r:['ffe9e4','ff4a3c','a3081c']}[c],bob=sin(T*3+x)*5*(o.bob??1);
 C.save();C.globalAlpha=a;C.translate(x,y+bob);C.scale(s,s);C.rotate(o.rot||0);glow(0,-30,o.g||190,cs[1],.5*(o.gl??1));
 C.font='700 120px Fredoka';C.textAlign='center';C.lineJoin='round';for(let i=7;i>0;i--){C.fillStyle='#'+cs[2];C.fillText(txt,i*.6,i*1.5)}
 C.strokeStyle=hex('2a1030',.55);C.lineWidth=0;C.fillStyle=lg(0,-90,0,4,cs[0],cs[1],cs[1]);C.fillText(txt,0,0);C.strokeStyle='#fff';C.lineWidth=2.5;C.globalAlpha=a*.75;C.strokeText(txt,0,0);C.globalAlpha=a;
 if(o.lab!==0){C.font='600 38px Fredoka';C.lineWidth=9;C.strokeStyle='#'+cs[2];const L=txt=='1'?'DÍA':'DÍAS';C.strokeText(L,0,46);C.fillStyle='#fff';C.fillText(L,0,46)}C.restore()}
const sombra=(x,y,w,h=w*.17,a=.42)=>{C.save();C.translate(x,y);C.scale(1,h/w);el(0,0,w,w,rg(0,0,w,hex('1a1238',a),hex('1a1238',a*.75),hex('1a1238',0)));C.restore()};
