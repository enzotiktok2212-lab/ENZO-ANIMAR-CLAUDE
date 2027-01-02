const DP = [0, 0, -13.5], DRAG = (L, o, p = DP, ry = 0, s = 1.0) => DS(p[0], p[1], p[2], ry, s, L, o);
[.3,.45,.55,.65,.75,.85].forEach((n,i)=>shot(i,'','',L=>{ hoehleO({ key: 60, kx: 4, kz: 8, fe: 260, rueck: 260 }); DRAG(L,{neig:n,jaw:i%2?1:.1,glut:i%2?1:0,lid:.75,fl:.8},[0,0,-14]); steht(ti,0,9,PI,L,'ruhe'); cam([0,3.4,18],[0,8,-4],52); sh([0,6,-4],26); }));
