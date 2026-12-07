// portada 1: de día, desde la calle: Linus con los prismáticos en LA VENTANA; abajo, sus amigos pasan en bici y corriendo
shot(190, null, null, L => { dorf_(); const w = WIN(); const c = enVentana(linus, L); mitFernglas(c, L, .55); cara(c, L.T, { expr: 'sad', mouth: 'wavy' });
  const L2 = { ...L, lt: 0 }; radeln(ben, L2, BIKES[0], -3.2, 3.6, PI / 2, 0, 0, { mouth: 'laugh' }); corre(mila, L2, 3.6, 2.4, PI / 2 + .4, 0, 2); corre(hanna, L2, 6.2, 4.6, PI / 2 + .3, 0, 4);
  cam([.8, 2.6, 15.5], [0, 5.4, -6], 54); });
// portada 2: de noche: Linus en la ventana encendida, los vecinos con linternas buscando abajo
shot(200, null, null, L => { night(2); use('D'); mond(30); const w = WIN(); const c = enVentana(linus, L); mitFernglas(c, L, .55); cara(c, L.T, { expr: 'determined', mouth: 'flat' }); lp(1, w.x, w.y + .4, w.z + 2.5, 6, 0xffc070, 8);
  const L2 = { ...L, lt: 0 }; [[foerster, -2.6, -1, PI + .5], [baeuerin, 3, -2.4, PI - .5], [OLD[0], -6, -3.4, PI + .3]].forEach(([p, x, z, ry], i) => { anda(p, L2, x, z, ry, 0, i, { expr: 'worried', mouth: 'o' }); conLampe(p, L, i, { sweep: 0, down: 2.5 }); });
  cam([.6, 2.6, 14], [0, 5.4, -6], 54); });
// portada 3 (vista por los prismáticos): de noche, Emil dormido arriba en el Hochsitz abrazado a su peluche, iluminado por la linterna de abajo; luna detrás
shot(210, null, null, L => { night(1); use('FD'); const hs = HSW(); const b = HSB(.4); const c = sit(emil, b.x, SEAT, b.z, HRY, L, { headX: .45, headZ: .3, aLx: 1.1, aRx: 1.1, aLz: -.5, aRz: -.5, aLe: 1.3, aRe: 1.3 }); cara(c, L.T, { eyes: 'closed', mouth: 'smile', noBlink: true }); attach(KUSCHEL, c.spine, [0, .8, 1], [0, 0, 0], .7);
  zzz(c, L); lp(0, b.x, 10.6, b.z + 2.2, 20, 0xfff0c0, 10); lp(1, b.x, 12, b.z + 5, 12, 0x8aa8ff, 14);
  cam([b.x - 2.8, 9.8, b.z + 11], [b.x, 9.4, b.z], 40); });
// portada 3 (fondo): Linus en su ventana de noche, de cerca, con los prismáticos en los ojos
shot(220, null, null, L => { night(2); use('D'); mond(30); const w = WIN(); const c = enVentana(linus, L); mitFernglas(c, L, 1); cara(c, L.T, { expr: 'determined', mouth: 'flat' }); lp(1, w.x, w.y + .4, w.z + 2.5, 8, 0xffc070, 8);
  cam([w.x + .3, w.y + .1, w.z + 7], [w.x, w.y + .1, w.z], 44); });
S.sort((a, b) => a.t0 - b.t0); for (let i = 0; i < S.length; i++) S[i].t1 = i + 1 < S.length ? S[i + 1].t0 : 1e9; S[S.length - 5].t1 = 190;
