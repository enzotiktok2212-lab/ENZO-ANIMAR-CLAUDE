// ===== d: 130,41 – 188,9 · la cuenta atrás, el Ja, las chispas, Mitternacht, el Pony =====
// posiciones del duelo en nuestra puerta
const DU = L => { strasse_(true); openDoor(DOOR_U(), 1); };
const U_ = (L, o = {}) => { const u = put(uhr, o.x ?? 0, 0, o.z ?? -3.8, o.ry ?? PI); uhrFace(L, o.f || {}); return u; };
const ICH_ = (L, o = {}) => put(ich, o.x ?? 0, 0, o.z ?? -9.2, o.ry ?? 0);
const PAPA_ = (L, o = {}) => { const p = put(papa, o.x ?? -2.2, 0, o.z ?? -10.3, o.ry ?? .35); return p; };
const POVU = (L, a = .8, b = .5, fov = 50) => cm([a, 3.2, -9.4, 0, 7.6, -3.8, fov], [b, 3.6, -9.2, 0, 7.6, -3.8, fov - 4], L.k);   // contrapicado desde ich
const ICHCAM = (L, fov = 46) => cm([3.6, 4.6, -3.2, 0, 3.2, -9.2, fov], [3.4, 4.4, -4, 0, 3.2, -9.2, fov - 4], L.k);
const GEHEN = 'GEHEN SIE WIEDER, OHNE ETWAS ZU NEHMEN?';
const askP = (L, c = ich) => act(c, L, [[0, { aLx: 2.6, aLz: .2, aLe: .2, headX: -.3, lean: -.05 }]]);
// 111 «„Gehen Sie wieder, ohne etwas zu nehmen?"»: de perfil: la niña, diminuta, frente al gigante (zoom lento)
shot(130.41, 'I', 'slow', L => { DU(L); const c = ICH_(L, { ry: .5 }), u = U_(L, { z: -5, ry: 2.5 }), p = PAPA_(L, { x: -3.4, ry: .7 }); askP(L, c); cara(c, L.T, { expr: 'determined', mouth: lips(L, 130.41, 132.07, 'flat') }); act(p, L, [[0, 'cower']]); cara(p, L.T, { expr: 'shock' }); nein(uhr, 10, 1, { small: true });
  act(u, L, [[0, { aRx: .3, aLx: .3, headX: .35 }]]); if (at(L, .05)) bubble(c, GEHEN, (L.lt - .05) * 3, 2.6); cm([16, 6.4, -2.6, 0, 6, -7.4, 60], [15, 6.2, -3.2, 0, 6, -7.4, 58], L.k); },
  [[.05, 'bubble', .5], [0, 'heartbeat', .5]]);
// 112 «Sein Lächeln zuckte.»: la sonrisa del Uhrmann tiembla
shot(132.07, 'C', null, L => { DU(L); const u = U_(L, { f: { twitch: true } }); act(u, L, [[0, { headX: .35, headZ: Math.sin(L.T * 30) * .03 }]]); nein(uhr, 10, 1); POVU(L, .6, .3, 46); },
  [[.1, 'twitch', .6], [.5, 'twitch', .5]]);
// 113 «„Nein."»: dice NEIN; su contador morado baja: 9
shot(133.07, 'F', 'punch', L => { DU(L); const u = U_(L, { f: { mouth: 'talk' } }); act(u, L, [[0, { headX: .3, headY: Math.sin(L.T * 12) * .1 }]]); neinTo(uhr, 10, 9, L, .1, { sc: 1.2 }); if (at(L, .05)) badge3('red', 'NEIN.', hp(u).add(V(-2.6, .6, 0)), (L.lt - .05) * 3, .9); POVU(L, 1.2, .9, 48); },
  [[.05, 'voice_low', .5], [.1, 'pop', .7], [.12, 'impact', .4]]);
// 114 «„Gehen Sie wieder, ohne etwas zu nehmen?"»: ich vuelve a preguntar, un paso adelante
shot(133.91, 'S', null, L => { DU(L); const c = ICH_(L, { z: -9.2 + L.k * .6 }); askP(L, c); cara(c, L.T, { expr: 'determined', mouth: lips(L, 133.91, 135.63, 'flat') }); if (at(L, .05)) bubble(c, GEHEN, (L.lt - .05) * 3, .9); ICHCAM(L); },
  [[0, 'step', .6], [.05, 'bubble', .4]]);
// 115 «„Nein."»: 8
shot(135.63, 'Z', 'punch', L => { DU(L); const u = U_(L, { f: { mouth: 'talk' } }); act(u, L, [[0, { headX: .3, lean: -.05 }]]); neinTo(uhr, 9, 8, L, .05, { sc: 1.2 }); POVU(L, -.8, -.6, 48); },
  [[.05, 'pop', .7], [.06, 'impact', .4]]);
// 116 «Er schaute an mir vorbei zu Papa.»: los ojos del Uhrmann buscan a Papa, que se encoge en la puerta
shot(136.19, 'W', null, L => { DU(L); const p = PAPA_(L); act(p, L, [[0, 'cower']]); cara(p, L.T, { expr: 'scared', mouth: 'grimace' }); sweat(p, L.T); nein(papa, 0, 1);
  const u = U_(L, { ry: PI + .25, f: { eyes: 'side_l' } }); act(u, L, [[0, { headY: -.35, headX: .25 }]]); cm([2.2, 3.4, -5.8, -2, 3.6, -10.3, 50], [1.8, 3.4, -6.4, -2, 3.6, -10.3, 46], L.k); },
  [[0, 'creepy_tone', .5], [.5, 'whimper', .4]]);
// 117 «Aber ich hatte zuerst gefragt.»: ich se interpone, dedo en alto: «ZUERST!»
shot(137.84, 'B', null, L => { DU(L); const c = ICH_(L, { x: -.6, ry: -.15 }); act(c, L, [[0, { aLx: 2.9, aLz: .3, aLe: .1, aRx: .5, aRz: .6, headX: -.3 }]]); cara(c, L.T, { expr: 'determined', mouth: lips(L, 137.84, 139.45, 'flat') });
  NB('ZUERST!', L, .5, 'gold', .2, 1); ICHCAM(L, 48); },
  [[0, 'whoosh', .5], [.5, 'pop', .6]]);
// 118 «„Gehen Sie wieder…?" – „Nein."»: pregunta y respuesta en el mismo plano, de perfil: 7
shot(139.45, 'R', null, L => { DU(L); const c = ICH_(L, { ry: .5 }), u = U_(L, { z: -5, ry: 2.5, f: { mouth: at(L, 1.6) ? 'talk' : 'grin' } }); askP(L, c); cara(c, L.T, { expr: 'determined', mouth: lips(L, 139.45, 141.06, 'flat') }); act(u, L, [[0, { headX: .35 }]]);
  if (at(L, .05) && L.lt < 1.55) bubble(c, GEHEN, (L.lt - .05) * 3, 2.6); neinTo(uhr, 8, 7, L, 1.62, { sc: 1.1 }); cm([16, 6.4, -2.6, 0, 6, -7.4, 60], [15, 6.2, -3.2, 0, 6, -7.4, 58], L.k); },
  [[.05, 'bubble', .4], [1.62, 'pop', .7], [1.63, 'impact', .4]]);
// 119 «Noch sieben.»: primer plano del contador morado: 7
shot(141.59, 'G', null, L => { DU(L); const u = U_(L); act(u, L, [[0, { headX: .3 }]]); sweat(u, L.T); nein(uhr, 7, 1, { sc: 1.5 }); cm([.8, 6.4, -9.4, 0, 10.4, -3.8, 50], [.6, 7, -9.2, 0, 10.6, -3.8, 44], L.k); },
  [[0, 'tick', .6], [.4, 'tick', .6]]);
// 120 «Ich hörte nicht auf.»: ráfaga de preguntas: bocadillos por todas partes
shot(142.41, 'P', null, L => { DU(L); const c = ICH_(L); act(c, L, [[0, { aLx: 2.5 + Math.sin(L.T * 14) * .2, aLz: .2, aLe: .2, headX: -.3, lean: -.06 }]]); cara(c, L.T, { expr: 'determined', mouth: Math.sin(L.T * 22) > 0 ? 'talk_wide' : 'o' });
  for (let i = 0; i < 6; i++) { const d = i * .16; if (L.lt > d) badge('tag', 'GEHEN SIE…?', W * (.24 + (i % 3) * .26), H * (.16 + Math.floor(i / 3) * .12), (L.lt - d) * 3, 1, .6); } ICHCAM(L, 44); },
  [[0, 'pop_multi', .6], [.5, 'pop_multi', .5], [.9, 'pop_multi', .5]]);
// 121 «Fünf.»: 5
shot(143.56, 'Z', 'punch', L => { DU(L); const u = U_(L, { f: { mouth: 'flat' } }); act(u, L, [[0, { headX: .3, lean: -.06 }]]); neinTo(uhr, 6, 5, L, .02, { sc: 1.3 }); POVU(L, 1.4, 1.2, 46); }, [[.02, 'pop', .8], [.03, 'impact', .5]]);
// 122 «Vier.»: 4 (otro ángulo)
shot(144.25, 'C', 'punch', L => { DU(L); const u = U_(L, { f: { mouth: 'flat', eyes: 'wide' } }); act(u, L, [[0, { headX: .3, headY: .2 }]]); sweat(u, L.T); neinTo(uhr, 5, 4, L, .02, { sc: 1.3 }); POVU(L, -1.4, -1.2, 46); }, [[.02, 'pop', .8], [.03, 'impact', .5]]);
// 123 «Sein Lächeln war weg.»: por primera vez, sin sonrisa
shot(144.80, 'S', null, L => { DU(L); const u = U_(L, { f: { mouth: 'frown', eyes: 'angry' } }); act(u, L, [[0, { headX: .4 }]]); sweat(u, L.T); nein(uhr, 4, 1); cm([.4, 5.6, -9.4, 0, 7.8, -3.8, 40], [.3, 5.8, -9.3, 0, 7.8, -3.8, 34], L.k); },
  [[0, 'drone_dark', .5], [.4, 'heartbeat', .6]]);
// 124 «Drei.»: 3
shot(145.86, 'F', 'punch', L => { DU(L); const u = U_(L, { f: { mouth: 'grimace', eyes: 'wide' } }); act(u, L, [[0, { headX: .3, lean: -.1 }]]); sweat(u, L.T); neinTo(uhr, 4, 3, L, .02, { sc: 1.3 }); POVU(L, .2, 0, 44); }, [[.02, 'pop', .8], [.03, 'impact', .5]]);
// 125 «Zwei.»: 2: el Uhrmann retrocede un paso
shot(146.49, 'W', 'punch', L => { DU(L); const u = U_(L, { z: -3.8 + L.k * .8, f: { mouth: 'grimace', eyes: 'wide' } }); act(u, L, [[0, { headX: .2, lean: -.15, aLx: .8, aRx: .8 }]]); sweat(u, L.T); neinTo(uhr, 3, 2, L, .02, { sc: 1.3 }); cm([15, 5, -5.6, 0, 5.4, -5.6, 58], [14, 5, -5.8, 0, 5.4, -5.6, 56], L.k); }, [[.02, 'pop', .8], [.03, 'impact', .5], [.2, 'step', .4]]);
// 126 «Seine Uhr fing an zu rasen.»: las agujas de la Taschenuhr giran como locas, humo
shot(147.14, 'R', null, L => { DU(L); const w = uhrAt(L, V(0, 6, -5), .9, { ry: PI, s: 1.3, spin: 40, rz: Math.sin(L.T * 40) * .08 }); loopFx(scene, 'smoke', L.T, [0, 6.4, -5.2], { size: .7, n: 5 }); burstAt(scene, 'sparkle', L.lt % .4, [0, 6.6, -5.6], { size: .7 });
  cm([.6, 6.4, -9.4, 0, 6, -5, 40], [.4, 6.3, -9.2, 0, 6, -5, 34], L.k); },
  [[0, 'clock_fast', .9], [.6, 'spring_boing', .4]]);
// 127 «Eins.»: 1
shot(148.60, 'B', 'punch', L => { DU(L); const u = U_(L, { z: -3, f: { mouth: 'wavy', eyes: 'wide' } }); act(u, L, [[0, { headX: .25, lean: -.12 }]]); sweat(u, L.T); neinTo(uhr, 2, 1, L, .02, { sc: 1.4 }); POVU(L, -.6, -.4, 46); }, [[.02, 'pop', .8], [.03, 'impact', .5]]);
// 128 «„Nein", flüsterte er.»: susurra; su contador llega a 0, gris
shot(149.23, 'I', null, L => { DU(L); const u = U_(L, { z: -3, f: { mouth: Math.sin(L.T * 20) > 0 ? 'o' : 'flat', eyes: 'half' } }); act(u, L, [[0, { headX: .45, lean: .05 }]]); neinTo(uhr, 1, 0, L, .15, { sc: 1.3 }); cm([.6, 5.6, -9.4, 0, 7.6, -3, 40], [.5, 5.7, -9.3, 0, 7.6, -3, 34], L.k); },
  [[.05, 'whisper', .6], [.15, 'pop_soft', .6]]);
// 129 «Sein letztes.»: el 0 gris, enorme, sobre la chistera
shot(150.67, 'Z', 'punch', L => { DU(L); const u = U_(L, { z: -3, f: { mouth: 'frown', eyes: 'wide' } }); act(u, L, [[0, { headX: .3 }]]); nein(uhr, 0, 1, { sc: 1.7, hit: Math.sin(L.T * 14) > .8 ? .2 : 0 }); cm([.8, 5.4, -9.4, 0, 8.8, -3, 56], [.6, 5.8, -9.3, 0, 9, -3, 50], L.k); },
  [[0, 'impact', .7], [.1, 'boom_low', .5]]);
// 130 «„Gehen Sie wieder, ohne etwas zu nehmen?"»: la última pregunta (zoom lento a ich)
shot(151.54, 'S', 'slow', L => { DU(L); const c = ICH_(L, { z: -8.6 }); askP(L, c); cara(c, L.T, { expr: 'determined', mouth: lips(L, 151.54, 153.36, 'flat') }); if (at(L, .05)) bubble(c, GEHEN, (L.lt - .05) * 3, .9); cm([3.4, 4.2, -3, 0, 3.4, -8.6, 46], [2.6, 3.8, -4.6, 0, 3.4, -8.6, 40], L.k); },
  [[.05, 'bubble', .4]]);
// 131 «Sein Mund wehrte sich.»: la boca se le retuerce, sacude la cabeza
shot(153.36, 'C', null, L => { DU(L); const u = U_(L, { z: -3, f: { mouth: Math.sin(L.T * 18) > 0 ? 'wavy' : 'grimace', eyes: 'angry' } }); act(u, L, [[0, { headY: Math.sin(L.T * 16) * .3, headX: .3, aLx: 2, aLe: 2.2, aLz: -.1 }]]); sweat(u, L.T); nein(uhr, 0, 1); POVU(L, .4, .2, 44); },
  [[0, 'struggle', .6], [.5, 'heartbeat', .5]]);
// 132 «„…Ja."»: se le escapa un JA verde
shot(154.38, 'F', 'punch', L => { DU(L); const u = U_(L, { z: -3, f: { mouth: 'o', eyes: 'wide' } }); act(u, L, [[0, { headX: .3, lean: -.08 }]]); nein(uhr, 0, 1); if (at(L, .05)) badge3('green', '…JA.', hp(u).add(V(-2.4, .6, 0)), (L.lt - .05) * 3, 1.1); POVU(L, -.4, -.3, 46); },
  [[.05, 'pop', .9], [.06, 'impact', .5]]);
// 133 «„Geben Sie allen ihre Jahre zurück?" – „Ja."»
shot(155.04, 'W', null, L => { DU(L); const c = ICH_(L, { z: -8.6, ry: .5 }), u = U_(L, { z: -5, ry: 2.5, f: { mouth: at(L, 1.46) ? 'talk' : 'grimace' } }); askP(L, c); cara(c, L.T, { expr: 'joy', mouth: lips(L, 155.04, 156.5, 'smile') }); act(u, L, [[0, { headX: .3 }]]);
  if (at(L, .05) && L.lt < 1.4) bubble(c, 'GEBEN SIE ALLEN IHRE JAHRE ZURÜCK?', (L.lt - .05) * 3, 2.6); if (at(L, 1.46)) badge3('green', 'JA.', hp(u).add(V(0, 2.6, 0)), (L.lt - 1.46) * 3, .9); cm([16, 6.4, -2.6, 0, 6, -7.4, 60], [15, 6.2, -3.2, 0, 6, -7.4, 58], L.k); },
  [[.05, 'bubble', .4], [1.46, 'pop', .8]]);
// 134 «„Kommen Sie nie wieder in diese Stadt?"»
shot(157.25, 'G', null, L => { DU(L); const c = ICH_(L, { z: -8.6 }); askP(L, c); cara(c, L.T, { expr: 'determined', mouth: lips(L, 157.25, 158.81, 'smirk') }); if (at(L, .05)) bubble(c, 'KOMMEN SIE NIE WIEDER IN DIESE STADT?', (L.lt - .05) * 3, .9); ICHCAM(L, 44); },
  [[.05, 'bubble', .4]]);
// 135 «– „Ja."»: el Uhrmann agacha la cabeza: JA
shot(158.81, 'P', 'punch', L => { DU(L); const u = U_(L, { z: -3, f: { mouth: 'talk', eyes: 'down' } }); act(u, L, [[0, { headX: .55, lean: .1 }]]); nein(uhr, 0, 1); if (at(L, .2)) badge3('green', 'JA.', hp(u).add(V(-2.2, .4, 0)), (L.lt - .2) * 3, 1); POVU(L, 1, .8, 46); },
  [[.2, 'pop', .8], [.25, 'sigh_deep', .5]]);
// 136 «Er öffnete seine Uhr,»: abre la Taschenuhr: rayos dorados
shot(159.55, 'I', null, L => { DU(L); const u = U_(L, { z: -3, ry: 2.4, f: { mouth: 'flat', eyes: 'half' } }); act(u, L, [[0, { aRx: 1.4, aRe: 1.2 }]]); const w = uhrInHand(L, kk(L, .2, .5), { s: 1.1, spin: -6 }); if (at(L, .4)) { burstAt(scene, 'sparkle', (L.lt - .4) % .5, wpos(w).toArray(), { size: 1.4 }); grade.uniforms.flash.value = Math.max(0, .35 - (L.lt - .4)); }
  onBody(u, 14, -.4, .06, 56, L.k, 13, -.5, 4.4); },
  [[.2, 'klick', .8], [.4, 'shimmer', .8]]);
// 137 «und die ganze Straße entlang»: plano general: chispas doradas recorren la calle
shot(160.61, 'Z', null, L => { DU(L); const u = U_(L, { z: -3, ry: PI / 2 }); act(u, L, [[0, { aRx: 2.2, aRe: .4 }]]); const w = uhrInHand(L, 1, { s: 1.1 }); const o = wpos(w);
  for (let k = 0; k < 6; k++) funkArc(L, o, V(-30 + k * 12, 8, k % 2 ? 11.2 : -11.2), k * .12, 18, { i0: k * 20 }); cm([-14, 12, 8, 6, 5, -2, 56], [-10, 10, 9, 6, 5, -2, 54], L.k); },
  [[0, 'whoosh_magic', .8], [.4, 'sparkle', .6]]);
// 138 «flogen goldene Funken»: las chispas entran por las ventanas, que se encienden doradas
shot(161.81, 'S', null, L => { strasse_(true); for (let k = 0; k < 8; k++) funkArc(L, V(-40 + k * 3, 14, 0), V(-36 + k * 9, 8 + (k % 2) * 4, -11.2), k * .1, 20, { i0: k * 22 }); for (let k = 0; k < 8; k++) { const q = clamp((L.lt - k * .1) / .5); if (q > 0 && q < 1) { const a = V(-40 + k * 3, 14, 0), b = V(-36 + k * 9, 8 + (k % 2) * 4, -11.2), m = a.clone().lerp(b, q); m.y += Math.sin(q * PI) * 4; burstAt(scene, 'sparkle', .25, m.toArray(), { size: 4.5 }); } } for (let k = 0; k < 8; k++) if (at(L, k * .1 + .5)) burstAt(scene, 'sparkle', L.lt - k * .1 - .5, [-36 + k * 9, 8 + (k % 2) * 4, -10.6], { size: 2.2 });
  cm([-30, 7, 8, -24, 9, -8, 56], [-16, 7, 8, -10, 9, -8, 56], L.k); },
  [[0, 'sparkle', .7], [.5, 'chimes', .6]]);
// 139 «in die Häuser.»: las ventanas de la otra acera brillan una tras otra
shot(163.15, 'R', null, L => { strasse_(true); for (let k = 0; k < 6; k++) { const x = -20 + k * 9; if (at(L, k * .15)) burstAt(scene, 'sparkle', L.lt - k * .15, [x, 8, 10.6], { size: 1.8 }); } cm([-8, 4, -9, 2, 7, 11, 54], [6, 4, -9, 14, 7, 11, 54], L.k); },
  [[0, 'chimes', .6], [.3, 'sparkle', .5], [.7, 'sparkle', .5]]);
// 140 «Die Haare von Frau Albers»: las chispas envuelven el pelo blanco de Frau Albers
shot(164.32, 'B', null, L => { strasse_(true); const a = ALB_(L, .3, { n: 0 }); alt(albers, true); act(a, L, [[0, { headX: -.2, aLx: .6, aRx: .6, aLz: .4, aRz: .4 }]]); cara(a, L.T, { expr: 'shock', mouth: 'o' }); funkArc(L, V(-6, 12, -2), hp(albers), 0, 30, { i0: 0 });
  onFace(a, 5, .6, .6, 44, L.k, 4.2); },
  [[0, 'shimmer', .7], [.3, 'sparkle', .5]]);
// 141 «wurden wieder braun,»: ¡pelo castaño otra vez! se lo toca, feliz
shot(165.46, 'F', null, L => { strasse_(true); const a = ALB_(L, .3, { n: 0 }); klick(albers, L, .1, { back: true }); act(a, L, [[0, { aRx: 2.6, aRz: -.3, aRe: 2.3, aLx: 2.6, aLz: -.3, aLe: 2.3 }]]); laughF(a, L.T); onFace(a, 4.6, .6, -.4, 44, L.k, 3.8); },
  [[.1, 'poof', .6], [.12, 'magic_up', .7]]);
// 142 «und sie tanzte barfuß»: baila descalza en la calle; sus zapatos rosas tirados
shot(166.32, 'W', null, L => { strasse_(true); const j = Math.sin(L.T * 8); const a = put(albers, -10, 0, -3, .2); a.root.position.y = Math.abs(j) * .4; act(a, L, [[0, { aLx: 2.6, aRx: 2.6, aLz: .5 + j * .3, aRz: .5 - j * .3, twist: j * .4, lLx: Math.max(0, j) * .9, lRx: Math.max(0, -j) * .9, lLk: Math.max(0, j), lRk: Math.max(0, -j), headZ: j * .15 }]]); laughF(a, L.T);
  show(SHOES, -7.6, 0, -1.4, .6); cm([-9.6, 2.6, 4.6, -9.4, 2.4, -2.4, 50], [-8.8, 3.2, 4.2, -9.4, 2.8, -2.6, 48], L.k); },
  [[0, 'dance_music', .4], [.2, 'laugh_f', .6], [.6, 'steps', .4]]);
// 143 «auf der Straße.»: toda la calle baila con ella; confeti
shot(167.72, 'C', null, L => { strasse_(true); const j = Math.sin(L.T * 8); const a = put(albers, -8, 0, -2, .1); a.root.position.y = Math.abs(j) * .4; act(a, L, [[0, { aLx: 2.6, aRx: 2.6, aLz: .5 + j * .3, aRz: .5 - j * .3, twist: j * .4 }]]); laughF(a, L.T);
  crowdBox(L, -18, 2, -6, 2, 6, 143, { mode: 'dance', nein: 0 }); burstAt(scene, 'confetti', L.lt % 1, [-8, 8, -1], { size: 2 }); cm([-4.4, 6.8, 6.4, -8, 3.8, -2, 56], [-4.8, 6.6, 5.8, -8, 3.8, -2, 54], L.k); },
  [[0, 'cheer', .5], [.1, 'confetti', .5]]);
// 144 «Dann wurde der Bäcker»: el panadero viejo, de pelo blanco, en la puerta de la BÄCKEREI SONNTAG; llegan las chispas
shot(168.60, 'G', null, L => { night(); use('MK'); const b = put(baeckA, MX + 40.6, 0, 6, -PI / 2); act(b, L, [[0, { lean: .2, crouch: .1, headX: .2 }]]); cara(b, L.T, { expr: 'tired', mouth: 'o' }); funkArc(L, V(MX + 20, 14, 2), hp(b), 0, 28, {});
  cm([MX + 30, 5, 9, MX + 40.6, 4, 6, 46], [MX + 31.4, 4.8, 8.4, MX + 40.6, 4, 6, 44], L.k); },
  [[0, 'shimmer', .6], [.4, 'cough_old', .4]]);
// 145 «wieder jung.»: ¡puf! el panadero joven, enseñando músculo
shot(169.52, 'P', 'punch', L => { night(); use('MK'); const old = !at(L, .1); const b = put(old ? baeckA : baeckJ, MX + 40.6, 0, 6, -PI / 2); if (L.lt > .05 && L.lt < .8) burstAt(scene, 'poof', L.lt - .05, hp(b).toArray(), { size: 2 });
  act(b, L, old ? [[0, { lean: .2 }]] : [[0, { aLx: 1.6, aRx: 1.6, aLz: .9, aRz: .9, aLe: 2.2, aRe: 2.2 }]]); if (old) cara(b, L.T, { expr: 'tired' }); else laughF(b, L.T); onFace(b, 5.4, .4, .5, 44, L.k, 4.6); },
  [[.1, 'poof', .7], [.12, 'magic_up', .7]]);
// 146 «Dann ein ganzes»: las chispas entran en el SENIORENHEIM LINDENHOF
shot(170.28, 'I', null, L => { night(); use('MK'); for (let k = 0; k < 6; k++) funkArc(L, V(MX - 20, 16, 4), V(MX - 52, 4.4 + (k % 2) * 6.2, -12 + k * 5), k * .08, 18, { i0: k * 20 }); cm([MX - 26, 7, 14, MX - 52, 8, 4, 52], [MX - 28, 7, 10, MX - 52, 8, 4, 50], L.k); },
  [[0, 'whoosh_magic', .6], [.3, 'chimes', .5]]);
// 147 «Altersheim, das plötzlich»: los ancianos salen en tropel; las canas se vuelven oscuras
shot(171.50, 'Z', null, L => { night(); use('MK'); OLD.slice(0, 6).forEach((c, i) => { const x = MX - 48 + L.lt * 5 + (i % 3) * 1.2, z = -2 + i * 2.2; put(c, x, 0, z, PI / 2 - .4); alt(c, !at(L, .2 + i * .08)); c.root.position.y = Math.abs(Math.sin(L.T * 13 + i)) * .3; act(c, L, [[0, runP(L.T, i)]]); laughF(c, L.T + i); });
  cm([MX - 34, 5, 16, MX - 44, 3.6, 4, 50], [MX - 33, 5, 14, MX - 43, 3.6, 4, 48], L.k); },
  [[0, 'run_cobble', .6], [.2, 'poof', .4], [.4, 'laugh_old', .4]]);
// 148 «Fußball spielte.»: Bolzplatz: un abuelo chuta, el balón entra: ¡gol!
shot(172.69, 'S', null, L => { night(); use('MK'); const k = put(OLD[1], MX - 32, 0, 18, .5); act(k, L, [[0, { lLx: -.6, lRx: .2, aLx: .6, aRx: -.4, lean: -.1 }], [.25, { lLx: 1.4, lRx: -.2, aLx: -.4, aRx: .8, lean: .1 }, { anti: 1 }]]); laughF(k, L.T);
  const bz = clamp((L.lt - .25) / .7); show(BALL, MX - 32 + Math.sin(bz * 3) * .4, .8 + Math.sin(bz * PI) * 2.4, 19 + bz * 9, 0, 1).rotation.x = L.T * 10;
  crowdBox(L, MX - 42, MX - 22, 8, 22, 5, 148, { mode: 'cheer', list: OLD.slice(2) }); cm([MX - 21, 5, 15, MX - 31, 2.6, 21, 54], [MX - 21.6, 4.8, 15.6, MX - 31, 2.6, 21, 52], L.k); },
  [[.25, 'kick', .8], [.9, 'net', .5], [.9, 'cheer', .6]]);
// 149 «Der Uhrmann lief in die Dunkelheit.»: se aleja por la calle, de perfil, y la niebla se lo traga
shot(173.75, 'R', null, L => { strasse_(true); const x = 6 + L.lt * 3.2; const u = put(uhr, x, 0, 0, PI / 2); uhrFace(L, { mouth: 'flat', eyes: 'down' }); act(u, L, [[0, walkP(L.T * .6, 0)]]); DARK = kk(L, .4, 1.8) * .45; loopFx(scene, 'smoke', L.T, [x + 2, .4, 0], { size: 2, n: 6 });
  cm([x + 13, 6, 10.2, x, 6, 0, 56], [x + 13.6, 6, 10.2, x + .6, 6, 0, 54], L.k); },
  [[0, 'steps_heavy', .5], [.8, 'wind_night', .6]]);
// 150 «Seitdem hat ihn niemand mehr gesehen.»: la Laterne vacía; solo unas hojas que vuela el viento
shot(175.63, 'W', null, L => { strasse_(true); loopFx(scene, 'smoke', L.T, [LAT.x, .3, LAT.z - 1], { size: 1.6, n: 4 }); cm([LAT.x - 1.6, 4.4, -2.6, LAT.x, 4.6, LAT.z, 50], [LAT.x - 1, 4.8, -1.6, LAT.x, 5.4, LAT.z, 46], L.k); },
  [[0, 'wind_night', .6], [.6, 'owl', .4]]);
// 151 «Um Mitternacht leuchtete»: el reloj del Rathaus marca las 12; campanadas
shot(177.42, 'C', null, L => { night(); use('MK'); setClock(MK.CL, 12, 0); const c = wpos(MK.CL); if (L.lt > .2) burstAt(scene, 'sparkle', (L.lt - .2) % .8, [c.x, c.y + 4, c.z + 2], { size: 2.4 }); NB('00:00', L, .1, 'gold', .2, 1); cm([MX + 3, 22, 4, c.x, c.y, c.z, 40], [MX + 2, 26, -4, c.x, c.y, c.z, 34], L.k); },
  [[0, 'church_bell', .9], [.6, 'church_bell', .7]]);
// 152 «über jedem Kopf wieder eine Zehn.»: en toda la calle, sobre cada cabeza, se enciende un 10
shot(178.52, 'G', null, L => { strasse_(true); [...EX.slice(17, 24)].forEach((c, i) => { put(c, -10 + i * 3.2, 0, -3 - (i % 2) * 2.4, 0); act(c, L, [[0, { aLx: 2.7, aRx: 2.7, aLz: .4, aRz: .4 }]]); c.root.position.y = Math.abs(Math.sin(L.T * 7 + i)) * .35; laughF(c, L.T + i); nein(c, 10, (L.lt - .1 - i * .1) * 3, { small: true }); });
  cm([0, 6, 10, 0, 4.2, -4, 56], [0, 5.6, 9, 0, 4.2, -4, 54], L.k); },
  [[.1, 'pop_multi', .7], [.4, 'pop_multi', .6], [.6, 'cheer', .5]]);
// 153 «wieder eine Zehn.»: Frau Albers y el vecino de las canas: 10 los dos
shot(179.46, 'B', null, L => { strasse_(true); const a = put(albers, 2.6, 0, -3, .4), e = put(EX[24], 6, 0, -3.4, -.4); [a, e].forEach((c, i) => { act(c, L, [[0, { aLx: 2.6, aRx: 2.6, aLz: .4, aRz: .4 }]]); laughF(c, L.T + i); nein(c, 10, (L.lt - .05 - i * .15) * 3, { gold: true }); }); alt(e, false);
  cm([4.3, 4.8, 9.6, 4.3, 3.8, -3.2, 46], [4.3, 4.6, 8.6, 4.3, 3.8, -3.2, 44], L.k); },
  [[.05, 'pop', .7], [.2, 'pop', .7]]);
// 154 «Papa hob mich hoch»: Papa levanta a ich por los aires delante de casa
shot(180.43, 'S', null, L => { DU(L); const p = PAPA_(L, { x: 0, z: -6, ry: 0 }); act(p, L, [[0, { aLx: 2.8, aRx: 2.8, aLz: -.1, aRz: -.1, aLe: .3, aRe: .3 }]]); laughF(p, L.T); nein(papa, 10, 1, { small: true });
  const c = put(ich, 0, 2.8 + Math.sin(kk(L, 0, .6) * PI / 2) * 2.6, -5.4, 0); act(c, L, [[0, { aLx: 2.6, aRx: 2.6, aLz: .5, aRz: .5, lLk: .8, lRk: .4 }]]); laughF(c, L.T); cm([2.4, 5.6, 5, 0, 6.2, -6, 54], [2, 5.8, 4.2, 0, 6.6, -6, 52], L.k); },
  [[0, 'whoosh', .6], [.2, 'kid_laugh', .7]]);
// 155 «und drückte mich ganz fest,»: el abrazo, corazones
shot(181.53, 'F', null, L => { DU(L); const p = PAPA_(L, { x: 0, z: -6, ry: 0 }); act(p, L, [[0, { aLx: 1.6, aRx: 1.6, aLz: -.5, aRz: -.5, aLe: 1.8, aRe: 1.8, headY: .3 }]]); cara(p, L.T, { expr: 'warm', eyes: 'closed', mouth: 'smile' });
  const c = put(ich, 1.3, 2.2, -5.4, -.5); act(c, L, [[0, { aLx: .5, aRx: .4, aLz: .3, aRz: -.3, aLe: .4, aRe: .4, headY: -.5 }]]); cara(c, L.T, { eyes: 'closed', mouth: 'smile' }); burstAt(scene, 'hearts', L.lt, [.6, 7.4, -5], { size: 1.2 }); onFace(p, 8.6, .6, -2.6, 50, L.k, 7.8); },
  [[0, 'cloth', .5], [.3, 'aww', .5]]);
// 156 «und Socke schnurrte.»: Socke en el hombro de Papa, ojos cerrados, ronroneando
shot(182.63, 'Z', null, L => { DU(L); const p = PAPA_(L, { x: 0, z: -6, ry: 0 }); act(p, L, [[0, { aLx: 1.6, aRx: 1.6, aLz: -.5, aRz: -.5, aLe: 1.8, aRe: 1.8 }]]); cara(p, L.T, { expr: 'warm', eyes: 'closed', mouth: 'smile' });
  const h = hp(papa); socke(L, h.x + 1.5, h.y - 1.4, h.z + .2, -.3, { s: .5, purr: true, headX: .2 }); burstAt(scene, 'hearts', L.lt, [h.x + 1.6, h.y + .6, h.z + .6], { size: .8 }); cm([h.x + 2.6, h.y + .6, h.z + 4.6, h.x + 1.5, h.y - .6, h.z + .2, 40], [h.x + 2.4, h.y + .5, h.z + 3.8, h.x + 1.5, h.y - .6, h.z + .2, 38], L.k); },
  [[0, 'purr', .9], [.4, 'hearts', .4]]);
// 157 «„Papa? Bekomme ich ein Pony?"»: ich, en brazos de Papa, pone ojitos; a su lado, un poni de sueño
shot(183.87, 'R', null, L => { DU(L); const p = PAPA_(L, { x: 0, z: -6, ry: .2 }); act(p, L, [[0, { aLx: 1.4, aLe: 1.8, aLz: -.4, aRx: .3 }]]); cara(p, L.T, { expr: 'warm', mouth: 'smile' }); nein(papa, 10, 1, { small: true });
  const c = put(ich, -2.3, 2.6, -5.4, .4); act(c, L, [[0, { aRx: .7, aLx: .5, aRz: .4, aLz: -.3, aRe: .8, aLe: .5, headZ: .15 }]]); cara(c, L.T, { expr: 'happy', eyes: 'happy', mouth: lips(L, 183.87, 185.48, 'smile') });
  if (at(L, .05)) bubble(c, 'PAPA? BEKOMME ICH EIN PONY?', (L.lt - .05) * 3, .9); show(PONY, 3.6, 0, -9, -.9, 1.3); burstAt(scene, 'sparkle', L.lt % .7, [3.6, 3.6, -9], { size: 1.4 });
  cm([-.6, 6.4, 8.6, .2, 5.2, -6.4, 60], [-.8, 6.4, 7.8, .2, 5.2, -6.4, 58], L.k); },
  [[.05, 'bubble', .5], [.6, 'neigh', .5], [.3, 'sparkle', .4]]);
// 158 «Papa grinste.»: Papa sonríe de lado; su contador: 10
shot(185.48, 'C', null, L => { DU(L); const p = PAPA_(L, { x: 0, z: -6, ry: 0 }); act(p, L, [[0, { headZ: .1, aLx: 1.4, aLe: 1.8, aLz: -.4 }]]); grin(p, L.T); nein(papa, 10, 1); onFace(p, 4.2, .3, .6, 44, L.k, 3.6); },
  [[0, 'hmm_m', .5], [.4, 'pling', .4]]);
// 159 «„Nein."»: NEIN: su contador baja a 9
shot(186.43, 'P', 'punch', L => { DU(L); const p = PAPA_(L, { x: 0, z: -6, ry: 0 }); act(p, L, [[0, { headY: Math.sin(L.T * 12) * .2, aRx: 1.6, aRe: .2 }]]); cara(p, L.T, { expr: 'smug', mouth: 'talk' }); neinTo(papa, 10, 9, L, .1, { sc: 1.2 });
  if (at(L, .05)) badge3('red', 'NEIN.', hp(papa).add(V(-1.8, .6, 0)), (L.lt - .05) * 3, 1); onFace(p, 4, .3, -.4, 46, L.k, 3.4); },
  [[.05, 'pop', .9], [.1, 'impact', .5]]);
// 160 «Sein erstes Nein des Jahres.»: ich se ríe a carcajadas, Socke maúlla; la cámara sube sobre la calle iluminada
shot(186.96, 'W', null, L => { DU(L); const p = PAPA_(L, { x: 0, z: -6, ry: 0 }); act(p, L, [[0, { aLx: 1.4, aLe: 1.8, aLz: -.4 }]]); laughF(p, L.T); nein(papa, 9, 1, { small: true });
  const c = put(ich, -.9, 2.4, -5.1, .2); act(c, L, [[0, { aRx: 2.6, aLx: 2.6, aRz: .4, aLz: .4 }]]); laughF(c, L.T); socke(L, 2, 0, -4, -.4, { s: .55 });
  crowdBox(L, -14, 14, -2, 4, 6, 160, { mode: 'cheer', nein: 10 }); cm([1.2, 4.6, 4, 0, 4.4, -5.4, 48], [1.6, 14, 9.8, 0, 4, -4, 58], L.k); },
  [[0, 'kid_laugh', .6], [.5, 'meow', .5], [.8, 'cheer', .4]]);
