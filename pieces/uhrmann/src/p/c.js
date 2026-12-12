// ===== c: 88,32 – 130,41 · Frau Albers, la trampa, la idea, la puerta =====
const ALB_ = (L, ry = .3, o = {}) => { openDoor(DOOR_A(), o.door ?? 1); const a = put(albers, -11, 0, -10.1, ry); nein(albers, o.n ?? 1, 1, { gold: (o.n ?? 1) > 0, small: o.small }); return a; };
// 74 «Zuerst klopfte der Uhrmann»: el Uhrmann camina hasta la puerta menta de Frau Albers y llama
shot(88.32, 'W', null, L => { strasse_(true); const x = lerp(-2.6, -7.4, easeOut(clamp(L.k * 1.6))); const u = put(uhr, x, 0, -5.4, -2.5); uhrFace(L);
  act(u, L, at(L, .65) ? [[0, { aRx: 1.7, aRe: 1.1 + Math.abs(Math.sin(L.T * 12)) * .5, lean: .12 }]] : [[0, walkP(L.T, 0)]]);
  cm([-16.4, 5.4, -1.6, -7.6, 5.6, -5.8, 54], [-16, 5.3, -2.2, -7.6, 5.6, -5.8, 52], L.k); },
  [[0, 'steps_heavy', .6], [.7, 'knock', 1], [.95, 'knock', .9]]);
// 75 «bei unserer Nachbarin.»: se abre la puerta: Frau Albers, en bata, con su contador dorado: 1
shot(89.48, 'Z', null, L => { strasse_(true); const a = ALB_(L, .2, { door: kk(L, 0, .5) }); act(a, L, [[0, { aLx: 1.2, aLe: 1.6, aRx: .3, headX: -.2 }]]); cara(a, L.T, { expr: 'worried', mouth: 'o' });
  cm([-10.2, 4.6, -2.4, -11, 4, -10, 48], [-10.4, 4.5, -3.4, -11, 4, -10, 46], L.k); },
  [[0, 'door_creak', .8], [.4, 'lock', .4]]);
// 76 «Frau Albers hatte sich seit»: retrato de Frau Albers, 34 años, pelo castaño; «FRAU ALBERS»
shot(90.64, 'R', null, L => { strasse_(true); const a = ALB_(L, .3); act(a, L, [[0, { aLx: 1.3, aLe: 1.8, aLz: -.2, headX: -.1 }]]); cara(a, L.T, { expr: 'smug', mouth: 'smirk' });
  onFace(a, 5.2, .5, 1, 42, L.k, 4.4); NB('FRAU ALBERS', L, .15, 'tag', .16); },
  [[.15, 'pling', .5], [.3, 'cloth', .4]]);
// 77 «Weihnachten»: flashback en sepia: Navidad, árbol con luces; Frau Albers guarda su contador
shot(91.84, 'F', null, L => { kuTag(); show(TANNE, KUX - 10.5, 0, -9.5); const a = put(albers, KUX - 6, 0, -8.6, .35); act(a, L, [[0, { aLx: 1.4, aRx: 1.4, aLz: -.35, aRz: -.35, aLe: 1.6, aRe: 1.6 }]]); cara(a, L.T, { expr: 'happy', mouth: 'smile' }); nein(a, 1, 1, { gold: true });
  grade.uniforms.sepia.value = .55; burstAt(scene, 'sparkle', L.lt % 1, [KUX - 10.5, 6, -8.5], { size: 1.6 }); NB('WEIHNACHTEN', L, .1, 'gold', .2, .95); cm([KUX - 6.6, 9.4, 6.4, KUX - 7.4, 5.4, -8.6, 46], [KUX - 6.8, 9.2, 5.4, KUX - 7.4, 5.4, -8.6, 44], L.k); },
  [[0, 'sleigh_bells', .6], [.4, 'sparkle', .5]]);
// 78 «ein Nein aufgehoben.»: besa su contador dorado y lo guarda como un tesoro
shot(92.76, 'I', null, L => { kuTag(); show(TANNE, KUX - 10.5, 0, -9.5); const a = put(albers, KUX - 6, 0, -8.6, .2); act(a, L, [[0, { aLx: 2.2, aRx: 2.2, aLz: -.2, aRz: -.2, aLe: 1.4, aRe: 1.4, headX: -.3 }]]); cara(a, L.T, { expr: 'happy', eyes: 'closed', mouth: 'o' });
  nein(a, 1, 1, { gold: true, sc: 1.3 }); burstAt(scene, 'hearts', L.lt, hp(a).add(V(0, 2.6, .4)).toArray(), { size: 1 }); grade.uniforms.sepia.value = .55; onFace(a, 5, .9, .6, 44, L.k, 4.2); },
  [[.1, 'kiss', .6], [.3, 'sparkle', .5]]);
// 79 «Sie hatte es sogar auf einen»: escribe en la mesa de la cocina, con la lengua fuera
shot(93.55, 'S', null, L => { kuTag(); const a = sit(albers, KUX + 3.4, 3.0, -5.6, 0, L, { aRx: 1.35, aRe: 1.2 + Math.sin(L.T * 16) * .12, aRz: .1, aLx: 1.2, aLe: 1.5, headX: .35 }); cara(a, L.T, { expr: 'determined', mouth: 'flat' }); nein(a, 1, 1, { gold: true, small: true });
  const z = show(ZETTEL, KUX + 3.2, 4.8, -3.4, 0, 1.3); z.rotation.x = -PI / 2; grade.uniforms.sepia.value = .4; cm([KUX + 6.4, 8.6, 6, KUX + 3.4, 4.8, -4.4, 44], [KUX + 6, 8.4, 5, KUX + 3.4, 4.8, -4.4, 42], L.k); },
  [[0, 'pen_write', .8], [.6, 'pen_write', .6]]);
// 80 «Zettel geschrieben,»: el Zettel amarillo con «NEIN» en rojo
shot(94.47, 'B', null, L => { kuTag(); const z = show(ZETTEL, KUX + 3.2, 4.8, -3.4, 0, 1.4); z.rotation.x = -PI / 2 + .1; z.rotation.z = Math.sin(L.T) * .05; grade.uniforms.sepia.value = .4;
  cm([KUX + 3.6, 9.6, .4, KUX + 3.2, 4.8, -3.4, 46], [KUX + 3.5, 9, -.2, KUX + 3.2, 4.8, -3.4, 44], L.k); NB('ZETTEL', L, .1, 'tag', .16); },
  [[0, 'paper', .7], [.2, 'pop', .5]]);
// 81 «damit sie es nicht vergisst.»: esta noche, en su puerta, Frau Albers enseña el Zettel con orgullo
shot(95.31, 'C', null, L => { strasse_(true); const a = ALB_(L, .25); act(a, L, [[0, { aRx: 2.3, aRz: -.1, aRe: .6, aLx: .4, aLz: .3, lean: -.06 }]]); zettelIn(a, { rx: -.4, s: 1.4 }); cara(a, L.T, { expr: 'smug', mouth: 'smirk' });
  onFace(a, 6.2, .1, .9, 46, L.k, 5.4); },
  [[0, 'paper', .6], [.4, 'hmm_f', .4]]);
// 82 «Der Uhrmann lächelte:»: la sonrisa del Uhrmann se ensancha
shot(96.47, 'G', null, L => { strasse_(true); const u = put(uhr, -7.6, 0, -6.8, -1.9); uhrFace(L); u.root.rotation.y = -1.4; act(u, L, [[0, { lean: .2, headX: .1, aLx: -.3, aRx: -.3 }]]); onFace(u, 7, -.6, 0, 42, L.k, 6.2); },
  [[0, 'creepy_tone', .5], [.5, 'clock_tick', .4]]);
// 83 «„Haben Sie etwas dagegen,»: bocadillo; ella aprieta el Zettel
shot(97.81, 'P', null, L => { strasse_(true); const a = ALB_(L, .5, { small: true }); act(a, L, [[0, { aRx: 1.8, aRe: 1.2 }]]); zettelIn(a, { s: 1.2 }); cara(a, L.T, { expr: 'sus', mouth: 'flat' });
  const u = put(uhr, -6.6, 0, -7.8, -2.3); uhrFace(L); act(u, L, [[0, { lean: .25, headX: .3 }]]); if (at(L, .05)) bubble(u, 'HABEN SIE ETWAS DAGEGEN…', (L.lt - .05) * 3, .9);
  cm([-12.6, 4.8, -2.8, -10.4, 4.8, -9.2, 50], [-12.4, 4.7, -3.4, -10.4, 4.8, -9.2, 48], L.k); },
  [[.05, 'bubble', .5], [.4, 'cloth', .3]]);
// 84 «wenn ich mir zehn Jahre nehme?"»: zoom lento a la cara de ella, el bocadillo completo
shot(98.97, 'I', 'slow', L => { strasse_(true); const a = ALB_(L, .3); act(a, L, [[0, { aRx: 1.9, aRe: 1.3, headX: .05 }]]); zettelIn(a, { s: 1.2 }); cara(a, L.T, { expr: 'determined', mouth: 'flat' });
  NB('…WENN ICH MIR 10 JAHRE NEHME?', L, .05, 'tag', .6, .8); onFace(a, 5.6, .3, .7, 44, L.k, 4.2); },
  [[0, 'creepy_tone', .5]]);
// 85 «„Nein!",»: grita NEIN con el Zettel en alto; su contador dorado cae a 0
shot(100.51, 'F', 'punch', L => { strasse_(true); const a = ALB_(L, .3, { n: at(L, .2) ? 0 : 1 }); act(a, L, [[0, { aRx: 2.8, aRz: -.1, aRe: .2, aLx: .5, aLz: .4, lean: -.1 }]]); zettelIn(a, { s: 1.4, rx: -.2 }); cara(a, L.T, { expr: 'angry', mouth: yell(L) });
  if (at(L, .05)) badge3('red', 'NEIN!', hp(a).add(V(-1.6, .8, 0)), (L.lt - .05) * 3, 1); onFace(a, 4.8, .2, .4, 46, L.k, 4); },
  [[.05, 'shout_f', .6], [.08, 'impact', .6], [.2, 'pop', .6]]);
// 86 «rief Frau Albers.»: brazos cruzados, triunfante, frente al Uhrmann
shot(101.20, 'S', null, L => { strasse_(true); const a = ALB_(L, -.5, { n: 0, small: true }); act(a, L, [[0, 'cross']]); cara(a, L.T, { expr: 'smug', mouth: 'smirk' });
  const u = put(uhr, -7.4, 0, -5, -2.7); uhrFace(L); cm([-17.4, 5.2, -2.4, -10.6, 4.4, -9.4, 56], [-17, 5.1, -2.9, -10.6, 4.4, -9.4, 54], L.k); },
  [[0, 'hmph', .5], [.3, 'cloth', .4]]);
// 87 «Dann wurde sie blass.»: se da cuenta; el color se le va de la cara
shot(102.13, 'W', null, L => { strasse_(true); const a = ALB_(L, .3, { n: 0 }); act(a, L, [[0, { aLx: 2.1, aRx: 2.1, aLz: -.25, aRz: -.25, aLe: 2.2, aRe: 2.2, headX: -.05 }]]); cara(a, L.T, { expr: 'shock', eyes: 'wide', mouth: 'o' });
  grade.uniforms.sat.value = lerp(1.1, .25, kk(L, .1, .8)); onFace(a, 4.6, .4, -.6, 46, L.k, 3.8); },
  [[.1, 'gasp', .7], [.3, 'drain', .5]]);
// 88 «„Wie schön",»: el Uhrmann, encantado
shot(103.21, 'Z', null, L => { strasse_(true); const u = put(uhr, -7.6, 0, -6.8, -1.4); uhrFace(L, { mouth: 'grin' }); act(u, L, [[0, { aLx: 1.3, aRx: 1.3, aLz: -.5, aRz: -.5, aLe: 1.5, aRe: 1.5, headZ: .12 }]]); onFace(u, 6.4, .5, 1.4, 42, L.k, 5.6);
  if (at(L, .1)) bubble(u, 'WIE SCHÖN.', (L.lt - .1) * 3, .9); },
  [[0, 'creepy_laugh', .5], [.1, 'bubble', .4]]);
// 89 «sagte der Uhrmann.»: levanta la Taschenuhr, el pulgar en el cierre
shot(104.09, 'C', null, L => { strasse_(true); const u = put(uhr, -7.6, 0, -6.8, -1.4); uhrFace(L); act(u, L, [[0, { aRx: 1.6, aRz: .1, aRe: 1.2, headX: .15 }]]); uhrInHand(L, 0, { s: 1 }); burstAt(scene, 'sparkle', L.lt % .8, wpos(UHR).toArray(), { size: .8 });
  onFace(u, 8, -1.2, .8, 46, L.k, 7); },
  [[0, 'chain', .6], [.5, 'clock_tick', .6]]);
// 90 «Klick. Denn seine»: KLICK: destello, la Taschenuhr se abre, el pelo de Frau Albers se vuelve blanco
shot(105.10, 'F', null, L => { strasse_(true); const a = ALB_(L, .3, { n: 0 }); klick(albers, L, .05); act(a, L, [[0, { lean: .1, aLx: .6, aRx: .6, aLe: 1.6, aRe: 1.6 }]]); cara(a, L.T, { expr: 'shock', mouth: 'o' }); if (at(L, .05)) { grade.uniforms.flash.value = Math.max(0, .6 - (L.lt - .05) * 2); NB('KLICK', L, .05, 'gold', .2); }
  const u = put(uhr, -6.6, 0, -7.8, -2.3); uhrFace(L); act(u, L, [[0, { aRx: 1.3, aRe: 1 }]]); uhrInHand(L, kk(L, 0, .08)); funkArc(L, hp(albers), wpos(UHR), .08, 30);
  cm([-12.8, 4.8, -2.8, -10.4, 4.6, -9.2, 48], [-12.6, 4.7, -3.4, -10.4, 4.6, -9.2, 46], L.k); },
  [[.05, 'klick', 1], [.07, 'impact', .6], [.1, 'whoosh_magic', .5]]);
// 91 «Fragen waren Fallen.»: el Uhrmann se toca el sombrero, astuto; «FALLE»
shot(106.22, 'R', null, L => { strasse_(true); const u = put(uhr, -6.6, 0, -7.8, -1.6); uhrFace(L); act(u, L, [[0, { aLx: 2.7, aLz: .1, aLe: 1.5, headX: .1 }]]); onFace(u, 6.6, .3, -1, 42, L.k, 5.8); NB('FALLE!', L, .2, 'red', .62); },
  [[.2, 'trap_snap', .9], [.25, 'pop', .5]]);
// 92 «Selbst wer noch ein Nein hatte,»: otro vecino, con 3 Neins dorados, grita NEIN… y Klick: canas
shot(107.08, 'B', null, L => { strasse_(true); openDoor(DOOR_U(), 0); const e = put(EX[24], 20, 0, -9.6, 0); act(e, L, [[0, { aRx: 2.6, aRe: .3, lean: -.06 }]]); cara(e, L.T, { expr: at(L, 1.1) ? 'shock' : 'angry', mouth: at(L, 1.1) ? 'o' : yell(L) }); nein(e, at(L, .3) ? 2 : 3, 1, { gold: true });
  if (at(L, .15)) badge3('red', 'NEIN!', hp(e).add(V(-1.4, .8, 0)), (L.lt - .15) * 3, .8); klick(e, L, 1.1); cm([20, 5, -1.6, 20, 3.6, -9.6, 46], [20, 4.9, -2.6, 20, 3.6, -9.6, 44], L.k); },
  [[.15, 'shout_m', .5], [1.1, 'klick', .9], [1.12, 'poof', .5]]);
// 93 «verlor. Frau Albers»: canas, hombros caídos: ha perdido igual
shot(108.75, 'G', null, L => { strasse_(true); const e = put(EX[24], 20, 0, -9.6, 0); alt(e, true); act(e, L, [[0, { lean: .2, crouch: .08, aLx: .3, aRx: .3, headX: .3 }]]); cara(e, L.T, { expr: 'sad', mouth: 'frown' }); nein(e, 2, 1, { gold: true });
  onFace(e, 5.6, .5, .6, 42, L.k, 4.8); },
  [[0, 'sad_tone', .4], [.3, 'sigh', .5]]);
// 94 «stand einfach da.»: Frau Albers inmóvil en su puerta, el viento le mueve el pelo blanco
shot(109.81, 'S', null, L => { strasse_(true); const a = ALB_(L, .15, { n: 0, small: true }); alt(albers, true); act(a, L, [[0, { aLx: .1, aRx: .1, headX: .15 }]]); cara(a, L.T, { expr: 'sad', eyes: 'down', mouth: 'flat' });
  cm([-11.4, 4.4, -1.4, -11, 3.6, -10, 48], [-11.2, 4.3, -2.6, -11, 3.6, -10, 46], L.k); },
  [[0, 'wind_night', .6]]);
// 95 «Mit weißen Haaren.»: primer plano: pelo blanco, una lágrima
shot(110.97, 'P', null, L => { strasse_(true); const a = ALB_(L, .3, { n: 0 }); alt(albers, true); act(a, L, [[0, { aRx: 2.6, aRz: -.3, aRe: 2.4, headX: .1 }]]); cara(a, L.T, { expr: 'sad', mouth: 'frown' }); tears(a, L.T); onFace(a, 4.2, .6, .5, 44, L.k, 3.6); },
  [[0, 'cloth', .4], [.4, 'sad_tone', .4]]);
// 96 «Mit vierunddreißig.»: «34»; mira su reflejo en el cristal de la puerta
shot(112.03, 'I', null, L => { strasse_(true); const a = ALB_(L, -.2, { n: 0 }); alt(albers, true); act(a, L, [[0, { aLx: 1.5, aLe: 1.9, headX: .2 }]]); cara(a, L.T, { expr: 'cry', mouth: 'frown' }); tears(a, L.T);
  NB('34', L, .15, 'red', .2, 1.3); onFace(a, 5.4, .4, -1, 42, L.k, 4.6); },
  [[.15, 'impact_soft', .6], [.5, 'sob', .4]]);
// 97 «Dann kam er zu uns.»: el Uhrmann avanza por la calle hacia nuestra puerta (zoom lento)
shot(113.22, 'W', 'slow', L => { strasse_(true); const x = lerp(-6, -1.2, L.k); const u = put(uhr, x, 0, -6.8, PI / 2 + .45); uhrFace(L); act(u, L, [[0, walkP(L.T * .6, 0)]]);
  cm([6.4, 2.2, 6, x, 6.2, -7, 60], [4.4, 3.0, 3.6, x, 6.6, -7, 54], L.k); },
  [[0, 'steps_heavy', .7], [.5, 'steps_heavy', .7]]);
// 98 «Papa drückte meine Hand.»: en el pasillo, Papa aprieta la mano de ich
shot(114.44, 'R', null, L => { kzNacht(30, 20); const c = put(ich, KZX + 1.2, 0, -2, .25), p = put(papa, KZX + 3.4, 0, -2.6, -.2); act(c, L, [[0, { aRx: .3, aRz: -.45, aRe: .2, headX: -.1 }]]); cara(c, L.T, { expr: 'worried', mouth: 'flat' });
  act(p, L, [[0, { aLx: .25, aLz: .3, aLe: .1, headX: .15 }]]); cara(p, L.T, { expr: 'worried', mouth: 'wavy' }); grade.uniforms.sat.value = .7;
  cm([KZX + 2.2, 3.6, 5.6, KZX + 2.2, 2.8, -2.2, 48], [KZX + 2.2, 3.4, 4.6, KZX + 2.2, 2.8, -2.2, 44], L.k); },
  [[0, 'cloth', .5], [.3, 'heartbeat', .6]]);
// 99 «Sie war eiskalt.»: escarcha azul en las manos, ich tiembla
shot(115.66, 'Z', null, L => { kzNacht(30, 20); const c = put(ich, KZX + 1.2, 0, -2, .25), p = put(papa, KZX + 3.4, 0, -2.6, -.2); act(c, L, [[0, { aRx: .3, aRz: -.45, aRe: .2, headZ: Math.sin(L.T * 40) * .03 }]]); cara(c, L.T, { expr: 'scared', mouth: 'grimace' }); act(p, L, [[0, { aLx: .25, aLz: .3, aLe: .1 }]]); cara(p, L.T, { expr: 'worried' });
  burstAt(scene, 'sparkle', L.lt % .6, [KZX + 2.2, 2.2, -1.6], { size: .8 }); TINT = 'rgba(90,150,255,.16)'; grade.uniforms.sat.value = .6; onFace(c, 3.4, .2, .5, 46, L.k, 2.8); NB('EISKALT', L, .2, 'tag', .62); },
  [[0, 'ice_crackle', .7], [.3, 'shiver', .4]]);
// 100 «Und genau da fiel mir»: a ich se le encienden los ojos: «!»
shot(116.75, 'C', null, L => { kzNacht(30, 20); const c = put(ich, KZX + 1.2, 0, -2, 0); act(c, L, [[0, { headX: -.1 }], [.35, { headX: -.25, aRx: 1.0, aRe: 1.6, lean: -.05 }, { anti: 1 }]]); cara(c, L.T, { expr: 'shock', eyes: 'wide', mouth: 'o' });
  if (at(L, .35)) badge3('gold', '!', hp(c).add(V(0, 2.2, 0)), (L.lt - .35) * 3, 1.1); onFace(c, 3.8, .4, 0, 44, L.k, 3.2); },
  [[.35, 'idea_ding', .9], [.36, 'whoosh', .4]]);
// 101 «etwas auf: Noch nie hatte»: recuerdo: el Uhrmann siempre pregunta en todas las puertas (dos vecinos callados)
shot(117.98, 'S', null, L => { strasse_(true); const u = put(uhr, 26.4, 0, -5.6, -1.3); uhrFace(L); act(u, L, [[0, { lean: .2, headX: .2 }]]); if (at(L, .1)) bubble(u, '…?', (L.lt - .1) * 3, .9);
  const e = put(EX[25], 23, 0, -9.8, .5); act(e, L, [[0, { aLx: 2.2, aLz: -.1, aLe: 2.3, aRx: .3 }]]); cara(e, L.T, { expr: 'scared', mouth: 'flat' });
  grade.uniforms.sepia.value = .45; cm([16.4, 5.6, -1.6, 25, 5.2, -7, 54], [16.8, 5.4, -2, 25, 5.2, -7, 52], L.k); },
  [[0, 'whoosh_rev', .5], [.3, 'bubble', .4]]);
// 102 «jemand dem Uhrmann eine Frage»: nadie le pregunta nada: los vecinos con la boca tapada
shot(119.33, 'B', null, L => { strasse_(true); [EX[26], EX[27], EX[28]].forEach((e, i) => { put(e, 2 + i * 3.2, 0, -3.4 - (i % 2) * .8, (1 - i) * .3); act(e, L, [[0, { aLx: 2.2, aRx: 2.2, aLz: -.15, aRz: -.15, aLe: 2.3, aRe: 2.3 }]]); cara(e, L.T + i, { expr: 'scared', mouth: 'flat' }); });
  if (at(L, .3)) badge('x', '', W / 2, H * .3, (L.lt - .3) * 3, 1, .7); grade.uniforms.sepia.value = .45; cm([5.2, 4.8, 9.4, 5.2, 3.4, -3.6, 46], [5.2, 4.6, 8.4, 5.2, 3.4, -3.6, 44], L.k); },
  [[.3, 'buzzer', .5], [.1, 'gulp', .4]]);
// 103 «gestellt. Kein»: el Uhrmann solo, de espaldas a nada: nadie le hace frente; las puertas se cierran a su paso
shot(120.58, 'G', null, L => { strasse_(true); const u = put(uhr, 18, 0, -3, -1.1); uhrFace(L); act(u, L, [[0, walkP(L.T * .6, 0)]]); u.root.position.x -= L.lt * 1.6;
  crowdBox(L, 6, 30, -9.8, -9.6, 4, 103, { mode: 'scared' }); grade.uniforms.sepia.value = .45; cm([10, 4.6, 8, 16, 5, -4, 50], [10.6, 4.6, 8, 15, 5, -4, 48], L.k); },
  [[0, 'steps_heavy', .5], [.4, 'door_slam', .5], [.8, 'door_slam', .4]]);
// 104 «einziges Mal.»: ich niega con el dedo: «0×»
shot(121.62, 'W', null, L => { kzNacht(30, 20); const c = put(ich, KZX + 1.2, 0, -2, .1); act(c, L, [[0, { aRx: 2.3, aRz: -.2, aRe: .7, aRy: Math.sin(L.T * 14) * .5, headY: Math.sin(L.T * 10) * .15 }]]); cara(c, L.T, { expr: 'determined', mouth: 'flat' });
  NB('0×', L, .1, 'red', .14, 1.1); onFace(c, 3.8, .4, -.5, 44, L.k, 3.2); },
  [[.1, 'pop', .6], [.3, 'tick', .4]]);
// 105 «Also hatte er noch alle zehn Neins.»: sobre la chistera del Uhrmann aparece SU contador: NEIN 10 (zoom lento)
shot(122.92, 'I', 'slow', L => { strasse_(true); const u = put(uhr, -.4, 0, -5.4, .5); uhrFace(L); act(u, L, [[0, { aLx: -.2, aRx: -.2 }]]); if (at(L, .35)) nein(uhr, 10, (L.lt - .35) * 3, { sc: 1.3 });
  cm([3.6, 3.2, 4.6, -.4, 7, -5.4, 56], [2.4, 4.6, 1.8, -.4, 8.2, -5.4, 50], L.k); },
  [[.35, 'reveal_hit', .8], [.4, 'pop', .6]]);
// 106 «Und ich bin nun mal das»: ich, decidida: se sube las mangas
shot(124.87, 'F', null, L => { kzNacht(30, 20); const c = put(ich, KZX + 1.2, 0, -2, 0); act(c, L, [[0, { aLx: 1.4, aRx: 1.4, aLz: -.3, aRz: -.3, aLe: 1.8, aRe: 1.8, aRy: Math.sin(L.T * 10) * .3 }]]); cara(c, L.T, { expr: 'determined', mouth: 'smirk' });
  onFace(c, 3.4, .1, .6, 46, L.k, 2.8); },
  [[0, 'cloth', .6], [.4, 'whoosh', .4]]);
// 107 «Kind, das immer fragt.»: contrapicado heroico, el «?» de la camiseta brilla, signos de interrogación alrededor
shot(125.87, 'Z', null, L => { kzNacht(36, 20); const c = put(ich, KZX + 1.2, 0, -2, 0); act(c, L, [[0, { aLx: .2, aRx: .2, aLz: .25, aRz: .25, headX: -.15 }]]); cara(c, L.T, { expr: 'determined', mouth: 'smirk' });
  [[-1.4, 1.2], [1.5, 1.6], [0, 2.6]].forEach(([x, y], i) => { if (at(L, .2 + i * .25)) badge3('q', '?', hp(c).add(V(x, y, 0)), (L.lt - .2 - i * .25) * 3, .7); }); burstAt(scene, 'sparkle', L.lt % .9, [KZX + 1.2, 2.6, -1.2], { size: .9 });
  cm([KZX + 1.6, .8, 4.4, KZX + 1.2, 3, -2, 54], [KZX + 1.4, 1, 3.6, KZX + 1.2, 3.2, -2, 50], L.k); },
  [[.2, 'pop', .5], [.45, 'pop', .5], [.7, 'pop', .5], [0, 'hero_swell', .5]]);
// 108 «Also riss ich die Tür auf,»: ¡PUM! nuestra puerta se abre de golpe: ich en el umbral, Papa detrás, el Uhrmann con el puño en alto
shot(127.22, 'R', 'punch', L => { strasse_(true); openDoor(DOOR_U(), kk(L, 0, .18)); const c = put(ich, 0, 0, -10.1, .1), p = put(papa, -3.2, 0, -10.6, .5); act(c, L, [[0, { aRx: 1.2, aRz: .5, aRe: .2, lean: -.08 }]]); cara(c, L.T, { expr: 'determined', mouth: 'flat' }); act(p, L, [[0, 'cower']]); cara(p, L.T, { expr: 'shock', mouth: 'o' });
  const u = put(uhr, 3.8, 0, -6, -2.4); uhrFace(L, { eyes: 'wide' }); act(u, L, [[0, { aRx: 1.8, aRe: 1.4, lean: .1 }]]); cm([1.2, 5.4, -2.6, -1.4, 5, -10, 60], [1, 5.3, -3.2, -1.4, 5, -10, 58], L.k); },
  [[0, 'door_bang', 1], [.02, 'impact', .6]]);
// 109 «bevor er klopfen konnte,»: el puño del Uhrmann se queda en el aire
shot(128.46, 'C', null, L => { strasse_(true); openDoor(DOOR_U(), 1); const u = put(uhr, 2.8, 0, -6.6, -2.6); uhrFace(L, { eyes: 'wide', mouth: 'grin' }); act(u, L, [[0, { aRx: 1.8, aRe: 1.4, lean: .05, headX: .2 }]]); onFace(u, 6.6, .6, 1.6, 44, L.k, 5.8); },
  [[0, 'freeze_hit', .5], [.4, 'clock_tick', .5]]);
// 110 «und fragte:»: ich levanta el dedo hacia él y abre la boca
shot(129.52, 'S', null, L => { strasse_(true); openDoor(DOOR_U(), 1); const c = put(ich, 0, 0, -10.1, .5); act(c, L, [[0, { aRx: 2.6, aRz: -.1, aRe: .2, headX: -.35 }]]); cara(c, L.T, { expr: 'determined', mouth: lips(L, 129.52, 130.41, 'o') }); nein(c, 0, 1, { small: true });
  cm([2.4, 2.6, -4.6, 0, 3.4, -10.1, 50], [2, 2.6, -5.4, 0, 3.4, -10.1, 48], L.k); },
  [[0, 'breath_in', .6]]);
