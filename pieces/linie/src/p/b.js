// ---------- b: mi casa en la línea y la semana (24,5 – 59 s) ----------
// yo tumbado en la cama partida (boca arriba, cabeza en la almohada)
function enBett(L, o = {}) { const c = put(ich, ZIX + (o.x ?? 0), 4.05, -2.6, 0); c.root.rotation.x = -PI / 2; actuar(c, 0, [[0, { aLx: o.aLx ?? .1, aRx: o.aRx ?? .1, aLz: o.aLz ?? .15, aRz: o.aRz ?? .15, aLe: o.aLe ?? 0, aRe: o.aRe ?? 0, headY: o.headY ?? 0 }]], { T: L.T, weight: false }); c.blob.visible = false; return c; }
const DOOR = V(0, 0, -138);
// 23 «Aber mein Haus steht»: plano abierto de mi casa partida, la cámara avanza por la línea; yo delante de la puerta con los brazos abiertos
shot(wt('Aber', 1, 24), 'I', null, L => { strasse(L); herds(L, { z0: 40, z1: -80 }); put(ich, 0, 0, -134, 0); actuar(ich, L.lt, [[0, { aLz: 1.1, aRz: 1.1, aLx: .3, aRx: .3 }]], { T: L.T }); cara(ich, L.T, { expr: 'worried', mouth: 'grimace' });
  cm([0, 14, -70, 0, 9, -146, 50], [0, 10, -98, 0, 8.5, -146, 50], L.k); sh(V(0, 0, -140), 60); }, [[0, 'iris_in', .4], [.2, 'steps', .3]]);
// 24 «genau auf der Linie.»: la cámara sube por la línea pintada en la fachada, desde el suelo hasta el tejado
shot(wt('genau', 1, 25), 'W', null, L => { strasse(L); put(ich, 4.5, 0, -137, -.5); actuar(ich, L.lt, [[0, 'point_l']], { T: L.T }); cara(ich, L.T, { expr: 'worried' });
  cm([7, 3, -118, 0, 3, -141, 52], [5, 7, -119, 0, 13, -141, 52], L.k); sh(V(0, 0, -140), 30); }, [[0, 'whoosh', .4], [.4, 'brush', .4]]);
// 25 «Halb Karotte,»: la mitad izquierda (naranja, macetas de zanahorias); conejos en la acera con las patas juntas
shot(wt('Halb'), 'S', null, L => { strasse(L, { noPF: true }); hasenAt(L, [[-16, -128, .5], [-11, -126, .2], [-20, -124, .7]], 'clasp');
  orb(L.k, V(-8, 7, -141), null, [30, -.45, .1, 46], [25, -.3, .08, 46]); sh(V(-8, 0, -138), 30); }, [[0, 'pop', .4], [.3, 'boing_metal', .25]]);
// 26 «halb Kartoffel.»: la mitad derecha (amarilla); patatas bailando delante
shot(wt('halb', 2), 'R', null, L => { strasse(L, { noPet: true }); kartsAt(L, [[16, -128, -.5], [11, -126, -.2], [20, -124, -.7]], 'dance');
  orb(L.k, V(8, 7, -141), null, [30, .45, .1, 46], [25, .3, .08, 46]); sh(V(8, 0, -138), 30); }, [[0, 'whoosh_soft', .4], [.3, 'pop', .4]]);
// 27 «Sogar mein Bett liegt auf der Linie.»: mi habitación: la línea por el suelo y la pared, la cama partida; yo tumbado mirando al techo
shot(wt('Sogar'), 'C', null, L => { zimmer(L); enBett(L); cara(ich, L.T, { expr: 'worried', eyes: 'up' });
  cm([ZIX, 16, 12, ZIX, 3, -6, 50], [ZIX, 13, 6, ZIX, 3, -6, 50], L.k); sh(V(ZIX, 0, -4), 20); }, [[0, 'whoosh_up', .4], [.3, 'cloth', .4]]);
// 28 «Mit dem linken Ohr höre ich Petryk,»: primer plano en la almohada, me tapo la oreja izquierda; por la ventana izquierda entra «PETRYK!»
shot(wt('Mit', 1, 29), 'F', null, L => { zimmer(L); enBett(L, { aLx: 2.6, aLe: 2.0, aLz: .4, headY: -.3 }); cara(ich, L.T, { expr: 'grimace_wide', eyes: 'squint', mouth: 'grimace' });
  const k = clamp((L.T - wt('Petryk', 1, 30)) / .25); badge('red', 'PETRYK!', W * .27, H * .3, k, 1, .8);
  cm([ZIX - 6, 12, 2, ZIX, 4.4, -8.6, 44], [ZIX - 5, 11, 0, ZIX, 4.4, -8.6, 44], L.k); sh(V(ZIX, 0, -8), 14); }, [[0, 'swipe', .4], [.5, 'scream', .25]]);
// 29 «mit dem rechten Papa Frita.»: me giro, me tapo la derecha; por la ventana derecha entran notas
shot(wt('mit', 1, 31), 'B', null, L => { zimmer(L); enBett(L, { aRx: 2.6, aRe: 2.0, aRz: .4, headY: .3 }); cara(ich, L.T, { expr: 'grimace_wide', eyes: 'closed', mouth: 'grimace' });
  notes(V(ZIX + 9, 9.5, -13.4), L.T, 6, .8);
  cm([ZIX + 6, 12, 2, ZIX, 4.4, -8.6, 44], [ZIX + 5, 11, 0, ZIX, 4.4, -8.6, 44], L.k); sh(V(ZIX, 0, -8), 14); }, [[0, 'whoosh', .4], [.3, 'music_box', .3]]);
// 30 «Am Montag»: el cartero camina por la línea hacia mi casa con una caja de zanahorias
shot(wt('Am', 1, 32), 'Z', 'punch', L => { strasse(L); const z = lerp(-104, -116, L.k); put(post, 0, 0, z, PI); actuar(post, 0, [[0, { ...walkP(L.T, 0), aLx: -1.2, aRx: -1.2, aLe: .8, aRe: .8 }]], { T: L.T }); cara(post, L.T, { expr: 'happy', mouth: 'smile' });
  POST.push(() => { post.root.updateMatrixWorld(true); attach(KISTE, post.aR.hand, [-.9, -.6, .9], [0, 0, 0], .7); });
  badge('gold', 'MONTAG', W * .5, H * .2, clamp(L.lt / .2), 1, .9);
  cm([5, 6, -132, 0, 4, z, 46], [4, 5.5, -132, 0, 4, z - 3, 46], L.k); sh(V(0, 0, -115), 30); }, [[0, 'zoom_in', .4], [.1, 'steps', .4]]);
// 31 «hat mir der Postbote»: el cartero llama a mi puerta; yo abro
shot(wt('hat', 1, 33), 'S', null, L => { strasse(L, { noGiants: true }); put(post, 1.2, 0, -133, PI); actuar(post, L.lt, [[0, 'knock']], { T: L.T }); talk(post, L.T, L.t0, L.t1, 'happy');
  put(ich, -.8, 0, -138.6, 0); actuar(ich, L.lt, [[0, 'neutral'], [.4, 'shock', { dur: .3 }]], { T: L.T }); cara(ich, L.T, { expr: 'shock', mouth: 'o' });
  cm([-17, 6.5, -132, 0, 4.6, -135.6, 50], [-15.5, 6.2, -133, 0, 4.6, -135.6, 50], L.k); sh(V(0, 0, -134), 20); }, [[0, 'knock', .6], [.4, 'door_open', .4]]);
// 32 «vierzig Karotten»: una caja de zanahorias delante de la puerta; 40 en grande
shot(wt('vierzig'), 'W', null, L => { strasse(L, { noGiants: true }); show(KISTE, -1.6, 0, -133, .2, 1.1);
  put(ich, 1.4, 0, -136, -.4); actuar(ich, L.lt, [[0, 'hands_face']], { T: L.T }); cara(ich, L.T, { expr: 'shock', mouth: 'scream' });
  badge3('gold', '40', V(-1.5, 4.5, -133), clamp(L.lt / .2), 1.1);
  orb(L.k, V(0, 2.8, -134), null, [18, .25, .3, 46], [15, .1, .28, 46]); sh(V(0, 0, -134), 18); }, [[0, 'thud', .5], [.1, 'cash_reg', .35]]);
// 33 «und vierzig Tüten Pommes gebracht.»: además una caja enorme de bolsas de patatas fritas; yo cargándola, me tambaleo
shot(wt('und', 1, 35), 'F', null, L => { strasse(L, { noGiants: true }); show(KISTE, -5, 0, -133, .2, 1.1);
  const w = Math.sin(L.T * 7) * .12; put(ich, 1, 0, -132, -.2 + w); actuar(ich, 0, [[0, { aLx: 1.5, aRx: 1.5, aLe: .6, aRe: .6, crouch: .15, lean: w }]], { T: L.T }); cara(ich, L.T, { expr: 'grimace_wide', mouth: 'grimace_wide' }); sweat(ich, L.T, 2);
  { const a = -.2 + w; show(TUETEN, 1 + Math.sin(a) * 1.9, 1.3, -132 + Math.cos(a) * 1.9, a, .65); }
  badge3('red', '40 TÜTEN', V(1, 10.5, -132), clamp(L.lt / .2), .9);
  orb(L.k, V(0, 4.2, -132), null, [17, -.25, .18, 46], [14, -.1, .15, 46]); sh(V(0, 0, -132), 18); }, [[0, 'thud', .4], [.3, 'steps_heavy', .4], [.6, 'grunt', .3]]);
// 34 «Am Dienstag»: Petryk toma aire, se hincha
shot(wt('Am', 1, 36.9), 'C', null, L => { strasse(L, { noPF: true, petMode: 'idle', petPose: { headX: -.25 * L.k, k: L.k } }); PET.root.scale.setScalar(GS * (1 + .06 * L.k));
  badge('gold', 'DIENSTAG', W * .5, H * .2, clamp(L.lt / .2), 1, .9);
  orb(L.k, V(-58, 48, -190), null, [96, .3, .08, 46], [84, .32, .06, 46]); sh(V(-58, 0, -190), 90); }, [[0, 'inhale', .4], [.2, 'riser', .3]]);
// 35 «hat Petryk so laut geschrien,»: el grito: anillos, la calle tiembla
shot(wt('hat', 1, 37.4), 'Z', 'punch', L => { strasse(L, { noPF: true, shoutAlways: true }); shoutRings(PET, 1); SHAKE = .8;
  orb(L.k, V(-58, 56, -190), null, [60, .45, -.02, 50], [52, .42, -.04, 50]); sh(V(-58, 0, -190), 90); }, [[0, 'scream', .4], [.1, 'impact', .4]]);
// 36 «dass mein linkes Fenster»: mi ventana izquierda vibra con el grito; anillos de sonido sobre el cristal
shot(wt('dass', 1, 38.9), 'R', null, L => { strasse(L, { noPF: true, shoutAlways: true }); SHAKE = .5 + .5 * L.k; const r = RNG(Math.floor(L.T * 30)); HAUS.WL.gl.material.opacity = .85 + r() * .15;
  shoutRings({ head: { getWorldPosition: v => v.set(-8.5, 1, -140.6) }, spec: { scale: 2 } }, .7);
  cm([-6, 6, -124, -8.5, 5.6, -141, 40], [-7, 5.8, -128, -8.5, 5.6, -141, 40], L.k); sh(V(-8, 0, -138), 16); }, [[0, 'glass_rattle', .4], [.2, 'wind', .3]]);
// 37 «zersprungen ist.»: el cristal estalla hacia la calle
shot(wt('zersprungen'), 'I', null, L => { strasse(L, { noPF: true, winBroken: true }); shatter(V(-8.5, 5.6, -140.4), L.t0, L.T, 1);
  cm([-4, 5, -128, -8.5, 5, -141, 46], [-3, 4.6, -125, -8.5, 4.4, -141, 46], L.k); sh(V(-8, 0, -136), 18); }, [[0, 'glass_break', .6], [.05, 'impact', .4]]);
// 38 «Am Mittwoch»: Papa Frita pisa fuerte al ritmo; polvo
shot(wt('Am', 1, 40.7), 'S', null, L => { strasse(L, { noPet: true, pfMode: 'dance' }); dust(V(58, 0, -178), L.t0 + .1, L.T, 10, 3);
  badge('gold', 'MITTWOCH', W * .5, H * .2, clamp(L.lt / .2), 1, .9);
  cm([-4, 60, -80, 56, 34, -190, 50], [4, 56, -92, 58, 36, -190, 50], L.k); sh(V(58, 0, -190), 90); }, [[0, 'swipe', .4], [.2, 'thud', .5]]);
// 39 «hat Papa Frita so wild getanzt,»: el baile salvaje desde la calle: la tierra salta, todo tiembla
shot(wt('hat', 1, 41.3), 'W', null, L => { strasse(L, { noPet: true, pfMode: 'dance' }); SHAKE = .6; dust(V(58, 0, -178), L.t0, L.T, 10, 3); notes(V(58, 50, -190), L.T, 5, 1);
  cm([-6, 46, -20, 50, 36, -186, 50], [0, 40, -50, 56, 38, -190, 50], L.k); sh(V(40, 0, -150), 100); }, [[0, 'whoosh', .4], [.2, 'thud', .5], [.7, 'thud', .5]]);
// 40 «dass meine rechte Wand»: la pared derecha de mi casa se tambalea
shot(wt('dass', 1, 43.5), 'F', null, L => { strasse(L, { noPet: true }); HAUS.wallR.rotation.z = Math.sin(L.T * 22) * .025 * (1 + L.k);
  cm([23, 9, -124, 15, 7, -150, 50], [22, 8.5, -127, 15, 7, -150, 50], L.k); sh(V(16, 0, -146), 24); }, [[0, 'creak', .5], [.4, 'thud', .3]]);
// 41 «umgefallen ist.»: la pared cae de golpe: se ve mi casa por dentro, yo en medio de la línea con cara de pánico
shot(wt('umgefallen'), 'C', null, L => { strasse(L, { noPet: true }); const f = easeIn(clamp(L.lt / .45)); HAUS.wallR.rotation.z = -PI / 2 * f; if (L.lt > .45) dust(V(24, 0, -150), L.t0 + .45, L.T, 10, 2.5);
  put(ich, 7, 1.65, -149, 1.1); actuar(ich, L.lt, [[0, 'shock']], { T: L.T }); cara(ich, L.T, { expr: 'shock', mouth: 'scream' });
  cm([25, 9, -134, 7, 4.5, -151, 52], [24, 8.5, -137, 7, 4.5, -151, 52], L.k); sh(V(16, 0, -148), 26); }, [[.4, 'impact', .6], [.45, 'thud', .5]]);
// 42 «Und am Donnerstag»: el alcalde camina por la línea hacia mi casa, con banda y sombrero de copa
shot(wt('Und', 1, 45.3), 'Z', 'punch', L => { strasse(L, { noGiants: true }); const z = lerp(-108, -120, L.k); put(wendt, 0, 0, z, PI); actuar(wendt, 0, [[0, walkP(L.T, 0)]], { T: L.T }); cara(wendt, L.T, { expr: 'smug', mouth: 'smirk' });
  badge('gold', 'DONNERSTAG', W * .5, H * .2, clamp(L.lt / .2), 1, .85);
  cm([4, 6.5, -134, 0, 4.5, z, 46], [3.5, 6, -134, 0, 4.5, z - 3, 46], L.k); sh(V(0, 0, -118), 30); }, [[0, 'zoom_in', .4], [.1, 'steps_heavy', .4]]);
// 43 «hat der Bürgermeister an meine Tür geklopft.»: el alcalde llama: toc toc toc
shot(wt('hat', 1, 46), 'S', null, L => { strasse(L, { noGiants: true }); put(wendt, .8, 0, -136.6, PI); actuar(wendt, L.lt, [[0, 'knock']], { T: L.T }); cara(wendt, L.T, { expr: 'angry', mouth: 'flat' });
  cm([-16, 7, -131, 0, 5, -136, 48], [-14.5, 6.6, -132, 0, 5, -136, 48], L.k); sh(V(0, 0, -132), 20); }, [[wt('geklopft') - wt('hat', 1, 46), 'knock', .7], [0, 'steps', .3]]);
// 44 «„Morgen entscheidest du.»: el alcalde me señala en la puerta
shot(wt('Morgen', 1, 47), 'W', null, L => { strasse(L, { noGiants: true }); put(wendt, 1, 0, -132, PI - .15); actuar(wendt, L.lt, [[0, 'point']], { T: L.T }); talk(wendt, L.T, L.t0, L.t1, 'angry');
  put(ich, -.6, 0, -138.6, .1); actuar(ich, L.lt, [[0, 'recoil']], { T: L.T }); cara(ich, L.T, { expr: 'worried', mouth: 'grimace' });
  cm([-23, 7, -133.5, 0, 5, -135.3, 48], [-21, 6.6, -134, 0, 5, -135.3, 46], L.k); sh(V(0, 0, -135), 18); }, [[0, 'whoosh_soft', .4], [.2, 'cloth', .3]]);
// 45 «Die andere Seite verlässt die Stadt.»: conejos con maletas caminan tristes hacia la salida del pueblo
shot(wt('Die', 1, 49.2), 'R', null, L => { strasse(L, { noPF: true }); const dz = L.lt * 4; hasenAt(L, grid(9, -18, 30 + dz, 4, 5, 3, 0, .8, 11).map(p => [p[0], p[1], .05]), 'walk', { pose: { face: { eyes: 'sad', mouth: 'frown' } } });
  cm([-14, 5, 70 + dz, -12, 3, 36 + dz, 46], [-12, 4.5, 66 + dz, -12, 3, 36 + dz, 46], L.k); sh(V(-12, 0, 40), 30); }, [[0, 'steps', .4], [.3, 'murmur', .3]]);
// 46 «Für immer.“»: zoom lento a mi cara en la puerta
shot(wt('Für'), 'Z', 'slow', L => { strasse(L, { noGiants: true }); put(ich, 0, 0, -137, 0); actuar(ich, L.lt, [[0, 'hug_self']], { T: L.T }); cara(ich, L.T, { expr: 'cry', mouth: 'frown' }); tears(ich, L.T);
  onFace(ich, 5, .1, 0, 40, L.k, 3.6); sh(V(0, 0, -137), 16); }, [[0, 'riser', .35]]);
// 47 «Das Problem:»: yo con las manos en la cabeza, sudando; la línea a mis pies
shot(wt('Das', 1, 51.5), 'B', null, L => { strasse(L); put(ich, 0, 0, -126, 0); actuar(ich, L.lt, [[0, 'hands_head']], { T: L.T }); cara(ich, L.T, { expr: 'worried', mouth: 'grimace_wide' }); sweat(ich, L.T, 2);
  orb(L.k, V(0, 4, -126), null, [16, .5, -.1, 46], [13, .2, -.05, 46]); sh(V(0, 0, -126), 20); }, [[0, 'braam', .35], [.1, 'gulp_nervous', .4]]);
// 48 «Meine Oma wohnt links.»: mi abuela entre los conejos, con una zanahoria en la mano, saluda
shot(wt('Meine', 1, 52), 'I', null, L => { strasse(L, { noGiants: true }); put(oma, -22, 0, 40, PI / 2 - .2); actuar(oma, L.lt, [[0, 'wave']], { T: L.T }); grin(oma, L.T);
  POST.push(() => { oma.root.updateMatrixWorld(true); attach(KAR, oma.aL.hand, [0, -.6, .3], [.3, 0, 0], .9); });
  hasenAt(L, [[-26, 36, PI / 2 + .3], [-25, 44, PI / 2 + .6], [-19, 46, .6]], 'clasp');
  orb(L.k, V(-22, 3.6, 39.5), null, [18, 1.15, .1, 44], [15, .95, .08, 44]); sh(V(-22, 0, 40), 24); }, [[0, 'iris_in', .4], [.3, 'cartoon_wave', .3]]);
// 49 «Und mein bester Freund Luca wohnt rechts.»: Luca baila con las patatas delante de la Pommesbude
shot(wt('Und', 1, 53.6), 'S', null, L => { strasse(L, { noGiants: true }); put(luca, 22, 0, 32, -PI / 2 + .2); actuar(luca, 0, [[0, { aLx: 2.4 + Math.sin(L.T * 6.6) * .5, aRx: 2.4 - Math.sin(L.T * 6.6) * .5, aLz: .5, aRz: .5, crouch: Math.abs(Math.sin(L.T * 6.6)) * .12 }]], { T: L.T }); laughF(luca, L.T);
  kartsAt(L, [[25, 26, -PI / 2 - .3], [26, 38, -PI / 2 - .6], [19, 39, -.6]], 'dance');
  orb(L.k, V(22, 4.2, 32), null, [21, -1.15, .1, 44], [18, -.95, .08, 44]); sh(V(22, 0, 32), 24); }, [[0, 'whoosh_soft', .4], [.3, 'steps', .3]]);
// 50 «In dieser Nacht konnte ich nicht schlafen,»: mi habitación de noche, yo con los ojos como platos
shot(wt('In', 1, 55.7), 'C', null, L => { zimmer(L, { night: true }); enBett(L); cara(ich, L.T, { expr: 'worried', eyes: 'wide', mouth: 'flat' });
  cm([ZIX + 3, 12, 6, ZIX, 3.8, -8, 44], [ZIX + 2, 10, 1, ZIX, 3.8, -8.5, 44], L.k); sh(V(ZIX, 0, -6), 16); }, [[0, 'crickets', .4], [.3, 'clock_tick', .3]]);
// 51 «denn die halbe Stadt würde verschwinden.»: la calle de noche desde lo alto: la mitad izquierda se apaga ventana a ventana
shot(wt('denn', 1, 57.4), 'F', null, L => { strasse(L, { night: true }); sun.intensity = .35; hemi.intensity = .45; TINT = 'rgba(10,14,60,.38)'; herds(L, { z0: 40, z1: -118, hMode: 'still', kMode: 'still' }); setLights(1.6 * (1 - .6 * L.k));
  cm([0, 80, 60, 0, 0, -60, 46], [0, 72, 30, 0, 0, -80, 46], L.k); sh(V(0, 0, -40), 120); }, [[0, 'wind', .4], [.4, 'owl', .3]]);
