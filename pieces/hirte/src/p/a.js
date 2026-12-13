shot(0, 'Z', null, L => { platz(L, { dusk: 1 }); orbit(V(0, 30, -8), 62, .15, .02, 46); sh(V(0, 0, 0), 90); });
shot(2, 'W', null, L => { platz(L, { dusk: 1, pose: hirtP(L.T, 'look') }); orbit(HEADP(), 30, 0, -.12, 40); sh(V(0, 30, -8), 50); });
shot(4, 'W', null, L => { platz(L, { night: 1, pose: hirtP(L.T, 'blow') }); schwarm(L, 0, -8, 30, 26, 24); orbit(V(0, 30, -8), 60, .3, .05, 50); sh(V(0, 20, -8), 90); });
shot(6, 'W', null, L => { platz(L, { dusk: 1, pose: hirtP(L.T, 'lift') }); put(ich, 0, 0, 24, PI); cara(ich, L.T, { expr: 'worried' }); orbit(V(0, 14, 18), 34, PI + .2, -.25, 50); sh(V(0, 0, 10), 40); });
shot(8, 'W', null, L => { platz(L, { night: 1 }); GW.open(.9); orbit(V(GWX, 4, WZ), 20, .3, .5, 44); sh(V(GWX, 0, WZ), 30); });
