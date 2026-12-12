// ===== b: 39,87 – 88,32 · el Uhrmann, el Klick, yo y Socke, la noche =====
// 31 «Aber warum sparen»: ich en la calle, rascándose la cabeza; detrás los mayores abrazan sus Neins
shot(39.87, 'W', null, L => { strasse_(); const c = put(ich, 2, 0, -3, .2); act(c, L, [[0, { aRx: 2.6, aRz: -.3, aRe: 2.2, headZ: .15, headX: -.1 }]]); cara(c, L.T, { expr: 'confused', mouth: 'wavy' });
  if (at(L, .3)) badge3('q', '?', hp(c).add(V(1.2, 1.6, 0)), (L.lt - .3) * 3, .8);
  [EX[9], EX[10]].forEach((e, i) => { put(e, -3 + i * 10, 0, -7.5, (i ? -.4 : .4)); act(e, L, [[0, 'hug_self']]); cara(e, L.T + i, { expr: 'sus' }); nein(e, 10 - i, 1, { gold: true, small: true }); });
  cm([2.8, 4.2, 7.4, 2, 2.8, -3, 46], [2.6, 4.0, 6, 2, 2.8, -3, 44], L.k); },
  [[.1, 'whoosh', .4], [.3, 'pop', .6]]);
// 32 «alle so? Wegen der»: en el mercado, tres mayores esconden su contador dorado y miran de reojo
shot(41.03, 'S', null, L => { day(); use('MK'); [EX[11], EX[12], EX[13]].forEach((e, i) => { put(e, MX - 3.4 + i * 3.4, 0, 10 - (i % 2) * 1.2, (1 - i) * .35); act(e, L, [[0, 'hug_self']]); cara(e, L.T + i, { expr: 'sus', eyes: Math.sin(L.T * 2 + i) > 0 ? 'side_l' : 'side_r' }); nein(e, [10, 9, 10][i], 1, { gold: true, small: i !== 1 }); });
  crowdBox(L, MX - 18, MX + 18, -4, 2, 6, 32, { mode: 'walk' }); cm([MX - 1, 5, 22, MX, 3.6, 10, 44], [MX + 1, 4.8, 20.5, MX, 3.6, 10, 42], L.k); },
  [[0, 'gente', .4], [.2, 'cloth', .5]]);
// 33 «Nacht vor dem ersten Sommertag»: el reloj del Rathaus de noche marca las 23:59 (zoom lento)
shot(42.10, 'I', 'slow', L => { night(); use('MK'); setClock(MK.CL, 11, 59 + L.lt * .3); const c = wpos(MK.CL); cm([MX + 2, 6, 18, c.x, c.y - 8, c.z, 50], [MX + 1, 16, 2, c.x, c.y, c.z, 30], L.k); NB('1. SOMMERTAG', L, .5, 'gold', .2, .9); },
  [[0, 'crickets', .5], [.3, 'clock_tick', .6], [.9, 'clock_tick', .6]]);
// 34 «Denn in dieser Nacht kommt»: de noche la gente corre a casa, una madre arrastra a su hijo
shot(43.84, 'F', null, L => { strasse_(true); const m = put(EX[14], lerp(-1, 6, L.k), 0, -2, PI / 2 - .4), k = put(KIDS[2], lerp(-3, 4, L.k), 0, -1.4, PI / 2 - .4);
  [m, k].forEach((c, i) => { c.root.position.y = Math.abs(Math.sin(L.T * 13 + i)) * .3; act(c, L, [[0, runP(L.T, i)]]); cara(c, L.T, { expr: 'scared', mouth: 'o' }); });
  crowdBox(L, -16, 20, -7, -5, 5, 34, { mode: 'run', ry: i => i % 2 ? PI / 2 : -PI / 2, expr: 'scared' }); cm([1.6, 5, 10, 2, 3.2, -3, 50], [3.6, 4.6, 9.6, 3, 3.2, -3, 48], L.k); },
  [[0, 'run_cobble', .6], [.3, 'door_slam', .5], [.7, 'wind_night', .4]]);
// 35 «der Uhrmann.»: bajo la Laterne aparece el Uhrmann, inmóvil, sonriendo (zoom lento)
shot(45.21, 'Z', 'slow', L => { strasse_(true); const u = uhrLat(L, PI - .1); act(u, L, [[0, { aLx: -.25, aRx: -.25, aLz: .15, aRz: .15, headX: .05 }]]); loopFx(scene, 'smoke', L.T, [LAT.x, .4, LAT.z - 1], { size: 1.4, n: 5 });
  cm([LAT.x - 1.4, 3.4, -9, LAT.x, 6.2, LAT.z, 48], [LAT.x - .8, 5.2, -6.4, LAT.x, 6.8, LAT.z, 46], L.k); },
  [[0, 'wind_night', .5], [.3, 'steps_heavy', .5]]);
// 36 «riesig»: contrapicado: un vecino a su lado le llega al pecho
shot(46.15, 'B', 'punch', L => { strasse_(true); const u = uhrLat(L, PI - .3); act(u, L, [[0, { aRx: .3, aLx: .3, headX: .2, headY: -.3 }]]); const e = put(EX[15], LAT.x + 3, 0, LAT.z - 1.2, PI + .5); act(e, L, [[0, 'cower']]); cara(e, L.T, { expr: 'scared', mouth: 'grimace' });
  cm([LAT.x - 1, 1.2, -7.2, LAT.x + 1, 6.2, LAT.z, 58], [LAT.x - .8, 1.0, -6.4, LAT.x + 1, 6.4, LAT.z, 56], L.k); },
  [[0, 'impact', .7], [.1, 'boom_low', .5]]);
// 37 «lächelt die ganze Zeit»: su sonrisa, enorme, inmóvil
shot(46.97, 'R', null, L => { strasse_(true); const u = uhrLat(L, PI); act(u, L, [[0, { headX: -.05, headZ: Math.sin(L.T * .8) * .06 }]]); onFace(u, 6.6, .2, -.8, 38, L.k, 5.6); },
  [[0, 'creepy_tone', .5], [.5, 'clock_tick', .4]]);
// 38 «und trägt eine goldene»: saca la Taschenuhr del chaleco y la levanta
shot(47.97, 'C', null, L => { strasse_(true); const u = uhrLat(L, PI); act(u, L, [[0, { aRx: .4, aRe: .8 }], [.35, { aRx: 1.3, aRz: .1, aRe: 1.3, headX: .15 }]]); uhrInHand(L, 0);
  if (L.lt > .5) burstAt(scene, 'sparkle', (L.lt - .5) % .7, wpos(UHR).toArray(), { size: 1 }); onBody(u, 7.4, .5, .08, 46, L.k, 6.6, .35, 3.2); },
  [[.2, 'chain', .6], [.5, 'sparkle', .6]]);
// 39 «Taschenuhr»: primer plano de la Taschenuhr de oro, las agujas giran
shot(49.17, 'G', null, L => { strasse_(true); uhrAt(L, V(LAT.x, 6, LAT.z - 1), .85, { ry: PI, s: 1.2 }); if (L.lt > .1) burstAt(scene, 'sparkle', (L.lt - .1) % .6, [LAT.x + .5, 6.6, LAT.z - 1.6], { size: .8 });
  cm([LAT.x - .8, 6.4, LAT.z - 6, LAT.x, 6, LAT.z - 1, 40], [LAT.x - .3, 6.2, LAT.z - 5, LAT.x, 6, LAT.z - 1, 36], L.k); },
  [[0, 'clock_tick', .7], [.4, 'clock_tick', .7]]);
// 40 «Er klopft an jede Tür»: llama a una puerta; los nudillos golpean
shot(49.95, 'S', null, L => { strasse_(true); const u = put(uhr, -10.4, 0, -6.6, PI - .7); uhrFace(L); act(u, L, [[0, { aRx: 1.7, aRz: .05, aRe: 1.1 + Math.abs(Math.sin(L.T * 12)) * .5, lean: .12, headX: .2 }]]);
  cm([1, 5.6, -8.8, -10.4, 5.2, -8.6, 52], [.2, 5.4, -9, -10.4, 5.2, -8.6, 50], L.k); },
  [[.1, 'knock', 1], [.6, 'knock', 1]]);
// 41 «und stellt nur eine»: la puerta se abre; una vecina asoma, asustada
shot(51.13, 'W', null, L => { strasse_(true); openDoor(DOOR_A(), kk(L, 0, .5)); const e = put(EX[16], -11, 0, -10.2, .25); act(e, L, [[0, { aLx: 1.1, aLe: 1.5, aRx: .4, lean: -.06, headX: -.25 }]]); cara(e, L.T, { expr: 'scared', mouth: 'o' }); nein(e, 0, 1);
  cm([-10.4, 4.6, -2.6, -11, 4, -10.2, 48], [-10.6, 4.5, -3.6, -11, 4, -10.2, 46], L.k); },
  [[0, 'door_creak', .8], [.4, 'gasp', .4]]);
// 42 «einzige Frage:»: el Uhrmann levanta un solo dedo; «1 FRAGE»
shot(52.12, 'P', null, L => { strasse_(true); const u = put(uhr, -11, 0, -6.4, PI + .5); uhrFace(L); act(u, L, [[0, { aRx: 2.3, aRz: .05, aRe: .3, headX: .1 }]]); onFace(u, 7, .4, .9, 42, L.k, 6); NB('1 FRAGE', L, .2, 'tag', .2); },
  [[.15, 'ding_soft', .6], [.2, 'pop', .5]]);
// 43 «„Schenken Sie mir zehn Jahre?"»: se inclina hacia la puerta; bocadillo (zoom lento)
shot(53.24, 'I', 'slow', L => { strasse_(true); openDoor(DOOR_A(), 1); const e = put(EX[16], -11, 0, -10.2, .25); cara(e, L.T, { expr: 'scared', mouth: 'grimace' }); nein(e, 0, 1, { small: true });
  const u = put(uhr, -7.6, 0, -6.8, -1.9); uhrFace(L); act(u, L, [[0, { lean: .25, headX: .3, aRx: .6, aRe: 1.2 }]]); uhrInHand(L, 0, { s: .8 }); if (at(L, .1)) bubble(u, 'SCHENKEN SIE MIR 10 JAHRE?', (L.lt - .1) * 3, 1.0);
  onFace(u, 8.4, .4, 0, 46, L.k, 7); },
  [[0, 'creepy_tone', .6], [.1, 'bubble', .5]]);
// 44 «Und weil fast keiner mehr ein»: la vecina, contador gris a 0, suda y traga saliva
shot(54.65, 'F', null, L => { strasse_(true); openDoor(DOOR_A(), 1); const e = put(EX[16], -11, 0, -10.2, .4); act(e, L, [[0, { aLx: 1.6, aLe: 2, aRx: .3, headX: .1 }]]); cara(e, L.T, { expr: 'worried', mouth: 'wavy' }); sweat(e, L.T); nein(e, 0, 1, { hit: Math.sin(L.T * 20) > .9 ? .4 : 0 });
  onFace(e, 5.6, .5, 1.2, 42, L.k, 4.8); },
  [[.2, 'gulp', .7], [.5, 'heartbeat', .5]]);
// 45 «Nein hat, sagen alle:»: por toda la calle, vecinos en sus puertas con el contador a 0
shot(55.98, 'Z', null, L => { strasse_(true); [EX[17], EX[18], EX[19], EX[20]].forEach((e, i) => { put(e, -22 + i * 6, 0, -9.6, 0); act(e, L, [[0, { headX: .2 + Math.sin(L.T * 7 + i) * .2, aLx: .3, aRx: .3 }]]); cara(e, L.T + i, { expr: 'worried', mouth: 'wavy' }); nein(e, 0, 1, { small: true }); });
  cm([-22, 5, 1.6, -21, 3.6, -9.6, 50], [-5, 5, 1.6, -3.5, 3.6, -9.6, 50], L.k); },
  [[0, 'wind_night', .4], [.4, 'murmur', .4]]);
// 46 «Ja. Klick.»: la vecina dice «JA»; la Taschenuhr se abre de golpe: KLICK, pelo gris
shot(57.36, 'C', null, L => { strasse_(true); openDoor(DOOR_A(), 1); const e = put(EX[16], -11, 0, -10.2, .5); act(e, L, [[0, { headX: .3 }], [.72, { lean: .18, crouch: .1, aLx: .5, aRx: .5, headX: .25 }, { anti: 1 }]]); cara(e, L.T, { expr: at(L, .72) ? 'shock' : 'worried', mouth: at(L, .72) ? 'o' : 'talk' }); klick(e, L, .69); nein(e, 0, 1, { small: true });
  if (at(L, .1) && L.lt < .7) badge3('green', 'JA', hp(e).add(V(-1.4, 1.4, 0)), (L.lt - .1) * 3, .7);
  const u = put(uhr, -6.6, 0, -7.8, -2.3); uhrFace(L); act(u, L, [[0, { aRx: 1.2, aRe: .9, headX: .2 }]]); uhrInHand(L, kk(L, .66, .74), { s: .9 }); if (at(L, .69)) { grade.uniforms.flash.value = Math.max(0, .5 - (L.lt - .69) * 2); NB('KLICK', L, .69, 'gold', .2); }
  cm([-12.6, 4.8, -2.8, -11.2, 4.4, -9.6, 48], [-12.4, 4.7, -3.4, -11.2, 4.4, -9.6, 46], L.k); },
  [[.69, 'klick', 1], [.7, 'impact', .5], [.75, 'poof', .6]]);
// 47 «Die Uhr springt auf, und»: primer plano: la tapa abierta, los años vuelan dentro como chispas doradas
shot(58.50, 'B', null, L => { strasse_(true); openDoor(DOOR_A(), 1); const e = put(EX[16], -11, 0, -10.2, .5); alt(e, true); cara(e, L.T, { expr: 'shock', mouth: 'o' });
  const w = uhrAt(L, V(-9.6, 5.4, -7.2), 1, { ry: PI - .6, s: 1.1, spin: 6 }); funkArc(L, hp(e), wpos(w), 0, 40, {}); cm([-5, 6.6, -1.6, -10, 5, -8.4, 46], [-5.6, 6.4, -2.4, -10, 5, -8.4, 42], L.k); },
  [[0, 'sparkle', .7], [.2, 'whoosh_magic', .6], [.6, 'clock_fast', .5]]);
// 48 «du bist zehn Jahre älter.»: la vecina, encorvada, con el pelo gris; «+10 JAHRE»
shot(59.64, 'R', null, L => { strasse_(true); openDoor(DOOR_A(), 1); const e = put(EX[16], -11, 0, -10, .3); alt(e, true); act(e, L, [[0, { lean: .22, crouch: .12, aLx: .6, aRx: .4, aLe: 1, headX: .2 }]]); cara(e, L.T, { expr: 'sad', mouth: 'frown' }); nein(e, 0, 1);
  onFace(e, 5.8, .4, .9, 42, L.k, 5); NB('+10 JAHRE', L, .25, 'red', .62); },
  [[.25, 'pop', .7], [.5, 'sigh', .5]]);
// 49 «Deshalb hat bei uns jeder»: de día, adultos jóvenes paseando… todos con canas
shot(61.08, 'W', null, L => { strasse_(); crowdBox(L, -6, 16, -5, 2, 6, 49, { mode: 'walk', alt: true, nein: i => [7, 3, 9, 5, 8, 6][i] }); cm([2, 5, 10, 5, 3.4, -2, 48], [5, 5, 10, 6, 3.4, -2, 48], L.k); },
  [[0, 'steps', .5], [.2, 'birds', .4]]);
// 50 «Dreißigjährige»: fiesta de cumpleaños en el jardín: «30», confeti… y canas
shot(62.06, 'S', null, L => { day('residential_garden'); use('GA'); const c = put(EX[21], GX - 6, 0, 5, 0); alt(c, true); act(c, L, [[0, { aLx: 2.6, aRx: 2.6, aLz: .4, aRz: .4, aLe: .3, aRe: .3 }]]); laughF(c, L.T); nein(c, 10, 1, { gold: true, small: true });
  burstAt(scene, 'confetti', L.lt, [GX - 6, 7, 5.6], { size: 1.6 }); NB('30', L, .05, 'gold', .2, 1.2); onFace(c, 6.4, .5, .4, 44, L.k, 5.4); },
  [[0, 'party_horn', .7], [.05, 'confetti', .6]]);
// 51 «schon graue Haare.»: dos amigos de 30 se tocan el pelo gris y se encogen de hombros
shot(62.86, 'G', null, L => { strasse_(); const a = put(EX[22], 3.2, 0, -3, .5), b = put(EX[23], 6, 0, -3, -.5); [a, b].forEach((c, i) => { alt(c, true); act(c, L, [[0, { aRx: 2.8, aRz: -.2, aRe: 2.2, headZ: (i ? -.1 : .1), lean: -.04 }]]); cara(c, L.T + i, { expr: 'tired', mouth: 'wavy' }); });
  cm([4.6, 4.8, 10, 4.6, 3.6, -3, 46], [4.6, 4.6, 9, 4.6, 3.6, -3, 44], L.k); },
  [[0, 'sigh', .5], [.3, 'cloth', .4]]);
// 52 «Und ich? Ich bin das»: ich se señala a sí misma, sonriendo
shot(63.86, 'F', null, L => { strasse_(); const c = put(ich, 1.5, 0, -2, .1); act(c, L, [[0, { aRx: 1.6, aRz: -.6, aRe: 1.9, aLx: .3, lean: -.05 }]]); cara(c, L.T, { expr: 'happy', mouth: lips(L, 63.86, 64.94, 'open_smile') }); nein(c, 0, 1);
  onFace(c, 4.6, .4, .5, 42, L.k, 3.8); },
  [[0, 'whoosh', .5], [.2, 'pling', .6]]);
// 53 «Kind, das immer fragt.»: a su alrededor brotan signos de interrogación
shot(64.94, 'I', null, L => { strasse_(); const c = put(ich, 1.5, 0, -2, 0); act(c, L, [[0, { aRx: 2.8, aRz: -.4, aRe: .3, aLx: .3, headZ: .1 }]]); cara(c, L.T, { expr: 'joy', mouth: 'open_smile' });
  [[-1.6, 1.4], [1.6, 1.8], [-1.2, 2.6], [1.3, 3.0], [0, 3.6]].forEach(([x, y], i) => { if (at(L, .1 + i * .2)) badge3('q', '?', hp(c).add(V(x, y, 0)), (L.lt - .1 - i * .2) * 3, .7); });
  cm([1.6, 4.4, 6.4, 1.5, 3.4, -2, 46], [1.6, 4.2, 5.6, 1.5, 3.4, -2, 44], L.k); },
  [[.1, 'pop', .5], [.3, 'pop', .5], [.5, 'pop', .5], [.7, 'pop', .5], [.9, 'pop', .5]]);
// 54 «Wenn ich etwas will, frage ich.»: tira de la manga de Papa: «PAPA, DARF ICH…?»
shot(66.31, 'Z', null, L => { strasse_(); const c = put(ich, 3.2, 0, -2.4, .7), p = put(papa, 6, 0, -3, -.5); act(c, L, [[0, { aRx: 1.6, aRz: -.3, aRe: .3, lean: -.1 + Math.sin(L.T * 12) * .04 }]]); cara(c, L.T, { expr: 'happy', mouth: lips(L, 66.31, 67.95, 'smile') });
  act(p, L, [[0, { headX: .35, headY: -.4 }]]); cara(p, L.T, { expr: 'tired' }); nein(p, 3, 1, { small: true }); if (at(L, .1)) bubble(c, 'PAPA, DARF ICH…?', (L.lt - .1) * 3, 1.0);
  cm([4.6, 4.4, 8.6, 4.6, 3.2, -3, 46], [4.6, 4.2, 7.6, 4.6, 3.2, -3, 44], L.k); },
  [[.1, 'bubble', .5], [.3, 'cloth', .5]]);
// 55 «Und frage.»: en la cocina, mientras Papa bebe café: «BITTE?»
shot(67.95, 'P', null, L => { kuTag(); const p = sit(papa, KUX + 3.4, 3.0, -5.6, .2, L, { aRx: 1.4, aRe: 1.7, headX: .1 }); cara(p, L.T, { expr: 'tired' }); nein(p, 2, 1, { small: true });
  const c = put(ich, KUX + 9, 0, 0, -.9); act(c, L, [[0, { aRx: 1.5, aRz: .5, aRe: .4, crouch: Math.abs(Math.sin(L.T * 9)) * .06 }]]); cara(c, L.T, { expr: 'joy', mouth: 'open_smile' }); if (at(L, .05)) bubble(c, 'BITTE?', (L.lt - .05) * 3, 2.3);
  cm([KUX + 10.4, 7, 12.6, KUX + 6.2, 5, -2.8, 54], [KUX + 10, 6.8, 11.8, KUX + 6.2, 5, -2.8, 52], L.k); },
  [[.05, 'bubble', .5], [.3, 'cup_clink', .5]]);
// 56 «Und frage.»: en el baño, Papa con el cepillo de dientes: «BITTEEE!»
shot(68.78, 'S', null, L => { inside(1, 36); use('BA'); const p = put(papa, BAX - 1, 0, -6.6, .55); act(p, L, [[0, { aRx: 1.9, aRz: -.2, aRe: 2.1, headX: .05 }]]); attach(BUERSTE, p.aR.hand, [0, -.9, .3], [1.2, Math.sin(L.T * 20) * .3, 0], 1.1); cara(p, L.T, { expr: 'tired', mouth: 'o' }); nein(p, 1, 1, { small: true });
  const c = put(ich, BAX + 2.2, 0, -4.2, -.7); act(c, L, [[0, { aLx: 2.8, aRx: 2.8, aLz: .3, aRz: .3, headX: -.2 }]]); cara(c, L.T, { expr: 'joy', mouth: 'talk_wide' }); if (at(L, .05)) bubble(c, 'BITTEEE!', (L.lt - .05) * 3, 1.0);
  cm([BAX + .4, 5.2, 5.6, BAX + .6, 3.6, -5.4, 46], [BAX + .4, 5.0, 4.4, BAX + .6, 3.6, -5.4, 44], L.k); },
  [[0, 'brush_teeth', .6], [.05, 'bubble', .5]]);
// 57 «Dieses Jahr habe ich Papa»: Papa intenta leer en la cocina; ich asoma por encima del cuaderno: «KATZE?»
shot(69.62, 'B', null, L => { kuTag(); const p = sit(papa, KUX + 3.4, 3.0, -5.6, 0, L, { aRx: 1.5, aLx: 1.5, aRe: 1.3, aLe: 1.3, aRz: -.2, aLz: -.2 }); attach(HEFT, p.aR.hand, [.9, -.9, .6], [-1.1, 0, 0], 1.6); cara(p, L.T, { expr: 'tired', eyes: 'half' }); nein(p, 5, 1, { small: true });
  const c = put(ich, KUX + 9, 0, -.4, -.9); act(c, L, [[0, { aLx: .7, aRx: .7, aLe: 1.4, aRe: 1.4, aLz: .3, aRz: -.3, lean: .08 }]]); cara(c, L.T, { expr: 'happy', mouth: 'smile' }); if (at(L, .15)) bubble(c, 'KATZE?', (L.lt - .15) * 3, 2.3);
  cm([KUX + 10.4, 7.2, 12.6, KUX + 6.2, 5.2, -2.8, 54], [KUX + 10, 7, 11.8, KUX + 6.2, 5.2, -2.8, 52], L.k); },
  [[0, 'page', .5], [.15, 'bubble', .5]]);
// 58 «viertausendmal»: «4000×» y una lluvia de «KATZE?» alrededor de Papa
shot(70.68, 'R', 'punch', L => { kuTag(); const p = sit(papa, KUX + 3.4, 3.0, -5.6, 0, L, { aRx: 2.5, aLx: 2.5, aRe: 2.2, aLe: 2.2, aRz: -.3, aLz: -.3 }); cara(p, L.T, { expr: 'tired', mouth: 'grimace' }); sweat(p, L.T);
  katzeRain(L, 16, .1); NB('4000×', L, .05, 'gold', .5, 1.2); onFace(p, 5.4, .4, .4, 44, L.k, 4.6); },
  [[0, 'impact', .6], [.1, 'pop_multi', .6], [.5, 'pop_multi', .5]]);
// 59 «nach einer Katze gefragt.»: de noche, en la cama, ich sigue: «KATZE?»; Papa con ojeras
shot(71.70, 'C', null, L => { kzNacht(20, 22); const c = sit(ich, KZX - 9, 4.4, -.6, .3, L, { aRx: 1.4, aLx: 1.4, aRe: 1.6, aLe: 1.6 }); cara(c, L.T, { expr: 'happy', mouth: lips(L, 71.70, 73.03, 'smile') }); if (at(L, .15)) bubble(c, 'KATZE?', (L.lt - .15) * 3, 1.0);
  const p = put(papa, KZX - 5.4, 0, 2.2, -.9); act(p, L, [[0, { aLx: .4, aRx: .4, headX: .2, lean: .06 }]]); cara(p, L.T, { expr: 'tired', mouth: 'wavy' }); nein(p, 1, 1, { small: true });
  cm([KZX - 7, 6.6, 11.4, KZX - 7.2, 4.4, 0, 54], [KZX - 7.2, 6.4, 10.6, KZX - 7.2, 4.4, 0, 52], L.k); },
  [[.15, 'bubble', .5], [.4, 'clock_tick', .4]]);
// 60 «Dadurch waren seine Neins»: el contador de Papa cae de 10 a 0, fotograma a fotograma
shot(73.03, 'W', null, L => { strasse_(); const p = put(papa, 4.5, 0, -2, 0); act(p, L, [[0, { aLx: .6, aRx: .6, lean: .1 + L.k * .12, headX: .2 + L.k * .2 }]]); cara(p, L.T, { expr: 'tired', mouth: 'wavy' }); const n = Math.max(0, 10 - Math.floor(L.lt / .09)); nein(p, n, 1, { hit: (L.lt % .09) < .03 ? .5 : 0 });
  onFace(p, 6, .6, -.5, 42, L.k, 5.2); },
  [[.1, 'tick', .5], [.4, 'tick', .5], [.7, 'tick', .5], [.95, 'ding_soft', .5]]);
// 61 «schon am zweiten Juli weg.»: «2. JULI»: Papa derrotado en la silla, contador gris
shot(74.11, 'G', null, L => { kuTag(); const p = sit(papa, KUX + 3.4, 3.0, -5.6, .3, L, { aLx: .2, aRx: .2, aLz: .3, aRz: .3, headX: .45, lean: -.1 }); cara(p, L.T, { expr: 'tired', mouth: 'frown' }); nein(p, 0, 1); sweat(p, L.T);
  NB('2. JULI', L, .1, 'tag', .16); onFace(p, 6, 1.2, 1.4, 44, L.k, 5.2); },
  [[.1, 'page', .5], [.5, 'sigh', .6]]);
// 62 «Am dritten Juli»: «3. JULI»: Papa sale por la puerta con una gatita en brazos
shot(75.55, 'F', null, L => { strasse_(); openDoor(DOOR_U(), 1); const p = put(papa, 0, 0, -9.6 + L.k * 2.4, 0); act(p, L, [[0, { ...walkP(L.T, 0), aLx: 1.3, aRx: 1.3, aLe: 1.6, aRe: 1.6, aLz: -.1, aRz: -.1 }]]); cara(p, L.T, { expr: 'warm', mouth: 'smile' }); nein(p, 0, 1, { small: true });
  const h = hp(p); socke(L, h.x, h.y - 2.4, h.z + 1.2, 0, { s: .5 }); NB('3. JULI', L, .1, 'tag', .16); cm([1.6, 5.2, 4, 0, 3.8, -8, 46], [1.2, 5, 2.6, 0, 3.8, -7, 44], L.k); },
  [[0, 'door_creak', .5], [.3, 'meow', .7]]);
// 63 «hatten wir eine Katze.»: ich abraza a Socke; corazones
shot(76.41, 'I', null, L => { strasse_(); const c = put(ich, 1.8, 0, -3.4, 0); act(c, L, [[0, { aLx: 1.4, aRx: 1.4, aLz: -.3, aRz: -.3, aLe: 1.6, aRe: 1.6, headZ: Math.sin(L.T * 4) * .1 }]]); laughF(c, L.T);
  const h = hp(c); socke(L, h.x, h.y - 2.2, h.z + .9, 0, { s: .45, purr: true }); burstAt(scene, 'hearts', L.lt, [h.x, h.y + 1, h.z + .5], { size: 1.2 });
  const p = put(papa, 5, 0, -4.4, -.5); cara(p, L.T, { expr: 'warm', mouth: 'smile' }); nein(p, 0, 1, { small: true }); cm([3.2, 4.4, 6.4, 3, 3, -3.6, 46], [3, 4.2, 5.4, 2.8, 3, -3.6, 44], L.k); },
  [[0, 'aww', .5], [.3, 'purr', .6], [.4, 'hearts', .5]]);
// 64 «Socke.»: primer plano de Socke, que maúlla; «SOCKE»
shot(77.59, 'Z', null, L => { strasse_(); const s = socke(L, 3, 0, -2, .2, { s: .8, headX: -.2 }); cm([3.4, 2.4, 3.6, 3, 1.4, -2, 40], [3.3, 2.2, 3, 3, 1.4, -2, 38], L.k); NB('SOCKE', L, .1, 'gold', .2, 1); },
  [[.1, 'meow', .8], [.15, 'pling', .5]]);
// 65 «die Nacht vor dem Sommer.»: cae la noche sobre la calle, se encienden las farolas
shot(78.53, 'S', null, L => { strasse_(true); cm([-6, 18, 9, 4, 22, -60, 50], [-4, 6, 9.4, 6, 4, -6, 48], L.k); },
  [[0, 'wind_night', .6], [.4, 'crickets', .5], [.7, 'owl', .4]]);
// 66 «Um elf sah ich aus dem»: 23:00; ich, de pie en la caja de juguetes, se asoma a la ventana; la luna le ilumina la cara
shot(79.57, 'R', null, L => { kzNacht(); show(HOCKER, KZX + 4, 0, -8.2); const c = put(ich, KZX + 4, 3.2, -8.2, PI); act(c, L, [[0, { aLx: 1.2, aRx: 1.2, aLe: .8, aRe: .8, lean: .1, headX: .05 }]]); cara(c, L.T, { expr: 'worried', mouth: 'o' });
  NB('23:00', L, .1, 'tag', .16); cm([KZX + 4.8, 7.4, -11, KZX + 4, 6.2, -8.2, 64], [KZX + 4.4, 7.2, -10.9, KZX + 4, 6.2, -8.2, 60], L.k); },
  [[0, 'clock_tick', .6], [.3, 'cloth', .4], [.6, 'clock_tick', .6]]);
// 67 «Fenster – und da stand er.»: lo que ve desde la ventana: el Uhrmann bajo la Laterne, mirando hacia arriba (zoom lento)
shot(80.75, 'C', 'slow', L => { strasse_(true); const u = uhrLat(L, PI - .25); act(u, L, [[0, { headX: -.35, aLx: -.2, aRx: -.2 }]]); cm([.6, 13, -9.6, LAT.x, 4.4, LAT.z, 44], [2.4, 12, -8, LAT.x, 6.6, LAT.z, 24], L.k); },
  [[0, 'heartbeat', .6], [.5, 'wind_night', .5]]);
// 68 «Unter der Laterne.»: contrapicado: el cono de luz, se toca el sombrero, la Taschenuhr brilla
shot(82.31, 'W', null, L => { strasse_(true); const u = uhrLat(L, PI - .2); act(u, L, [[0, { aLx: 2.6, aLz: .1, aLe: 1.6, headX: -.3 }]]); uhrInHand(L, 0, { s: .85 }); if (L.lt > .3) burstAt(scene, 'sparkle', (L.lt - .3) % .7, wpos(UHR).toArray(), { size: .9 });
  cm([LAT.x - 2.2, 1.4, -.6, LAT.x, 7.6, LAT.z, 52], [LAT.x - 1.4, 1.6, .6, LAT.x, 7.6, LAT.z, 50], L.k); },
  [[0, 'lamp_buzz', .5], [.4, 'sparkle', .5]]);
// 69 «Papa sah ihn und wurde»: Papa se asoma junto a ich: se le congela la cara
shot(83.63, 'P', null, L => { kzNacht(); show(HOCKER, KZX + 3, 0, -8); const c = put(ich, KZX + 3, 3.2, -8, PI - .6); cara(c, L.T, { expr: 'worried', mouth: 'o' }); act(c, L, [[0, { aLx: 1, aRx: 1, aLe: .8, aRe: .8 }]]);
  const p = put(papa, KZX + 5.6, 0, -6, 1.3); act(p, L, [[0, { aLx: .4, aRx: .4 }], [.4, { aLx: 1.2, aLe: 1.8, aRx: .4, lean: -.08, headX: -.05 }, { anti: 1 }]]); cara(p, L.T, { expr: at(L, .4) ? 'shock' : 'worried', mouth: at(L, .4) ? 'o' : 'flat' });
  cm([KZX + 14, 7.4, -3.6, KZX + 4.2, 5.4, -7.4, 44], [KZX + 13.6, 7.2, -3.9, KZX + 4.2, 5.4, -7.4, 42], L.k); },
  [[.4, 'gasp', .7], [.4, 'hit_soft', .4]]);
// 70 «kreidebleich.»: la cara de Papa pierde el color (golpe de zoom)
shot(84.79, 'B', 'punch', L => { kzNacht(); const p = put(papa, KZX + 5.8, 0, -9.4, PI - .2); act(p, L, [[0, { aLx: 1.4, aLe: 2, aRx: 1.4, aRe: 2, aLz: -.2, aRz: -.2, headX: -.05 }]]); cara(p, L.T, { expr: 'shock', eyes: 'wide', mouth: 'grimace' }); sweat(p, L.T);
  grade.uniforms.sat.value = lerp(1.1, .15, kk(L, .1, .6)); grade.uniforms.lift.value = lerp(0, .06, kk(L, .1, .6)); onFace(p, 2.2, 0, 0, 56, L.k, 1.9); },
  [[0, 'impact', .7], [.1, 'drain', .6]]);
// 71 «Er hatte kein einziges»: Papa levanta la vista a su contador: 0, gris
shot(85.74, 'G', null, L => { kzNacht(); const p = put(papa, KZX + 2, 0, -6, .2); act(p, L, [[0, { headX: -.45, aLx: .3, aRx: .3 }]]); cara(p, L.T, { expr: 'worried', mouth: 'wavy' }); grade.uniforms.sat.value = .45; nein(p, 0, 1, { sc: 1.3, hit: Math.sin(L.T * 16) > .85 ? .3 : 0 });
  onFace(p, 4.6, -.2, .8, 50, L.k, 4); },
  [[.1, 'heartbeat', .7], [.6, 'tick', .4]]);
// 72 «Nein mehr.»: se tapa la cara con las manos
shot(86.83, 'F', null, L => { kzNacht(); const p = put(papa, KZX + 2, 0, -6, .2); act(p, L, [[0, { aLx: 2.2, aRx: 2.2, aLz: -.15, aRz: -.15, aLe: 2.3, aRe: 2.3, headX: .3, lean: .08 }]]); cara(p, L.T, { expr: 'sad', mouth: 'frown' }); grade.uniforms.sat.value = .45; nein(p, 0, 1);
  onFace(p, 4.6, .4, -.6, 48, L.k, 4.2); },
  [[0, 'sigh', .6], [.4, 'heartbeat', .5]]);
// 73 «Wegen mir.»: ich, con Socke en brazos, baja la mirada; una lágrima
shot(87.53, 'S', null, L => { kzNacht(); const c = put(ich, KZX + 1, 0, -4.4, .3); act(c, L, [[0, { aLx: 1.4, aRx: 1.4, aLz: -.3, aRz: -.3, aLe: 1.6, aRe: 1.6, headX: .35 }]]); cara(c, L.T, { expr: 'sad', mouth: 'frown' }); tears(c, L.T);
  const h = hp(c); socke(L, h.x + .2, h.y - 1.9, h.z + .9, .3, { s: .45 }); onFace(c, 3.6, .3, .5, 46, L.k, 3); },
  [[0, 'sad_tone', .5], [.4, 'meow_soft', .4]]);
