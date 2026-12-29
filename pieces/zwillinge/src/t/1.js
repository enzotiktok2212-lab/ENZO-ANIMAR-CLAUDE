let TI = 0; const XX = f => shot(TI++, '', '', L => f(L));
const poe = (L, c, x, z, ry = 0, y = 0, m = 'froh') => { steht(c, x, z, ry, L, 'ruhe', { y }); MI(c, L, m); };
XX(L => { garten(); poe(L, theo, -1.4, 6, .2); poe(L, frieda, 1.4, 6, -.2); cam([0, 4.0, 15], [0, 3, 0], 40); sh([0, 0, 6], 10, 60); });
XX(L => { garten(); poe(L, prinz, -1.6, 6, .3); poe(L, prinzH, 1.6, 6, -.2); cam([0, 4.5, 17], [0, 3.6, 0], 40); sh([0, 0, 6], 10, 60); });
XX(L => { garten(); poe(L, friedaE, -1.6, 6, .5); poe(L, friedaL, 1.6, 6, -.2); cam([0, 4.5, 17], [0, 3.6, 0], 40); sh([0, 0, 6], 10, 60); });
XX(L => { garten(); steht(theo, -1.4, 6, .2, L); MI(theo, L, 'schrei'); mampf(theo, L, -1); steht(frieda, 1.5, 6, -.2, L, pBaeh); MI(frieda, L, BAEH); zwick(theo, L, .3, { s: -1 }); cam([0, 4.4, 15], [0, 3.6, 0], 40); sh([0, 0, 6], 10, 60); });
XX(L => { garten({ stuhl: 1 }); show(GAR.PO, 0, 0, 3); sitz(theoS, { x: -.6, y: 1.0, z: 3.4, ry: 0 }, L, HANDZU, { bein: 'lang' }); MI(theoS, L, 'froh'); show(DECKE, 5, 2, 3); show(BUCH, 3, 3, 8); show(TUETE, 3, 5, 8); show(BECH, 4, 5, 8); cam([0, 6.4, 17], [0, 2.6, 2], 44); sh([0, 0, 3], 12, 60); });
XX(L => { klasse(); const p = KL.PL[1]; sitz(friedaE, { x: p.x, y: 1.6, z: p.z, ry: 0 }, L, HANDZU); MI(friedaE, L, 'froh'); cam([3, 5.5, 14], [0, 3.6, 3], 40); sh([0, 0, 3], 12, 60); });
