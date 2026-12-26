shot(0,'','',L=>{ haarburg('gold',{az:.5}); riesin(L,'winken'); mimik(vane,L.T,L.lt,'lach'); volk(L,{n:12,pr:4,z:16,dx:4.4,dz:4.6,K:'winken',M:'froh'}); cam([0,10,50],[0,24,-40],48); sh([0,0,0],60,240); });
shot(2,'','',L=>{ haarburg('gold',{az:.5}); HBG.WD.visible=false; riesin(L,'winken',{y:-70,z:-300,s:32}); mimik(vane,L.T,L.lt,'lach'); volk(L,{n:12,pr:4,z:16,dx:4.4,dz:4.6,K:'winken',M:'froh'}); cam([0,10,50],[0,24,-40],48); sh([0,0,0],60,240); });
shot(4,'','',L=>{ haarburg('gold',{az:.5}); HBG.WD.visible=false; riesin(L,'winken',{y:-60,z:-260,s:30}); mimik(vane,L.T,L.lt,'lach'); cam([0,60,150],[0,42,-100],44); sh([0,0,0],130,300); });
shot(6,'','',L=>{ zimmer('WAX'); steht(kosm,0,0,0,L,'ruhe'); mimik(kosm,L.T,L.lt,'froh'); rahm([[kosm,'bust']],{},L); sh([0,0,0],16,60); });
shot(8,'','',L=>{ zimmer('FIT'); steht(vane,0,0,0,L,'ruhe'); mimik(vane,L.T,L.lt,'froh'); rahm([[vane,'bust']],{yaw:.3},L); sh([0,0,0],16,60); });
shot(10,'','',L=>{ haarburg('gold'); steht(meis,0,10,0,L,'zeig'); mimik(meis,L.T,L.lt,'froh'); rahm([meis],{yaw:.1},L); sh([0,0,10],20,200); });
shot(12,'','',L=>{ haarburg('gold'); steht(bruno,-2,10,0,L,'huefte'); mimik(bruno,L.T,L.lt,'stolz'); steht(ole,2,10,0,L,'ruhe'); mimik(ole,L.T,L.lt,'froh'); oel(ole,true); rahm([bruno,ole],{yaw:.1},L); sh([0,0,10],20,200); });
shot(14,'','',L=>{ haarburg('gold'); hahn.root.visible=true; hahn.root.position.set(0,1.6,14); hahn.leb(L.T,{muetze:1,auf:[.8,.1]}); show(KISTE,0,0,14); steht(tour,3.4,13,0,L,'ruhe'); steht(feu[0],-3.4,13,0,L,'ruhe'); rahm([tour,feu[0]],{yaw:.1},L); sh([0,0,10],20,200); });
