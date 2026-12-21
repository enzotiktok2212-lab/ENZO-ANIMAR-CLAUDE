// NILA: pies en (0,0), cabeza en y≈-335. Todo sale de `p` (pose)
function mano(x,y,r,grip,f,s=1,point=0){at(x,y,r,s,()=>{const sk='b8744a',dk='8f5232';
 for(let i=3;i>=0;i--){const a=(i-1.5)*.2*(1-grip*.6),l=(point&&i==0)?31:mix(25,12,grip)-(i==3?4:0)-(i==0?2:0);
  const X=-10+i*6.6;ribbon([[X,-6],[X+sin(a)*l*.55,-9-l*.55],[X+sin(a)*l+(point&&i==0?0:grip*3),-9-l]],u=>4.7-u*1,i%2?sk:'c07c50',8)}
 el(0,-3,15,14,sk);ribbon([[-11*f,2],[-19*f,-6],[mix(-21,-7,grip)*f,mix(-19,-13,grip)]],u=>5.6-u*1.4,'c8855a',8);
 P('M-7 -8Q0 -4 7 -8',null,hex(dk,.55),1.8)})}
function brazo(sx,sy,hx,hy,bend,o){const d=min(148,hypot(hx-sx,hy-sy)),a=atan2(hy-sy,hx-sx),h=sqrt(max(0,75*75-d*d/4)),ex=sx+cos(a)*d/2-sin(a)*h*bend,ey=sy+sin(a)*d/2+cos(a)*h*bend;
 const ux=hx-ex,uy=hy-ey,l=hypot(ux,uy)||1,r=atan2(uy,ux);
 // manga continua: hombro, codo suave, puño
 const cx=hx-ux/l*17,cy=hy-uy/l*17,w=u=>29-9*u+3.5*sin(u*PI*2.1);
 if(!o.back0)mano(hx,hy,(o.hr??r+PI/2),o.grip??0,o.f,1,o.point);
 ribbon([[sx,sy],[mix(sx,ex,.62),mix(sy,ey,.62)],[mix(ex,cx,.22),mix(ey,cy,.22)],[cx,cy]],w,o.back?'d98e1c':'f3ad2b');
 C.save();C.globalAlpha=.5;ribbon([[sx+4,sy-9],[mix(sx,ex,.62)+3,mix(sy,ey,.62)-9],[mix(ex,cx,.25)+2,mix(ey,cy,.25)-8],[cx,cy-6]],u=>5-u*2,'ffd873');C.restore();
 at(ex,ey,atan2(cy-sy,cx-sx),1,()=>{P('M-9 -12Q-2 0 -9 12M3 -13Q9 0 3 11',null,hex('a85f10',.5),2.6)});
 at(cx,cy,r,1,()=>{rr(-9,-21,17,42,8,o.back?'c37a14':'e2951c');P('M-9 -17V17',null,hex('a85f10',.6),2)})}
function pierna(hx,hy,fx,fy,bend,ang,back){const d=min(131,hypot(fx-hx,fy-hy)),a=atan2(fy-hy,fx-hx),h=sqrt(max(0,66*66-d*d/4)),kx=(hx+fx)/2-sin(a)*h*bend,ky=(hy+fy)/2+cos(a)*h*bend;
 ribbon([[hx,hy],[mix(hx,kx,.75),mix(hy,ky,.75)],[mix(kx,fx,.25),mix(ky,fy,.25)],[fx,fy-20]],u=>26-8*u,back?'2b2d5e':'3b3f7c');
 at(fx,fy,ang,1,()=>{P('M-21 -52Q0 -60 21 -52L20 -22Q44 -20 47 -5Q48 3 40 3H-18Q-25 3 -23 -10Z',lg(-20,-40,40,0,back?'b22c40':'e2475a',back?'8a1f38':'b52a48'));rr(-24,-1,72,9,4,'5b1730');rr(-25,-60,50,15,7,back?'d15b68':'ff8f8f');P('M-10 -40Q-12 -24 -4 -18',null,hex('ffc2b8',.5),5)})}
function cara(p){const t=p.turn||0,lx=(p.look||[0,0])[0],ly=(p.look||[0,0])[1],sh=p.shut||0,wd=p.wide||0;
 // cráneo + mejillas
 P(`M-76 -12C-80 -76 80 -76 76 -12C76 34 ${44+t*8} 74 ${t*14} 76C${-44+t*8} 74 -76 34 -76 -12Z`,rg(18+t*20,-10,120,'d8946a','c37e54','9b5a39'));
 el(-74+t*16,8,13,18,'a5633f');el(-73+t*16,9,7,10,'8a4c31');if(t<.75){el(74+t*8,8,12,17,'b8744a');el(73+t*8,9,6,10,'92543a')}
 C.save();C.translate(t*25,4+(p.nod||0)*8);const q=1-.14*abs(t);C.scale(q,1);
 for(const i of[-1,1]){const x=i*33,s=(t*i>0?.93:1);el(i*50,31,17,11,hex('ff6d5a',.36));
  at(x,3,0,s,()=>{const hh=(23+5*wd)*(1-sh);
   if(hh<5){P(p.happy?'M-17 4Q0 -13 17 4':'M-17 -1Q0 12 17 -1',null,'2a1226',5.5)}
   else{C.save();C.beginPath();C.ellipse(0,0,18+2*wd,hh,0,0,TAU);C.fillStyle='#fffaf0';C.fill();C.clip();
    el(lx*7,ly*8,15-2*wd,17-2*wd,rg(lx*7,ly*8+7,18,'c4702c','7a3a1c','3a1820'));el(lx*7,ly*8,8,9.5,'1a0a18');el(lx*7-5,ly*8-7,5,5.6,'ffffff');el(lx*7+5,ly*8+7,2.6,2.6,hex('ffe1a8',.95));
    C.fillStyle=hex('2a1226',.2);C.fillRect(-25,-hh,50,8);C.restore();
    P(`M${-20-2*wd} ${-hh*.35}Q0 ${-hh*1.32} ${20+2*wd} ${-hh*.35}`,null,'2a1226',5.5);P(`M${i*19} ${-hh*.4}l${i*8} -7M${i*15} ${-hh*.72}l${i*6} -8`,null,'2a1226',3.6)}});
  const b=p.brow||0,by=-34-9*wd-b*3+(p.puzz?i*6:0);P(`M${x-16} ${by+3-i*b*4}Q${x} ${by-8} ${x+16} ${by+3+i*b*4}`,null,'2f1526',6.5)}
 P(`M${-5+t*8} 26Q${2+t*10} 33 ${8+t*6} 25`,null,hex('7d412c',.85),4);el(1+t*8,18,5,3,hex('ffd0a0',.5));
 const m=p.mouth||'smile',tk=p.talk||0;
 if(m=='smile')P('M-17 43Q0 58 17 43',null,'6b2330',5);
 if(m=='big'){P('M-22 40Q0 47 22 40Q18 66 0 66Q-18 66 -22 40Z','6b1a30');P('M-18 43Q0 49 18 43L16 49Q0 54 -16 49Z','fffaf0');el(0,62,10,5,'ef6a72')}
 if(m=='o'){el(0,49,9+3*wd,11+5*wd,'5d162b');el(0,55+2*wd,6,5,'dd5f6b')}
 if(m=='flat')P('M-12 48Q-2 43 12 49',null,'6b2330',5);
 if(m=='shh'){el(0,48,8,7,'9c3d47');el(0,48,3.5,3,'5d162b')}
 C.restore()}
function pelo(p,front){const wv=(i,a=3)=>sin(T*3.1+i*1.7)*a+(p.vx||0)*a,t=p.turn||0;
 if(!front){for(let i=0;i<13;i++){const a=-PI*1.16+i/12*PI*1.32;el(cos(a)*76-t*14+wv(i,2),sin(a)*68-10,33,32,i%2?'2b1430':'381a3b')}
  for(const s of[-1,1]){const bx=s*70-t*16,by=-83,ox=wv(s,4)-(p.hv||0)*9,oy=(p.hy||0)*14;for(let i=0;i<8;i++){const a=i/8*TAU;el(bx+ox+cos(a)*27,by+oy+sin(a)*26,20,20,i%2?'33183a':'43204a')}el(bx+ox,by+oy,28,28,'3a1b40');
   for(let i=0;i<6;i++)P(`M${bx+ox-24+i*9} ${by+oy-14+(i%3)*13}q6 -10 12 0t-7 8`,null,hex('8a4a76',.6),3);
   el(s*52-t*16,-58,15,12,'27a79f',s*.6)}}
 else{for(let i=0;i<9;i++){const u=i/8,x=mix(-70,70,u),y=-39-26*sin(u*PI)-(i%2)*4;el(x+wv(i,1.2)+t*7,y,19,17,i%2?'33183a':'3f1e45')}
  for(let i=0;i<9;i++){const u=i/8,x=mix(-62,58,u)+t*7;P(`M${x-7} ${-41-26*sin(u*PI)}q7 -11 13 0t-7 7`,null,hex('8a4a76',.65),3)}}}
function farol(x,y,r,k,on=1){at(x,y,r,k,()=>{P('M-19 6Q0 -26 19 6',null,'8a6a4a',5);rr(-20,4,40,11,5,'6d4d38');P('M-27 15H27L20 5H-20Z','8a6446');
 rr(-24,15,48,58,9,lg(0,15,0,73,cmix('43507a','ffd36b',on),cmix('566595','fff3b8',on),cmix('323c66','ff9c3a',on)));
 if(on){const f=1+.1*sin(T*19)+.06*sin(T*31);P(`M0 ${28-4*f}Q17 48 9 62Q0 70 -9 62Q-17 48 0 ${28-4*f}Z`,'fff');P('M0 42Q9 52 5 61Q0 66 -5 61Q-9 52 0 42Z','ffb03a')}
 P('M-24 18V70M24 18V70M-8 16V72M8 16V72',null,hex('6d4d38',.9),4);rr(-29,71,58,12,5,'6d4d38');rr(-22,69,44,4,2,'b98a5a')});}
function nila(p){at(p.x,p.y,p.rot||0,p.k||1,()=>{
 const ln=p.lean||0,bob=p.bob||0,t=p.turn||0,sq=p.sq||0,hp=[0,-118+bob],nk=[sin(ln)*120,-118-cos(ln)*128*(1-sq)+bob],hd=[nk[0]+sin(ln)*30+t*8,nk[1]-80];
 const f=p.feet||[[-30,0],[34,0]],fa=p.fa||[0,0],kb=p.kb||[-1,-1];
 const A=p.hands||[[-100,-100],[100,-100]],o=p.ho||[{},{}],sh=[[nk[0]-46+t*10,nk[1]+34],[nk[0]+46-t*4,nk[1]+36]];
 at(hd[0],hd[1],ln*.5+(p.tilt||0),1.04,()=>pelo(p,0));
 // capucha
 el(nk[0]-t*18,nk[1]+8,74,34,'c97f16');
 pierna(hp[0]-24,hp[1]+8,f[0][0],f[0][1],kb[0],fa[0],1);
 if(t>.2)brazo(...sh[1],...A[1],(p.eb||[1,-1])[1],{f:-1,back:1,...o[1]});
 pierna(hp[0]+24,hp[1]+8,f[1][0],f[1][1],kb[1],fa[1],0);
 // abrigo con vuelo
 const s1=sin(T*4.2)*5-(p.vx||0)*16,s2=sin(T*4.2+1)*4-(p.vx||0)*10,hy=hp[1]+30;
 const coat=new Path2D(`M${nk[0]-44} ${nk[1]+8}C${nk[0]-72} ${nk[1]+44} ${hp[0]-74} ${hp[1]-40} ${hp[0]-88+s1} ${hy}Q${hp[0]-44+s1} ${hy+17} ${hp[0]+s2} ${hy+9}Q${hp[0]+44+s2} ${hy+17} ${hp[0]+88+s2} ${hy-2}C${hp[0]+74} ${hp[1]-40} ${nk[0]+72} ${nk[1]+44} ${nk[0]+44} ${nk[1]+8}Z`);
 P(coat,lg(-80,-200,90,-90,'ffc446','f2a526','cf7d17'));C.save();C.clip(coat);
 P(`M${nk[0]-30} ${nk[1]+60}Q${hp[0]-58} ${hp[1]-30} ${hp[0]-52+s1} ${hy+20}M${nk[0]+44} ${nk[1]+62}Q${hp[0]+50} ${hp[1]-20} ${hp[0]+50+s2} ${hy+20}`,null,hex('a85f10',.45),6);
 P(`M${nk[0]+t*24} ${nk[1]}Q${hp[0]+t*26} ${hp[1]-50} ${hp[0]+t*22+s2} ${hy+20}`,null,hex('9c560e',.7),4);
 P(`M${hp[0]-100+s1} ${hy-8}Q${hp[0]-44+s1} ${hy+10} ${hp[0]+s2} ${hy}Q${hp[0]+44+s2} ${hy+9} ${hp[0]+98+s2} ${hy-10}`,null,hex('fff0a8',.55),4);C.restore();
 for(let i=0;i<3;i++){const u=.3+i*.26,x=mix(nk[0],hp[0],u)+t*25+12,y=mix(nk[1],hy,u);el(x,y,7.5,7.5,'7a3f1a');el(x-2,y-2,2.6,2.6,'e0a56a')}
 for(const s of[-1,1])at(hp[0]+s*46+t*8,hp[1]-10,s*-.12,1,()=>{rr(-19,-12,38,32,8,'dc9120');rr(-21,-15,42,12,6,'ffbf45')});
 // bufanda con arrastre
 const wd=(p.wind??.4),bx=nk[0]-34,by=nk[1]+10,sc=[[bx,by]];for(let i=1;i<6;i++)sc.push([bx-i*(12+30*wd)-(p.vx||0)*i*5,by+i*mix(30,5,sat(wd))+sin(T*6.5-i*1.05)*i*3.6*(1+wd)]);
 ribbon(sc,u=>15+5*u,'1d8f8b');C.save();C.globalAlpha=.55;ribbon(sc.map(z=>[z[0],z[1]-7]),u=>3.4,'7ff0dc');C.restore();
 const z=sc[5];for(let i=-2;i<3;i++)P(`M${z[0]} ${z[1]+i*8}l${-17} ${i*3+sin(T*8+i)*4}`,null,'5fd6c6',4.5);
 at(hd[0],hd[1],ln*.5+(p.tilt||0),1.04,()=>{cara(p);pelo(p,1)});
 ribbon([[nk[0]-54,nk[1]+4],[nk[0]-20+t*6,nk[1]+22],[nk[0]+22+t*6,nk[1]+22],[nk[0]+54,nk[1]+2]],u=>18+3*sin(u*PI),lg(0,nk[1]-15,0,nk[1]+36,'4fd0c0','1f918d'));
 P(`M${nk[0]-40} ${nk[1]+8}Q${nk[0]} ${nk[1]+24} ${nk[0]+42} ${nk[1]+6}`,null,hex('b9fff0',.6),4);
 if(p.lamp){const i=p.lamp-1,h=A[i];farol(h[0],h[1]+14,p.lr||0,.95,1)}
 brazo(...sh[0],...A[0],(p.eb||[1,-1])[0],{f:1,...o[0]});
 if(t<=.2)brazo(...sh[1],...A[1],(p.eb||[1,-1])[1],{f:-1,...o[1]});
})}
// GATO naranja sentado, de tres cuartos, mira a la izquierda-arriba
function gato(x,y,k,o={}){at(x,y,0,k,()=>{const w=sin(T*3)*12,s=o.scare||0;
 ribbon([[42,-14],[88,-10],[110,-52-20*s],[92+w,-98-50*s],[112+w*1.5,-128-50*s]],u=>(13+12*s)*(1-.25*u),'d9702a');
 P(`M-46 0C-62 -52 -44 -122 -14 -138H24C60 -112 74 -44 58 0Z`,lg(-50,-120,60,0,'f7994a','e07a30','a84a22'));
 P('M-24 0C-34 -46 -24 -90 -4 -96C16 -86 14 -40 8 0Z','ffe3bd');el(-26,-3,22,11,'ffe9cc');el(14,-3,22,11,'f7c08c');
 for(let i=0;i<3;i++)P(`M${58-i*3} ${-40-i*24}q-18 -2 -26 8`,null,'a9481f',7);
 at(-4+w*.1,-166-8*s,(o.tilt??-.12),1,()=>{const e=s*.5;for(const i of[-1,1])at(i*40,-34,i*(.12+e),1,()=>{P(`M-22 10L${i*6} -44L22 10Z`,'e9853a');P(`M-11 8L${i*5} -26L11 8Z`,'f7b0a0')});
  el(0,0,64,52,rg(-14,-14,90,'ffae5e','ec863a','b9551f'));el(-6,20,30,20,'ffe9cc');P('M-10 -48V-28M4 -49V-30M18 -46V-29',null,'a9481f',7);
  for(const i of[-1,1]){const ex=-6+i*25;if(o.shut)P(`M${ex-12} 0Q${ex} 10 ${ex+12} 0`,null,'36162a',5);else{el(ex,-2,14+3*s,15+5*s,'e8ffb0');el(ex-2,-5,mix(5,10,s),11+2*s,'1c0d1f');el(ex-5,-9,3.5,3.5,'fff')}}
  P('M-12 13H0L-6 19Z','d6536a');P('M-6 19Q-7 27 -15 25M-6 19Q-5 27 3 25',null,'6e2f2f',3);P('M-38 14L-74 8M-38 21L-72 25M28 14L62 8M28 21L60 25',null,hex('fff3dc',.75),2)})})}
// ESTRELLA dormida
function estrella(x,y,k,o={}){at(x,y,o.r||0,k,()=>{const b=1+.035*sin(T*3.4);C.scale(b,2-b);const p=new Path2D(),N=5;
 for(let i=0;i<N;i++){const a=-PI/2+i*TAU/N,a1=a-TAU/N/2,a2=a+TAU/N/2,r=70;if(!i)p.moveTo(cos(a1)*r,sin(a1)*r);
  p.bezierCurveTo(cos(a-.3)*96,sin(a-.3)*96,cos(a-.17)*134,sin(a-.17)*134,cos(a)*134,sin(a)*134);p.bezierCurveTo(cos(a+.17)*134,sin(a+.17)*134,cos(a+.3)*96,sin(a+.3)*96,cos(a2)*r,sin(a2)*r)}
 P(p,rg(-20,-30,150,'fffbd0','ffe071','ffab2e'));
 el(-38,22,17,11,hex('ff6f4d',.5));el(40,22,17,11,hex('ff6f4d',.5));
 P('M-42 -2Q-28 12 -14 -2M16 -2Q30 12 44 -2',null,'6a3115',6);P('M-40 3l-5 7M-28 6v8M42 3l5 7M30 6v8',null,'6a3115',3.4);
 el(3,30,8,6+4*sin(T*3.4)**2,'a03f2c');
 // burbuja de sueño
 const br=16+15*(.5+.5*sin(T*3.4-.6));el(20+br*.7,20-br*.5,br,br,hex('cfeeff',.55));el(20+br*.4,20-br*.95,br*.24,br*.2,'fff');
 // gorro
 P('M-52 -66C-44 -120 0 -152 44 -146C90 -140 112 -96 108 -58C94 -84 74 -92 52 -70Q0 -48 -52 -66Z',lg(-50,-130,90,-60,'7a6cf0','4a3cba'));
 P('M-22 -96Q0 -80 44 -92M10 -134Q26 -112 72 -112',null,hex('d6d0ff',.7),7);ribbon([[-56,-62],[0,-50],[54,-66]],u=>12,'f3eeff');el(110,-50+4*sin(T*3.4),17,17,'f3eeff')})}
