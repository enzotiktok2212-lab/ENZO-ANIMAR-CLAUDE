// ---------- C: el pozo brilla, las grietas, el pueblo me culpa (59 – 108 s) ----------
// 46 «Doch gestern um sieben Uhr früh»: amanecer en la plaza: el reloj marca las 7; el panadero sube la persiana; 07:00
shot(59.00, 'F', null, L => { stadtS(L, { t: 'dawn' }); GW.RH.drawClock(7, 0); const b = SH_baecker(); const c = pose(EX[11], b.x - 6, 0, b.z + 3, -PI / 2 - .3, L, { aRx: 2.6 - L.k * .6, aLx: 2.6 - L.k * .6, aRe: .3, aLe: .3, headX: -.2 }, 'tired', { eyes: 'half', mouth: 'yawn' });
  const cp = GW.RH.clockPos; cm([30, 10, 40, cp.x, cp.y - 6, cp.z, 48], [26, 10, 34, cp.x, cp.y - 5, cp.z, 46], L.k); pop2('big', '07:00', W / 2, H * .16, L, .1, .85); }, [[0, 'rooster', .5], [.3, 'bells7', .6], [.6, 'yawn_big', .4]]);
// 47 «fing genau dieser Brunnen»: la gente pasa junto al pozo… y del agua sale un resplandor rojo
shot(60.52, 'Z', null, L => { stadtS(L, { t: 'dawn' }); brunnenGlow(clamp(L.k * 1.5), L); crowdAt(L, 0, 0, 7, 9, 15, 31, { mode: 'walk' }); cm([10, 9, 22, 0, 2.6, 0, 46], [8, 8, 18, 0, 2.6, 0, 44], L.k); }, [[0, 'hum_low', .5], [.6, 'power_on', .5]]);
// 48 «an zu glühen.»: dentro del pozo, el agua hierve en rojo; la gente se gira asustada (zoom lento)
shot(61.54, 'R', 'slow', L => { stadtS(L, { t: 'dawn' }); brunnenGlow(1, L); crowdAt(L, 0, 0, 7, 9, 13, 33, { mode: 'shock', face: V(0, 2, 0) }); cm([0, 13, 9, 0, 0, 0, 52], [0, 10.5, 6.5, 0, 0, 0, 50], L.k); }, [[.1, 'steam', .5], [.4, 'gasp', .5]]);
// 49 «Rote Risse krochen»: a ras de suelo: las grietas salen del pie del pozo y avanzan hacia cámara
shot(62.99, 'C', null, L => { stadtS(L, { t: 'dawn' }); brunnenGlow(1, L); crecer(L, 0, 0, 4, 16); cm([7, 1.8, 26, 0, 1, 6, 44], [6, 1.6, 24, 0, .8, 8, 42], L.k); }, [[0, 'glass_crack', .7], [.4, 'rubble', .4]]);
// 50 «aus ihm heraus,»: plano alto: las grietas rojas se abren en estrella desde el pozo
shot(63.99, 'F', null, L => { stadtS(L, { t: 'dawn' }); brunnenGlow(1, L); crecer(L, 0, 0, 14, 28); crowdAt(L, 0, 0, 8, 16, 22, 35, { mode: 'shock', face: V(0, 2, 0) }); cm([0, 48, 14, 0, 0, 0, 50], [0, 44, 12, 0, 0, 0, 48], L.k); }, [[0, 'glass_crack', .6], [.5, 'crowd_run', .4]]);
// 51 «über das Pflaster»: las grietas corren bajo los pies de la gente, que salta
shot(64.87, 'W', null, L => { stadtS(L, { t: 'dawn' }); brunnenGlow(1, L); crecer(L, 0, 0, 26, 40); for (let i = 0; i < 4; i++) { const c = put(EX[12 + i], -9 + i * 6, Math.abs(Math.sin(L.T * 7 + i)) * 1.6, 32 + (i % 2) * 3, PI + (i - 1.5) * .2); actuar(c, 0, [[0, { aLx: 2.4, aRx: 2.4, aLz: .5, aRz: .5, lLk: .8, lRk: .8, lLx: .5, lRx: .5 }]], { T: L.T }); cara(c, L.T, { expr: 'shock', mouth: 'o' }); }
  cm([0, 3, 50, 0, 2, 30, 46], [0, 2.8, 47, 0, 2, 30, 44], L.k); }, [[0, 'run_cobble', .5], [.4, 'scream_girl', .4]]);
// 52 «und die Hauswände hinauf.»: la grieta trepa por la fachada de una casa (la cámara sube con ella)
shot(65.67, 'S', null, L => { stadtS(L, { t: 'dawn' }); brunnenGlow(1, L); grietas(72, 10, 6 + L.k * 30); cm([40, 4, 14, 75, 6, 10, 46], [40, 18, 14, 75, 22, 10, 46], L.k); }, [[0, 'glass_crack', .6], [.4, 'wood_creak', .5]]);
// 53 «Und jedes Haus, das sie berührten,»: la grieta llega a una casa pastel… y la tiñe de rojo (desde la calle)
shot(67.16, 'G', null, L => { stadtS(L, { t: 'dawn' }); grietas(0, 80 + L.k * 30, 12 + L.k * 22, clamp(L.k * 1.5)); cm([8, 5, 128, -17, 8, 98, 48], [7, 5, 124, -17, 8, 98, 46], L.k); }, [[0, 'house_pop', .5], [.5, 'glass_crack', .5]]);
// 54 «färbte sich rot.»: dron: fila de casas que se vuelven rojas una tras otra hacia el horizonte
shot(68.86, 'F', null, L => { stadtS(L, { t: 'dawn' }); grietas(0, 0, 60 + L.k * 120); cm([40, 60, 210, 0, 0, 80, 50], [36, 58, 200, 0, 0, 70, 48], L.k); pop2('red', 'ROT', W / 2, H * .17, L, .3, 1); }, [[0, 'house_pop', .5], [.4, 'house_pop', .4], [.8, 'house_pop', .4]]);
// 55 «Um eins»: el reloj del Rathaus marca la una
shot(69.78, 'I', null, L => { stadtS(L, { t: 'day' }); grietas(0, 0, 200); GW.RH.drawClock(1, 0); const cp = GW.RH.clockPos; cm([cp.x - 3, cp.y - 3, cp.z + 14, cp.x, cp.y, cp.z, 36], [cp.x - 2.4, cp.y - 2.6, cp.z + 11, cp.x, cp.y, cp.z, 34], L.k); pop2('big', '13:00', W / 2, H * .16, L, .1, .85); }, [[.05, 'bell_far', .6]]);
// 56 «war schon die halbe Stadt rot,»: vista aérea de día: medio pueblo rojo (la plaza y la mitad de la Hauptstraße), el resto pastel; HALBE STADT
shot(70.48, 'W', 'slow', L => { stadtS(L, { t: 'day' }); grietas(0, 0, 215); cm([-120, 150, 300, 0, 0, 160, 54], [-108, 140, 284, 0, 0, 160, 52], L.k); pop2('red', 'HALBE STADT', W / 2, H * .16, L, .3, .8); }, [[0, 'wind', .5]]);
// 57 «und die Leute rannten»: las puertas se abren y la gente sale corriendo a la calle roja
shot(71.48, 'S', null, L => { stadtS(L, { t: 'day' }); grietas(0, 0, 215); for (let i = 0; i < 7; i++) run(EX[14 + i], L, (i % 2 ? 6 : -6) + Math.sin(i) * 2, 110 + i * 6, PI - (i % 2 ? .3 : -.3), 7, i, { expr: 'shock' }); cm([0, 5, 86, 0, 3, 120, 48], [0, 5, 90, 0, 3, 124, 46], L.k); }, [[0, 'crowd_run', .7], [.2, 'door_open', .5]]);
// 58 «schreiend auf die Straße.»: primer plano: una señora grita con las manos en la cara
shot(72.44, 'C', 'punch', L => { stadtS(L, { t: 'day' }); grietas(0, 0, 215); const c = run(EX[21], L, -2, 104, PI, 3, 1, { pose: { aLx: 2.4, aRx: 2.4, aLe: 2.4, aRe: 2.4 }, expr: 'shock', mouth: 'shout' }); run(EX[22], L, 5, 110, PI - .2, 5, 2); onFace(c, 5, .5, .6, 40, L.k, 4.2); }, [[0, 'scream_girl', .7], [.3, 'crowd_run', .5]]);
// 59 «Denn wird die ganze Stadt rot,»: imagen: todo Grauwald rojo de noche desde lo alto del Kirchturm
shot(73.75, 'R', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.8); cm([60, 92, -96, 0, 0, 160, 54], [56, 88, -90, 0, 0, 170, 52], L.k); pop2('red', 'GANZE STADT', W / 2, H * .16, L, .2, .8); }, [[0, 'braam_short', .6], [.2, 'hum_low', .5]]);
// 60 «dann sieht das Monster»: el Wächter levanta la cabeza en la calle roja: sus ojos se encienden
shot(75.39, 'F', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.8); wach(L, 0, 200, PI, { headX: lerp(.5, -.15, easeOut(L.k)), eyes: 1 + L.k, aL: [.3, .4, .5], aR: [.3, .4, .5] }); const h = wHead(); cm([h.x - 3, h.y - 8, h.z - 14, h.x, h.y - 1, h.z, 44], [h.x - 2.4, h.y - 7, h.z - 12, h.x, h.y - 1, h.z, 42], L.k); }, [[.1, 'growl', .6], [.5, 'creepy_ting', .5]]);
// 61 «jeden von uns.»: el Wächter se cierne sobre un grupo de vecinos que miran hacia arriba, aterrados (zoom lento)
shot(76.02, 'Z', 'slow', L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.8); wach(L, 0, 184, 0, { lean: .45, headX: .7, aL: [1.2, .5, .6, .8], aR: [1.2, .5, .6, .8] }); crowdAt(L, 0, 196, 9, 3, 8, 41, { mode: 'shock', face: V(0, 16, 184), gap: .6 });
  cm([0, 3, 218, 0, 9, 190, 52], [0, 3, 212, 0, 9, 190, 50], L.k); pop2('big', 'JEDEN', W / 2, H * .16, L, .3, .85); }, [[.1, 'heartbeat', .6]]);
// 62 «Der Bürgermeister rechnete nach:»: el alcalde en la escalinata del Rathaus con una calculadora, sudando; la gente debajo
shot(77.28, 'W', null, L => { stadtS(L, { t: 'day' }); grietas(0, 0, 215); const c = pose(meister, 0, 2, -81, 0, L, { aLx: 1.2, aLe: 1.6, aRx: 1.1, aRe: 1.5 + Math.sin(L.T * 14) * .15, headX: .35 }, 'worried', { mouth: 'flat' }); sweat(c, L.T); attach(PHONE, c.aL.hand, [0, -.6, .3], [-.8, 0, 0], .75);
  crowdAt(L, 0, -81, 8, 7, 12, 43, { mode: 'look', expr: 'worried', face: V(0, 4, -81), gap: 1.6 }); onBody(c, 12, .15, .1, 42, L.k, 10, .1, 3.6); pop3('tag', 'BÜRGERMEISTER', hp(c).add(V(0, 2.6, 0)), L, .2, .7); }, [[.1, 'button', .5], [.4, 'button', .5], [.7, 'button', .5]]);
// 63 «Um Mitternacht würden»: la pantalla de la calculadora: «00:00» y una cuenta atrás
shot(78.82, 'I', null, L => { stadtS(L, { t: 'day' }); grietas(0, 0, 215); const c = pose(meister, 0, 2, -81, 0, L, { aLx: 1.4, aLe: 1.8, headX: .4 }, 'shock', { mouth: 'o' }); attach(PHONE, c.aL.hand, [0, -.6, .3], [-.8, 0, 0], .75); PHONE.userData.scr.material.emissiveIntensity = 1.4;
  const p = wpos(PHONE); cm([p.x + .4, p.y + 2.2, p.z + 3.2, p.x, p.y, p.z, 40], [p.x + .3, p.y + 1.8, p.z + 2.6, p.x, p.y, p.z, 38], L.k); pop2('big', 'BIS 00:00', W / 2, H * .2, L, .1, .9); }, [[.1, 'tick_down', .6]]);
// 64 «die Risse das letzte Haus erreichen.»: dron: las grietas avanzan por la Hauptstraße hacia la última casa del Stadtrand
shot(79.68, 'S', null, L => { stadtS(L); grietas(0, 0, 300 + L.k * 60, 1, 2.6); cm([30, 50, 300, 0, 0, 460, 50], [26, 46, 330, 0, 0, 464, 48], L.k); pop3('tag', 'LETZTES HAUS', V(-17.5, 26, 455), L, .3, .8); }, [[0, 'glass_crack', .5], [.5, 'tick', .5]]);
// 65 «Dann drehten sich alle Köpfe»: la multitud en la plaza gira la cabeza a la vez hacia cámara (hacia mí)
shot(81.26, 'C', null, L => { stadtS(L, { t: 'day' }); grietas(0, 0, 215); const k = easeOut(clamp(L.k * 2)); crowdBox(L, -12, 12, 8, 22, 12, 45, { mode: 'look', expr: k > .5 ? 'angry' : 'neutral', ry: i => lerp(PI, 0, k) + (i % 2 ? .1 : -.1) });
  cm([0, 5.4, 40, 0, 3.8, 14, 46], [0, 5.2, 37, 0, 3.8, 14, 44], L.k); }, [[.1, 'whoosh_soft', .5], [.3, 'freeze', .4]]);
// 66 «zu mir.»: yo en el centro, la capucha puesta, los mechones rojos asoman; todos me miran (zoom lento)
shot(82.49, 'Z', 'slow', L => { stadtS(L, { t: 'day' }); grietas(0, 0, 215); const c = pose(ich, 0, 0, 30, PI, L, { aLx: .3, aRx: .3, aLe: .6, aRe: .6, headX: .05 }, 'worried', { mouth: 'frown' }); hoodOn(true); onFace(c, 5.4, .3, 0, 40, L.k, 3.6); }, [[.1, 'heartbeat', .6]]);
// 67 «Einer brüllte:»: un vecino con chaqueta amarilla da un paso al frente y me señala
shot(83.52, 'W', null, L => { stadtS(L, { t: 'day' }); grietas(0, 0, 215); const c = pose(EX[4], -2, 0, 20, PI * .05, L, [[0, { aRx: .3 }], [.2, { aRx: 1.6, aRz: .1, aRe: .1, lean: .15, lLx: .4 }]], 'angry', { mouth: 'shout' }); crowdBox(L, -10, 10, 12, 18, 8, 47, { mode: 'look', expr: 'angry', ry: () => 0, from: 3 });
  onFace(c, 7, .6, -1, 42, L.k, 6); }, [[.2, 'shout_m', .6]]);
// 68 «Das ist seine Schuld!»: golpe: el dedo y la cara gritando, saliva
shot(84.37, 'C', 'punch', L => { stadtS(L, { t: 'day' }); grietas(0, 0, 215); const c = pose(EX[4], -2, 0, 21, PI * .05, L, { aRx: 1.65, aRz: .05, aRe: 0, lean: .2, headX: -.1 }, 'angry', { mouth: Math.sin(L.T * 18) > 0 ? 'shout' : 'teeth' }); onFace(c, 3.6, .3, .3, 38, L.k, 3); pop2('red', 'SEINE SCHULD!', W / 2, H * .16, L, .15, .85); }, [[0, 'shout_m', .7]]);
// 69 «Er ist der Einzige,»: corro: todos me señalan; yo en el centro encogido
shot(85.60, 'R', null, L => { stadtS(L, { t: 'day' }); grietas(0, 0, 215); const c = pose(ich, 0, 0, 30, 0, L, { aLx: .7, aRx: .7, aLe: 1.7, aRe: 1.7, crouch: .2, headX: .25 }, 'sad', { mouth: 'frown' }); hoodOn(true);
  crowdAt(L, 0, 30, 12, 6, 9, 49, { mode: 'point', expr: 'angry', face: V(0, 3, 30), full: true }); cm([0, 22 - L.k * 2, 40, 0, 2, 30, 48], [6, 20, 38, 0, 2, 30, 46], L.k); }, [[.1, 'crowd_run', .3], [.3, 'shout_m', .4]]);
// 70 «zu dem es jemals gekommen ist!»: recuerdo: el Wächter, cada noche, se paraba delante de MI ventana (no de otras)
shot(86.56, 'G', null, L => { stadtS(L); recuerdo(.6); wach(L, -8.5, MYZ + 2.4, -PI / 2, { lean: .35, headX: .5 }); lp(0, -19, 7, MYZ + 2.4, 26, 0xffc880, 16); cm([8, 10, MYZ + 30, -12, 7, MYZ, 50], [7, 9.4, MYZ + 26, -12, 7, MYZ, 48], L.k); pop2('tag', 'NUR BEI MIR', W / 2, H * .16, L, .3, .8); }, [[0, 'glitch', .5], [.3, 'creepy_ting', .4]]);
// 71 «Also schleppten sie mich»: dos hombres me arrastran de los brazos por la plaza; mis pies se arrastran
shot(88.24, 'W', null, L => { stadtS(L, { t: 'day' }); grietas(0, 0, 215); const x = -20 - L.lt * 5; const c = put(ich, x, .2, 16, -PI / 2); c.root.rotation.z = .2; actuar(c, 0, [[0, { aLx: .4, aLz: 1.3, aRx: .4, aRz: 1.3, lLx: -.5, lRx: -.3, lean: -.3, headX: .2 }]], { T: L.T }); cara(c, L.T, { expr: 'shock', mouth: 'shout' }); hoodOn(false); hair(.2);
  walk(EX[23], L, -20, 18.6, -PI / 2, 5, 0, { pose: { aRx: .6, aRz: -.4 }, expr: 'angry' }); walk(EX[24], L, -20, 13.4, -PI / 2, 5, 1, { pose: { aLx: .6, aLz: -.4 }, expr: 'angry' });
  cm([x - 18, 5, 26, x - 2, 3.4, 16, 48], [x - 16, 5, 24, x - 3, 3.4, 16, 46], L.k, x_ => x_); }, [[0, 'tug', .5], [.3, 'run_cobble', .4], [.6, 'shout_m', .3]]);
// 72 «zum Friseur.»: la fachada del Salon Schnittgut: me meten dentro; la campanilla de la puerta
shot(89.16, 'F', null, L => { stadtS(L, { t: 'day' }); grietas(0, 0, 215); const f = GW.SHOPS.friseur.position; const x = f.x + 8 - L.k * 4; const c = put(ich, x, .2, f.z + 3, -PI / 2); actuar(c, 0, [[0, { aLx: .4, aLz: 1.2, aRx: .4, aRz: 1.2, lean: -.2 }]], { T: L.T }); cara(c, L.T, { expr: 'shock', mouth: 'o' }); hair(.2);
  cm([f.x + 26, 7, f.z + 10, f.x, 6, f.z, 46], [f.x + 24, 7, f.z + 8, f.x, 6, f.z, 44], L.k); pop2('tag', 'FRISEUR', W / 2, H * .16, L, .2, .8); }, [[.3, 'door_bell', .6]]);
// 73 «Der nahm seine teuerste Farbe,»: el peluquero saca el bote negro de lujo de la estantería; la lista de precios
shot(90.08, 'S', null, L => { salonS(L); const c = pose(friseur, FX - 6, 0, -8, PI * .9, L, [[0, { aRx: 2.4, aRe: .4 }], [.5, { aRx: 1.1, aRe: 1.3, headY: .3 }]], 'smug', { mouth: 'smirk' }); attach(BRUSH, c.aR.hand, [0, -.6, .3], [-1.2, 0, 0], 1.3);
  sit(ich, FX, 3.4, -3, PI, L, { aLx: .3, aRx: .3 }); cara(ich, L.T, { expr: 'worried', mouth: 'frown' }); cm([FX - 4, 7.5, 5, FX - 6, 5.5, -8, 46], [FX - 4.2, 7.3, 4, FX - 6, 5.5, -8, 44], L.k); pop2('gold', 'DIE TEUERSTE', W / 2, H * .16, L, .3, .7); }, [[.1, 'glass_rattle', .5], [.5, 'pour', .5]]);
// 74 «120 Euro»: la lista de precios: «Schwarz 120 €»; caja registradora + lluvia de billetes
shot(91.83, 'I', 'punch', L => { salonS(L); cm([FX - 1, 8.6, -3, FX - 15.7, 8.4, -3, 34], [FX - 2.4, 8.6, -3, FX - 15.7, 8.4, -3, 32], L.k); pop2('gold', '120 €', W / 2, H * .22, L, .05, 1.2); geld(L, .1); }, [[0, 'cash_reg', .8], [.1, 'money_rain', .6]]);
// 75 «für Schwarz.»: me pinta el pelo de negro con la brocha: el rojo desaparece
shot(93.09, 'R', null, L => { salonS(L); const c = sit(ich, FX, 3.4, -3, PI, L, { aLx: .3, aRx: .3 }); cara(c, L.T, { expr: 'worried', mouth: 'frown' }); ich.paintHair(0x101014, easeInOut(clamp(L.k * 1.3)));
  const f = pose(friseur, FX + 1.6, 0, -.6, PI + .6, L, { aRx: 2.2 + Math.sin(L.T * 12) * .2, aRe: 1.2, aRz: -.3, aLx: .8, aLe: 1.2 }, 'smug', { mouth: 'smile' }); attach(BRUSH, f.aR.hand, [0, -.6, .3], [-1.2, 0, 0], 1.2);
  cm([FX + 1.5, 8.6, -10, FX, 6.6, -3.2, 40], [FX + 1.2, 8.4, -9.2, FX, 6.6, -3.2, 38], L.k); }, [[.1, 'brush', .6], [.6, 'brush', .5]]);
// 76 «Aber nach zwei Minuten»: un reloj de arena / temporizador «2:00»; los dos nos miramos en el espejo
shot(94.05, 'B', null, L => { salonS(L); const c = sit(ich, FX, 3.4, -3, PI, L, { aLx: .3, aRx: .3 }); cara(c, L.T, { expr: 'smile', mouth: 'smile' }); ich.paintHair(0x101014, 1); pose(friseur, FX + 2.4, 0, -1, PI + .3, L, { aRx: .9, aRe: 1.6, aLx: .9, aLe: 1.6 }, 'smug', { mouth: 'smile' });
  cm([FX - 2.5, 7.6, -9.6, FX + .5, 6.2, -2, 44], [FX - 2.2, 7.4, -9.2, FX + .5, 6.2, -2, 42], L.k); pop2('big', '2 MINUTEN', W / 2, H * .16, L, .1, .8); }, [[.1, 'clock_tick', .6]]);
// 77 «lief sie mir einfach übers Gesicht.»: el tinte negro chorrea por mi cara; el rojo vuelve a brillar; el peluquero suelta la brocha
shot(94.92, 'C', 'punch', L => { salonS(L); const c = sit(ich, FX, 3.4, -3, PI, L, { aLx: .4, aRx: .4, headX: -.1 }); cara(c, L.T, { expr: 'shock', mouth: 'o' }); ich.paintHair(0x101014, 1 - easeOut(clamp(L.k * 1.4))); hair(L.k * .4);
  DRIP.visible = true; const h = hp(c); DRIP.userData.D.forEach((d, i) => { const t = (L.T * 1.1 + i * .09) % 1; d.position.set(h.x + Math.sin(i * 2.3) * .55, h.y + 1.4 - t * 2.4, h.z - .64 - Math.cos(i) * .05); d.scale.set(.35, .6, .35); });
  pose(friseur, FX + 2.4, 0, -1, PI + .3, L, { aRx: .8, aLx: .8, aLe: 1.9, aRe: 1.9, lean: -.1 }, 'shock', { mouth: 'o' }); onFace(c, 3.6, .2, .4, 40, L.k, 3); }, [[0, 'drip', .6], [.3, 'drip', .5], [.6, 'gasp', .5]]);
// 78 «Deshalb sperrten sie mich»: me empujan dentro del despacho del Rathaus; la puerta se cierra de golpe
shot(96.66, 'S', null, L => { amtS(L, { h: .5, fill: 20 }); const o = 1 - easeIn(clamp(L.k * 1.6)); AM.DOOR.rotation.y = o * 1.4; const c = put(ich, AX + 6 - L.k * 3, 0, 2, -PI / 2 - .4); actuar(c, 0, [[0, { lean: .35, aLx: 1.2, aRx: 1.2, lLx: .5, lRx: -.3 }]], { T: L.T }); cara(c, L.T, { expr: 'shock', mouth: 'o' }); hair(.2);
  cm([AX - 10, 9, 14, AX + 5, 4, 1, 48], [AX - 9, 8.6, 12.6, AX + 5, 4, 1, 46], L.k); }, [[.6, 'slam', .7], [.8, 'keys', .5]]);
// 79 «bis Mitternacht ins Rathaus.»: fuera: el Rathaus con el reloj en las 11 de la noche, la plaza roja vacía
shot(97.60, 'Z', null, L => { stadtS(L); grietas(0, 0, 330, 1, 2.6); GW.RH.drawClock(23, 5 + L.k * 3); cm([-24, 8, 30, 0, 14, -86, 50], [-20, 8, 24, 0, 15, -86, 48], L.k); pop2('big', 'BIS 00:00', W / 2, H * .16, L, .3, .8); }, [[.1, 'wind', .5], [.5, 'owl', .4]]);
// 80 «Dort hörte ich in der Nacht»: solo en el despacho, sentado contra la pared; levanto la cabeza
shot(99.09, 'F', null, L => { amtS(L); const c = sit(ich, AX - 8, .9, -5, PI / 4, L, { aLx: 1.2, aRx: 1.2, aLe: 1.8, aRe: 1.8, headX: lerp(.4, -.1, easeOut(L.k)) }); cara(c, L.T, { expr: 'worried', mouth: 'flat' }); onFace(c, 5.6, .6, -1, 42, L.k, 4.6); }, [[.2, 'clock_tick', .4], [.7, 'creak', .5]]);
// 81 «etwas unter dem Boden.»: los tablones del suelo crujen; anillos de sonido salen del suelo
shot(100.24, 'R', null, L => { amtS(L); const c = sit(ich, AX - 8, .9, -5, PI / 4, L, { aLx: .6, aRx: .6, headX: .45, headY: .3 }); cara(c, L.T, { expr: 'shock', mouth: 'o' }); rings(V(AX, .4, 0), L.T, 3, .9); cm([AX + 4, 5, 9, AX - 2, 1, -2, 46], [AX + 3, 4.6, 8, AX - 2, 1, -2, 44], L.k); }, [[0, 'wood_creak', .6], [.5, 'growl', .4]]);
// 82 «Die roten Risse hatten das Rathaus erreicht,»: las grietas rojas entran por debajo de la puerta y trepan por las paredes
shot(101.48, 'W', null, L => { amtS(L); crecer(L, AX + 12, 6, 8, 26); cm([AX - 4, 6, 12, AX + 8, 2, 2, 48], [AX - 3, 5.6, 10, AX + 8, 2, 2, 46], L.k); }, [[0, 'glass_crack', .7], [.5, 'rubble', .4]]);
// 83 «erreicht,»: dron dentro: el suelo del despacho entero cubierto de venas rojas que laten
shot(102.44, 'G', null, L => { amtS(L, { lamp: 14 }); grietas(AX + 10, 6, 24 + L.k * 10, .55, 2.4); const c = sit(ich, AX - 8, .9, -5, PI / 4, L, { aLx: 1.2, aRx: 1.2, aLe: 1.8, aRe: 1.8 }); cara(c, L.T, { expr: 'shock', mouth: 'o' }); cm([AX + 2, 15, 6, AX - 6, 0, -4, 54], [AX + 1.6, 14.4, 5, AX - 6, 0, -4, 52], L.k); }, [[0, 'hum_low', .5]]);
// 84 «und in ihnen bewegte sich etwas.»: a ras de suelo: dentro de las grietas, una sombra se desliza (la luz se mueve)
shot(103.42, 'Z', 'slow', L => { amtS(L, { lamp: 10 }); grietas(AX + 10, 6, 40, .55, 1.8 + 1.4 * Math.max(0, Math.sin(L.T * 3))); lp(2, AX - 4 + L.k * 8, -.5, 0, 60, 0xff2010, 8); cm([AX - 5, .8, 5, AX + 2, 0, -1, 40], [AX - 4, .7, 4, AX + 2, 0, -1, 38], L.k); }, [[.1, 'crawl', .6], [.6, 'growl', .4]]);
// 85 «Ich legte mein Ohr auf die Dielen.»: me tumbo de lado en el suelo y pego la oreja
shot(105.57, 'S', null, L => { amtS(L, { lamp: 12 }); grietas(AX + 10, 6, 40, .55, 2); const k = easeInOut(clamp(L.k * 1.5)); const c = put(ich, AX - 1, lerp(0, .75, k), -1, 0); c.root.rotation.z = lerp(0, PI / 2, k); c.blob.visible = false; actuar(c, 0, [[0, { aLx: .4 * k, aRx: 1.2 * k, aLe: .6, aRe: 1.4 * k, headZ: -.2 * k }]], { T: L.T, weight: false }); cara(c, L.T, { expr: 'worried', mouth: 'flat' });
  cm([AX - 1.5, 4.6, 9, AX - 3, 1.2, -1, 42], [AX - 2, 4.2, 8, AX - 3.2, 1, -1, 40], L.k); }, [[.1, 'cloth', .5], [.5, 'wood_creak', .4]]);
// 86 «Und es atmete.»: el suelo sube y baja con la respiración; las grietas laten; mis ojos se abren mucho (zoom lento + golpe)
shot(107.27, 'C', 'slow', L => { amtS(L, { lamp: 10 }); const br = .5 + .5 * Math.sin(L.T * 3.2); grietas(AX + 10, 6, 40, .55, 1.4 + br * 2.6); AM.g.children[0].position.y = -.2 + br * .25; POST.push(() => AM.g.children[0].position.y = -.2);
  const c = put(ich, AX - 1, .75 + br * .25, -1, 0); c.root.rotation.z = PI / 2; c.blob.visible = false; actuar(c, 0, [[0, { aLx: .4, aRx: 1.2, aLe: .6, aRe: 1.4, headZ: -.2 }]], { T: L.T, weight: false }); cara(c, L.T, { expr: 'shock', eyes: 'wide', mouth: 'o' });
  const h = hp(c); cm([h.x + 1, h.y + 2.4, h.z + 7.4, h.x, h.y + .2, h.z, 38], [h.x + .8, h.y + 2, h.z + 6.2, h.x, h.y + .2, h.z, 36], L.k); pop2('red', 'ES ATMETE', W / 2, H * .16, L, .3, .8); }, [[0, 'breath', .8], [.5, 'breath', .7]]);
