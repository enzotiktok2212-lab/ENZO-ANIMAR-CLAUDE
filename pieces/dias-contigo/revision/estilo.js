// Prueba de movimiento, 5 s. Niño entra andando, mamá saluda, aparece el «1», él se asusta.
function cuadro(t){
 const z=E(0,5,t),cp=[.2*sin(t*.35)-.1,1.8-.05*z,9.9-.9*z],ct=[.1,1.55,0];
 // --- MAMÁ
 const w=E(.35,.8,t),fw=t*7.4,hw=(l)=>sin(fw-l),pes=sin(t*1.5),br=sin(t*2.3)*1.6;
 const M0=[-59,-134],hR=[mix(58,88+20*hw(0),w),mix(-133,-262-7*abs(hw(0)),w)];
 const pm={x:0,y:0,k:1,hx:pes*4+w*3,lean:.025*pes-.035*w+.012*hw(.3)*w,tilt:-.07*w+.045*hw(.5)*w+.03*sin(t*1.3),br,vx:.1*sin(fw-.9)*w,mouth:'big',nod:.15*sin(t*2.1),look:[-.25*E(.5,1,t),.15],shut:parpadeo(t,.35),
  hands:[[M0[0]+pes*3+sin(t*2.3-.6)*2,M0[1]+sin(t*2.3-.4)*2],hR],ho:[{},{g:mix(.4,0,w),hr:w>.02?mix(2.9,.05+.42*hw(.55),w):undefined}]};
 // --- NIÑO: camina, frena con peso, mira, se echa atrás
 const v=1-E(.95,1.45,t),p2=E(3.25,3.8,t),av=E(3.65,4.75,t),X=mix(-2.2,-.4,min(1,t<.95?t/.95*.86:.86+.14*sm((t-.95)/.5)))+.3*av,ph=X*1.35,ps=paso(ph,34,74),st=E(1.0,1.45,t)*(1-E(3.6,3.75,t)*(1-E(4.6,4.85,t))),fr=spring(1.42,2.1,5,t),su=E(2.45,2.6,t),rb=spring(2.5,2.3,4.2,t),ant=G(2.42,.09,t);
 const mz=(a,b)=>[mix(a[0],b[0],st),mix(a[1],b[1],st)],rl=[[-59,-65+sin(t*2.6)*2],[59,-65+sin(t*2.6+.4)*2]],sc=[[-86-rb*10,-158-rb*10],[88+rb*10,-164-rb*10]];
 const hh=[0,1].map(i=>{const a=mz(ps.hands[i],rl[i]);const q=[mix(a[0],sc[i][0],back(su)),mix(a[1],sc[i][1],back(su))],pe=[[-15,-108+sin(t*4)*2.5],[19,-101+sin(t*4+.3)*2.5]][i];return[mix(q[0],pe[0],p2),mix(q[1],pe[1],p2)]});
 const pn={x:0,y:0,k:1,pack:1,packb:-ps.bob*.7*(1-st)+fr*6-rb*9,turn:mix(.75,.42,st)+.12*p2,hx:mix(0,sin(t*1.7)*3-su*7,st),bob:ps.bob*(1-st)-fr*4+ant*9-su*2-rb*5,br:sin(t*2.6)*1.5*(1+su*1.2),lean:mix(.1,0,st)-fr*.09+ant*.07-.12*su*(1-p2)+.07*p2-rb*.08,tilt:.05*sin(ph*TAU*2-.6)*(1-st)+fr*.08-rb*.07+.03*sin(t*1.4)*st,vx:v*.45*(1-st)+fr*.4-rb*.6,
  feet:[mz(ps.feet[0],[-22,0]),mz(ps.feet[1],[22,0])],fa:ps.fa.map(a=>a*(1-st)),hands:hh,ho:[{g:mix(mix(.45,.08,su),.45,p2),...(p2>.5?{f:1}:{})},{g:mix(mix(.45,.08,su),.45,p2)}],
  look:[.55*st+.15,-.62*E(1.5,1.8,t)],wide:su*(.85+.15*rb)*(1-p2),brow:mix(.1,1,su),shut:max(parpadeo(t,-.4)*(1-su*.9)+ant*.7,G(3.45,.07,t)),mouth:t<2.48?'smile':t<3.45?'o':'sad',tear:t>3.9?1:0};
 const pmz=[.5,.08,1.5],pnz=[X,-.12,4.3],km=.0043,kn=.0036;// metros por unidad
 const cm=enCapa('m',()=>persona('mama',pm),1.7,640,1000),cn=enCapa('n',()=>persona('tu',pn),2.1,640,1000);
 C.drawImage(mundo.pinta('casa',cp,ct,39,t,[{c:cm,p:pmz,w:640/1.7*km,h:1000/1.7*km},{c:cn,p:pnz,w:640/2.1*kn,h:1000/2.1*kn}]),0,0);
 const pon=(n,p,z,k)=>{const[x,y]=mundo.a2d(...z),q=mundo.ppm(...z)*k;sombra(x+6,y+2,q*62,q*12,.6);persona(n,{...p,x,y,k:q});return[x,y,q]};
 const[mx,my,mk]=pon('mama',pm,pmz,km);
 const a=E(1.95,2.05,t),s=back((t-1.95)/.35),fl=1+.12*G(2.45,.12,t)+.03*sin(t*9);if(a>0){cifra('1',mx+pm.hx*mk,my-mk*505,max(.01,1.55*s*fl),'r',{g:260,gl:1.5+sin(t*9)*.3,a})}
 pon('tu',pn,pnz,kn);
 // haces de sol y motas
 C.save();C.globalCompositeOperation='screen';for(let i=0;i<4;i++){C.save();C.translate(-120+i*250+20*sin(t*.5+i),-80);C.rotate(-.42);C.globalAlpha=.10+.035*sin(t*.9+i*1.7);C.fillStyle=lg(0,0,0,1900,hex('ffe6ac',.9),hex('ffd68a',.35),hex('ffd68a',0));C.fillRect(0,0,70+i*34,2100);C.restore()}
 for(let i=0;i<46;i++){const x=(rnd(i)*1200+t*(14+rnd(i+3)*26)+18*sin(t*1.2+i))%1140-30,y=(rnd(i+7)*1920-t*(8+rnd(i)*16)+1920)%1920;C.globalAlpha=.25+.35*sin(t*2+i*2)**2;el(x,y,2+rnd(i+9)*3,2+rnd(i+9)*3,'fff2c4')}C.restore();}
