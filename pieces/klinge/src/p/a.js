shot(0, 'Z', null, L => { stSet({ c: V(0, 0, 20) }); put(held, 0, 0, 20, 0); actuar(held, 0, [[0, guardP()]], { T: L.T }); holdSw(HSW, held); cara(held, L.T, { expr: 'determined' }); put(freund, 5, 0, 20, -.3); actuar(freund, 0, [[0, raiseP()]], { T: L.T }); holdSw(FSW, freund); put(ritter, -5.5, 0, 20, .3); holdSw(RSW, ritter); actuar(ritter, 0, [[0, guardP()]], { T: L.T });
  cm([0, 7, 36, 0, 5, 20, 40], [0, 7, 34, 0, 5, 20, 40], L.k); });
shot(2, 'F', null, L => { keSet(); show(DR.g, KEX, 0, -60, 0); DR.pose(L.T, { lower: 0, open: .3 }); cm([KEX + 30, 18, -10, KEX, 18, -60, 50], [KEX + 28, 18, -12, KEX, 18, -60, 50], L.k); });
shot(4, 'R', null, L => { keSet(); show(DR.g, KEX, 0, -60, 0); DR.pose(L.T, { lower: 1, open: .8 }); cm([KEX + 6, 8, -20, KEX, 8, -50, 50], [KEX + 6, 8, -20, KEX, 8, -50, 50], L.k); });
shot(6, 'C', null, L => { stSet({ gold: true, c: V(0, 0, -86) }); sit(koenig, 0, ESTR.seat.y, -89, 0, L, { aRx: .6, aRe: 1 }); holdSw(KSW, koenig, 'R', .2); cara(koenig, L.T, { expr: 'smug' }); for (let i = 0; i < 2; i++) { put(WACH[i], (i ? 1 : -1) * 8, 3, -84, 0); }
  cm([0, 10, -60, 0, 9, -89, 44], [0, 10, -62, 0, 9, -89, 44], L.k); });
shot(8, 'C', null, L => { stSet({ c: V(0, 0, 0) }); put(held, 0, 0, 10, 0); holdSw(HSW, held, 'R', 1.2); actuar(held, 0, [[0, { aRx: 1.3, aRe: .6 }]], { T: L.T }); onBody(held, 7, .3, .1, 40, L.k); });
