// ===== D: las tres noches, la mecha, la ciudad que miente, «era yo», la noche peor (235 – 349 s) =====
// vista de Theo: rojo y verde se ven igual (tono oliva apagado)
const pov = () => { GRAY = .08; TINT = 'rgba(190,170,70,.16)'; };
const CORDS = () => RAKETE.cords;
const LUNTE = P_(new THREE.Group()); { for (const [col, x] of [[GRN, -.5], [RED, .5]]) { const t = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(x, 0, -2), V(x * 1.4, .1, -.6), V(x * .8, .05, .8), V(x * 1.6, .1, 2)]), 20, .16, 8), mat(col, { roughness: .6 })); LUNTE.add(t); } }
const SCHNUR = P_(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0, 0, 0), V(.3, -.8, .1), V(-.2, -1.6, 0), V(.2, -2.4, .1)]), 16, .14, 8), mat(RED, { roughness: .6 })));
// 210 «Wir arbeiteten drei Nächte hintereinander in» montaje: los dos pegan papel de regalo al cohete
shot(235.25, 'W', null, L => { krNight({ tl: 40 }); const r = ROCK(); show(RAKETE, r.x, 0, r.z, KRY); jonte.props.crown.visible = false; kput(jonte, -.2, -1.2, -1.2, 0); kput(theo, -5.4, -.4, 1.1, 0);
  for (const [i, c] of [jonte, theo].entries()) { actuar(c, 0, [[0, { aRx: 1.6 + Math.sin(L.T * 9 + i) * .2, aRe: .6, aLx: 1.3, aLe: .8 }]], { T: L.T }); cara(c, L.T + i, { expr: 'determined' }); } kcam(L, [-1.6, 6, 10, -2.6, 4, -1.6, 46], [-1.2, 6, 9.4, -2.6, 4, -1.6, 44]); badge('tag', 'NACHT 1', W / 2, H * .18, clamp((L.lt - .2) / .3)); }, [[.1, 'tape_rip', .9], [.6, 'paper_rustle', .7]]);
// 211 «der Krippe.» la luna se mueve deprisa sobre el establo: NACHT 2, NACHT 3
shot(237.1, 'R', null, L => { krNight({ tl: 30 }); sky.moon.position.set(lerp(-800, 600, L.k), 500, -1000); kcam(L, [4, 5, 18, 0, 8, 0, 52], [3.6, 5, 17, 0, 9, 0, 50]); badge('tag', L.k < .5 ? 'NACHT 2' : 'NACHT 3', W / 2, H * .18, 1); }, [[.1, 'clock_fast', .7]]);
// 212 «In der letzten Nacht war die» el cohete terminado; los dos dan un paso atrás, orgullosos
shot(237.58, 'Z', null, L => { krNight({ tl: 46 }); const r = ROCK(); show(RAKETE, r.x, 0, r.z, KRY); jonte.props.crown.visible = false; kput(jonte, 0, 1.4, -.6, 0); kput(theo, -5, 1.6, .5, 0); for (const c of [jonte, theo]) actuar(c, 0, [[0, { aLx: .4, aLz: .8, aLe: 1.6, aRx: .4, aRz: .8, aRe: 1.6 }]], { T: L.T }); grin(jonte, L.T); grin(theo, L.T + 1);
  kcam(L, [-2.4, 6, 13, -2.6, 5, -1.6, 48], [-2.4, 6, 12, -2.6, 5, -1.6, 46]); }, [[.2, 'success_chime', .7]]);
// 213 «Lunte fertig.» la mecha sale del cohete por la paja
shot(238.5, 'C', null, L => { krNight({ tl: 46 }); const r = ROCK(); show(RAKETE, r.x, 0, r.z, KRY); kcam(L, [1.6, 2.6, 4, -1, .4, 1, 40], [1.4, 2.4, 3.6, -1, .4, 1, 38]); }, [[.1, 'fuse_rope', .8]]);
// 214 «Zwei Schnüre.» las dos cuerdas sobre la paja: una verde, una roja
shot(239.35, 'F', null, L => { krNight({ tl: 46 }); const p = kp(0, .2, 2); show(LUNTE, p.x, .2, p.z, KRY); kcam(L, [0, 4.4, 5.6, 0, .2, 2, 40], [0, 4.2, 5.2, 0, .2, 2, 38]); badge('tag', '2 SCHNÜRE', W / 2, H * .2, clamp((L.lt - .1) / .3)); }, [[.1, 'rope', .8]]);
// 215 «Eine grüne zum Zünden, eine rote» la verde con una cerilla encendida al lado: ZÜNDEN
shot(240.15, 'S', null, L => { krNight({ tl: 46 }); const p = kp(0, .2, 2); show(LUNTE, p.x, .2, p.z, KRY); kcam(L, [-1, 2.6, 4.4, -.6, .2, 2.4, 38], [-1, 2.4, 4, -.6, .2, 2.4, 36]); badge('green', 'ZÜNDEN', W / 2, H * .22, clamp((L.lt - .1) / .3)); }, [[.1, 'match_strike', .9]]);
// 216 «zum Löschen.» la roja: LÖSCHEN
shot(241.41, 'W', null, L => { krNight({ tl: 46 }); const p = kp(0, .2, 2); show(LUNTE, p.x, .2, p.z, KRY); kcam(L, [1.2, 2.6, 4.4, .7, .2, 2.4, 38], [1.2, 2.4, 4, .7, .2, 2.4, 36]); badge('red', 'LÖSCHEN', W / 2, H * .22, clamp((L.lt - .1) / .3)); }, [[.1, 'water_hiss', .7]]);
// 217 «„Nimm die grüne, Ofenhocker.“» Jonte señala las cuerdas
shot(241.95, 'C', null, L => { krNight({ tl: 46 }); jonte.props.crown.visible = false; kput(jonte, -1.4, .6, .3, 0); actuar(jonte, 0, [[0, { ...GEST.point, headX: .3 }]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'happy'); onFace(jonte, 6, 0, 0, 40, L.k); }, [[.1, 'whoosh_soft', .3]]);
// 218 «Ich nahm sie.» Theo coge una cuerda (la roja)
shot(243.12, 'Z', null, L => { krNight({ tl: 46 }); kput(theo, 1, 2.6, PI, 0); const k = clamp(L.lt / .4); actuar(theo, 0, [[0, { ...GEST.reach, aRx: lerp(1.2, 1.9, k) }]], { T: L.T }); cara(theo, L.T, { expr: 'happy' }); inHand(SCHNUR, theo, 'R', [0, .3, .3], 1); kcam(L, [3, 5, -2.4, 1, 3, 2.6, 42], [2.6, 5, -2, 1, 3, 2.6, 40]); }, [[.2, 'rope', .9]]);
// 219 «Ganz sicher.» Theo sonríe con la cuerda roja en alto, pulgar arriba
shot(243.77, 'F', null, L => { krNight({ tl: 46 }); kput(theo, 1, 2.6, PI, 0); actuar(theo, 0, [[0, { aRx: 2.3, aRe: .3, aLx: 1.5, aLe: 1.9 }]], { T: L.T }); grin(theo, L.T); inHand(SCHNUR, theo, 'R', [0, .6, 0], 1); const h = hp(theo); cm([h.x - Math.sin(KRY) * 6, h.y, h.z - Math.cos(KRY) * 6, h.x, h.y - .4, h.z, 42], [h.x - Math.sin(KRY) * 5.4, h.y, h.z - Math.cos(KRY) * 5.4, h.x, h.y - .4, h.z, 40], L.k); }, [[.05, 'ding_good', .6]]);
// 220 «Jonte riss mir die Schnur aus» Jonte arranca la cuerda de la mano de Theo
shot(244.47, 'W', null, L => { krNight({ tl: 46 }); jonte.props.crown.visible = false; kput(theo, 1, 2.6, PI, 0); kput(jonte, -1.4, .6, .3, 0); const k = clamp(L.lt / .3); actuar(jonte, 0, [[0, GEST.reach], [.25, { aRx: 1.2, aRe: 1.6 }]], { T: L.T }); cara(jonte, L.T, { expr: 'shock' }); actuar(theo, 0, [[0, { aRx: 1.8 }], [.2, GEST.recoil]], { T: L.T }); cara(theo, L.T, { expr: 'shock', mouth: 'o' }); inHand(SCHNUR, k < .8 ? theo : jonte, 'R', [0, .3, 0], 1);
  kcam(L, [6, 5, 6, 0, 3, 1.6, 44], [5.6, 5, 5.6, 0, 3, 1.6, 42]); }, [[.15, 'whip', 1]]);
// 221 «der Hand.» la mano vacía de Theo
shot(245.5, 'C', null, L => { krNight({ tl: 46 }); kput(theo, 1, 2.6, PI, 0); actuar(theo, 0, [[0, { aRx: 1.6, aRe: .3, headX: .3 }]], { T: L.T }); cara(theo, L.T, { expr: 'confused' }); const h = handW(theo); cm([h.x - Math.sin(KRY) * 3, h.y + 1, h.z - Math.cos(KRY) * 3, h.x, h.y, h.z, 40], [h.x - Math.sin(KRY) * 2.6, h.y + 1, h.z - Math.cos(KRY) * 2.6, h.x, h.y, h.z, 38], L.k); }, [[.1, 'whoosh_soft', .3]]);
// 222 «„Das ist die rote.“» Jonte sostiene la cuerda roja, serio
shot(246.05, 'Z', 'punch', L => { krNight({ tl: 46 }); jonte.props.crown.visible = false; kput(jonte, -1.4, .6, .3, 0); actuar(jonte, 0, [[0, { aRx: 2, aRe: .6 }]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'worried'); inHand(SCHNUR, jonte, 'R', [0, .5, .3], 1); onBody(jonte, 9, 0, .1, 40, L.k, 7.6, null, 4); badge('red', 'ROT', W / 2, H * .2, clamp(L.lt / .2)); }, [[0, 'impact', .6]]);
// 223 «Ich schaute auf die zwei Schnüre.» Theo mira las dos cuerdas en el suelo
shot(246.94, 'W', null, L => { krNight({ tl: 46 }); const p = kp(0, .2, 2); show(LUNTE, p.x, .2, p.z, KRY); kput(theo, .2, 4.4, PI, 0); actuar(theo, 0, [[0, { headX: .6, lean: .2 }]], { T: L.T }); cara(theo, L.T, { expr: 'confused' }); kcam(L, [-2, 6, -2, 0, 1.4, 3, 44], [-1.8, 6, -1.6, 0, 1.4, 3, 42]); }, [[.2, 'hmm', .6]]);
// 224 «Sie sahen genau gleich aus.» lo que ve Theo: las dos cuerdas del mismo color apagado
shot(248.32, 'F', null, L => { krNight({ tl: 46 }); pov(); const p = kp(0, .2, 2); show(LUNTE, p.x, .2, p.z, KRY); kcam(L, [0, 4.4, 5.6, 0, .2, 2, 40], [0, 4.2, 5.2, 0, .2, 2, 38]); badge('tag', 'GLEICH?', W / 2, H * .2, clamp((L.lt - .2) / .3)); }, [[.1, 'tension_low', .8]]);
// 225 «Da hielt Jonte mir zwei Kugeln» Jonte le pone dos bolas delante, una en cada mano
shot(249.51, 'S', null, L => { krNight({ tl: 46 }); jonte.props.crown.visible = false; kput(jonte, -1.4, .6, .3, 0); actuar(jonte, 0, [[0, { aLx: 1.5, aLz: .3, aLe: .3, aRx: 1.5, aRz: .3, aRe: .3 }]], { T: L.T }); cara(jonte, L.T, { expr: 'determined' }); inHand(KUG[1], jonte, 'L', [0, .2, .3], 1); inHand(KUG[0], jonte, 'R', [0, .2, .3], 1);
  onBody(jonte, 9, 0, .1, 40, L.k, 7.6, null, 3.6); }, [[.2, 'glass_clink', .8]]);
// 226 «hin.»
shot(250.9, 'C', null, L => { krNight({ tl: 46 }); const a = kp(-.8, 3.4, 2), b = kp(.8, 3.4, 2); show(KUG[1], a.x, a.y, a.z, 0, 1.1); show(KUG[0], b.x, b.y, b.z, 0, 1.1); kcam(L, [0, 3.8, 6, 0, 3.4, 2, 38], [0, 3.8, 5.6, 0, 3.4, 2, 36]); }, [[.1, 'bell_tiny', .5]]);
// 227 «Eine rote, eine grüne.» las dos bolas de cerca, colores intensos
shot(251.17, 'Z', null, L => { krNight({ tl: 46 }); const a = kp(-.8, 3.4, 2), b = kp(.8, 3.4, 2); show(KUG[1], a.x, a.y, a.z, L.T, 1.1); show(KUG[0], b.x, b.y, b.z, -L.T, 1.1); kcam(L, [0, 3.6, 4.6, 0, 3.4, 2, 36], [0, 3.6, 4.2, 0, 3.4, 2, 34]); badge('red', 'ROT', W * .3, H * .26, clamp(L.lt / .2)); badge('green', 'GRÜN', W * .7, H * .26, clamp((L.lt - .4) / .2)); }, [[.1, 'ding', .5], [.5, 'ding', .5]]);
// 228 «„Welche ist welche?“» Jonte pregunta, cejas levantadas
shot(252.35, 'C', null, L => { krNight({ tl: 46 }); jonte.props.crown.visible = false; kput(jonte, -1.4, .6, .3, 0); actuar(jonte, 0, [[0, { aLx: 1.5, aLz: .3, aLe: .3, aRx: 1.5, aRz: .3, aRe: .3, headZ: .2 }]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'sus'); onFace(jonte, 6, 0, 0, 40, L.k); }, [[.1, 'hmm', .4]]);
// 229 «Ich wusste es nicht.» lo que ve Theo: dos bolas idénticas
shot(253.07, 'F', null, L => { krNight({ tl: 46 }); pov(); const a = kp(-.8, 3.4, 2), b = kp(.8, 3.4, 2); show(KUG[1], a.x, a.y, a.z, 0, 1.1); show(KUG[0], b.x, b.y, b.z, 0, 1.1); kcam(L, [0, 3.6, 4.6, 0, 3.4, 2, 36], [0, 3.6, 4.4, 0, 3.4, 2, 34]); badge('q', '?', W / 2, H * .22, clamp(L.lt / .2)); }, [[.1, 'tension_low', .7]]);
// 230 «Ich hatte es noch nie gewusst.» zoom lento a la cara de Theo, que se queda blanco
shot(253.84, 'Z', 'slow', L => { krNight({ tl: 40, lx: -2.5, lz: 3 }); kput(theo, 1, 2.6, PI, 0); actuar(theo, 0, [[0, { ...GEST.shock, aLx: .3, aRx: .3 }]], { T: L.T }); cara(theo, L.T, { expr: 'shock', mouth: 'o' }); const h = hp(theo); cm([h.x - Math.sin(KRY) * 8, h.y, h.z - Math.cos(KRY) * 8, h.x, h.y - .3, h.z, 42], [h.x - Math.sin(KRY) * 4, h.y, h.z - Math.cos(KRY) * 4, h.x, h.y - .3, h.z, 38], L.k, easeIn); }, [[.1, 'heartbeat', .9]]);
// 231 «Auf dem Heimweg sah ich meine» Theo sale de la Krippe y cruza la plaza de noche, mirando alrededor
shot(255.13, 'W', null, L => { stSet({ night: true }); BAUM.set('old'); walk(theo, L, -22, 30, PI / 2 + .3, 1.6, 0, 'shock'); POST.push(() => actuar(theo, 0, [[0, { ...walkP(L.T, 0), headY: Math.sin(L.T * 1.4) * .7 }]], { T: L.T })); onBody(theo, 14, .6, .12, 42, L.k, 12); }, [[.1, 'footsteps_snow', .8]]);
// 232 «Stadt zum ersten Mal richtig.» la plaza con todos sus colores, más saturada que nunca
shot(256.2, 'R', null, L => { stSet({ night: true }); BAUM.set('old'); GRAY = 1.6; cm([-30, 14, 54, 0, 12, 0, 52], [-24, 16, 50, 0, 14, 0, 50], L.k); }, [[.1, 'magic_chime', .8]]);
// 233 «Und meine Stadt hatte mich angelogen.» zoom lento hacia el árbol de colores
shot(257.62, 'Z', 'slow', L => { stSet({ night: true }); BAUM.set('old'); GRAY = 1.6; cm([0, 8, 54, 0, 10, 0, 50], [0, 8, 34, 0, 10, 0, 44], L.k, easeIn); }, [[.1, 'tension_low', .7]]);
// 234 «Ich dachte, die Ampel am Markt» el semáforo de la plaza, en rojo
shot(259.12, 'C', null, L => { stSet({ night: true, c: V(-22, 0, 44) }); AMPEL.set('r'); cm([-18, 8, 54, -22, 9.4, 44, 40], [-18.6, 8.4, 52.6, -22, 9.4, 44, 38], L.k); }, [[.1, 'traffic_beep', .8]]);
// 235 «leuchtet immer gleich.» vista de Theo: rojo, ámbar y verde parecen la misma luz
shot(260.3, 'F', null, L => { stSet({ night: true, c: V(-22, 0, 44) }); pov(); AMPEL.set(Math.floor(L.lt * 3) % 2 ? 'g' : 'r'); cm([-19, 9, 50, -22, 9.4, 44, 36], [-19.4, 9, 49.4, -22, 9.4, 44, 34], L.k); }, [[.1, 'traffic_beep', .7], [.4, 'traffic_beep', .7]]);
// 236 «Ich bin vier Jahre lang bei» recuerdo: Theo cruza tan tranquilo y el tractor frena en seco, tocando el claxon
shot(261.26, 'W', null, L => { stSet({ day: true, c: V(-22, 0, 48) }); sepia(.4); AMPEL.set('r'); walk(theo, L, -28, 50, PI / 2, 2, 0, 'happy'); show(TRAKTOR, -16, 0, lerp(30, 38, easeOut(clamp(L.lt / .6))), 0); cm([-24, 9, 55, -22, 3, 44, 50], [-24, 9, 54, -22, 3, 44, 48], L.k); }, [[.2, 'tractor_horn', 1], [.4, 'brakes', .9]]);
// 237 «Rot rübergegangen.» el semáforo en rojo en primer plano y Theo detrás, culpable
shot(262.2, 'C', null, L => { stSet({ night: true, c: V(-22, 0, 44) }); AMPEL.set('r'); put(theo, -21, 0, 40, .3); cara(theo, L.T, { expr: 'worried', mouth: 'grimace' }); actuar(theo, 0, [[0, GEST.hands_face]], { T: L.T }); cm([-23, 9, 50, -21.5, 6, 40, 42], [-23.2, 9, 49, -21.5, 6, 40, 40], L.k); }, [[.1, 'oops', .7]]);
// 238 «Die Nase von dem dicken Rentier» el reno gordo de cara
shot(263.12, 'S', null, L => { stSet({ night: true, c: V(-30, 0, 40) }); const r = REN[0]; show(r, -30, 0, 44, 0); r.HEAD.rotation.set(.1, 0, 0); const n = wpos(r.NOSE); cm([n.x + 1, n.y + 1, n.z + 9, n.x, n.y - .4, n.z, 42], [n.x + .8, n.y + .8, n.z + 8, n.x, n.y - .4, n.z, 40], L.k); }, [[.1, 'reindeer_snort', .8]]);
// 239 «ist gar nicht braun.» vista de Theo: la nariz parece del color del pelo
shot(264.4, 'F', null, L => { stSet({ night: true, c: V(-30, 0, 40) }); pov(); const r = REN[0]; show(r, -30, 0, 44, 0); r.NOSE.material.emissiveIntensity = 0; const n = wpos(r.NOSE); POST.push(() => r.NOSE.material.emissiveIntensity = .6); cm([n.x, n.y + .4, n.z + 4.6, n.x, n.y, n.z, 38], [n.x, n.y + .4, n.z + 4.2, n.x, n.y, n.z, 36], L.k); }, [[.1, 'hmm', .5]]);
// 240 «Sie ist knallrot.» la nariz se enciende en rojo brillante
shot(265.35, 'Z', 'punch', L => { stSet({ night: true, c: V(-30, 0, 40) }); const r = REN[0]; show(r, -30, 0, 44, 0); r.NOSE.material.emissiveIntensity = 2.6; POST.push(() => r.NOSE.material.emissiveIntensity = .6); const n = wpos(r.NOSE); cm([n.x, n.y + .4, n.z + 4.2, n.x, n.y, n.z, 36], [n.x, n.y + .4, n.z + 3.8, n.x, n.y, n.z, 34], L.k); badge('red', 'KNALLROT', W / 2, H * .22, clamp(L.lt / .2)); }, [[0, 'impact', .6], [.1, 'boing', .5]]);
// 241 «Den Wunschzettel vom Weihnachtsmann hat Jonte» Jonte, con la corona otra vez, sostiene la carta de Papá Noel
shot(266.35, 'W', null, L => { stSet({ night: true, c: V(-22, 0, 24) }); put(jonte, -22, 0, 24, .4); put(theo, -18.6, 0, 25, -.6); actuar(jonte, 0, [[0, { aLx: 1.4, aRx: 1.4, aLe: 1, aRe: 1 }]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'neutral'); inHand(ZETTEL, jonte, 'R', [-.6, .3, .7], .8); cara(theo, L.T, { expr: 'confused' });
  cm([-14, 6, 36, -20.4, 4, 24.4, 44], [-15, 6, 34, -20.4, 4, 24.4, 42], L.k); }, [[.1, 'paper_rustle', .7]]);
// 242 «mir vorgelesen.» Jonte lee en voz alta, señalando con el dedo
shot(267.9, 'C', null, L => { stSet({ night: true, c: V(-22, 0, 24) }); put(jonte, -22, 0, 24, .4); actuar(jonte, 0, [[0, { aLx: 1.4, aRx: 1.6, aLe: 1, aRe: .6 }]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'neutral'); inHand(ZETTEL, jonte, 'L', [.4, .3, .7], .8); onFace(jonte, 6, 0, -.4, 40, L.k); }, [[.1, 'paper_rustle', .5]]);
// 243 «Rote Schrift auf grünem Papier.» la carta en primer plano
shot(268.81, 'Z', null, L => { stSet({ night: true }); show(ZETTEL, -20, 5, 24, 0, 1.2); cm([-20, 5.2, 29.4, -20, 5, 24, 40], [-20, 5.1, 28.8, -20, 5, 24, 38], L.k); }, [[.1, 'paper_rustle', .6]]);
// 244 «Da stand:»
shot(270.17, 'C', null, L => { stSet({ night: true }); show(ZETTEL, -20, 5, 24, 0, 1.2); cm([-20, 4.9, 27.6, -20, 4.6, 24, 36], [-20, 4.9, 27.2, -20, 4.6, 24, 34], L.k); }, [[.05, 'drum_roll_short', .6]]);
// 245 «„Urlaub“.» Papá Noel dormido sueña con una tumbona y una palmera (bocadillo)
shot(270.51, 'F', 'punch', L => { stSet({ night: true }); santaSleep(L); const h = hp(santa); cm([h.x + 6, h.y + 5, h.z + 14, h.x, h.y + 1, h.z, 42], [h.x + 5.6, h.y + 4.6, h.z + 13, h.x, h.y + 1, h.z, 40], L.k); badge('gold', 'URLAUB 🌴', W / 2, H * .24, clamp(L.lt / .2)); }, [[0, 'impact', .5], [.2, 'snore', .7]]);
// 246 «Und mein Helm ist nicht grau.» Theo se mira en un escaparate; vista de Theo: casco gris
shot(271.24, 'W', null, L => { stSet({ night: true, c: V(-40, 0, 40) }); pov(); put(theo, -40, 0, 44, PI); actuar(theo, 0, [[0, { aLx: 2.4, aLe: 1.8, aRx: 2.4, aRe: 1.8 }]], { T: L.T }); cara(theo, L.T, { expr: 'confused' }); onFace(theo, 5.6, PI, 0, 40, L.k); }, [[.1, 'glass_tap', .6]]);
// 247 «Er ist rosa.» color de golpe: rosa chillón
shot(272.21, 'Z', 'punch', L => { stSet({ night: true, c: V(-40, 0, 44) }); put(theo, -40, 0, 44, 0); actuar(theo, 0, [[0, GEST.hands_head]], { T: L.T }); cara(theo, L.T, { expr: 'shock', mouth: 'o' }); onFace(theo, 5.4, 0, .4, 40, L.k); badge('heart', '', W * .76, H * .26, clamp(L.lt / .2)); }, [[0, 'impact', .6], [.1, 'gasp', .8]]);
// 248 «Darüber wollte ich lieber nicht nachdenken.» Theo sacude la cabeza y sigue andando
shot(273.03, 'S', null, L => { stSet({ night: true, c: V(-20, 0, 20) }); walk(theo, L, -26, 22, PI / 2, 1.8, 0, 'worried'); POST.push(() => actuar(theo, 0, [[0, { ...walkP(L.T, 0), headY: Math.sin(L.T * 18) * .5 }]], { T: L.T })); onBody(theo, 13, .5, .12, 42, L.k, 11); }, [[.1, 'shake_head', .6]]);
// 249 «Denn vor mir stand der große» Theo se para en seco: delante, el gran árbol
shot(274.56, 'C', null, L => { stSet({ night: true }); BAUM.set('old'); put(theo, 0, 0, 24, PI); cara(theo, L.T, { expr: 'worried' }); actuar(theo, 0, [[0, { headX: -.4 }]], { T: L.T }); cm([1.4, 3.4, 29, 0, 14, 0, 50], [1.2, 3.4, 28, 0, 16, 0, 50], L.k); }, [[.1, 'wind_soft', .7]]);
// 250 «Baum.» el árbol a la luz de la luna
shot(275.62, 'W', null, L => { stSet({ night: true }); BAUM.set('old'); sky.moon.position.set(-300, 700, -900); cm([-20, 6, 44, 0, 18, 0, 52], [-18, 7, 42, 0, 18, 0, 50], L.k); }, [[.1, 'magic_chime', .5]]);
// 251 «Im Mondlicht, voller ausgepackter Kugeln vom» las bolas desenvueltas brillando; grúa
shot(276.07, 'R', null, L => { stSet({ night: true }); BAUM.set('old'); cm([14, 5, 26, 0, 6, 0, 44], [12, 15, 26, 0, 14, 0, 44], L.k); }, [[.1, 'chime', .5]]);
// 252 «letzten Jahr.» bolas verdes y, abajo, una roja
shot(278.1, 'Z', null, L => { stSet({ night: true }); BAUM.set('old'); const b = LOWP(); cm([b.x + 4, b.y + 6, b.z + 16, b.x, b.y + 2, b.z, 46], [b.x + 3.6, b.y + 5, b.z + 14, b.x, b.y + 2, b.z, 44], L.k); badge('tag', 'LETZTES JAHR', W / 2, H * .2, clamp((L.lt - .1) / .3)); }, [[.1, 'whoosh_soft', .4]]);
// 253 «Ich musste nie hinschauen.» Theo, ojos cerrados, señala hacia abajo con seguridad
shot(278.68, 'C', null, L => { stSet({ night: true }); BAUM.set('old'); put(theo, -1, 0, 18, .3); actuar(theo, 0, [[0, { aRx: 1.1, aRe: .1, aRz: .2, headX: -.1 }]], { T: L.T }); cara(theo, L.T, { eyes: 'closed', mouth: 'smile', noBlink: true }); onFace(theo, 6, 0, 0, 40, L.k); }, [[.1, 'hmm', .4]]);
// 254 «Ich wusste, wo meine hängt.» la rama más baja, delante a la izquierda
shot(279.68, 'S', null, L => { stSet({ night: true }); BAUM.set('old'); const b = LOWP(); cm([b.x - 4, b.y + 2, b.z + 8, b.x, b.y, b.z, 40], [b.x - 3.6, b.y + 1.8, b.z + 7, b.x, b.y, b.z, 38], L.k); }, [[.1, 'bell_tiny', .5]]);
// 255 «Ich nahm Jontes rote Schnur und» Theo saca la cuerda roja del bolsillo
shot(280.57, 'W', null, L => { stSet({ night: true }); BAUM.set('old'); put(theo, 3, 0, 17, .5); actuar(theo, 0, [[0, { aRx: 1.8, aRe: .6 }]], { T: L.T }); cara(theo, L.T, { expr: 'determined' }); inHand(SCHNUR, theo, 'R', [0, .2, .3], .9); onBody(theo, 10, 0, .12, 40, L.k, 8.4, null, 3.6); }, [[.2, 'rope', .8]]);
// 256 «hielt sie an jede Kugel.» la cuerda roja junto a una bola verde: distinta
const cordAt = (L, idx, k = 1) => { const b = wpos(BAUM.BALLS[idx].g); const d = V(b.x, 0, b.z).normalize(), t = V(-d.z, 0, d.x); show(SCHNUR, b.x + t.x * 1.1 + d.x * .4, b.y + 1.2, b.z + t.z * 1.1 + d.z * .4, Math.atan2(d.x, d.z), k); return b; };
const cordCam = (L, b, d0 = 4.4, d1 = 3.8) => { const d = V(b.x, 0, b.z).normalize(), t = V(-d.z, 0, d.x); cm([b.x + d.x * d0 + t.x * .5, b.y + .5, b.z + d.z * d0 + t.z * .5, b.x + t.x * .5, b.y, b.z + t.z * .5, 38], [b.x + d.x * d1 + t.x * .5, b.y + .5, b.z + d.z * d1 + t.z * .5, b.x + t.x * .5, b.y, b.z + t.z * .5, 36], L.k); };
shot(282.0, 'C', null, L => { stSet({ night: true }); BAUM.set('old'); const b = cordAt(L, 23); cordCam(L, b); }, [[.1, 'glass_tap', .7]]);
// 257 «Eine nach der anderen.» otra bola, y otra
shot(282.92, 'Z', null, L => { stSet({ night: true }); BAUM.set('old'); const b = cordAt(L, L.k < .5 ? 31 : 47); cordCam(L, b); }, [[.1, 'glass_tap', .6], [.5, 'glass_tap', .6]]);
// 258 «Alle anders.» ANDERS
shot(283.74, 'F', null, L => { stSet({ night: true }); BAUM.set('old'); const b = cordAt(L, 58); cordCam(L, b); badge('tag', 'ANDERS', W / 2, H * .22, clamp(L.lt / .2)); }, [[.1, 'glass_tap', .6]]);
// 259 «Dann an die unterste.» zoom lento hacia la rama más baja
shot(284.45, 'Z', 'slow', L => { stSet({ night: true }); BAUM.set('old'); const b = LOWP(); cm([b.x + 2, b.y + 3, b.z + 12, b.x, b.y, b.z, 46], [b.x + 1, b.y + .8, b.z + 5, b.x, b.y, b.z, 40], L.k, easeIn); }, [[.1, 'heartbeat', .8]]);
// 260 «Am untersten Ast.» la mano de Theo acerca la cuerda roja a la bola de la rama más baja
shot(285.45, 'C', null, L => { stSet({ night: true }); BAUM.set('old'); const b = LOWP(); const k = clamp(L.lt / .6); show(SCHNUR, b.x + lerp(3, 1.2, k), b.y + 1.2, b.z + .6, 0, 1); cm([b.x + 1, b.y + .6, b.z + 5, b.x + .6, b.y, b.z, 38], [b.x + .9, b.y + .6, b.z + 4.6, b.x + .6, b.y, b.z, 36], L.k); }, [[.1, 'heartbeat', .9]]);
// 261 «Da hänge ich meine hin, seit» recuerdo: Theo pequeño colgando su bola, años atrás
shot(286.29, 'B', null, L => { stSet({ night: true }); sepia(); BAUM.set('none'); BAUM.LOW.g.visible = L.lt > .5; const p = LOWP(); put(theo, p.x + .4, 0, p.z + 2.2, PI); theo.root.scale.setScalar(.56); actuar(theo, 0, [[0, { aRx: 1.7, aRe: .2 }]], { T: L.T }); cara(theo, L.T, { expr: 'happy' }); cm([p.x + 5, 3, p.z + 7, p.x, 2.6, p.z, 42], [p.x + 4.6, 3, p.z + 6.4, p.x, 2.6, p.z, 40], L.k); }, [[.2, 'music_box', .7]]);
// 262 «ich fünf bin.» 5 JAHRE
shot(287.3, 'C', null, L => { stSet({ night: true }); sepia(); const p = LOWP(); put(theo, p.x + 1.4, 0, p.z + 2.6, .3); theo.root.scale.setScalar(.56); cara(theo, L.T, { expr: 'happy', mouth: 'open_smile' }); actuar(theo, 0, [[0, GEST.cheer]], { T: L.T }); onFace(theo, 5, 0, 0, 40, L.k); badge('tag', '5 JAHRE', W / 2, H * .2, clamp(L.lt / .2)); }, [[.1, 'kid_giggle', .6]]);
// 263 «Aus der Kiste ganz links, weil» recuerdo: el pequeño Theo ante las cajas, la de la izquierda a su altura
shot(287.9, 'W', null, L => { stSet({ day: true, c: V(9, 0, 15) }); sepia(); put(theo, 5.8, 0, 18.4, PI); theo.root.scale.setScalar(.56); actuar(theo, 0, [[0, GEST.reach]], { T: L.T }); cara(theo, L.T, { expr: 'happy' }); cm([2, 4, 24, 7.6, 2.4, 16, 44], [2.4, 4, 23, 7.6, 2.4, 16, 42], L.k); }, [[.2, 'glass_clink', .7]]);
// 264 «ich klein war und nur an» se pone de puntillas: la de la derecha le queda lejos (detrás hay un charco de hielo)
shot(289.3, 'S', null, L => { stSet({ day: true, c: V(9, 0, 15) }); sepia(); put(theo, 5.8, Math.abs(Math.sin(L.T * 6)) * .3, 18.4, PI - .3); theo.root.scale.setScalar(.56); actuar(theo, 0, [[0, { aRx: 2.6, aRe: .2, lLx: -.2, lRx: -.2 }]], { T: L.T }); cara(theo, L.T, { expr: 'determined' }); cm([0, 3.4, 23, 5.8, 2, 18.4, 42], [.4, 3.4, 22.4, 5.8, 2, 18.4, 40], L.k); }, [[.1, 'strain', .6]]);
// 265 «die rankam.» saca una bola (roja, la vemos en color: él no)
shot(290.4, 'C', null, L => { stSet({ day: true, c: V(9, 0, 15) }); sepia(.2); put(theo, 5.8, 0, 18.4, PI - .5); theo.root.scale.setScalar(.56); actuar(theo, 0, [[0, { aRx: 1.6, aRe: .5 }]], { T: L.T }); grin(theo, L.T); inHand(KUG[1], theo, 'R', [0, -.1, 0], .8); onFace(theo, 5, -.2, -.3, 40, L.k); }, [[.1, 'sparkle', .6]]);
// 266 «Und weil ich immer der Erste» la plaza vacía al amanecer: solo Theo ante las cajas
shot(290.91, 'W', null, L => { stSet({ c: V(9, 0, 15) }); sepia(.3); put(theo, 6, 0, 19, PI); cara(theo, L.T, { expr: 'happy' }); cm([22, 12, 44, 9, 2, 16, 50], [20, 12, 42, 9, 2, 16, 48], L.k); }, [[.1, 'wind_soft', .7]]);
// 267 «bin, konnte ich nie schauen, aus» Theo se va hacia el árbol; detrás no hay nadie a quien copiar
shot(291.75, 'S', null, L => { stSet({ c: V(9, 0, 15) }); sepia(.3); walk(theo, L, 6, 18, PI + .4, 2, 0, 'happy'); cm([14, 6, 30, 6, 3, 14, 46], [13, 6, 29, 5, 3, 12, 44], L.k); }, [[.1, 'footsteps_snow', .7]]);
// 268 «welcher Kiste die anderen nehmen.» cuando se ha ido, llegan los demás y todos cogen de la caja DERECHA (verde)
shot(292.9, 'C', null, L => { stSet({ c: V(9, 0, 15) }); sepia(.3); for (let i = 0; i < 4; i++) { const c = KIDS[i + 2]; put(c, 12.2 + (i % 2) * .6, 0, 18.6 + i * 3, PI); actuar(c, 0, [[0, i === 0 ? GEST.reach : {}]], { T: L.T }); cara(c, L.T + i, { expr: 'happy' }); }
  cm([18, 7, 26, 11, 3, 18, 44], [17, 7, 25, 11, 3, 18, 42], L.k); }, [[.2, 'glass_clink', .6], [.6, 'kids_chatter', .5]]);
// 269 «Genau gleich.» la cuerda roja y la bola de Theo: exactamente el mismo rojo
shot(294.09, 'Z', 'slow', L => { stSet({ night: true }); BAUM.set('old'); const b = LOWP(); show(SCHNUR, b.x + 1.2, b.y + 1.2, b.z + .6, 0, 1); cm([b.x + .9, b.y + .5, b.z + 4.6, b.x + .6, b.y, b.z, 38], [b.x + .7, b.y + .4, b.z + 3.4, b.x + .6, b.y, b.z, 34], L.k, easeIn); }, [[.1, 'heartbeat', 1]]);
// 270 «Ich war es.» golpe: la cara de Theo
shot(294.8, 'F', 'punch', L => { stSet({ night: true }); put(theo, -2, 0, 18, .1); actuar(theo, 0, [[0, GEST.shock]], { T: L.T }); cara(theo, L.T, { expr: 'shock', mouth: 'o' }); onFace(theo, 4.6, 0, 0, 40, L.k); }, [[0, 'braam', 1]]);
// 271 «Vier Jahre lang war ich das» el muñeco de nieve sin cara, la nieve cayendo
shot(295.48, 'B', null, L => { stSet({ night: true, c: V(-15, 0, 9) }); cm([-12, 8, 30, -15, 7, 9, 46], [-13, 8, 27, -15, 7, 9, 44], L.k); }, [[.1, 'wind_howl', .8]]);
// 272 «unbekannte Kind.» el cartel
shot(296.8, 'C', null, L => { stSet({ night: true, c: V(-15, 0, 9) }); cm([-14, 4, 24, -15, 2, 13.4, 42], [-14.5, 4, 22, -15, 2, 13.4, 40], L.k); }, [[.1, 'sad_pad', .6]]);
// 273 «Sie haben mir einen Schneemann gebaut.» Theo, pequeño ante el muñeco enorme
shot(297.93, 'W', null, L => { stSet({ night: true, c: V(-15, 0, 9) }); put(theo, -15, 0, 15.5, PI); actuar(theo, 0, [[0, { headX: -.5 }]], { T: L.T }); cara(theo, L.T, { expr: 'sad' }); cm([-10, 3, 30, -15, 7, 9, 50], [-11, 3, 28, -15, 7, 9, 48], L.k); }, [[.1, 'wind_soft', .7]]);
// 274 «Er hat kein Gesicht, weil nie» la cabeza lisa del muñeco
shot(299.23, 'Z', null, L => { stSet({ night: true, c: V(-15, 0, 9) }); cm([-15, 11.2, 18, -15, 10.9, 9, 38], [-15, 11.1, 16.6, -15, 10.9, 9, 36], L.k); }, [[.1, 'heartbeat', .6]]);
// 275 «jemand auf die Idee kam, mich» recuerdo: Theo en medio de la gente; todos miran a otro lado
shot(300.4, 'S', null, L => { stSet({ day: true, c: V(0, 0, 30) }); sepia(.3); put(theo, 0, 0, 30, 0); cara(theo, L.T, { expr: 'sad' }); actuar(theo, 0, [[0, 'wave']], { T: L.T }); crowdAt(L, 0, 30, 12, 4, 10, 3, { mode: 'walk', full: true, avoid: [[0, 30]] }); cm([0, 14, 44, 0, 3, 30, 46], [0, 13, 42, 0, 3, 30, 44], L.k); }, [[.1, 'crowd_murmur', .6]]);
// 276 «anzuschauen.» Theo y el muñeco, uno al lado del otro, los dos sin que nadie los mire
shot(301.6, 'C', 'slow', L => { stSet({ night: true, c: V(-15, 0, 9) }); put(theo, -10, 0, 12, .2); cara(theo, L.T, { expr: 'sad' }); actuar(theo, 0, [[0, GEST.slump]], { T: L.T }); tears(theo, L.T); cm([-10, 8, 34, -12.5, 6, 10, 48], [-10.5, 7, 26, -12.5, 6, 10, 44], L.k, easeIn); }, [[.1, 'sad_pad', .8]]);
// 277 «Und am selben Abend wurde es» la casa de Theo de noche, ventanas de la cocina encendidas
shot(302.26, 'W', null, L => { stSet({ night: true, c: V(-30, 0, 56) }); winLit(2.4); cm([-20, 6, 30, -30, 8, 62, 46], [-21, 6, 32, -30, 8, 62, 44], L.k); }, [[.1, 'muffled_voices', .8]]);
// 278 «noch schlimmer.» zoom lento a la ventana: sombras de muchos adultos
shot(303.4, 'Z', 'slow', L => { stSet({ night: true, c: V(-30, 0, 56) }); winLit(2.4); cm([-22, 7, 36, -30, 9, 62, 44], [-27, 8, 48, -30, 9, 62, 38], L.k, easeIn); }, [[.1, 'tension_low', .7]]);
// 279 «Unsere Küche war voller müder Eltern.» la cocina llena de padres con ojeras alrededor de la mesa
const kuParents = (L, n = 8, o = {}) => { for (let i = 0; i < n; i++) { const c = ELT[i]; const a = -1.2 + i / (n - 1) * 2.4, x = KUX + Math.sin(a) * 9, z = -1 + Math.cos(a) * 6; put(c, x, 0, z, a + PI + (o.turn ?? 0)); actuar(c, 0, [[0, o.pose ? o.pose(i) : { ...GEST.slump, lean: .1, aRx: .3 }]], { T: L.T }); cara(c, L.T + i, { expr: o.expr ?? 'tired' }); } };
shot(304.03, 'W', null, L => { kuSet(); kuParents(L); put(mama, KUX, 0, -6, 0); cara(mama, L.T, { expr: 'tired' }); actuar(mama, 0, [[0, { aRx: 1.2, aRe: 1.4 }]], { T: L.T }); cm([KUX, 12, 11, KUX, 3, -2, 50], [KUX, 11, 10, KUX, 3, -2, 48], L.k); }, [[.1, 'sigh', .7], [.5, 'yawn', .6]]);
// 280 «Meine Mama ist ihre Anführerin.» Mamá en la cabecera, golpeando la mesa con la taza
shot(305.87, 'Z', null, L => { kuSet(); kuParents(L, 6); put(mama, KUX, 0, -6, 0); actuar(mama, 0, [[0, { aRx: 1.6, aRe: .6, lean: .1 }], [.4, { aRx: 1.2, aRe: .8, lean: .15 }]], { T: L.T }); cara(mama, L.T, { expr: 'determined', mouth: 'talk' }); inHand(TASSE, mama, 'R', [0, -.2, .3], 1); onBody(mama, 11, 0, .12, 42, L.k, 9.4); badge('tag', 'ANFÜHRERIN', W / 2, H * .18, clamp((L.lt - .2) / .3)); }, [[.4, 'mug_slam', .9]]);
// 281 «Sie hat keinen Tee mehr ausgetrunken,» la taza llena, fría, con la bolsita flotando
shot(307.12, 'C', null, L => { kuSet(); show(TASSE, KUX + 1, 4.3, -1, 0, 1.4); cm([KUX + 2.6, 6.4, 2, KUX + 1, 4.8, -1, 38], [KUX + 2.4, 6.2, 1.6, KUX + 1, 4.8, -1, 36], L.k); badge('cyan', 'KALT', W / 2, H * .24, clamp((L.lt - .3) / .3)); }, [[.1, 'spoon_clink', .6]]);
// 282 «seit ich fünf bin.» las ojeras de mamá; 4 años
shot(308.9, 'Z', null, L => { kuSet(); put(mama, KUX, 0, -6, 0); cara(mama, L.T, { expr: 'tired', eyes: 'half' }); onFace(mama, 5.4, 0, 0, 40, L.k); }, [[.1, 'yawn', .7]]);
// 283 «Sie wussten jetzt, wer es war:» los padres señalan una foto clavada en la pared
const FOTO = P_(textPlane(4, 5, 240, 300, (c, w, h) => { c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, w, h); c.fillStyle = '#c8d8e8'; c.fillRect(20, 20, w - 40, 180); c.fillStyle = '#e8b48c'; c.fillRect(w / 2 - 45, 80, 90, 90); c.fillStyle = '#f2c030'; c.beginPath(); c.moveTo(w / 2 - 55, 80); for (let i = 0; i <= 6; i++) c.lineTo(w / 2 - 55 + i * 18.3, i % 2 ? 50 : 80); c.lineTo(w / 2 + 55, 80); c.fill(); c.fillStyle = '#7a1420'; c.fillRect(w / 2 - 60, 170, 120, 30);
  txt(c, 'DER', w / 2, 232, 30, '#1a1a1a'); txt(c, 'GRAF-JUNGE', w / 2, 270, 34, '#d8202a'); }));
shot(309.76, 'W', null, L => { kuSet(); kuParents(L, 6, { expr: 'angry', pose: i => i % 2 ? GEST.point : GEST.cross, turn: .4 }); show(FOTO, KUX + 16.7, 9, 0, -PI / 2, 1); cm([KUX + 2, 9, 8, KUX + 16, 7, 0, 48], [KUX + 3, 9, 7, KUX + 16, 7, 0, 46], L.k); }, [[.1, 'crowd_murmur', .7]]);
// 284 «der Graf-Junge.» la foto de Jonte con corona
shot(310.98, 'Z', 'punch', L => { kuSet(); show(FOTO, KUX + 16.7, 9, 0, -PI / 2, 1); cm([KUX + 11, 9.4, 0, KUX + 16.6, 9, 0, 40], [KUX + 11.6, 9.4, 0, KUX + 16.6, 9, 0, 38], L.k); }, [[0, 'impact', .6]]);
// 285 «Logisch.» un padre con bigote asiente, brazos cruzados
shot(311.57, 'C', null, L => { kuSet(); const c = ELT[2]; put(c, KUX + 4, 0, 2, -.4); actuar(c, 0, [[0, { ...GEST.cross, headX: Math.sin(L.T * 9) * .15 }]], { T: L.T }); cara(c, L.T, { expr: 'smug' }); onFace(c, 5.4, 0, 0, 40, L.k); }, [[.1, 'hmm', .6]]);
// 286 «Er trägt eine Krone und kriegt» la corona dibujada en la foto, con un círculo rojo
shot(312.14, 'S', null, L => { kuSet(); show(FOTO, KUX + 16.7, 9, 0, -PI / 2, 1); cm([KUX + 13, 10, 0, KUX + 16.6, 9.8, 0, 36], [KUX + 13.4, 10, 0, KUX + 16.6, 9.8, 0, 34], L.k); badge('red', 'KRONE!', W / 2, H * .22, clamp((L.lt - .1) / .3)); }, [[.1, 'marker_squeak', .7]]);
// 287 «jeden Tag Geschenke.» una madre lanza un calcetín de regalo contra la foto
shot(313.3, 'W', null, L => { kuSet(); show(FOTO, KUX + 16.7, 9, 0, -PI / 2, 1); kuParents(L, 4, { expr: 'angry' }); const k = clamp(L.lt / .5); show(GESCH[1], lerp(KUX + 6, KUX + 15.6, k), 7 + Math.sin(k * PI) * 2, 0, k * 6, .7); cm([KUX + 2, 9, 6, KUX + 12, 7, 0, 48], [KUX + 3, 9, 5, KUX + 12, 7, 0, 46], L.k); }, [[.5, 'thud_soft', .8]]);
// 288 «Deshalb sollte Jonte schon am nächsten» Mamá al teléfono (de cable), seria
shot(314.44, 'C', null, L => { kuSet(); put(mama, KUX - 12, 0, -9, .6); actuar(mama, 0, [[0, GEST.phone]], { T: L.T }); talk(mama, L.T, L.t0, L.t1, 'determined'); onFace(mama, 6, 0, 0, 40, L.k); }, [[.1, 'phone_dial', .9]]);
// 289 «Morgen zu seinem Onkel nach Sonnhausen,» Sonnhausen: sol, piscina, el tío con camisa hawaiana coge el teléfono en una tumbona
shot(315.8, 'W', null, L => { fbSet(); put(onkel, FBX, 0, 18, PI); actuar(onkel, 0, [[0, GEST.phone]], { T: L.T }); talk(onkel, L.T, L.t0, L.t1, 'happy'); cm([FBX + 4, 6, 4, FBX, 3, 18, 46], [FBX + 3, 6, 6, FBX, 3, 18, 44], L.k); badge('gold', 'SONNHAUSEN', W / 2, H * .18, clamp((L.lt - .2) / .3)); }, [[.1, 'summer_birds', .8], [.4, 'pool_splash', .5]]);
// 290 «wo immer August ist.» el calendario de Sonnhausen: AUGUST, el sol a tope
shot(317.4, 'Z', null, L => { fbSet(); cm([FBX, 8, 30, FBX, 20, -40, 56], [FBX, 10, 26, FBX, 26, -40, 54], L.k); badge('gold', 'IMMER AUGUST ☀', W / 2, H * .3, clamp((L.lt - .1) / .3)); }, [[.1, 'cicadas', .8]]);
// 291 «„Nur bis zur Abstimmung.» Mamá cuelga y habla a los padres
shot(318.44, 'C', null, L => { kuSet(); put(mama, KUX, 0, -6, 0); actuar(mama, 0, [[0, { aRx: 1, aRe: .6, aLx: .6 }]], { T: L.T }); talk(mama, L.T, L.t0, L.t1, 'determined'); onFace(mama, 6, 0, 0, 40, L.k); }, [[.1, 'phone_hangup', .8]]);
// 292 «Damit es fair ist“, sagte Mama.» Mamá da un sorbo a su té frío y hace una mueca
shot(319.54, 'W', null, L => { kuSet(); put(mama, KUX, 0, -6, 0); actuar(mama, 0, [[0, { aRx: 2.3, aRe: 2.3, aRz: -.4 }]], { T: L.T }); cara(mama, L.T, { expr: 'tired', mouth: L.k > .5 ? 'grimace' : 'o' }); inHand(TASSE, mama, 'R', [0, -.2, .3], 1); onBody(mama, 9, .3, .12, 40, L.k, 7.6, null, 4.2); }, [[.3, 'sip', .9], [.7, 'yuck', .5]]);
// 293 «Ich rannte zum Rodelberg.» Theo corre de noche por la nieve
shot(321.14, 'S', null, L => { rbSet({ night: true }); const c = caminar(theo, L.lt, { x: RBX + 22, z: 66, ry: -PI / 2, run: true, T: L.T }); cara(theo, L.T, { expr: 'worried', mouth: 'o' }); breath(theo, L); onBody(theo, 14, .5, .12, 42, L.k, 12); }, [[.05, 'running_snow', 1]]);
// 294 «Jonte packte schon.» al pie del Rodelberg, Jonte mete cosas en su maleta
const JP = V(RBX + 22, 0, 64);
shot(322.2, 'W', null, L => { rbSet({ night: true, c: JP }); put(jonte, JP.x, RB.hgt(JP.z), JP.z, 0); actuar(jonte, 0, [[0, { aLx: 1.2, aRx: 1.2, aLe: .5, aRe: .5, lean: .5, headX: .3 }]], { T: L.T }); cara(jonte, L.T, { expr: 'sad' }); show(KOFFER, JP.x, RB.hgt(JP.z), JP.z + 2.4, 0, 1.2); cm([JP.x + 8, 5, JP.z + 12, JP.x, 3, JP.z + 1, 44], [JP.x + 7, 5, JP.z + 11, JP.x, 3, JP.z + 1, 42], L.k); }, [[.2, 'suitcase_open', .9]]);
// 295 «Er besitzt genau einen Schal.» la maleta casi vacía: solo una bufanda verde; 1
shot(323.19, 'Z', null, L => { rbSet({ night: true, c: JP }); show(KOFFER, JP.x, RB.hgt(JP.z), JP.z + 2.4, 0, 1.2); show(SCHAL, JP.x, RB.hgt(JP.z) + 2.4, JP.z + 2.4, .2, .8); cm([JP.x + 2, RB.hgt(JP.z) + 8, JP.z + 9, JP.x, RB.hgt(JP.z) + 1.6, JP.z + 2.4, 42], [JP.x + 2, RB.hgt(JP.z) + 7.6, JP.z + 8.4, JP.x, RB.hgt(JP.z) + 1.6, JP.z + 2.4, 40], L.k); badge('gold', '1 SCHAL', W / 2, H * .22, clamp((L.lt - .2) / .3)); }, [[.2, 'cloth', .7]]);
// 296 «„Sag ihnen, dass du es nicht» Theo llega jadeando y grita
shot(324.57, 'F', null, L => { rbSet({ night: true, c: JP }); put(theo, JP.x, RB.hgt(JP.z + 6), JP.z + 6, PI); actuar(theo, 0, [[0, { ...GEST.fists, lean: .2 }]], { T: L.T }); talk(theo, L.T, L.t0, L.t1, 'shout'); breath(theo, L); onFace(theo, 6, 0, 0, 40, L.k); }, [[.05, 'pant', .7]]);
// 297 «warst!“»
shot(325.5, 'C', 'punch', L => { rbSet({ night: true, c: JP }); put(theo, JP.x, RB.hgt(JP.z + 6), JP.z + 6, PI); actuar(theo, 0, [[0, { aLx: .6, aLz: .9, aRx: .6, aRz: .9, aLe: .4, aRe: .4, lean: .3 }]], { T: L.T }); talk(theo, L.T, L.t0, L.t1, 'shout'); onFace(theo, 4.8, 0, 0, 40, L.k); }, [[0, 'impact', .5]]);
// 298 «Er faltete den Schal.» Jonte dobla la bufanda despacio, sin mirarle
shot(325.99, 'W', null, L => { rbSet({ night: true, c: JP }); put(jonte, JP.x, RB.hgt(JP.z), JP.z, 0); jonte.props.scarf.forEach(s => s.visible = false); actuar(jonte, 0, [[0, { aLx: 1.2, aRx: 1.2, aLe: .8, aRe: .8, aLz: -.2 - Math.sin(L.T * 3) * .2, aRz: -.2 - Math.sin(L.T * 3) * .2, headX: .4 }]], { T: L.T }); cara(jonte, L.T, { expr: 'sad' }); inHand(SCHAL, jonte, 'R', [-.6, .2, .4], .7);
  onBody(jonte, 9, -.3, .12, 40, L.k, 7.6, null, 3.6); }, [[.1, 'cloth', .9]]);
// 299 «„Könige diskutieren nicht.“» Jonte cierra la maleta de golpe
shot(327.05, 'Z', null, L => { rbSet({ night: true, c: JP }); put(jonte, JP.x, RB.hgt(JP.z), JP.z, 0); jonte.props.scarf.forEach(s => s.visible = false); actuar(jonte, 0, [[0, { aLx: 1.2, aRx: 1.2, lean: .4 }]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'sad'); show(KOFFER, JP.x, RB.hgt(JP.z), JP.z + 2.4, 0, 1.2); onBody(jonte, 11, .3, .12, 40, L.k, 9); }, [[.6, 'suitcase_close', 1]]);
// 300 «Ich konnte nicht schlafen.» Theo en la cama, ojos abiertos, luz de luna
shot(328.25, 'B', null, L => { ziSet({ night: true }); lie(theo, ZIX - 8, 3.6, -6, 0, L, { aLx: .1, aRx: .1 }); cara(theo, L.T, { expr: 'worried', noBlink: true, eyes: 'normal' }); const h = hp(theo); cm([h.x, h.y + 6, h.z + 1, h.x, h.y, h.z, 40], [h.x, h.y + 5.4, h.z + .8, h.x, h.y, h.z, 38], L.k); }, [[.1, 'clock_tick', .8]]);
// 301 «Ich hätte einfach nichts sagen können.» Theo se tapa la boca con la mano
shot(329.23, 'C', null, L => { ziSet({ night: true }); lie(theo, ZIX - 8, 3.6, -6, 0, L, { aRx: 2.8, aRe: 2.4 }); cara(theo, L.T, { expr: 'worried' }); const h = hp(theo); cm([h.x + 2, h.y + 5, h.z + 2, h.x, h.y, h.z, 40], [h.x + 1.8, h.y + 4.6, h.z + 1.8, h.x, h.y, h.z, 38], L.k); }, [[.1, 'sheets', .6]]);
// 302 «Jemand anderen meine Kugel aussuchen lassen,» imaginado: un niño le da a Theo una bola de la caja verde
shot(330.35, 'W', null, L => { stSet({ c: V(9, 0, 15) }); dream(); put(theo, 7.4, 0, 20, PI + .4); put(KIDS[8], 11.4, 0, 19, -PI / 2 - .4); actuar(KIDS[8], 0, [[0, GEST.reach]], { T: L.T }); cara(KIDS[8], L.T, { expr: 'happy' }); actuar(theo, 0, [[0, { aRx: 1.3, aRe: .3 }]], { T: L.T }); cara(theo, L.T, { expr: 'sus' }); inHand(KUG[0], KIDS[8], 'R', [0, -.1, .2], .9);
  cm([9, 6, 30, 9.4, 4, 19.4, 44], [9, 6, 28, 9.4, 4, 19.4, 42], L.k); }, [[.2, 'glass_clink', .6]]);
// 303 «und niemand hätte es je erfahren.» Theo cuelga la bola verde y se va silbando; nadie se entera
shot(332.2, 'S', null, L => { stSet({ c: V(0, 0, 10) }); dream(); BAUM.set('green'); walk(theo, L, -6, 24, PI / 2, 1.6, 0, 'smile'); treeCrowd(L, 8, 2, { mode: 'walk', r0: 26, r1: 34 }); onBody(theo, 13, .6, .12, 42, L.k, 11); }, [[.1, 'whistle', .8]]);
// 304 «Denn wenn ich es zugebe, hasst» imaginado: la plaza entera lo señala, furiosa
shot(333.39, 'Z', null, L => { stSet({ night: true, c: V(0, 0, 30) }); dream(); put(theo, 0, 0, 30, 0); actuar(theo, 0, [[0, GEST.cower]], { T: L.T }); cara(theo, L.T, { expr: 'shock' }); crowdAt(L, 0, 30, 18, 5, 14, 4, { mode: 'point', expr: 'angry', full: true, avoid: [[0, 30]], list: [...KIDS, ...ELT] }); cm([0, 18, 46, 0, 2, 30, 48], [0, 16, 42, 0, 2, 30, 46], L.k); }, [[.1, 'crowd_angry', 1]]);
// 305 «mich die ganze Stadt.» primer plano de padres enfadados
shot(334.9, 'C', null, L => { stSet({ night: true, c: V(0, 0, 30) }); dream(); for (let i = 0; i < 3; i++) { const c = ELT[i + 3]; put(c, -3 + i * 3, 0, 32, PI + (i - 1) * .2); actuar(c, 0, [[0, i === 1 ? GEST.point : GEST.fists]], { T: L.T }); cara(c, L.T + i, { expr: 'angry', mouth: 'grimace' }); } cm([0, 5, 22, 0, 5, 32, 42], [0, 5, 23, 0, 5, 32, 40], L.k); }, [[.1, 'crowd_boo', .9]]);
// 306 «Wegen mir gab es vier Jahre» montaje: una montaña de calcetines
shot(335.74, 'W', null, L => { stSet({ c: V(0, 0, 40) }); SOCK.forEach((s, i) => show(s, -3 + (i % 4) * 2, Math.floor(i / 4) * 1.4, 40, i * .7, 1.4).rotation.z = PI / 2); cm([0, 5, 50, 0, 2, 40, 42], [0, 5, 49, 0, 2, 40, 40], L.k); badge('tag', '4 JAHRE SOCKEN', W / 2, H * .2, clamp((L.lt - .1) / .3)); }, [[.1, 'cloth_pile', .8]]);
// 307 «lang Socken, „Stille Nacht“ und einen» la radio
shot(336.8, 'C', null, L => { kuSet(); notes(V(KUX + 9, 9, -10.5), L, 4); cm([KUX + 6.6, 8.6, -4.6, KUX + 9, 7.4, -11, 38], [KUX + 7, 8.4, -5.6, KUX + 9, 7.4, -11, 36], L.k); }, [[.05, 'radio_music', .7]]);
// 308 «Weihnachtsmann auf dem Dach.» Papá Noel roncando en el balcón
shot(338.3, 'Z', null, L => { stSet({ night: true }); santaSleep(L); const h = hp(santa); cm([h.x + 7, h.y + 5, h.z + 14, h.x, h.y, h.z, 40], [h.x + 6.4, h.y + 4.6, h.z + 13, h.x, h.y, h.z, 38], L.k); }, [[.05, 'snore', .9]]);
// 309 «Aber wenn ich schweige, ist Jonte» imaginado: Jonte se aleja solo con su maleta por la nieve
shot(339.66, 'S', null, L => { rbSet({ night: true, c: V(RBX + 20, 0, 66) }); dream(); jonte.props.crown.visible = false; const c = caminar(jonte, L.lt, { x: RBX + 10, z: 66, ry: PI / 2, speed: 2, T: L.T, tired: 1 }); cara(jonte, L.T, { expr: 'sad' }); show(KOFFER, c.x + 1.4, 0, 66.6, 0, 1); cm([RBX + 26, 6, 84, RBX + 14, 3, 66, 46], [RBX + 26, 6, 82, RBX + 16, 3, 66, 44], L.k); }, [[.1, 'footsteps_snow', .8], [.5, 'suitcase_roll', .6]]);
// 310 «das Kind, das man dafür weggeschickt» la nieve borra sus huellas
shot(341.0, 'W', null, L => { rbSet({ night: true, c: V(RBX + 24, 0, 66) }); dream(); jonte.props.crown.visible = false; caminar(jonte, L.lt, { x: RBX + 22, z: 66, ry: PI / 2, speed: 2, T: L.T, tired: 1 }); cara(jonte, L.T, { expr: 'sad' }); cm([RBX + 14, 4, 68, RBX + 30, 4, 66, 46], [RBX + 12, 4, 68, RBX + 30, 4, 66, 44], L.k); }, [[.1, 'wind_howl', .9]]);
// 311 «hat.»
shot(342.5, 'C', null, L => { rbSet({ night: true }); dream(); cm([RBX + 20, 3, 70, RBX + 40, 4, 66, 50], [RBX + 20, 3, 70, RBX + 42, 4, 66, 48], L.k); }, [[.05, 'wind_soft', .7]]);
// 312 «Und seine Rakete steigt nie.» el cohete en la Krippe, cubriéndose de nieve, a oscuras
shot(342.86, 'Z', 'slow', L => { krNight({ tl: 8 }); dream(); const r = ROCK(); show(RAKETE, r.x, 0, r.z, KRY); kcam(L, [1, 6, 10, -3.2, 6, -2.2, 46], [0, 6, 6, -3.2, 6, -2.2, 40], easeIn); }, [[.1, 'sad_pad', .8]]);
// 313 «Ich wollte Silvester mehr als alles» Theo en la ventana de su cuarto mirando el cielo
shot(344.37, 'W', null, L => { ziSet({ night: true }); put(theo, ZIX, 0, 6, PI); actuar(theo, 0, [[0, { headX: -.3, aLx: 1.2, aLe: 1.4, aRx: 1.2, aRe: 1.4 }]], { T: L.T }); cara(theo, L.T, { expr: 'sad' }); onFace(theo, 6, 0, 0, 40, L.k); }, [[.1, 'clock_tick', .6]]);
// 314 «auf der Welt.» el cielo estrellado (sin fuegos)
shot(345.8, 'R', null, L => { stSet({ night: true }); cm([0, 10, 40, 0, 80, -60, 56], [0, 10, 36, 0, 84, -60, 54], L.k); }, [[.1, 'sad_pad', .6]]);
// 315 «Aber nicht so.» Theo se levanta decidido
shot(346.35, 'F', null, L => { ziSet({ night: true }); put(theo, ZIX, 0, 4, PI + .3); actuar(theo, 0, [[0, GEST.fists]], { T: L.T }); cara(theo, L.T, { expr: 'determined' }); onFace(theo, 5.2, 0, 0, 40, L.k); }, [[.05, 'whoosh_up', .7]]);
// 316 «Und bis zu Jontes Zug waren» el billete de tren de Jonte: ABFAHRT 8:00
const TICKET = P_(textPlane(4, 2.2, 400, 220, (c, w, h) => { c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, w, h); c.fillStyle = '#d8202a'; c.fillRect(0, 0, w, 50); txt(c, 'FAHRKARTE', w / 2, 27, 34, '#ffffff'); txt(c, 'TANNFELD → SONNHAUSEN', w / 2, 96, 28, '#1a1a1a'); txt(c, 'ABFAHRT 8:00', w / 2, 160, 46, '#d8202a'); }));
shot(347.02, 'C', null, L => { rbSet({ night: true, c: JP }); show(TICKET, JP.x, RB.hgt(JP.z) + 3, JP.z + 3.6, 0, 1); cm([JP.x, RB.hgt(JP.z) + 3.2, JP.z + 8, JP.x, RB.hgt(JP.z) + 3, JP.z + 3.6, 38], [JP.x, RB.hgt(JP.z) + 3.1, JP.z + 7.4, JP.x, RB.hgt(JP.z) + 3, JP.z + 3.6, 36], L.k); }, [[.1, 'paper_rustle', .6]]);
// 317 «es noch genau zwölf Stunden.» el reloj del Rathaus marca las 8 de la noche: 12 STUNDEN
shot(348.2, 'Z', 'punch', L => { stSet({ night: true }); ST.RH.setClock(8, 0, 1); cm([10, 40, -40, 0, 46, -76, 40], [10, 41, -42, 0, 46, -76, 36], L.k); badge('red', '12 STUNDEN', W / 2, H * .62, clamp(L.lt / .2)); }, [[0, 'clock_tick', 1], [.3, 'tension_riser_short', .7]]);
