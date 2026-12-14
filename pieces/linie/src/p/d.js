// ---------- d: el giro, la fiesta y el nuevo vecino (94 – 119,8 s) ----------
// 78 «Wirklich?»: mi cara de incredulidad
shot(wt('Wirklich'), 'Z', 'punch', L => { strasse(L, { morning: true, noGiants: true }); put(ich, 0, 0, -112, 0); actuar(ich, L.lt, [[0, 'shock']], { T: L.T }); cara(ich, L.T, { expr: 'shock', eyes: 'wide', mouth: 'o' });
  onFace(ich, 4.6, .1, -.2, 40, L.k, 4); sh(V(0, 0, -112), 18); }, [[0, 'record_scratch', .45]]);
// 79 «Denn wie sich herausstellte,»: yo pensando, la mano en la barbilla; los conejitos a mi lado
shot(wt('Denn', 1, 94.5), 'S', null, L => { strasse(L, { morning: true, noGiants: true }); put(ich, 0, 0, -112, .2); actuar(ich, L.lt, [[0, 'think']], { T: L.T }); cara(ich, L.T, { expr: 'sus', mouth: 'flat' });
  hasenAt(L, [[-4, -108, .5], [-6.5, -111, .7]], 'clasp');
  orb(L.k, V(-1.5, 4, -110), null, [16, -.3, .12, 44], [14, .1, .1, 44]); sh(V(-1, 0, -110), 20); }, [[0, 'whoosh_soft', .4], [.4, 'hmm', .3]]);
// 80 «hört Petryk nie auf „Petryk“.»: los conejos le gritan «Petryk!» y el gigante mira para otro lado, aburrido
shot(wt('hört'), 'W', null, L => { strasse(L, { morning: true, noPF: true, petRy: .9, petMode: 'idle', petPose: { headY: .6, face: { eyes: 'half', mouth: 'flat' } } }); hasenAt(L, [[-14, -112, -2.4], [-10, -115, -2.6], [-17, -117, -2.3]], 'shout');
  cm([-4, 6, -96, -40, 40, -186, 52], [-2, 5, -102, -40, 40, -186, 52], L.k); sh(V(-25, 0, -150), 90); }, [[0, 'shout_crowd', .35], [.6, 'yawn_m', .3]]);
// 81 «Er hört nur auf Papa Frita.»: suenan las notas: Petryk levanta las orejas y sonríe
shot(wt('Er', 1, 97.9), 'R', null, L => { strasse(L, { morning: true, noPF: true, petMode: 'cheer', petPose: { k: clamp(L.k * 2), face: { eyes: 'happy', mouth: 'grin' } } }); notes(V(-48, 52, -186), L.T, 6, 1.2);
  orb(L.k, V(-58, 52, -190), null, [62, .4, .02, 46], [54, .42, 0, 46]); sh(V(-58, 0, -190), 90); }, [[0, 'music_box', .35], [.3, 'boing_metal', .3]]);
// 82 «Er ist über die Linie gestiegen.»: el pie gigante de Petryk pasa por encima de la línea roja, la cámara a ras de suelo
shot(wt('Er', 1, 99.3), 'C', null, L => { strasse(L, { morning: true, noGiants: true }); const x = lerp(-12, 8, L.k); putC(PET, x, 0, -70, PI / 2 - .8, GS * .5); PET.pose(L.T, { mode: 'walk', face: { eyes: 'happy', mouth: 'grin' } }); SHAKE = Math.abs(Math.sin(L.T * 6)) > .9 ? .6 : 0;
  cm([0, 1.2, -28, 0, 9, -70, 56], [0, 1.4, -34, 0, 12, -70, 56], L.k); sh(V(0, 0, -70), 50); }, [[0, 'steps_heavy', .5], [.4, 'thud', .5], [.8, 'crowd_gasp', .3]]);
// 83 «Dann die Hasen.»: los conejos cruzan la línea en fila, saltando
shot(wt('Dann', 1, 100.7), 'I', null, L => { strasse(L, { morning: true, noGiants: true }); hasenAt(L, grid(8, lerp(-9, 1, L.k), -60, 2.6, -4, 4, PI / 2, .5, 31), 'run');
  cm([2, 6, -40, -2, 2.5, -66, 46], [3, 5, -44, -1, 2.5, -66, 46], L.k); sh(V(-2, 0, -64), 30); }, [[0, 'boing_metal', .3], [.2, 'steps', .4]]);
// 84 «Dann die Kartoffeln.»: las patatas cruzan hacia la izquierda, bailando
shot(wt('Dann', 1, 101.5), 'S', null, L => { strasse(L, { morning: true, noGiants: true }); kartsAt(L, grid(8, lerp(9, -1, L.k), -60, -2.8, -4, 4, -PI / 2, .5, 32), 'walk');
  cm([-2, 6, -40, 2, 2.5, -66, 46], [-3, 5, -44, 1, 2.5, -66, 46], L.k); sh(V(2, 0, -64), 30); }, [[0, 'steps', .4], [.3, 'pop', .3]]);
// 85 «Luca hat meine Oma umarmt.»: Luca abraza a mi abuela sobre la línea
shot(wt('Luca', 1, 102), 'W', null, L => { strasse(L, { morning: true, noGiants: true, noLine: L.k > 2 }); put(oma, -.75, 0, -100, .95); put(luca, .75, 0, -100, -.95);
  const hug = { aLx: 1.3, aRx: 1.3, aLz: -.55, aRz: -.55, aLe: .6, aRe: .6 }; actuar(oma, 0, [[0, hug]], { T: L.T }); actuar(luca, 0, [[0, { ...hug, crouch: .1 }]], { T: L.T }); cara(oma, L.T, { expr: 'happy', eyes: 'happy', mouth: 'smile' }); laughF(luca, L.T);
  orb(L.k, V(0, 4, -100), null, [13, .1, .1, 44], [11, -.1, .08, 44]); sh(V(0, 0, -100), 18); }, [[0, 'cloth', .5], [.3, 'awww', .3]]);
// 86 «Und meine Oma hat eine Kartoffel umarmt.»: mi abuela abraza a una patata, que sonríe con los mofletes rojos
shot(wt('Und', 1, 104.2), 'B', null, L => { strasse(L, { morning: true, noGiants: true }); put(oma, -1.2, 0, -100, PI / 2); actuar(oma, 0, [[0, { aLx: 1.2, aRx: 1.2, aLz: -.5, aRz: -.5, aLe: .5, aRe: .5 }]], { T: L.T }); cara(oma, L.T, { expr: 'happy', eyes: 'happy', mouth: 'smile' });
  kartsAt(L, [[1, -100, -PI / 2]], 'hug', { from: 3, s: .85 });
  orb(L.k, V(0, 3.6, -100), null, [12, .9, .12, 44], [10, .7, .1, 44]); sh(V(0, 0, -100), 18); }, [[0, 'pop', .4], [.3, 'sparkle', .4]]);
// 87 «Jetzt ist die Linie weg.»: golpe de zoom: la calle sin línea, todo mezclado
shot(wt('Jetzt'), 'Z', 'punch', L => { strasse(L, { morning: true, noLine: true }); herds(L, { z0: 40, z1: -110, mix: .5, hMode: 'dance', kMode: 'dance' });
  cm([0, 60, 60, 0, 0, -50, 46], [0, 52, 40, 0, 0, -60, 46], L.k); sh(V(0, 0, -40), 120); }, [[0, 'zoom_in', .4], [.2, 'crowd_cheer', .4]]);
// 88 «Kein Links, kein Rechts.»: conejos y patatas mezclados bailando juntos; carteles tachados
shot(wt('Kein', 1, 107), 'F', null, L => { strasse(L, { morning: true, noLine: true, noGiants: true }); const P = grid(12, -7, -96, 3.4, -4, 5, 0, 1.4, 33);
  hasenAt(L, P.filter((_, i) => i % 2 === 0).map(p => [p[0], p[1], p[2] + .3]), 'dance'); kartsAt(L, P.filter((_, i) => i % 2).map(p => [p[0], p[1], p[2] - .3]), 'dance', { from: 6 });
  badge('red', 'LINKS', W * .3, H * .2, clamp(L.lt / .15), 1, .8); badge('red', 'RECHTS', W * .7, H * .2, clamp((L.T - wt('kein', 2, 107)) / .15), 1, .8);
  FX2D.push(c => { c.save(); c.strokeStyle = '#e8141e'; c.lineWidth = 16; c.lineCap = 'round'; const X = (x, k) => { if (k <= 0) return; c.beginPath(); c.moveTo(x - 140, H * .2 - 50); c.lineTo(x - 140 + 280 * clamp(k), H * .2 - 50 + 100 * clamp(k)); c.stroke(); }; X(W * .3, (L.lt - .2) / .2); X(W * .7, (L.T - wt('kein', 2, 107) - .2) / .2); c.restore(); });
  orb(L.k, V(0, 3.5, -100), null, [24, .25, .2, 46], [20, -.2, .16, 46]); sh(V(0, 0, -100), 30); }, [[0, 'flash_pop', .4], [.3, 'swipe', .3], [.95, 'swipe', .3]]);
// 89 «Nur noch eine riesige Tanzfläche.»: la calle de discoteca: luces de colores, bola de espejos, confeti, los gigantes bailan
shot(wt('Nur', 1, 109), 'C', null, L => { strasse(L, { dusk: true, noLine: true, disco: true, petMode: 'dance', pfMode: 'dance' }); setLights(1.4); herds(L, { z0: 40, z1: -110, mix: .5, hMode: 'dance', kMode: 'dance' }); confRain(V(0, 0, -40), L.T, 90, 40, 80, 30);
  cm([0, 40, 50, 0, 10, -80, 54], [0, 34, 30, 0, 12, -90, 54], L.k); sh(V(0, 0, -50), 120); }, [[0, 'party_horn', .4], [.2, 'crowd_cheer', .4], [.5, 'confetti', .4]]);
// 90 «Und mein Haus steht genau in der Mitte.»: mi casa en medio de la fiesta, la cámara sube
shot(wt('Und', 1, 111), 'W', null, L => { strasse(L, { dusk: true, noLine: true, disco: true, petMode: 'dance', pfMode: 'dance' }); setLights(1.4); herds(L, { z0: 20, z1: -118, mix: .5, hMode: 'dance', kMode: 'dance' }); confRain(V(0, 0, -120), L.T, 60, 40, 40, 30);
  cm([0, 16, -88, 0, 10, -146, 50], [0, 30, -84, 0, 12, -146, 50], L.k); sh(V(0, 0, -130), 80); }, [[0, 'whoosh_up', .4], [.4, 'crowd_cheer', .3]]);
// 91 «Seit Freitag habe ich nicht mehr geschlafen.»: en la cama de noche, ojeras, la almohada sobre la cabeza; luces de colores por las ventanas
shot(wt('Seit', 1, 112), 'I', null, L => { zimmer(L, { night: true }); enBett(L, { aLx: 2.8, aRx: 2.8, aLe: 1.6, aRe: 1.6 }); cara(ich, L.T, { expr: 'worried', eyes: 'half', mouth: 'grimace' });
  const cc = [0xff4a8a, 0x3ad8ff, 0xffd23f, 0x8aff4a][Math.floor(L.T * 4) % 4]; ZI.WIN.forEach(w => { w.sky.material.emissive.setHex(cc); });
  notes(V(ZIX, 9.5, -13.4), L.T, 6, .8);
  cm([ZIX + 3, 11, 4, ZIX, 4, -7, 44], [ZIX + 2, 9.5, 0, ZIX, 4, -7.5, 44], L.k); sh(V(ZIX, 0, -6), 16); }, [[0, 'yawn_m', .4], [.4, 'bass_drop', .2]]);
// 92 «Aber heute Morgen»: amanecer: la calle vacía y tranquila tras la fiesta, la cámara pasa por encima de mi casa
shot(wt('Aber', 1, 114.5), 'S', null, L => { strasse(L, { morning: true, noLine: true, noGiants: true }); confRain(V(0, 0, -120), L.T * .2, 30, 30, 30, 1);
  cm([0, 9, -50, 0, 20, -160, 52], [0, 13, -78, 0, 22, -160, 52], L.k); sh(V(0, 0, -160), 60); }, [[0, 'birds', .5], [.3, 'whoosh_soft', .3]]);
// 93 «ist hinter meinem Haus ein neuer Nachbar eingezogen.»: detrás de mi casa: camión de mudanza y cajas; un conejo morado de ojos rojos lleva una caja
shot(wt('ist', 1, 115.4), 'R', null, L => { strasse(L, { morning: true, noLine: true, noGiants: true }); const z = lerp(-200, -196, L.k); putC(NEU, 6, 0, z, -.4, .9); NEU.pose(L.T, { mode: 'walk', face: { eyes: 'half', mouth: 'smile' } }); show(KISTE, 6 - .4 * Math.sin(.4) * 0, 2.6, z + 1.6, -.4, .7);
  cm([-6, 7, -172, 6, 3.5, -198, 46], [-5, 6.5, -176, 6, 3.5, -198, 46], L.k); sh(V(4, 0, -196), 30); }, [[0, 'truck_door', .4], [.2, 'steps', .3], [.6, 'box_drop', .3]]);
// 94 «Und er sagt nur ein einziges Wort.»: zoom lento a su cara: sonrisa chulesca, ojos rojos, abre la boca
shot(wt('Und', 1, 117.9), 'Z', 'slow', L => { strasse(L, { morning: true, noLine: true, noGiants: true }); putC(NEU, 6, 0, -196, -.35, .9); const o = L.k > .85;
  NEU.pose(L.T, { mode: 'idle', face: { eyes: o ? 'wide' : 'half', mouth: o ? 'o' : 'smile' }, tilt: .1 });
  POST.push(() => { const h = NEU.head.getWorldPosition(V(0, 0, 0)); cam([h.x - 2.2, h.y + .2, h.z + lerp(9, 5.5, easeIn(L.k))], [h.x, h.y - .3, h.z], 40); }); sh(V(6, 0, -196), 20); }, [[0, 'riser', .45], [1.65, 'braam', .5]]);
