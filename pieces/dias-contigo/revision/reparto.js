function cuadro(t){const g=C.createLinearGradient(0,0,0,H);g.addColorStop(0,'#bfe6f5');g.addColorStop(1,'#f6e3c4');C.fillStyle=g;C.fillRect(0,0,W,H);
const a=1.6;for(const[x,y,w]of[[190,640,130],[540,640,130],[890,640,130],[150,1130,110],[400,1130,110],[650,1130,110],[900,1130,130]])sombra(x,y,w);
persona('tu',{x:190,y:640,k:a,pack:1,turn:.3});
persona('mama',{x:545,y:640,k:1.42,mouth:'big',hands:[[-60,-136],[92,-272]]});
persona('amigo',{x:890,y:640,k:a,mouth:'big',turn:-.1,hands:[[-88,-150],[58,-67]],ho:[{g:1},{}]});
persona('senor',{x:150,y:1130,k:1,turn:.6,...paso(.1,34,118)});
persona('mujer',{x:400,y:1130,k:1,turn:.6,...paso(.35,34,124)});
persona('joven',{x:650,y:1130,k:1,turn:.6,mouth:'flat',shut:.4,lid:1,...paso(.6,34,124)});
perro(890,1130,1.15);
persona('tu',{x:200,y:1640,k:1.5,turn:.8,lean:.25,mouth:'cry',tear:1,brow:1,...paso(.05,56,74,1)});
persona('tu',{x:540,y:1640,k:1.5,wide:1,mouth:'o',pack:1,look:[0,-.3],hands:[[-78,-104],[78,-104]]});
persona('tu',{x:880,y:1640,k:1.5,turn:.8,lean:.25,mouth:'cry',tear:1,brow:1,...paso(.35,56,74,1)});
}
