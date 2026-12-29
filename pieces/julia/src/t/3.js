const vit = [PAST[0], PASTM, PIM, REP, SAL, OVO[0], CAMPA, PRATO, BRIG[0], BRIG[1], FORMA[0], COCO1, CRON, CEL, ANEL, CHA, ROL, MEGA, LEQ[0], OCS[1], LAMPI, LUPA, CART, PINS[0], PINS[1], GORRO, GARFO, BAND, BINO, NOTA[0], GUARD[0]];
tt(40, L => { cantina(); vit.forEach((o, i) => show(o, -7.5 + (i % 6) * 3, 14 - Math.floor(i / 6) * 3.2, 6, .3)); cam([0, 7, 28], [0, 7, 0], 46); sh([0, 4, 5], 20, 160); });
tt(41, L => { cid('dia'); show(BEM, -4, 0, 4); show(SEXTA, -8, 0, 14); show(NATAL, -2, 0, 14); show(PRE2, 5, 0, 14); show(PRE4, 11, 0, 14); show(SOF, -4, 0, 22); show(GIL, 7, 0, 8); show(ESG, 3, 0, 24); cam([0, 8, 48], [0, 6, 0], 46); sh([0, 4, 15], 24, 200); });
tt(42, L => { jantar(L, 'ruhe', 'lieb', 'denk', 'froh'); qd([julia, joao], { yaw: .05, pitch: .1, fov: 40 }, L); });
tt(43, L => { cantina(); jato(L.T, [-3, 5, 2], [4, 5, 2], 1.4); cam([0, 6, 16], [0, 5, 0], 40); });
