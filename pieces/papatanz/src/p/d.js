// ---------- d: kétchup y almohada de dinero, la nueva regla, el baile propio, la patata más rica del mundo (102 – 123,2 s) ----------
// estantería llena de kétchup otra vez
function regalVoll() { const s = HO.shelf; s.updateMatrixWorld(true); [KETCH, KETCH2, KETCH3].forEach((o, i) => { const p = V(-2.2 + i * 2.2, 5.2, 0).applyMatrix4(s.matrixWorld); show(o, p.x, p.y, p.z, s.rotation.y, 1.1); }); }

// 1 «In dieser Nacht hatte sie wieder Ketchup.»: de noche, en la cueva; estantería llena y ella, redonda, bebe kétchup feliz
shot(wt('In', 1, 101.9), 'F', null, L => { cueva(L, { night: 1 }); regalVoll(); pf(L, HOX - 3, 0, -1, .4, 1.6, 'idle', { pose: { arms: [[.3, .4, .3], [2.2, -.3, 1.6]] }, face: { eyes: 'happy', mouth: 'grin' } });
  const h = PF.face.getWorldPosition(V(0, 0, 0)); show(STREU, HOX + 2.5, 0, 1, 0, 1.2);
  cm([HOX + 6, 5, 14, HOX - 5, 5, -3, 46], [HOX + 5, 5, 12.5, HOX - 5, 5, -3, 46], L.k); sh(V(HOX - 3, 0, -1), 20); }, [[0, 'flash', .3], [.1, 'crickets', .3], [.4, 'gulp', .4]]);
// 2 «Und ein neues Kissen.»: se tumba sobre una almohada nueva
shot(wt('Und', 1, 103.4), 'S', null, L => { cueva(L, { night: 1 }); const b = HO.bedMark.position; show(KISSG, HOX + b.x - 3, 0, b.z, .3, 2.2); pf(L, HOX + b.x + 1, 2.2, b.z, 0, 1.4, 'idle', { face: { eyes: 'half', mouth: 'smile' } }); PF.root.rotation.set(0, PI / 2 + .3, PI / 2);
  cm([HOX + b.x + 2, 7, b.z + 12, HOX + b.x, 1.5, b.z, 46], [HOX + b.x + 1.5, 6.5, b.z + 10.5, HOX + b.x, 1.5, b.z, 46], L.k); sh(V(HOX + b.x, 0, b.z), 20); }, [[0, 'slide', .3], [.2, 'pillow_fluff', .45]]);
// 3 «Aus Geld.»: golpe de zoom: la almohada está hecha de billetes; ella ronca feliz
shot(wt('Aus', 1, 104), 'Z', 'punch', L => { cueva(L, { night: 1 }); const b = HO.bedMark.position; show(KISSG, HOX + b.x - 3, 0, b.z, .3, 2.2); pf(L, HOX + b.x + 1, 2.2, b.z, 0, 1.4, 'idle', { face: { eyes: 'closed', mouth: 'smile' } }); PF.root.rotation.set(0, PI / 2 + .3, PI / 2);
  zzzAt(V(HOX + b.x - 1, 6, b.z), L.T); cm([HOX + b.x - 1, 4.5, b.z + 7, HOX + b.x - 3, 1.5, b.z, 44], [HOX + b.x - 1.5, 4, b.z + 5.5, HOX + b.x - 3, 1.5, b.z, 42], L.k, easeOut); }, [[0, 'impact', .35], [.1, 'snore', .4]]);
// 4 «Jetzt haben wir eine neue Regel.»: de día, el alcalde en el escenario anuncia la regla nueva; NEUE REGEL
shot(wt('Jetzt', 1, 104.8), 'W', null, L => { stadt(L, { rain: .9 }); put(bm, 0, 3.1, -207, 0); actuar(bm, L.lt, [[0, 'point']], { T: L.T }); cara(bm, L.T, { expr: 'talk' });
  crowdAt(L, 0, -190, 12, 3, 12, 31, { mode: 'clap' }); badge('gold', 'NEUE REGEL', W * .5, H * .2, clamp((L.lt - .4) / .2)); cm([4, 8, -176, 0, 6, -205, 46], [3, 7.5, -180, 0, 6, -205, 46], L.k); sh(V(0, 0, -200), 35); }, [[0, 'swipe', .3], [.2, 'mic_feedback', .3], [.5, 'crowd_murmur', .3]]);
// 5 «Jedes Mal, wenn du»: una niña baila el baile de Papa Frita en la calle
shot(wt('Jedes', 1, 106.3), 'I', null, L => { stadt(L); const c = EX[2]; put(c, -4, 0, 30, .3); tanz(c, L, 0, { sync: true }); onBody(c, 15, .35, .1, 44, L.k, 12.5, .2); sh(V(-4, 0, 30), 25); }, [[0, 'iris', .3], [.2, 'music_pop', .3]]);
// 6 «den Papa-Frita tanzt,»: golpe de zoom a su cara feliz, el billete le cae en la mano
shot(wt('den', 1, 107), 'C', 'punch', L => { stadt(L); const c = EX[2]; put(c, -4, 0, 30, .3); tanz(c, L, 0, { sync: true, k: .6 }); scheinZu(c, L, .1, .5); onBody(c, 10, .3, .06, 44, L.k, 8, .2); sh(V(-4, 0, 30), 20); }, [[0, 'whoosh_fast', .4], [.5, 'pling', .4]]);
// 7 «gibst du ihr 1 Euro.»: lanza la moneda de 1 € hacia la colina; 1 €
shot(wt('gibst', 1, 108.3), 'R', null, L => { stadt(L); const c = EX[2]; put(c, -4, 0, 30, PI + .2); actuar(c, L.lt, [[0, { aRx: -1.2, aRe: .8, twist: -.3 }], [.25, { aRx: 2.7, aRe: .1, twist: .3, lean: .2 }]], { T: L.T }); cara(c, L.T, { expr: 'happy' });
  if (L.lt > .27) muenzeFlug(V(-4, 7, 28), V(0, 70, -140), (L.lt - .27) / 1, 14, .7); else inHand(MUENZE, c, 'R', .5, .2, .6);
  badge('green', '1 €', W * .5, H * .2, clamp(L.lt / .2)); cm([2, 4, 42, -3, 6, 20, 46], [1, 5, 40, -2, 9, 0, 46], L.k); sh(V(-4, 0, 30), 25); }, [[0, 'spin_whoosh', .3], [.25, 'throw_whoosh', .45]]);
// 8 «Oma ist pleite.»: la abuela vuelve los bolsillos del revés delante de su única panadería; le sale una polilla
shot(wt('Oma', 1, 109.5), 'B', null, L => { stadt(L, { rain: .5 }); const h = FH.H[4]; put(oma, -20, 0, h.z + 3, 1.1); actuar(oma, L.lt, [[0, 'shrug']], { T: L.T }); cara(oma, L.T, { expr: 'worried' }); dust(V(-19.5, 2.4, h.z + 4), .3, L.lt, 6, .6);
  badge('red', '0 €', W * .5, H * .2, clamp((L.lt - .2) / .2)); cm([-8, 7, h.z + 15, -20, 4, h.z + 2, 46], [-9, 6.5, h.z + 13, -20, 4.2, h.z + 2, 44], L.k); sh(V(-20, 0, h.z + 3), 20); }, [[0, 'whoosh_soft', .3], [.3, 'sad_trombone', .35]]);
// 9 «Der Postbote läuft wieder zu Fuß.»: el cartero camina con la saca, sudando
shot(wt('Der', 1, 110.5), 'S', null, L => { stadt(L, { rain: .6 }); const p = caminar(post, L.lt, { x: 6, z: 20, ry: 0, speed: 3, T: L.T, tired: 1 }); cara(post, L.T, { expr: 'bored' }); sweat(post, L.T);
  cm([p.x + 7, 4, p.z + 12, p.x, 3.5, p.z, 46], [p.x + 6, 4, p.z + 11, p.x, 3.5, p.z, 46], L.k); sh(V(p.x, 0, p.z), 25); }, [[0, 'slide', .3], [.1, 'footsteps', .45], [.6, 'sigh', .3]]);
// 10 «Und Papa Frita?»: atardecer: la cámara sube hacia la cima de la colina; ?
shot(wt('Und', 1, 111.9), 'Z', 'slow', L => { stadt(L, { dusk: 1, rain: .6 }); BAD_.push({ kind: 'q', text: '?', x: W * .5, y: H * .3, s: spring(clamp(L.lt / .3) * 1.6), a: 1, on: true });
  cm([0, 8, 60, 0, 30, -300, 40], [0, 20, 30, 0, 115, -460, 28], L.k); }, [[0, 'whoosh_up', .3]]);
// 11 «Sie tanzt jetzt ihren eigenen Tanz.»: en la cima, redonda y feliz, baila su propio baile (giros y saltitos) bajo la lluvia de euros
shot(wt('Sie', 1, 113), 'F', null, L => { gipf(L, { dusk: 1, rain: 1 }); pf(L, GIX, 0, 14, L.T * 2.2, 1.6, 'dance', { bpm: 8.5, face: { eyes: 'happy', mouth: 'grin' } }); PF.root.position.y += Math.abs(Math.sin(L.T * 4.25)) * .8;
  cm([GIX + 8, 5, 32, GIX, 5, 14, 46], [GIX + 6, 5, 29, GIX, 5, 14, 46], L.k); sh(V(GIX, 0, 14), 20); }, [[0, 'flash', .3], [.1, 'party_horn', .35], [.4, 'pling', .3]]);
// 12 «Ah, Papa Frita,» (voz original): canta en la cima con los brazos abiertos; abajo, el pueblo
shot(wt('Ah', 1, 114.6), 'I', null, L => { gipf(L, { dusk: 1, rain: .9 }); pf(L, GIX, 0, 14, 0, 1.6, 'sing', { pose: { arms: [[2.4, .9, .2], [2.4, -.9, .2]] }, face: { eyes: 'happy', mouth: 'open' } }); notes(PF.face.getWorldPosition(V(0, 0, 0)).add(V(0, 2, 0)), L.T, 6, 1);
  cm([GIX - 10, 3, 34, GIX, 6, 14, 48], [GIX - 8, 3, 31, GIX, 6.5, 14, 48], L.k); sh(V(GIX, 0, 14), 20); }, [[0, 'iris', .3], [.2, 'sparkle', .35]]);
// 13 «bien saladita!»: su cara de cerca, guiña un ojo
shot(wt('bien', 1, 115.9), 'R', null, L => { gipf(L, { dusk: 1, rain: .8 }); pf(L, GIX, 0, 14, 0, 1.6, 'sing', { face: { eyes: L.lt > .6 ? 'happy' : 'open', mouth: 'open' } }); const h = PF.face.getWorldPosition(V(0, 0, 0));
  cm([h.x + 2, h.y, h.z + 9, h.x, h.y, h.z, 44], [h.x + 1.5, h.y, h.z + 7.5, h.x, h.y, h.z, 42], L.k); }, [[0, 'spin_whoosh', .3], [.6, 'ding', .35]]);
// 14 «Papa Fritas,» (canción): en el escenario de la plaza, ella baila y todo el pueblo con ella
shot(wt('Papa', 1, 117.3), 'W', null, L => { stadt(L, { dusk: 1, rain: 1.2 }); pf(L, 0, 3.1, -207, 0, 1.6, 'dance', { sync: true }); tanzCrowd(L, 0, -186, 16, 3, 14, 33, { sync: true });
  cm([0, 10, -160, 0, 6, -200, 46], [0, 9, -166, 0, 6, -202, 46], L.k); sh(V(0, 0, -195), 40); }, [[0, 'swipe', .3], [.1, 'crowd_cheer', .4]]);
// 15 «Papa Papa Fritas,»: la abuela, el cartero y Lukas bailan en primera fila
shot(wt('Papa', 1, 118.5), 'S', null, L => { stadt(L, { dusk: 1, rain: 1.2 }); pf(L, 0, 3.1, -207, 0, 1.6, 'dance', { sync: true }); put(oma, -5, 0, -192, .1); put(post, 0, 0, -191, 0); put(lukas, 5, 0, -192, -.1); [oma, post, lukas].forEach((c, i) => tanz(c, L, i, { sync: true }));
  cm([2, 5, -176, 0, 5, -196, 46], [1, 5, -179, 0, 5, -196, 46], L.k); sh(V(0, 0, -192), 30); }, [[0, 'slide', .3], [.2, 'cash_reg', .3]]);
// 16 «una,»: desde arriba, la plaza entera bailando el mismo paso
shot(wt('una', 1, 119.8), 'B', null, L => { stadt(L, { dusk: 1, rain: false }); pf(L, 0, 3.1, -207, 0, 1.6, 'dance', { sync: true }); tanzCrowd(L, 0, -186, 22, 3, 16, 34, { sync: true });
  billsAlong(60, L.T, (i, T) => { const r = RNG(i * 3 + 4), k = (T * .4 + i / 60) % 1; return [(r() - .5) * 40, 30 - k * 30, -195 + (r() - .5) * 40, 1.6]; });
  cm([0, 46, -180, 0, 0, -195, 50], [0, 42, -182, 0, 0, -195, 50], L.k); }, [[0, 'whoosh_soft', .3], [.1, 'crowd_cheer', .35]]);
// 17 «dos!»: golpe de zoom: ella con los brazos arriba; confeti y monedas
shot(wt('dos', 1, 120.4), 'C', 'punch', L => { stadt(L, { dusk: 1, rain: 1.3 }); pf(L, 0, 3.1, -207, 0, 1.6, 'cheer', {}); confetti(V(0, 16, -204), 0, L.lt, 70); coinBurst(V(0, 6, -204), 0, L.lt, 20);
  cm([0, 7, -186, 0, 8, -207, 46], [0, 7.5, -192, 0, 8, -207, 46], L.k, easeOut); }, [[0, 'impact', .45], [.05, 'party_horn', .4]]);
// 18 «Sie ist die reichste»: sentada en lo alto de una montaña de billetes, con su salero dorado y su kétchup
shot(wt('Sie', 1, 120.9), 'F', null, L => { gipf(L, { dusk: 1, rain: 1.2 }); [[0, 0, 6.5], [-6, 3, 4.5], [6, 2, 4.5], [0, -5, 4]].forEach(([x, z, s], i) => show(HAUF[i], GIX + x, 0, 14 + z, i, s)); pf(L, GIX, 9.5, 14, 0, 1.6, 'idle', { pose: { arms: [[1.8, .4, .8], [1.2, -.4, .6]], legs: [[1.4, 1.4], [1.4, 1.4]] }, face: { eyes: 'happy', mouth: 'grin' } });
  show(STREU, GIX + 2.6, 10, 16, L.T, 1.2); show(KETCH, GIX - 2.6, 9.6, 16, 0, 1); cm([GIX + 5, 12, 34, GIX, 12, 14, 46], [GIX + 4, 12.5, 30, GIX, 12.5, 14, 44], L.k); }, [[0, 'flash', .3], [.1, 'coins', .4], [.4, 'shimmer', .35]]);
// 19 «Kartoffel der Welt.»: la cámara se aleja y sube: la colina, el pueblo, y los euros siguen lloviendo
shot(wt('Kartoffel', 1, 121.5), 'Z', null, L => { gipf(L, { dusk: 1, rain: 1.4 }); [[0, 0, 6.5], [-6, 3, 4.5], [6, 2, 4.5], [0, -5, 4]].forEach(([x, z, s], i) => show(HAUF[i], GIX + x, 0, 14 + z, i, s)); pf(L, GIX, 9.5, 14, 0, 1.6, 'cheer', {});
  cm([GIX + 4, 14, 30, GIX, 12, 14, 46], [GIX + 10, 40, 80, GIX, 10, 10, 50], L.k, easeOut); }, [[0, 'whoosh_up', .35], [.2, 'crowd_cheer', .35], [.9, 'cash_reg', .35]]);
