function cuadro(t){C.drawImage(mundo.pinta('casa',[.3,1.9,9.8],[0,1.7,0],39),0,0);
const[mx,my]=mundo.a2d(.25,.08,1.5),[hx,hy]=mundo.a2d(-.62,-.12,4.3);
const som=(x,y,w)=>{C.save();C.translate(x+w*.5,y-w*.02);C.transform(1,0,-.9,1,0,0);sombra(0,0,w,w*.2,.55);C.restore();sombra(x,y,w*.6,w*.1,.5)};
som(mx,my,120);persona('mama',{x:mx,y:my,k:1.42,mouth:'big',tilt:-.06,hands:[[-62,-100],[96,-290]],ho:[{},{hr:.15}]});cifra('1',mx-10,my-1.42*505,1.15,'r');
som(hx,hy,150);persona('tu',{x:hx,y:hy,k:1.7,pack:1,turn:.45,wide:.8,mouth:'o',look:[.7,-.6],brow:1,hands:[[-74,-60],[66,-84]]});}