// portada 1: de día, desde la calle: Linus con los prismáticos en LA VENTANA; abajo, sus amigos pasan en bici y corriendo
shot(190, null, null, L => { dorf_(); const w = WIN(); const c = enVentana(linus, L); mitFernglas(c, L, .55); cara(c, L.T, { expr: 'sad', mouth: 'wavy' });
  const L2 = { ...L, lt: 0 }; radeln(ben, L2, BIKES[0], -3.2, 3.6, PI / 2, 0, 0, { mouth: 'laugh' }); corre(mila, L2, 3.6, 2.4, PI / 2 + .4, 0, 2); corre(hanna, L2, 6.2, 4.6, PI / 2 + .3, 0, 4);
  cam([.8, 2.6, 15.5], [0, 5.4, -6], 54); });
// portada 2: de noche: Linus en la ventana encendida, los vecinos con linternas buscando abajo
shot(200, null, null, L => { night(2); use('D'); mond(30); const w = WIN(); const c = enVentana(linus, L); mitFernglas(c, L, .55); cara(c, L.T, { expr: 'determined', mouth: 'flat' }); lp(1, w.x, w.y + .4, w.z + 2.5, 6, 0xffc070, 8);
  const L2 = { ...L, lt: 0 }; [[foerster, -2.6, -1, PI + .5], [baeuerin, 3, -2.4, PI - .5], [OLD[0], -6, -3.4, PI + .3]].forEach(([p, x, z, ry], i) => { anda(p, L2, x, z, ry, 0, i, { expr: 'worried', mouth: 'o' }); conLampe(p, L, i, { sweep: 0, down: 2.5 }); });
  cam([.6, 2.6, 14], [0, 5.4, -6], 54); });
S.sort((a, b) => a.t0 - b.t0); for (let i = 0; i < S.length; i++) S[i].t1 = i + 1 < S.length ? S[i + 1].t0 : 1e9; S[S.length - 3].t1 = 190;
