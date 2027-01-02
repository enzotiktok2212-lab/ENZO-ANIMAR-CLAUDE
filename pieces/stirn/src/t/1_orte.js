const LL=[
 L=>{ hof('morgen'); sh([0,4,-4],30); cam([0,5,26],[0,8,-10],52); },
 L=>{ hof('tag'); sh([-7,2,0],16); cam([-4,4,14],[-7.6,3,0],44); },
 L=>{ stadtO('tag'); sh([0,4,0],40); cam([0,4,30],[0,16,-20],62); },
 L=>{ stadtO('abend'); sh([8,8,-16],34); cam([2,5,10],[9,17,-24],58); },
 L=>{ stadtO('morgen',{schnee:1,turm:0}); sh([0,4,0],40); cam([-3,5,24],[4,13,-20],60); },
 L=>{ geburtO(); sh([0,2,3],12); cam([0,5,15],[0,3.6,0],48); },
 L=>{ zimmerO(); sh([0,2,2],14); cam([0,7,18],[0,4,0],52); },
 L=>{ torO(); sh([0,6,4],22); cam([0,4,26],[0,8,0],54); },
 L=>{ hoehleO({}); sh([0,6,4],30); DS(0,0,-12,0,1.0,L,{jaw:.5,glut:.8,fl:.8}); steht(ti,0,10,PI,L,'ruhe'); cam([0,4,24],[0,9,-10],58); },
 L=>{ hoehleO({spalt:1,offen:1,sky:'morgen'}); sh([0,6,4],30); cam([0,3,20],[0,26,-8],62); },
 L=>{ himmelO(); sh([0,4,-6],26); GT.forEach((c,i)=>{ const a=-1.15+i*2.3/11; steht(c,Math.sin(a)*12,3-Math.cos(a)*12,-a,L,'ruhe'); MI(c,L,'ernst'); }); cam([0,7,26],[0,6,-8],50); },
 L=>{ himmelO({pool:1}); sh([0,2,2],16); [0,2,7,9].forEach((i,j)=>{ steht(GT[i],[-4.4,-1.6,1.6,4.4][j],[1,3,3,1][j],0,L,'ruhe',{y:-2.2}); MI(GT[i],L,'genuss'); }); cam([0,7,20],[0,2.6,0],46); } ];
LL.forEach((f,i)=>shot(i,'','',f));
