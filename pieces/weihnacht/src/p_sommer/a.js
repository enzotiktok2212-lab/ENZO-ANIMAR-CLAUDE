// ===== A: gancho y mundo (0 – 59,4 s) =====
// 1 «In dieser Stadt hören die Sommerferien…»: cola de niños ante el Schultor, una niña echa su piedra; la pizarra dice SOMMER · JAHR 5. Golpe de zoom.
shot(0, 'C', null, L => { sgSet(.18, .55); queue(L, 9, 2.6, 2, { x: -3.2, mode: i => ['talk', 'idle', 'wave', 'idle'][i % 4] });
  voter(KIDS[0], 'R', L, 0, .55, { expr: 'happy' }); kid(KIDS[1], SGX + 8, 1, L, 1, 'point', { ry: -1.2 });
  orb(L.k, sgp(1.4, 4.4, -3), sgp(1.6, 4.6, -3.4), [26, .05, .2, 46], [18, .02, .16, 44]); }, [[.55, 'pebble_drop', 1], [.1, 'kids_chatter', .6]]);
// 2 «…erst auf, wenn jedes Kind bereit ist,» piscina llena, Leon salta en bomba
shot(1.24, 'Z', null, L => { fbSet(); poolLife(L, 12, 4, { edge: 6 }); const k = clamp(L.lt / .9); put(leon, FBX + 0, lerp(16.1, -1.5, k * k), lerp(-9.5, -7, k), 0); pose(leon, L, { aLx: 2.2, aRx: 2.2, lLx: 1.4, lRx: 1.4, lLk: 1.6, lRk: 1.6, crouch: .3 }); laughF(leon, L.T);
  splash(fbp(0, -.4, -7), L, .85, 50, 1.2); orb(L.k, fbp(0, 5, -4), null, [34, .55, .14, 50], [30, .5, .1, 48]); }, [[.85, 'splash', 1], [.2, 'kids_laugh', .7]]);
// 3 «wieder in die Schule» la verja cerrada con cadena, dos niños con la cara pegada a los barrotes
shot(2.45, 'W', null, L => { sgSet(.18, .55); for (const [c, x, i] of [[KIDS[6], -2.6, 0], [KIDS[7], 2.6, 1]]) { put(c, SGX + x, 0, -6.6, PI); pose(c, L, { aLx: 2.0, aRx: 2.0, aLz: .3, aRz: -.3, aLe: .8, aRe: .8, headX: -.1 }); cara(c, L.T + i, { expr: 'sad', mouth: 'flat' }); }
  cam([SGX + lerp(.8, .2, L.k), 3.4, lerp(-17, -15.6, L.k)], [SGX, 3.0, -6.6], 44); }, [[.1, 'chain_rattle', 1]]);
// 4 «zu gehen.» niños sentados en el bordillo frente al colegio, aburridos (calor)
shot(3.42, 'S', null, L => { sgSet(.18, .55); for (let i = 0; i < 3; i++) { const c = KIDS[8 + i]; sit(c, SGX + 11.6 + i * 1.4, 1.4, 6.2, 0, L, { aLx: .9, aRx: .9, aLe: 1.6, aRe: 1.6, headX: .25 }); cara(c, L.T + i, { expr: 'tired', mouth: 'flat' }); sweat(KIDS[9], L.T, 2); }
  orb(L.k, sgp(13, 2.6, 6.2), null, [13, -.1, .08, 42], [11.5, .05, .06, 40]); }, [[.1, 'sigh_kid', .8]]);
// 5 «Am ersten September wirft» mano con la piedra sobre los tarros, cartel 1. SEPTEMBER
shot(4.41, 'F', null, L => { sgSet(.2, .6); const c = voter(KIDS[12], 'R', L, 1, .9, { expr: 'happy' }); lbl('1. SEPTEMBER', clamp(L.lt / .3), 'gold', .2);
  orb(L.k, sgp(1.6, 4.8, -3), null, [10, -.35, .2, 42], [8.6, -.25, .18, 40]); }, [[.9, 'pebble_drop', 1]]);
// 6 «jedes Kind einen Kieselstein» primer plano: la piedra cae dentro del tarro BEREIT (cámara lenta)
shot(5.62, 'C', null, L => { sgSet(.2, .62); const q = fallStone(0, sgp(2.6, 7.4, -4), sgp(2.6, 4.2, -4), L, .2, .8);
  cam([SGX + 2.6 + lerp(.6, .2, L.k), 5.3, 2.4], [SGX + 2.6, 4.6, -4], 34); lbl('KIESELSTEIN', clamp((L.lt - .1) / .3), 'tag', .17); }, [[.95, 'glass_rattle', .9]]);
// 7 «in ein Glas am Schultor.» la mesa con los dos tarros ante el portón
shot(6.9, 'R', null, L => { sgSet(.2, .62); queue(L, 6, 6, 13, { x: -4 }); orb(L.k, sgp(0, 4.2, -5), null, [20, .05, .26, 46], [16, -.05, .2, 44]); }, [[.2, 'birds', .5]]);
// 8 «Bereit oder nicht bereit?» barrido de un tarro al otro: NICHT BEREIT (izq) → BEREIT (der)
shot(8.07, 'Z', null, L => { sgSet(.2, .62); const x = L.k < .45 ? -2.6 : L.k < .55 ? lerp(-2.6, 2.6, (L.k - .45) / .1) : 2.6; cam([SGX + x, 4.4, 3.2 - L.k * .8], [SGX + x, 4.1, -4], 36); grade.uniforms.blurAmt.value = 0;
  lbl('?', clamp((L.lt - .2) / .3), 'q', .2); }, [[.2, 'click_set', .7]]);
// 9 «Liegt jeder Stein im Bereit-Glas,» el tarro BEREIT se llena hasta arriba
shot(9.22, 'C', null, L => { sgSet(0, lerp(.5, 1, easeInOut(L.k))); orb(L.k, sgp(2.6, 4.3, -4), null, [9, -.2, .12, 38], [7.6, -.12, .1, 38]); for (let k = 0; k < 4; k++) fallStone(k, sgp(2.6 + (k - 1.5) * .4, 8 + k, -4), sgp(2.6, 4.4, -4), L, .1 + k * .22, .4); }, [[.2, 'pebble_drop', .8], [.5, 'pebble_drop', .7], [.8, 'glass_rattle', .7]]);
// 10 «fängt die Schule an.» la verja se abre de golpe y los niños entran corriendo; confeti
shot(10.5, 'F', 'punch', L => { sgSet(0, 1); SG.gate.position.y = -20; SG.tb.visible = false; for (let i = 0; i < 8; i++) { const c = KIDS[(i * 3) % 34]; kid(c, SGX + (i % 4 - 1.5) * 2.4, -9 - (i >> 2) * 3 - L.lt * 6, L, i, 'run', { ry: PI, dir: 0, speed: 0 }); c.root.position.z -= L.lt * 7; }
  confetti(sgp(0, 6, -12), L.t0 + .1, L.T, 70); orb(L.k, sgp(0, 5, -12), null, [22, .1, .12, 48], [18, .15, .1, 46]); SG.gate.position.y = 0; SG.gate.visible = false; }, [[.05, 'cheer', 1], [.1, 'bell_big', .8]]);
// 11 «Aber jedes Jahr ist einer nicht bereit.» zoom lento al tarro NICHT BEREIT con UNA sola piedra
shot(11.81, 'B', 'slow', L => { sgSet(0, 1); SG.JL.set(1 / 120); cam([SGX - 2.6 + .2, lerp(4.8, 4.2, L.k), lerp(5.4, 2.6, easeIn(L.k))], [SGX - 2.6, 3.4, -4], 34); DOF = 0; });
// 12 «Deshalb ist hier seit fünf Jahren Sommer.» la pizarra: SOMMER JAHR 5; el sol aprieta; niños con helado
shot(13.54, 'I', null, L => { sgSet(.2, .9); SG.PZ.write('SOMMER', 'JAHR ' + (L.lt < .5 ? 4 : 5)); for (let i = 0; i < 3; i++) { const c = KIDS[20 + i]; kid(c, SGX - 12 + i * 2.6, -2 + i, L, i, 'idle', { ry: .4, expr: 'tired' }); inHandE(c, i); }
  orb(L.k, sgp(-9.5, 5.2, -6), null, [13, -.45, .08, 42], [11, -.38, .06, 40]); lbl('5 JAHRE', clamp((L.lt - .5) / .3), 'gold', .17); }, [[.5, 'chalk', 1], [.1, 'cricket', .4]]);
function inHandE(c, i) { const e = EIS[i % EIS.length]; attach(e, c.aR.hand, [0, -.6, .4], [0, 0, 0], .8); pose(c, { T: 0 }, {}); actuar(c, 0, [[0, { aRx: 1.3, aRe: 1.4, aLx: .1, headX: .1 }]], { T: 0 }); }
// 13 «Der Eismann hat inzwischen drei Häuser» Herr Kühne en su camión vende a una cola enorme; monedas
shot(15.37, 'W', null, L => { stSet({ c: stp(-20, 0, 26) }); show(EISWAGEN, STX - 24, 0, 22, PI / 2 - .2); put(kuehne, STX - 20.6, 2.2, 24.6, PI / 2 + 1.2); pose(kuehne, L, { aRx: 1.6 + Math.sin(L.T * 6) * .3, aRe: .4, aLx: .3 }); grin(kuehne, L.T);
  for (let i = 0; i < 7; i++) kid(KIDS[i + 2], STX - 16 + i * 1.2, 27 + i * 2.2, L, i, i % 2 ? 'talk' : 'idle', { ry: -PI / 2 - .9 });
  orb(L.k, stp(-21, 5.6, 24.4), null, [25, 1.15, .06, 46], [22, 1.05, .05, 44]); lbl('3 HÄUSER', clamp((L.lt - .4) / .3), 'gold', .17); }, [[.2, 'cash_reg', 1], [.6, 'coins', .7]]);
// 14 «und ein Boot.» las tres villas del heladero junto al lago
shot(16.4, 'Z', null, L => { seSet({ night: false, c: sep(0, 0, -160) }); orb(L.k, sep(0, 10, -150), null, [90, .0, .05, 40], [78, .1, .05, 38]); BIRDSON = 1; }, [[.2, 'wind_trees', .6]]);
// 15 «Das Boot heißt „Danke“.» el barco DANKE con Kühne saludando en cubierta
shot(17.5, 'S', null, L => { seSet({ night: false, c: sep(44, 0, -14) }); put(kuehne, SEX + 43, 2.6, -14, PI / 2); actuar(kuehne, L.lt, [[0, 'wave']], { T: L.T }); grin(kuehne, L.T);
  orb(L.k, sep(46, 3.4, -14), null, [22, 1.45, .06, 42], [19, 1.3, .06, 40]); }, [[.1, 'water_slosh', .8], [.3, 'horn', .5]]);
// 16 «Keiner unter zwölf kann lesen,» niño con el libro del revés en un banco de la plaza
shot(18.57, 'C', null, L => { stSet({ c: stp(-20, 0, 8) }); const c = KIDS[14]; sit(c, STX - 20, 1.4, 8, PI / 2, L, { aLx: 1.2, aRx: 1.2, aLz: -.2, aRz: -.2, aLe: 1.2, aRe: 1.2, headX: .3, headZ: Math.sin(L.T * 2) * .15 }); cara(c, L.T, { expr: 'confused', mouth: 'flat' });
  POST.push(() => { const h = handW(c, 'R').lerp(handW(c, 'L'), .5); show(BUCH, h.x + .2, h.y + .8, h.z, PI / 2, .8); BUCH.rotation.z = PI; });
  lbl('?', clamp((L.lt - .3) / .3), 'q', .2, .62); orb(L.k, stp(-20, 2.6, 8), null, [10, PI / 2 + .2, .1, 42], [8.6, PI / 2 + .3, .08, 40]); }, [[.2, 'pages', .7]]);
// 17 «deshalb sind die Stoppschilder jetzt Bilder.» STOP con dibujo de mano; un niño en patinete frena
shot(19.9, 'R', null, L => { stSet({ c: stp(22, 0, 30) }); const c = KIDS[16]; const v = Math.max(0, 1 - L.lt / .9); put(c, STX + 18 - (1 - v * v) * 0 + L.lt * 3 * v, 0, 34, PI / 2); c.root.position.x = STX + 13 + 5 * easeOut(clamp(L.lt / .9)); pose(c, L, { aLx: 1.2, aRx: 1.2, lean: -.1 + .2 * v });
  cara(c, L.T, { expr: v < .1 ? 'happy' : 'shock', mouth: 'o' }); orb(L.k, stp(19, 5.4, 32), null, [18, -.05, .05, 46], [15.5, .05, .05, 44]); }, [[.6, 'brake', 1]]);
// 18 «Die Kleinen werfen ihren Stein» una niña pequeña ante los tarros, mirando cuál tiene más piedras
shot(21.54, 'I', null, L => { sgSet(.1, .7); const c = KIDS[28]; put(c, SGX + .2, 0, -.9, PI); pose(c, L, { headY: Math.sin(L.T * 2.5) * .6, aRx: .6, aRe: 1.2, headX: -.25 }); cara(c, L.T, { expr: 'confused', mouth: 'o' });
  cam([SGX + .6, 4.8, lerp(-7.4, -7.2, L.k)], [SGX + .2, 3.4, -.9], 42); }, [[.2, 'hmm', .6]]);
// 19 «einfach dahin, wo schon die anderen liegen.» la echa en el tarro más lleno (copia)
shot(22.8, 'C', null, L => { sgSet(.1, .7); voter(KIDS[28], 'R', L, 2, .55, { expr: 'happy', dx: -.6 }); queue(L, 4, 2.6, 29, { mode: 'idle' });
  cam([SGX + 9, 4.6, lerp(-1.4, -1.0, L.k)], [SGX + 2.2, 3.6, -2.2], 40); lbl('NACHMACHEN', clamp((L.lt - .6) / .3), 'tag', .17); }, [[.55, 'pebble_drop', 1]]);
// 20 «Die Bäume halten seit fünf Jahren» un árbol enorme y cargado en la plaza, cámara sube por el tronco
shot(24.14, 'W', null, L => { stSet({ c: stp(-50, 0, 0) }); cam([STX - 50 + 7, lerp(3, 9, easeInOut(L.k)), 14], [STX - 50, lerp(6, 10, L.k), 0], 50); }, [[.1, 'leaves', .9]]);
// 21 «ihre Blätter fest.» primer plano de la copa: las hojas tiemblan pero no caen
shot(25.2, 'Z', null, L => { stSet({ c: stp(-50, 0, 0) }); cam([STX - 40, lerp(9, 10.5, L.k), 10], [STX - 50, 9.6, 0], 40); for (const l of LEAVES) l.rotation.z = Math.sin(L.T * 14) * .015; }, [[.1, 'wind_trees', .8]]);
// 22 «Sie sehen müde aus.» contrapicado del árbol, la copa se hunde despacio (cansada)
shot(26.36, 'S', null, L => { stSet({ c: stp(-50, 0, 0) }); for (const l of LEAVES) { l.scale.y = lerp(1, .9, L.k); l.position.y = lerp(9, 8.2, L.k); } cam([STX - 44, 1.5, 10], [STX - 50, 9.5, 0], 46); }, [[.2, 'yawn_low', .8]]);
// 23 «Im Kalender der Eltern» la cocina: un padre tacha el día en el calendario
shot(27.32, 'R', null, L => { use('KU'); inside(1, 45); const c = ELT[2]; put(c, KUX - 14.6, 0, -1.2, -PI / 2 - .3); pose(c, L, { aRx: 2.3, aRz: .2, aRe: .5, headX: -.15 }); cara(c, L.T, { expr: 'tired', mouth: 'flat' });
  orb(L.k, V(KUX - 15.5, 8, -2.4), null, [13, PI / 2 - .45, .05, 44], [11, PI / 2 - .35, .05, 42]); }, [[.3, 'pencil', .8]]);
// 24 «steht in jedem Kästchen dasselbe Wort: „Immer noch.“» el calendario: en cada casilla «Immer noch»
shot(28.6, 'C', null, L => { use('KU'); inside(1, 45); const z = -3 + lerp(-1.3, 1.3, L.k); cam([KUX - 10.6, 9.4, z], [KUX - 16.8, 9.4, z * .9 - .3], 36);
  lbl('IMMER NOCH', clamp((L.lt - 1.2) / .25), 'red', .2); }, [[1.25, 'stamp', 1]]);
// 25 «Die Kinder haben sogar eine Statue» niños alrededor de la estatua dejando palitos de helado
shot(30.36, 'F', null, L => { stSet(); for (let i = 0; i < 6; i++) { const a = -1.1 + i * .44, c = KIDS[3 + i]; kid(c, STX + Math.sin(a) * 6.4, Math.cos(a) * 6.4, L, i, i % 2 ? 'idle' : 'point', { ry: a + PI, expr: 'sad' }); }
  orb(L.k, stp(0, 5, 0), null, [24, .1, .12, 46], [21, .0, .1, 44]); }, [[.2, 'kids_chatter', .5]]);
// 26 «gebaut:» grúa por la estatua de piedra
shot(31.3, 'W', null, L => { stSet(); cam([STX + 3, lerp(2, 9, easeInOut(L.k)), 11], [STX, lerp(4, 7.5, L.k), 0], 42); }, [[.1, 'stone_scrape', .7]]);
// 27 «das unbekannte Kind.» zoom lento a la cabeza lisa sin cara
shot(32.3, 'Z', 'slow', L => { stSet(); cam([STX + .3, 8.6, lerp(9, 4.4, easeIn(L.k))], [STX, 7.8, 0], 36); DOF = 0; });
// 28 «Keiner weiß, wer es ist.» niños encogiéndose de hombros ante la estatua
shot(33.42, 'C', null, L => { stSet(); for (let i = 0; i < 3; i++) { const c = KIDS[10 + i]; put(c, STX - 3 + i * 3, 0, 6 + Math.abs(i - 1), (i - 1) * .2); actuar(c, 0, [[0, GEST.shrug ?? 'shrug']], { T: L.T }); cara(c, L.T + i, { expr: 'confused', mouth: 'flat' }); }
  orb(L.k, stp(0, 4.6, 5), null, [17, .0, .12, 44], [15, .1, .1, 42]); }, [[.2, 'hmm', .7]]);
// 29 «Deshalb hat sie kein Gesicht.» primer plano de la cara vacía con «?»
shot(34.46, 'I', null, L => { stSet(); cam([STX + .4, 7.9, lerp(4.4, 3.8, L.k)], [STX, 7.8, 0], 34); lbl('?', clamp((L.lt - .3) / .3), 'q', .2); DOF = 0; }, [[.3, 'ding_soft', .7]]);
// 30 «Und dann ist da Leon Kaiser.» Leon en el borde de la piscina, brazos en jarras, rodeado de niños
shot(35.55, 'F', null, L => { fbSet({ c: fbp(0, 0, 16) }); put(leon, FBX, 0, 15.6, 0); pose(leon, L, { aLz: .3, aRz: .3, aLe: 1.9, aRe: 1.9, aLx: -.1, aRx: -.1, headX: -.1 }); grin(leon, L.T);
  for (let i = 0; i < 5; i++) kid(KIDS[i + 15], FBX - 8 + i * 4, 19 + Math.abs(i - 2) * 1.5, L, i, ['clap', 'cheer', 'point', 'clap', 'wave'][i], { ry: faceToXZ(FBX - 8 + i * 4, 19, FBX, 15.6) });
  orb(L.k, fbp(0, 3.4, 15.6), null, [16, -.1, .08, 44], [13, 0, .06, 42]); lbl('LEON KAISER', clamp((L.lt - .2) / .3), 'gold', .2); }, [[.2, 'cheer', .7]]);
function faceToXZ(x, z, tx, tz) { return Math.atan2(tx - x, tz - z); }
// 31 «Er ist zwölf» primer plano de Leon, guiño, 12
shot(36.81, 'C', null, L => { fbSet({ c: fbp(0, 0, 16) }); put(leon, FBX, 0, 15.6, 0); pose(leon, L, { aRx: 1.2, aRe: 1.4, aRz: -.2, headZ: .1 }); cara(leon, L.T, { expr: 'smug', eyes: L.lt > .4 && L.lt < .7 ? 'wink' : undefined, mouth: 'smile' });
  face(leon, 7, L); lbl('12', clamp((L.lt - .2) / .3), 'num', .2, .68); }, [[.4, 'pop', .6]]);
// 32 «und steht seit fünf Jahren kurz vor der zweiten Klasse.» Leon con mochila ante la verja cerrada; cartel 2. KLASSE
shot(38.0, 'S', null, L => { sgSet(.2, .6); SG.tb.visible = false; put(leon, SGX + 1.5, 0, -6.4, PI); pose(leon, L, { aLx: .4, aRx: 2.0, aRe: .8, headX: -.2 }); cara(leon, L.T, { expr: 'sad', mouth: 'flat' });
  orb(L.k, sgp(1.5, 4.5, -7), null, [14, .5, .12, 44], [12, .4, .1, 42]); lbl('2. KLASSE', clamp((L.lt - .2) / .3), 'tag', .17); lbl('5 JAHRE', clamp((L.lt - .7) / .3), 'gold', .26); }, [[.3, 'chain_rattle', .7]]);
// 33 «Er ist der König des Sommers.» Leon sentado en la silla del socorrista como un trono, niños abanicándole
shot(39.73, 'R', null, L => { fbSet({ c: fbp(34, 0, 6) }); sit(leon, FBX + 34, 8.4, 6.2, -PI / 2, L, { aLz: .5, aRz: .5, aLx: .2, aRx: .2, aLe: .4, aRe: .4 }); grin(leon, L.T);
  for (let i = 0; i < 4; i++) kid(KIDS[i + 21], FBX + 28 - (i % 2) * 2.4, 2 + i * 2.6, L, i, i % 2 ? 'wave' : 'cheer', { ry: PI / 2 });
  orb(L.k, fbp(34, 8, 6), null, [24, -PI / 2 - .25, -.02, 46], [21, -PI / 2 - .1, .0, 44]); lbl('KÖNIG', clamp((L.lt - .3) / .3), 'gold', .16); }, [[.2, 'fanfare', .6]]);
// 34 «Er schafft einen Dreifachsalto vom Sprungturm,» Leon da tres vueltas en el aire
shot(40.85, 'Z', null, L => { fbSet({ c: fbp(0, 0, -10) }); const k = clamp(L.lt / 1.35); put(leon, FBX, 16.3 + Math.sin(k * PI) * 3 - k * k * 14, -9 + k * 3, 0); leon.root.rotation.x = -k * PI * 6; pose(leon, L, { aLx: 2.4, aRx: 2.4, lLx: 2, rLx: 2, lLk: 2, lRk: 2, lRx: 2, crouch: .3 }); laughF(leon, L.T);
  cam([FBX + 18, 11, 8], [FBX, lerp(16, 9, L.k), -8], 44); lbl('3×', clamp((L.lt - .3) / .3), 'num', .2, .7); }, [[.05, 'whoosh_up', .5], [.4, 'whirl', .5]]);
// 35 «und niemand hat ihn je» el chapuzón y los niños aplauden
shot(42.2, 'F', 'punch', L => { fbSet(); poolLife(L, 6, 9, { edge: 7 }); splash(fbp(0, -.4, -6), L, 0, 60, 1.4); swimmer(leon, FBX, -6, L, 0, { ry: 0, face: c => laughF(c, L.T) });
  orb(L.k, fbp(0, 3, -4), null, [26, .15, .1, 46], [22, .1, .08, 44]); }, [[0, 'splash', 1], [.2, 'cheer', .9]]);
// 36 «mit T-Shirt gesehen.» un niño le ofrece una camiseta; Leon dice que no con el dedo
shot(43.4, 'C', null, L => { fbSet({ c: fbp(-8, 0, 16) }); put(leon, FBX - 8, 0, 16, .6); pose(leon, L, { aRx: 1.7, aRe: .2, aRz: -.1, headY: Math.sin(L.T * 9) * .25 }); smug(leon, L.T);
  const c = KIDS[24]; put(c, FBX - 4.6, 0, 18, -2.2); pose(c, L, { aLx: 1.4, aRx: 1.4, aLe: .4, aRe: .4 }); cara(c, L.T, { expr: 'happy', mouth: 'smile' }); POST.push(() => { show(TUCH, ...handW(c).toArray(), 0, .5); TUCH.rotation.x = PI / 2; });
  orb(L.k, fbp(-6.4, 3.2, 17), null, [14, -.4, .06, 44], [12, -.3, .06, 42]); lbl('T-SHIRT? NEIN!', clamp((L.lt - .3) / .3), 'red', .17); }, [[.4, 'cloth', .7]]);
// 37 «Und dann bin da ich.» Emil entra en cuadro bajo su sombrero, con los manguitos, entre toallas
shot(44.76, 'W', null, L => { fbSet({ c: fbp(-12, 0, 24) }); walk(emil, L, FBX - 14, 22, .5, 2.2, 0, 'neutral'); emo(emil, L, 'happy', 'smile'); poolLife(L, 5, 25, { edge: 0 });
  orb(L.k, fbp(-13, 2.8, 23), null, [12, .2, .05, 44], [10, .3, .05, 42]); }, [[.1, 'steps', .6]]);
// 38 «Ich bin schlecht im Sommer.» Emil sudando bajo el sol, casi se derrite
shot(45.73, 'C', null, L => { fbSet({ c: fbp(-12, 0, 24) }); put(emil, FBX - 12, 0, 24, .2); pose(emil, L, { aLx: .3, aRx: 1.9, aRe: 1.5, headX: .2, lean: .06 }); emo(emil, L, 'tired', 'grimace'); sweat(emil, L.T, 3);
  face(emil, 7.4, L); }, [[.2, 'sigh_kid', .8]]);
// 39 «Ich bin Emil, zehn Jahre alt.» Emil saluda a cámara: EMIL, 10
shot(46.71, 'F', null, L => { fbSet({ c: fbp(-12, 0, 24) }); put(emil, FBX - 12, 0, 24, .2); actuar(emil, L.lt, [[0, 'wave']], { T: L.T }); emo(emil, L, 'happy', 'open_smile'); front(emil, 9, L);
  lbl('EMIL', clamp((L.lt - .15) / .3), 'gold', .17); lbl('10', clamp((L.lt - .7) / .3), 'num', .25); }, [[.2, 'pop', .6]]);
// 40 «Ich kriege Sonnenbrand im Schatten.» Emil bajo la sombrilla… y se pone rojo igual
shot(48.22, 'S', null, L => { fbSet({ c: fbp(0, 0, 30) }); sit(emil, FBX + .6, 1.1, 30.4, PI, L, { aLx: .5, aRx: .5, aLe: 1.4, aRe: 1.4 }); cara(emil, L.T, { expr: 'worried', mouth: 'grimace', blush: lerp(1, 3.5, L.k) });
  TINT = null; orb(L.k, fbp(.6, 2.4, 30.4), null, [11, PI + .1, .15, 42], [9.6, PI, .12, 40]); lbl('SONNENBRAND', clamp((L.lt - .5) / .3), 'red', .17); }, [[.3, 'sizzle', .8]]);
// 41 «Ich habe Angst vor Wespen,» una avispa le zumba delante; Emil se cubre
shot(49.54, 'C', null, L => { fbSet({ c: fbp(-12, 0, 24) }); put(emil, FBX - 12, 0, 24, .2); pose(emil, L, { aLx: 1.8, aRx: 1.8, aLz: -.4, aRz: -.4, aLe: 1.9, aRe: 1.9, crouch: .15, lean: -.15 }); fear(emil, L.T);
  POST.push(() => { const h = hp(emil); show(WESPE, h.x + Math.sin(L.T * 9) * 1.2, h.y + .6 + Math.sin(L.T * 13) * .4, h.z + 1.6, L.T * 3, 1.4); WESPE.wings.forEach((w, i) => w.rotation.x = Math.sin(L.T * 80 + i) * .8); }); face(emil, 7, L, { side: .6 }); }, [[0, 'buzz', 1]]);
// 42 «vor Sand» Emil pisa la arena caliente y salta
shot(50.4, 'I', null, L => { fbSet({ c: fbp(38, 0, 6) }); put(emil, FBX + 38, Math.abs(Math.sin(L.T * 10)) * .6, 9, -.3); pose(emil, L, { lLx: Math.max(0, Math.sin(L.T * 10)) * 1.4, lRx: Math.max(0, -Math.sin(L.T * 10)) * 1.4, lLk: 1, lRk: 1, aLz: .8, aRz: .8 }); fear(emil, L.T);
  dust(fbp(38, 0, 9), L.t0, L.T, 6, .5); orb(L.k, fbp(38, 2.6, 9), null, [10, -.1, .12, 42], [9, .05, .1, 40]); }, [[.1, 'sand_steps', .8], [.3, 'ow', .6]]);
// 43 «und vor dem Sprungturm.» contrapicado del trampolín gigante sobre el sombrero de Emil
shot(51.2, 'R', null, L => { fbSet({ c: fbp(0, 0, -18) }); put(emil, FBX + .4, 0, -14.6, PI); pose(emil, L, { headX: -.5 + Math.sin(L.T * 30) * .02 }); shiver(emil, L.T, 1);
  cam([FBX + lerp(1.5, .6, L.k), 1.6, -10.2], [FBX, 14, -20], 52); }, [[.1, 'tension_str', .7]]);
// 44 «Und ich trage meine Schwimmflügel auch an Land.» Emil cruza la plaza con los manguitos; la gente se gira
shot(52.08, 'W', null, L => { stSet({ c: stp(10, 0, 18) }); walk(emil, L, STX + 6, 16, .8, 2.4, 0, 'neutral'); emo(emil, L, 'happy', 'smile');
  for (let i = 0; i < 3; i++) { const c = ELT[i]; kid(c, STX + 1 + i * 4.5 - (i === 1 ? 6 : 0), 11 - i * 1.5, L, i, 'stare', { face: emil.root.position }); }
  orb(L.k, stp(8, 3, 17), null, [16, .7, .06, 46], [13, .6, .05, 44]); lbl('AN LAND', clamp((L.lt - .5) / .3), 'tag', .17); }, [[.1, 'steps', .7]]);
// 45 «Man weiß ja nie.» Emil se encoge de hombros a cámara
shot(53.85, 'C', null, L => { stSet({ c: stp(10, 0, 18) }); put(emil, STX + 9, 0, 18, .6); actuar(emil, 0, [[0, 'shrug']], { T: L.T }); emo(emil, L, 'smug', 'smile'); face(emil, 6.8, L); }, [[.2, 'boing', .5]]);
// 46 «Die Kinder nennen mich „Stubenhocker“.» niños señalándole y riendo; bocadillo STUBENHOCKER
shot(54.64, 'Z', null, L => { fbSet({ c: fbp(-12, 0, 24) }); put(emil, FBX - 12, 0, 24, PI * .9); pose(emil, L, { headX: .25, aLx: .2, aRx: .2 }); emo(emil, L, 'sad', 'flat');
  for (let i = 0; i < 4; i++) kid(KIDS[i + 26], FBX - 18 + i * 3.6, 29 + Math.abs(i - 1.5), L, i, i % 2 ? 'laugh' : 'point', { face: emil.root.position });
  orb(L.k, fbp(-13, 3, 21), null, [17, PI + .3, .1, 46], [15, PI + .2, .08, 44]); lbl('STUBENHOCKER!', clamp((L.lt - .4) / .3), 'red', .17); }, [[.2, 'kids_laugh', 1]]);
// 47 «Ich war fünf, als der Sommer anfing.» recuerdo (sepia): Emil pequeño, primero en la cola, con su manguito
shot(56.29, 'B', null, L => { sgSet(0, 0); emil.root.scale.setScalar(.6); put(emil, SGX - 1.6, 0, -.6, PI); emil.root.scale.setScalar(.6); pose(emil, L, { aLx: .3, aRx: .3 }); emo(emil, L, 'happy', 'smile'); queue(L, 4, 2.4, 5, { x: -1.6, mode: 'idle' });
  grade.uniforms.sepia.value = .6; orb(L.k, sgp(-1.4, 2.6, 1), null, [15, -1.25, .12, 42], [13, -1.15, .1, 40]); lbl('5', clamp((L.lt - .4) / .3), 'num', .2); }, [[.2, 'film_roll', .6]]);
// 48 «Deshalb war ich noch nie in einer Schule.» Emil mira el colegio a través de los barrotes
shot(57.84, 'C', null, L => { sgSet(.2, .6); SG.tb.visible = false; put(emil, SGX + 2.9, 0, -6.7, PI); pose(emil, L, { aLx: 2.0, aRx: 2.0, aLz: .25, aRz: -.25, aLe: .8, aRe: .8 }); emo(emil, L, 'sad', 'flat');
  cam([SGX + lerp(2.6, 3.0, L.k), 3.3, lerp(-12.5, -11.4, L.k)], [SGX + 2.9, 3.2, -6.7], 40); SG.tb.visible = true; }, [[.2, 'sad_tone', .6]]);
