// ===== D: la ciudad lo tapa todo, Oma Hilde, el cielo que no se mueve (124,2 – 160,1 s) =====
function himSet(o = {}) { stSet({ under: false, ...o }); HIM.g.visible = true; NUBEN.group.visible = false; setSky([.55, .58, .62], [.6, .62, .66], [.66, .68, .7]); }
// 104 «Trotzdem wollte keiner mit nach oben.» Mats señala hacia arriba; los Geister niegan con la cabeza
shot(124.17, 'W', null, L => { utSet({ fd: .004 }); put(mats, 0, UY, 22, PI); attach(DECKE, mats.spine, [0, .8, 0], [0, 0, 0], 1); actuar(mats, 0, [[0, { aRx: 2.8, aRz: .2, aRe: .2, headX: -.2 }]], { T: L.T }); cara(mats, L.T, { expr: 'happy', mouth: 'talk' });
  geistRing(L, V(0, UY, 22), 8, 6, 10, { up: 0, headX: .1, a0: PI * .7, seed: 21 }); GEIST.forEach((g, i) => { if (g.root.visible) g.head.rotation.y = Math.sin(L.T * 9 + i) * .5; }); cm([4, UY + 9, 36, 0, UY + 5, 18, 50], [3, UY + 8.6, 34, 0, UY + 5, 18, 48], L.k); }, [[.1, 'crowd_murmur_low', .6]]);
// 105 «Sie wollten nur eine Sache:» Günther levanta un dedo largo con garra
shot(125.64, 'C', null, L => { utSet({ fd: .004 }); geistStand(guenther, 0, UY, 16, 0, L, 0, { up: 0, headX: 0 }); actuar(guenther, 0, [[0, { aRx: 2.2, aRz: -.1, aRe: 1.4, headX: .1 }]], { T: L.T }); onBody(guenther, 9, .3, .05, 40, L.k, 8, null, 3.8); }, [[.1, 'whoosh_soft', .4]]);
// 106 «dass wir ein kleines Stück Eis frei lassen.» todos miran arriba a un trozo de techo por el que entra luz; EIN STÜCK EIS
shot(126.8, 'S', null, L => { utSet({ fd: .004 }); geistRing(L, V(0, UY, 6), 12, 4, 12, { up: .5, headX: -.9, seed: 5 }); ULAMP.intensity = 450; ULAMP.position.set(0, -6, 6); cm([10, UY + 3, 30, 0, -6, 4, 56], [9, UY + 2.6, 28, 0, -4, 4, 56], L.k); badge('cyan', 'EIN STÜCK EIS', W / 2, H * .62, clamp((L.lt - .2) / .25)); }, [[.1, 'chime_soft', .6]]);
// 107 «Für das Licht.» un rayo de luz toca la cara de un niño-Geist, que cierra los ojos
shot(128.27, 'F', null, L => { utSet({ fd: .004, fill: 6 }); const g = GEIST[3]; geistStand(g, 0, UY, 10, 0, L, 0, { up: .1, headX: -.5 }); TL.intensity = 150; TL.position.copy(hp(g)).add(V(0, 7, 2)); const h = hp(g); cm([h.x + .8, h.y + .3, h.z + 5.2, h.x, h.y + .7, h.z, 40], [h.x + .6, h.y + .3, h.z + 4.6, h.x, h.y + .7, h.z, 38], L.k); }, [[.05, 'shimmer', .8]]);
// 108 «Also erzählte ich der ganzen Stadt, was ich gesehen hatte.» Mats subido a un banco en la plaza habla a la gente
shot(128.9, 'Z', null, L => { stSet({ c: V(0, 0, 10) }); put(mats, 0, 2.4, 8, 0); actuar(mats, 0, [[0, { aLx: 1.2, aRx: 1.6, aLz: .4, aRz: .3, aLe: .4, aRe: .2 }]], { T: L.T }); talk(mats, L.T, L.t0, L.t1, "determined"); show(HAUF[0], 0, 0, 8, 0, 1);
  iceCrowd(L, 0, 8, 16, 7, 18, 31, { mode: 'idle', face: V(0, 4, 8), gap: 1.4 }); cm([0, 8, -10, 0, 5, 14, 54], [0, 8.6, -8, 0, 5, 14, 52], L.k); }, [[.1, 'crowd_murmur', .7]]);
// 109 «Sie hörten jedes Wort.» las caras atentas de la gente, asintiendo
shot(131.16, 'W', null, L => { stSet({ c: V(0, 0, 20) }); iceCrowd(L, 0, 26, 9, 2, 8, 33, { mode: 'idle', face: V(0, 4, 8) }); POST.push(() => [...KIDS, ...ELT].forEach((c, i) => { if (c.root.visible) c.head.rotation.x = Math.sin(L.T * 4 + i) * .15; })); cm([4, 6, 12, 0, 4, 26, 50], [3, 6, 13, 0, 4, 26, 48], L.k); }, [[.1, 'hmm_crowd', .6]]);
// 110 «Und am nächsten Morgen» amanecer rosado sobre la plaza; la Schneekanone espera
shot(132.18, 'B', null, L => { stSet({ dusk: true, c: V(0, 0, -30) }); KANONE.g.visible = true; cm([30, 20, 40, 0, 20, -40, 54], [28, 22, 38, 0, 22, -40, 54], L.k); }, [[.1, 'rooster_far', .5], [.3, 'wind_cold', .5]]);
// 111 «schalteten sie die Schneekanone an.» el alcalde aprieta un botón rojo enorme; el ventilador empieza a girar
shot(132.78, 'C', 'punch', L => { stSet({ dusk: true, c: V(0, 0, -30) }); KANONE.g.visible = true; KANONE.FAN.rotation.z = L.T * 20 * clamp(L.lt / 1); put(mayor, 6, 0, -32, -PI / 2 + .3); actuar(mayor, L.lt, [[0, { aRx: 1.6, aRe: .8 }], [.25, { aRx: 1.2, aRe: .1, lean: .25 }]], { T: L.T }); cara(mayor, L.T, { expr: 'grin', mouth: 'grin' });
  onBody(mayor, 12, .5, .1, 44, L.k, 10); badge('red', 'AN', W * .7, H * .3, clamp((L.lt - .25) / .2)); }, [[.25, 'button_big', 1], [.4, 'machine_start', 1]]);
// 112 «Straße für Straße.» vista aérea: el chorro de nieve tapa la plaza franja a franja
shot(134.38, 'R', null, L => { stSet({ dusk: true }); KANONE.g.visible = true; KANONE.spray(L.T, 1, 1.6); snowUpTo(1 + L.k * 3, L); unterEis(L, 0, -10, 18, { sp: 7, cols: 6 }); cm([40, 70, 70, 0, 0, 0, 52], [34, 66, 64, 0, 0, -4, 52], L.k); }, [[.0, 'snow_blast', 1], [.6, 'snow_blast', .8]]);
// 113 «Jedes Mal, wenn wieder ein Stück Eis verschwand,» cenital pegado: la nieve cubre las caras de debajo una a una
shot(135.53, 'S', null, L => { stSet({ dusk: true }); unterEis(L, 0, 0, 6, { sp: 6, cols: 3 }); STREIF[3].visible = true; const k = clamp(L.lt / 1.6); STREIF[3].scale.z = Math.max(.001, k); STREIF[3].position.set(0, .25, 9 - 9 * (1 - k) + 0); STREIF[3].position.z = 9.5 - 19 * (1 - k) / 2 * 0 - 0;
  STREIF[3].position.z = 12 - 12 * (1 - k); cm([2, 16, 18, 0, -2, 0, 50], [2, 15, 16, 0, -2, 0, 48], L.k); }, [[.1, 'snow_pour', 1]]);
// 114 «klatschten sie.» la gente aplaude sobre la nieve nueva
shot(137.41, 'W', null, L => { stSet({ dusk: true, c: V(0, 0, 30) }); snowUpTo(7, L); iceCrowd(L, 0, 34, 12, 3, 12, 37, { mode: 'clap' }); cm([0, 6, 52, 0, 4, 30, 50], [1, 6, 50, 0, 4, 30, 48], L.k); }, [[.0, 'applause', 1]]);
// 115 «Nur Oma Hilde stellte sich auf das letzte freie Stück.» toda la plaza blanca menos un cuadrado de hielo; Oma Hilde encima, con el bastón, desafiante
shot(137.99, 'Z', 'slow', L => { stSet({ dusk: true, c: LAST }); LETZT.visible = true; GROUND.material = SNOWGM; put(hilde, LAST.x, 0, LAST.z, 0); actuar(hilde, 0, [[0, { aRx: .6, aRe: .3, headX: -.1 }]], { T: L.T }); cara(hilde, L.T, { expr: 'determined' });
  lie(guenther, LAST.x + .8, -3.6, LAST.z, PI, L, { aLx: 2.9, aRx: 2.9 }); guenther.blob.visible = false; iceCrowd(L, LAST.x, LAST.z, 10, 12, 20, 39, { mode: 'idle', expr: 'worried', face: LAST });
  cm([LAST.x + 2, 40, LAST.z + 40, LAST.x, 0, LAST.z, 50], [LAST.x + 1, 18, LAST.z + 18, LAST.x, 2, LAST.z, 46], L.k, easeInOut); }, [[.1, 'wind_cold', .6]]);
// 116 «Sie mussten sie wegtragen.» dos hombres la levantan por los brazos; ella patalea
shot(140.35, 'C', null, L => { stSet({ dusk: true, c: LAST }); LETZT.visible = true; GROUND.material = SNOWGM; const k = easeOut(clamp(L.lt / .6)); put(hilde, LAST.x - L.lt * 1.5, k * 1.4, LAST.z + L.lt * 1, -PI / 2); actuar(hilde, 0, [[0, { aLz: 1.2, aRz: 1.2, aLx: .3, aRx: .3, lLx: Math.sin(L.T * 12) * .6, lRx: -Math.sin(L.T * 12) * .6 }]], { T: L.T }); cara(hilde, L.T, { expr: 'angry', mouth: 'talk_wide' });
  for (const s of [-1, 1]) { const c = ELT[s > 0 ? 0 : 2]; const h = hilde.root.position; put(c, h.x, 0, h.z + s * 2.4, -PI / 2); actuar(c, 0, [[0, { ...walkP(L.T, s), aLx: 1, aRx: 1, aLz: s > 0 ? .9 : 0, aRz: s < 0 ? .9 : 0 }]], { T: L.T }); cara(c, L.T, { expr: 'determined' }); }
  onBody(hilde, 15, .4, .12, 44, L.k, 13); }, [[.1, 'struggle', .8], [.3, 'footsteps_snow', .8]]);
// 117 «Unter ihr klopfte Günther dreimal.» desde abajo: la última luz por el cuadrado de hielo; Günther golpea tres veces
shot(141.58, 'I', null, L => { utSet({ fd: .004, fill: 10 }); LETZT.visible = true; GROUND.material = SNOWGM; ICEUNDER.visible = false; ULAMP.intensity = 900; ULAMP.position.set(LAST.x, -3, LAST.z); const g = guenther; put(g, LAST.x + .4, -8.4, LAST.z, 0);
  const kt = [.2, .45, .7]; let d = 1; for (const t of kt) { const x = L.lt - t; if (x >= 0 && x < .2) d = Math.min(d, x / .2); } actuar(g, 0, [[0, { aRx: lerp(3.1, 2.6, d), aRz: .2, aRe: lerp(.4, 1.1, d), aLx: .3, headX: -.8 }]], { T: L.T }); knockFx(V(LAST.x, -.6, LAST.z), L, kt);
  kt.forEach((t, i) => badge('cyan', `${i + 1}×`, W * (.32 + i * .18), H * .2, clamp((L.lt - t) / .15), 1, .7)); cm([LAST.x + 5, -12, LAST.z + 8, LAST.x, -2, LAST.z, 48], [LAST.x + 4.4, -11.6, LAST.z + 7, LAST.x, -2, LAST.z, 46], L.k); }, [[.2, 'knock_ice_under', 1], [.45, 'knock_ice_under', 1], [.7, 'knock_ice_under', 1]]);
// 118 «Dann kam der Schnee.» la nieve cae sobre el último cuadrado; abajo todo se apaga (golpe)
shot(143.15, 'Z', 'slow', L => { utSet({ fd: .004, fill: 6 }); ICEUNDER.visible = false; GROUND.material = SNOWGM; const k = clamp(L.lt / .8); LETZT.visible = true; ULAMP.intensity = 900 * (1 - k); ULAMP.position.set(LAST.x, -3, LAST.z); geistStand(guenther, LAST.x, -8.4, LAST.z, 0, L, 0, { up: .9, headX: -.8 });
  show(HAUF[0], LAST.x, -.2 + k * .3, LAST.z, 0, .1 + k * 3.2); DARK = .7 * k; cm([LAST.x + 4, -14, LAST.z + 7, LAST.x, -2, LAST.z, 50], [LAST.x + 3, -13, LAST.z + 6, LAST.x, -2, LAST.z, 46], L.k, easeIn); }, [[.0, 'snow_pour', 1], [.6, 'light_off', .8]]);
// 119 «Ich konnte nicht hinsehen.» Mats se da la vuelta con lágrimas
shot(144.07, 'C', null, L => { stSet({ dusk: true, c: V(-10, 0, 30) }); snowUpTo(9, L); put(mats, -10, .5, 30, 0); actuar(mats, 0, [[0, { headX: .5, lean: .1, aLz: .1, aRz: .1 }]], { T: L.T }); cara(mats, L.T, { expr: 'cry' }); tears(mats, L.T); onBody(mats, 9, -.4, .05, 40, L.k, 8); }, [[.1, 'sad_note', .7]]);
// 120 «Also schaute ich nach oben.» levanta la cabeza; la cámara gira hacia el cielo
shot(145.16, 'R', null, L => { stSet({ dusk: true, c: V(-10, 0, 30) }); snowUpTo(9, L); put(mats, -10, .5, 30, 0); actuar(mats, 0, [[0, { headX: lerp(.3, -.7, easeOut(L.k)) }]], { T: L.T }); cara(mats, L.T, { expr: 'sad', eyes: 'up' }); const h = hp(mats);
  cm([h.x, h.y + .5, h.z + 5, h.x, h.y + .6, h.z, 40], [h.x, h.y + 1, h.z + 4, h.x, h.y + 20, h.z - 20, 50], L.k); }, [[.1, 'whoosh_up', .6]]);
// 121 «Unser Himmel ist grau.» el cielo gris de nubes sobre los tejados nevados
shot(146.02, 'S', null, L => { stSet({ c: V(0, 0, 0) }); snowUpTo(9, L); cm([0, 10, 50, 0, 60, -60, 60], [3, 10, 48, 3, 64, -60, 60], L.k); }, [[.1, 'wind_cold', .6]]);
// 122 «Das war er schon immer.» foto antigua (sepia) de la plaza con el mismo cielo gris
shot(147.15, 'F', null, L => { stSet({ c: V(0, 0, 0) }); grade.uniforms.sepia.value = .8; iceCrowd(L, 0, 10, 10, 6, 20, 41, { mode: 'walk' }); cm([20, 14, 50, 0, 30, -40, 56], [18, 14, 48, 0, 30, -40, 56], L.k); }, [[.05, 'camera_shutter', .7]]);
// 123 «Auf Omas alten Postkarten ist er blau.» la cocina de la Oma: postales con cielo azul; ella sostiene una
shot(148.08, 'W', null, L => { kuSet(); put(hilde, KUX - 4, 0, -6, .3); actuar(hilde, 0, [[0, { aRx: 1.4, aRe: .9, aLx: .4, headX: .2 }]], { T: L.T }); cara(hilde, L.T, { expr: 'warm', mouth: 'smile' }); inHand(PKH, hilde, 'R', [0, .3, .5], 1, [0, 0, 0]);
  onBody(hilde, 13, .3, .08, 44, L.k, 11); }, [[.1, 'clock_cuckoo', .4], [.4, 'paper', .6]]);
// 124 «Meine Lehrerin sagt, das ist ein Druckfehler.» la Lehrerin enseña la postal con un sello rojo DRUCKFEHLER
shot(149.88, 'C', null, L => { klSet(); put(lehrerin, KLX + 4, 0, -13, -.2); actuar(lehrerin, 0, [[0, { aRx: 1.6, aRe: .4, aLx: .3 }]], { T: L.T }); talk(lehrerin, L.T, L.t0, L.t1, 'smug'); inHand(PKS, lehrerin, 'R', [0, .3, .6], 1.6);
  cm([KLX + 6, 7, 1, KLX + 4, 6.6, -13, 44], [KLX + 5.6, 7, 0, KLX + 4, 6.6, -13, 42], L.k); }, [[.3, 'stamp', 1]]);
// 125 «Aber jetzt sah ich, dass sich die Wolken nicht bewegten.» Mats mira arriba; pájaros y nieve se mueven, las nubes no
shot(151.77, 'Z', 'slow', L => { stSet({ c: V(-10, 0, 30) }); snowUpTo(9, L); put(mats, -10, .5, 30, PI); actuar(mats, 0, [[0, { headX: -.8 }]], { T: L.T }); cara(mats, L.T, { expr: 'confused', eyes: 'up' }); BIRDSON = 1; SNOWK = .8;
  cm([-10, 4, 40, -10, 24, 20, 56], [-10, 3.4, 36, -10, 30, 16, 56], L.k, easeIn); }, [[.1, 'birds_winter', .6], [.5, 'heartbeat', .6]]);
// 126 «Sie hatten sich nie bewegt.» el techo-cielo de cerca: las nubes pintadas, quietas
shot(153.87, 'F', null, L => { himSet({ c: V(-10, 0, 30) }); cm([-10, 50, 30, -14, 88.6, 10, 50], [-10, 54, 28, -14, 88.6, 10, 48], L.k); }, [[.1, 'hum_low', .6]]);
// 127 «Und mitten im Grau war ein Riss.» la cámara busca y encuentra una grieta en el cielo
shot(154.81, 'W', null, L => { himSet(); const c = V(HIM.cr.position.x, 88.6, HIM.cr.position.z); cm([c.x - 30, 50, c.z + 40, c.x - 20, 88.6, c.z + 10, 50], [c.x - 6, 58, c.z + 20, c.x, 88.6, c.z, 46], L.k); }, [[.1, 'ice_creak', .9]]);
// 128 «In Form von einem dicken Mann.» golpe: la grieta del cielo tiene la forma del hombre gordo, igual que la de la plaza
shot(156.29, 'Z', 'punch', L => { himSet(); const c = V(HIM.cr.position.x, 88.6, HIM.cr.position.z); cm([c.x, 52, c.z + 3, c.x, 88.6, c.z, 50], [c.x, 55, c.z + 2.6, c.x, 88.6, c.z, 48], L.k); badge('gold', '?!', W * .78, H * .22, clamp((L.lt - .1) / .2)); }, [[0, 'impact', .8], [.1, 'ice_crack', .9]]);
// 129 «Es waren keine Wolken.» zoom a las juntas: el dibujo de nubes se repite como un azulejo
shot(157.5, 'S', null, L => { himSet(); cm([10, 60, 30, 10, 88.6, 10, 60], [10, 80, 14, 10, 88.6, 10, 30], L.k, easeIn); badge('red', 'MUSTER', W / 2, H * .62, clamp((L.lt - .4) / .25)); }, [[.1, 'whoosh_up', .6]]);
// 130 «Wir haben keinen Himmel.» la cara de Mats, horrorizada
shot(158.49, 'C', null, L => { stSet({ c: V(-10, 0, 30) }); snowUpTo(9, L); put(mats, -10, .5, 30, 0); actuar(mats, 0, [[0, { ...GEST.hands_face, headX: -.3 }]], { T: L.T }); cara(mats, L.T, { expr: 'terror' }); onFace(mats, 4.6, .4, .3, 40, L.k, 4); }, [[.05, 'gasp', .9]]);
// 131 «Wir haben Eis.» plano altísimo: la ciudad entera bajo una tapa de hielo pintada; zoom lento hacia fuera
shot(159.31, 'Z', 'slow', L => { himSet(); snowUpTo(9, L); cm([60, 40, 120, 0, 30, -40, 60], [80, 70, 150, 0, 40, -40, 62], L.k, easeOut); badge('cyan', 'EIS', W / 2, H * .2, clamp((L.lt - .2) / .25)); }, [[.05, 'braam_low', .9]]);
