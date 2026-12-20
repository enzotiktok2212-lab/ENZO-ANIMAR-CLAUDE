// ===== C: el torneo — ronda 1, ronda 2, la ronda de Falk, la final con el fuego (83,4 – 126,8 s) =====
const HERO = V(ARX, 1.2, 6), FALKP = V(ARX, 1.2, -9), DRAP = V(ARX, 1.2, -19);
// ataque del dragón hacia mí: dragón detrás de Falk, chorro de fuego desde la boca hacia el pecho
function finalSet(L, o = {}) { arSet({ c: V(ARX, 0, -4) }); put(ich, HERO.x, HERO.y, HERO.z, PI); put(falk, FALKP.x, FALKP.y, FALKP.z, 0); dra(DRAP.x, DRAP.y, DRAP.z, 0, L, { s: .55, jaw: o.jaw ?? .2, pitch: o.pitch ?? -.15, spread: 1, lunge: o.lunge ?? 0 }); }
function fireAt(L, t0, to, o = {}) { const t = L.lt - t0; if (t < 0) return; POST.push(() => { const m = DRA.userData.mouth(); FIRE.userData.stream(m, to.clone().sub(m).normalize(), t, { reach: m.distanceTo(to) * 1.05, spread: o.spread ?? .16, size: o.size ?? 1.2, n: o.n ?? 260, rise: 2 }); }); }
// 74 «Turniertag.» golpe de zoom: la arena dorada desde lo alto, gradas llenas, banderas
shot(83.42, 'Z', 'punch', L => { arSet(); stands(L, { mode: 'cheer', n: 20}); AR.cr.set(L.T, 'cheer'); put(ich, ARX, 1.2, 6, PI); put(riese, ARX, 1.2, -6, 0); cm([ARX + 30, 60, 70, ARX, 0, 0, 56], [ARX + 26, 54, 62, ARX, 0, 0, 54], L.k, easeOut); }, [[0, 'crowd_roar', .7], [.1, 'fanfare', .6]]);
// 75 «Die ganze Akademie auf der Tribüne.» las gradas de cerca: alumnos de pie gritando, banderines
shot(83.98, 'W', null, L => { arSet(); stands(L, { mode: k => k % 3 ? 'cheer' : 'chant', n: 40, rows: 5 }); cm([ARX - 8, 9, 12, ARX - 18, 14, 34, 50], [ARX - 6, 9, 13, ARX - 16, 14, 35, 48], L.k); }, [[.1, 'crowd_cheer', .7]]);
// 76 «3000 Schüler.» grúa por encima de las gradas: toda la arena llena. 3000
shot(85.41, 'R', null, L => { arSet(); stands(L, { mode: 'cheer', n: 30}); AR.cr.set(L.T, 'cheer'); cm([ARX, 14, 28, ARX, 16, -40, 58], [ARX, 30, 30, ARX, 12, -40, 58], L.k); pct('3000', (L.T - 85.41) / .25, H * .17); }, [[.1, 'crowd_roar', .6]]);
// 77 «Der Direktor schaute aus der VIP-Loge zu.» el director sentado en el trono del palco, sin moverse
shot(86.31, 'S', null, L => { arSet(); const p = AR.VIPP; FILL.intensity = 40; sit(dir, p.x, p.y + 1.4, p.z, 0, L, { aLx: .7, aRx: .7, aLe: 1.3, aRe: 1.3 }); cara(dir, L.T, { expr: 'neutral', mouth: 'flat' }); cm([p.x - 4, p.y + 3, p.z + 20, p.x, p.y + 4.5, p.z, 44], [p.x - 3, p.y + 3.4, p.z + 16, p.x, p.y + 4.5, p.z, 42], L.k); }, [[.1, 'low_drone', .5]]);
// 78 «Runde 1:» el marcador: RUNDE 1
shot(88.28, 'F', null, L => { arSet(); show(TAFEL, ARX + 16, 16, -24, -.6, 1.4); tafel(['TURNIER', 'RUNDE 1', ''], '#ffd23f'); const p = V(ARX + 16, 16, -24); cm([p.x - 14, p.y - 2, p.z + 28, p.x, p.y, p.z, 46], [p.x - 12, p.y - 1.6, p.z + 25, p.x, p.y, p.z, 44], L.k); }, [[.05, 'bell_ring', .8]]);
// 79 «der größte Junge der Schule.» el gigante entra en el ring: contrapicado, sombra enorme
shot(89.0, 'W', null, L => { arSet(); walk(riese, L, ARX, -10, 0, 1.6, 0, 'angry'); cara(riese, L.T, { expr: 'angry', mouth: 'flat' }); stands(L, { mode: 'cheer', n: 24}); const p = riese.root.position; cam([p.x + 3, 2.2, p.z + 10], [p.x, 7.6, p.z], 54); }, [[.1, 'heavy_steps', .9]]);
// 80 «2 Meter 10.» al lado de una regla de medir enorme: 2,10 m
shot(90.25, 'C', null, L => { arSet(); put(riese, ARX, 1.2, -6, 0); actuar(riese, 0, [[0, { aLx: .2, aRx: .2, aLz: .25, aRz: .25 }]], { T: L.T }); cara(riese, L.T, { expr: 'smug' }); put(ich, ARX + 4.6, 1.2, -5, -.4); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T);
  onBody(riese, 17, .15, .06, 44, L.k, 15.5, null, 3.4); pct('2,10 m', (L.T - 90.25) / .25, H * .14); }, [[.1, 'pop', .6]]);
// 81 «„Ich falte dich zusammen.“» hace crujir los nudillos encima de mí
shot(91.07, 'Z', null, L => { arSet(); put(riese, ARX, 1.2, -6, 0); actuar(riese, 0, [[0, { aLx: 1.4, aRx: 1.4, aLz: -.5, aRz: -.5, aLe: 1.6, aRe: 1.6, lean: .12, headX: .25 }]], { T: L.T }); talk(riese, L.T, L.t0, L.t1, 'angry'); onFace(riese, 5, -.4, .4, 44, L.k, 4.4); bubble(riese, 'ICH FALTE DICH!', (L.lt - .05) / .2, 1.8); }, [[.05, 'knuckle_crack', .9]]);
// 82 «1 %.» un toque con el dedo en su frente. 1 %
shot(92.03, 'C', 'punch', L => { arSet(); put(riese, ARX, 1.2, -5.2, 0); actuar(riese, 0, [[0, { aLx: .8, aRx: .8, headX: .25, lean: .12 }]], { T: L.T }); cara(riese, L.T, { expr: 'shock', mouth: 'o' }); put(ich, ARX, 1.2, -1, PI); actuar(ich, 0, [[0, { ...flickP(1), aRx: 2.2, aRe: .2 }]], { T: L.T }); sleepy(ich, L.T);
  sparks(hp(riese).add(V(0, .6, 1)), L, 0, 30, .5); cm([ARX + 8, 6, -1.5, ARX, 6.4, -3.4, 46], [ARX + 7.2, 6, -1.6, ARX, 6.4, -3.4, 44], L.k); pct('1 %', L.lt / .15, H * .14); }, [[0, 'flick', 1], [.05, 'impact', .8]]);
// 83 «Er landete draußen vor dem Ring.» el gigante vuela por encima del borde del ring dando vueltas
shot(92.86, 'W', null, L => { arSet(); const t = L.lt; put(riese, ARX + t * 18, 1.2 + 12 * t - 9 * t * t, -5 + t * 15, 0); riese.root.rotation.x = -t * 5; actuar(riese, 0, [[0, { aLx: 2.6, aRx: 2.6, aLz: .5, aRz: .5, lLx: .5, lRx: -.4 }]], { T: L.T }); cara(riese, L.T, { expr: 'shock', mouth: 'grimace' });
  stands(L, { mode: 'shock', n: 20}); const p = riese.root.position; cam([p.x - 8, 8, p.z + 22], [p.x - 2, p.y + 1, p.z], 54); }, [[0, 'whoosh', .8], [.3, 'scream_far', .5]]);
// 84 «Auf dem Würstchenstand.» se estrella en el puesto de salchichas: salchichas por el aire
shot(94.16, 'C', 'punch', L => { arSet({ c: V(ARX + 24, 0, 14) }); lie(riese, ARX + 24, 5.4, 15, -.4, L, { aLx: 2.4, aRx: 2.6, lLx: .4, lRx: -.3 }); cara(riese, L.T, { eyes: 'closed', mouth: 'o', noBlink: true }); confetti(V(ARX + 24, 4, 14), L.t0, L.T, 40, .5); dust(V(ARX + 24, 3, 14), L.t0, L.T, 8, .6);
  cm([ARX + 13, 15, 29, ARX + 24, 4.5, 14.5, 50], [ARX + 13.6, 14.5, 28, ARX + 24, 4.5, 14.5, 48], L.k); }, [[0, 'crash_wood', 1], [.2, 'sizzle', .5]]);
// 85 «Die Menge fing an zu jubeln.» las gradas en pie gritando
shot(95.2, 'I', null, L => { arSet(); stands(L, { mode: 'cheer', n: 40, rows: 5 }); cm([ARX + 6, 10, 14, ARX + 10, 15, 36, 52], [ARX + 5, 10, 13, ARX + 10, 15, 36, 50], L.k); }, [[0, 'crowd_cheer', .8]]);
// 86 «Runde 2:» el marcador: RUNDE 2
shot(96.44, 'F', null, L => { arSet(); show(TAFEL, ARX + 16, 16, -24, -.6, 1.4); tafel(['TURNIER', 'RUNDE 2', ''], '#4ac8ff'); const p = V(ARX + 16, 16, -24); cm([p.x - 13, p.y - 1.6, p.z + 26, p.x, p.y, p.z, 46], [p.x - 11, p.y - 1.3, p.z + 23, p.x, p.y, p.z, 44], L.k); }, [[.05, 'bell_ring', .8]]);
// 87 «ein Mädchen, das Eisspeere wirft.» la chica del hielo levanta una lanza de cristal; escarcha a su alrededor
shot(97.08, 'W', null, L => { arSet(); put(eis, ARX, 1.2, -6, 0); actuar(eis, 0, [[0, { aRx: 2.8, aRe: .3, aLx: .8, aLz: .4 }]], { T: L.T }); cara(eis, L.T, { expr: 'determined', mouth: 'smile' }); SPEER.visible = true; inHand(SPEER, eis, 'R', [0, .9, 0], 1, [PI / 2, 0, 0]);
  sparks(V(ARX, 3, -6), L, 0, 30, .6); onBody(eis, 14, .2, .1, 44, L.k, 12.5); }, [[.05, 'ice_form', .9], [.4, 'wind_cold', .5]]);
// 88 «Ich habe ihren Speer gefangen» la lanza vuela hacia mí; la cojo con una mano sin mirar
shot(98.52, 'C', null, L => { arSet(); put(ich, ARX, 1.2, 6, PI); const k = clamp(L.lt / .55); actuar(ich, L.lt, [[0, lazyP], [.45, { aRx: 2.0, aRz: .2, aRe: .5, aLx: -.1 }]], { T: L.T }); sleepy(ich, L.T); const h = handW(ich, 'R');
  SPEER.visible = true; if (k < 1) { SPEER.position.set(ARX, 5, lerp(-5, h.z, k)); SPEER.rotation.set(0, 0, 0); } else { SPEER.position.copy(h); SPEER.rotation.set(0, 0, 0); } cm([ARX + 7, 5.5, -3, ARX, 5, 5, 46], [ARX + 6.4, 5.5, -2.4, ARX, 5, 5, 44], L.k); }, [[.0, 'whoosh_ice', .9], [.5, 'catch', 1]]);
// 89 «und über die Mauer geworfen.» la tiro por encima de las gradas: se pierde en el cielo
shot(99.54, 'W', null, L => { arSet(); put(ich, ARX, 1.2, 6, PI); actuar(ich, L.lt, [[0, { aRx: 2.6, aRe: 1.2 }], [.2, { aRx: 2.8, aRe: .1, lean: .1 }]], { T: L.T }); sleepy(ich, L.T); const t = Math.max(0, L.lt - .2);
  SPEER.visible = true; SPEER.position.set(ARX, 7 + t * 40, 4 + t * 70); SPEER.rotation.set(-.6, 0, 0); stands(L, { mode: 'shock', n: 30}); cm([ARX + 4, 3, -10, ARX, 18, 30, 56], [ARX + 4, 3, -11, ARX, 22, 34, 56], L.k); }, [[.2, 'throw', .9], [.5, 'whoosh_far', .6]]);
// 90 «Der Jubel verstummte.» silencio: filas de alumnos quietos con la boca abierta
shot(100.74, 'S', null, L => { arSet(); stands(L, { mode: 'shock', n: 40, rows: 5 }); AR.cr.set(L.T, 'shock'); cm([ARX + 8, 9, -10, ARX + 18, 14, -34, 48], [ARX + 8, 9, -11, ARX + 18, 14, -34, 46], L.k); }, [[0, 'record_scratch', .7], [.3, 'silence_wind', .5]]);
// 91 «Denn jetzt sah es nicht mehr nach Glück aus.» zoom lento a Falk, que me mira serio desde la entrada
shot(101.7, 'Z', 'slow', L => { arSet({ c: V(ARX - 18, 0, -18) }); put(falk, ARX - 18, 1.2, -18, .8); actuar(falk, 0, [[0, { aLx: 1.2, aRx: 1.2, aLz: -.5, aRz: -.5, aLe: 1.8, aRe: 1.8 }]], { T: L.T }); cara(falk, L.T, { expr: 'sus', mouth: 'flat' }); onFace(falk, 5, .1, .3, 42, L.k, 3.6); }, [[.1, 'tension', .6]]);
// 92 «Dann Falks Runde.» Falk entra al ring con los brazos en alto, el público enloquece. FALK
shot(103.29, 'F', 'punch', L => { arSet(); walk(falk, L, ARX, -12, 0, 2, 0, 'smug'); actuar(falk, 0, [[0, { aLx: 2.8, aRx: 2.8, aLz: .4, aRz: .4 }]], { T: L.T }); grin(falk, L.T); stands(L, { mode: 'cheer', n: 24}); confetti(V(ARX, 6, -10), L.t0, L.T, 50, .8);
  cm([ARX + 3, 3, 4, ARX, 6, -10, 50], [ARX + 2.5, 3, 2.5, ARX, 6, -10, 48], L.k); badge('tag', 'FALK', W / 2, H * .17, L.lt / .2); }, [[0, 'crowd_roar', .7], [.1, 'bass_drop', .6]]);
// 93 «Sein Feuerdrache fraß» el dragón se lanza hacia delante con la boca abierta
shot(104.17, 'W', null, L => { arSet({ c: V(ARX, 0, -6) }); const k = clamp(L.lt / 1.1); dra(ARX - 2, 1.2, -16 + k * 6, .1, L, { s: .55, jaw: .9, pitch: -.1, lunge: k, spread: 1 }); put(falk, ARX - 10, 1.2, -12, .6); actuar(falk, 0, [[0, { aRx: 1.6, aRz: -.5, aRe: .1 }]], { T: L.T }); grin(falk, L.T);
  cm([ARX + 22, 8, 12, ARX, 9, -6, 54], [ARX + 20, 8, 10, ARX, 9, -4, 52], L.k); }, [[.05, 'dragon_roar', .9], [.4, 'heavy_steps', .6]]);
// 94 «den Schild seines Gegners» el rival agachado detrás de su escudo azul de hexágonos
shot(105.31, 'C', null, L => { arSet({ c: V(ARX, 0, 6) }); const c = SCH[50]; put(c, ARX, 1.2, 6, PI); actuar(c, 0, [[0, { aLx: 1.6, aRx: 1.6, aLz: .4, aRz: .4, aLe: .8, aRe: .8, crouch: .3, headX: .2 }]], { T: L.T }); cara(c, L.T, { expr: 'shock', mouth: 'grimace' }); SCHILD.userData.set(V(ARX, 1.2, 5), L.T, 0); sweat(c, L.T);
  cm([ARX + 6, 5, -4, ARX, 4, 6, 48], [ARX + 5.4, 5, -3.4, ARX, 4, 6, 46], L.k); }, [[.05, 'shield_hum', .8]]);
// 95 «mit einem Biss.» ¡ÑAM! las fauces se cierran sobre el escudo: se hace pedazos
shot(106.11, 'C', 'punch', L => { arSet({ c: V(ARX, 0, 0) }); const b = clamp(L.lt / .3); dra(ARX, 1.2, -12, 0, L, { s: .55, jaw: b < .5 ? .9 : .05, pitch: -.4, lunge: 1, spread: 1 }); const hw = DRA.userData.headW(); SCHILD.userData.set(V(ARX, 1.2, 5), L.T, .5 + L.lt * 1.2);
  const c = SCH[50]; put(c, ARX + L.lt * 6, 1.2, 6 + L.lt * 10, PI); c.root.rotation.x = -L.lt * 2; actuar(c, 0, [[0, { aLx: 2.6, aRx: 2.6, aLz: .5, aRz: .5 }]], { T: L.T }); cara(c, L.T, { expr: 'shock', mouth: 'o' }); cam([ARX + 24, (hw.y + 4) / 2 + 3, 12], [ARX, (hw.y + 4) / 2, (hw.z + 5) / 2], 58); }, [[0, 'chomp', 1], [.1, 'glass_shatter', .8]]);
// 96 «Die Menge rastete aus.» las gradas explotan de alegría, confeti verde y dorado
shot(106.67, 'R', null, L => { arSet(); stands(L, { mode: 'cheer', n: 40, rows: 5 }); AR.cr.set(L.T, 'cheer'); confetti(V(ARX + 6, 14, 20), L.t0, L.T, 90, 1.2); cm([ARX - 4, 9, 6, ARX + 6, 15, 36, 54], [ARX - 3, 9, 5, ARX + 6, 15, 36, 52], L.k); }, [[0, 'crowd_roar', .9], [.2, 'confetti', .6]]);
// 97 «Oben in der VIP-Loge klatschte sein Vater nicht.» el director con los brazos cruzados; abajo todos aplauden
shot(108.03, 'S', 'slow', L => { arSet(); const p = AR.VIPP; FILL.intensity = 40; put(dir, p.x, p.y - .6, p.z + 2, 0); actuar(dir, 0, [[0, { aLx: 1.2, aRx: 1.2, aLz: -.5, aRz: -.5, aLe: 1.8, aRe: 1.8 }]], { T: L.T }); cara(dir, L.T, { expr: 'neutral', mouth: 'flat' }); stands(L, { mode: 'cheer', n: 20, rows: 3 });
  cm([p.x + 6, p.y + 2, p.z + 24, p.x, p.y + 4, p.z, 46], [p.x + 3, p.y + 3, p.z + 15, p.x, p.y + 4.4, p.z, 42], L.k, easeIn); }, [[.1, 'clapping_crowd', .5]]);
// 98 «Falk zeigte auf mich.» Falk se gira y me señala con el brazo estirado
shot(110.35, 'W', null, L => { arSet(); put(falk, ARX, 1.2, -8, 0); actuar(falk, L.lt, [[0, { aRx: .3 }], [.25, { aRx: 1.65, aRz: -.05, aRe: .05, lean: .05 }]], { T: L.T }); cara(falk, L.T, { expr: 'smug' }); dra(ARX - 2, 1.2, -18, .1, L, { s: .55, jaw: .2, pitch: -.1 });
  cm([ARX + 2, 6, 10, ARX, 6, -8, 46], [ARX + 1.6, 6, 8.5, ARX, 6, -8, 44], L.k); }, [[.25, 'whoosh_soft', .5]]);
// 99 «„Du bist der Nächste, Glückspilz.“» Falk de cerca; la cabeza del dragón gruñe detrás
shot(111.25, 'C', null, L => { arSet(); put(falk, ARX, 1.2, -8, 0); actuar(falk, 0, [[0, { aRx: 1.65, aRe: .05 }]], { T: L.T }); talk(falk, L.T, L.t0, L.t1, 'smug'); dra(ARX - 2, 1.2, -18, .1, L, { s: .55, jaw: .4, pitch: -.3 });
  onFace(falk, 5.4, .4, .9, 44, L.k, 4.8); bubble(falk, 'DU BIST DER NÄCHSTE!', (L.lt - .1) / .2, 1.8); }, [[.05, 'dragon_growl', .7]]);
// 100 «Das Finale.» el marcador en rojo: FINALE; el sol más bajo
shot(112.83, 'F', 'punch', L => { arSet(); setSky([.16, .2, .5], [.9, .5, .36], [1, .6, .3]); show(TAFEL, ARX + 16, 16, -24, -.6, 1.4); tafel(['', 'FINALE', ''], '#ff4a3a'); badge('tag', 'FALK vs GLÜCKSPILZ', W / 2, H * .62, (L.lt - .1) / .2); const p = V(ARX + 16, 16, -24);
  cm([p.x - 13, p.y - 1.4, p.z + 25, p.x, p.y, p.z, 46], [p.x - 11, p.y - 1.2, p.z + 22, p.x, p.y, p.z, 44], L.k); }, [[0, 'gong', .9]]);
// 101 «Falk traf mich mit dem Drachen.» el dragón escupe un chorro de fuego hacia mí
shot(113.48, 'W', null, L => { finalSet(L, { jaw: .9, pitch: -.25 }); actuar(falk, 0, [[0, { aRx: 1.7, aLx: 1.7, aRe: .1, aLe: .1, lean: .1 }]], { T: L.T }); talk(falk, L.T, 0, 0, 'angry', { mouth: 'shout' }); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T);
  fireAt(L, .15, HERO.clone().add(V(0, 4, 0))); const hw = DRA.userData.headW(); cam([ARX + 30, hw.y * .55, -2 + L.k], [ARX, hw.y * .5, -4], 62); }, [[.1, 'dragon_roar', .9], [.2, 'fire_breath', 1]]);
// 102 «Volle Kraft.» el fuego me envuelve entero
shot(114.63, 'C', 'punch', L => { finalSet(L, { jaw: 1, pitch: -.25, lunge: .4 }); fireAt(L, -.5, HERO.clone().add(V(0, 3, 0)), { spread: .26, size: 1.3, n: 320 }); cm([ARX - 26, 6, 18, ARX, 7, 2, 54], [ARX - 25, 6, 17, ARX, 7, 2, 52], L.k); }, [[0, 'fire_roar', 1]]);
// 103 «Überall Rauch.» el humo llena la arena
shot(115.2, 'W', null, L => { arSet(); SMOKE.userData.set(V(ARX, 1.2, 6), .8, L.T, { r: 9, h: 9, s: 1, a: .9 }); stands(L, { mode: 'shock', n: 20 }); cm([ARX + 18, 13, -16, ARX, 7, 4, 56], [ARX + 17, 13, -17, ARX, 7, 4, 54], L.k); }, [[0, 'smoke_hiss', .8]]);
// 104 «Die Zuschauer in der ersten Reihe hielten sich die Augen zu.» la primera fila tapándose los ojos
shot(116.16, 'S', null, L => { arSet(); stands(L, { mode: 'cover', n: 40, rows: 3 }); SMOKE.userData.set(V(ARX, 1.2, 10), .9, L.T, { r: 12, h: 8, s: 1, a: .5 }); cm([ARX + 4, 8.5, 18, ARX + 10, 11.5, 38, 48], [ARX + 4, 8.5, 19, ARX + 10, 11.5, 38, 46], L.k); }, [[.1, 'crowd_gasp', .7]]);
// 105 «Als sich der Rauch verzog,» el humo se abre poco a poco: una silueta quieta en el centro
shot(118.14, 'B', 'slow', L => { arSet(); put(ich, HERO.x, HERO.y, HERO.z, PI); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T); SMOKE.userData.set(V(ARX, 1.2, 6), 1, L.T, { r: 9, h: 6, s: .8, a: .7, clear: .45 + L.k * .5 }); cm([ARX + 4, 6, -16, ARX, 5, 6, 46], [ARX + 3.5, 6, -12, ARX, 5, 6, 44], L.k, easeIn); }, [[.1, 'wind_soft', .6]]);
// 106 «hatte ich mich nicht bewegt.» yo exactamente en el mismo sitio, manos en los bolsillos; el ring negro y humeante alrededor
shot(119.25, 'C', 'punch', L => { arSet(); put(ich, HERO.x, HERO.y, HERO.z, PI); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T); SMOKE.userData.set(V(ARX, 1.2, 6), .6, L.T, { r: 10, h: 3, s: .5, a: .35 }); onBody(ich, 14, 0, .2, 44, L.k, 12.5); }, [[0, 'impact', .7], [.2, 'crowd_gasp', .6]]);
// 107 «Ich gähnte.» un bostezo enorme
shot(120.31, 'Z', null, L => { arSet(); put(ich, HERO.x, HERO.y, HERO.z, PI); const y = Math.sin(clamp(L.lt / .65) * PI); actuar(ich, 0, [[0, { aRx: .4 + y * 1.8, aRe: .4 + y * 1.4, aLx: -.15, aLz: .12, aLe: .5, headX: -y * .2 }]], { T: L.T }); cara(ich, L.T, { eyes: y > .3 ? 'closed' : 'half', mouth: y > .3 ? 'o' : 'flat', noBlink: true });
  onFace(ich, 4, .1, .4, 42, L.k, 3.6); }, [[.05, 'yawn', 1]]);
// 108 «Auf der Tribüne ließ jemand seine Brezel fallen.» a un alumno de la primera fila se le cae la Brezel de la mano
shot(120.99, 'S', null, L => { arSet(); stands(L, { mode: 'shock', n: 30, rows: 3 }); POST.push(() => { const c = SCH.find(c => c.root.visible); if (!c) return; const h = handW(c, 'R'), k = clamp((L.lt - .85) / .9); BREZEL.visible = true; BREZEL.position.set(h.x, h.y - k * k * 7, h.z); BREZEL.rotation.set(k * 6, 0, k * 3); BREZEL.scale.setScalar(1.5);
    camera.position.set(h.x - 2.6, h.y + 1.2, h.z - 4.6); camera.lookAt(h.x, h.y + .6, h.z); camera.fov = 44; }); cam([ARX, 12, 20], [ARX, 12, 38], 44); }, [[.5, 'drop_soft', .7]]);
// 109 «Falk traf mich wieder.» otro chorro de fuego, desde otro ángulo
shot(123.09, 'F', null, L => { finalSet(L, { jaw: .9, pitch: -.25 }); actuar(falk, 0, [[0, { aRx: 1.7, aLx: 1.7, aRe: .1, aLe: .1 }]], { T: L.T }); cara(falk, L.T, { expr: 'angry', mouth: 'shout' }); actuar(ich, 0, [[0, lazyP]], { T: L.T }); fireAt(L, 0, HERO.clone().add(V(0, 4, 0)), { spread: .2 });
  cm([ARX - 22, 6, 14, ARX, 6, -2, 56], [ARX - 21, 6, 13, ARX, 6, -2, 54], L.k); }, [[0, 'fire_breath', 1]]);
// 110 «Und wieder.» y otro, desde detrás de mí
shot(123.89, 'C', 'punch', L => { finalSet(L, { jaw: 1, pitch: -.25 }); actuar(falk, 0, [[0, { aRx: 2.4, aLx: 2.4, aRe: .3, aLe: .3 }]], { T: L.T }); cara(falk, L.T, { expr: 'angry', mouth: 'shout' }); actuar(ich, 0, [[0, lazyP]], { T: L.T }); fireAt(L, -.3, HERO.clone().add(V(0, 4, 0)), { spread: .22, size: 1.2 });
  cm([ARX + 26, 5, 14, ARX, 8, -2, 56], [ARX + 25, 5, 13, ARX, 8, -2, 54], L.k); }, [[0, 'fire_breath', 1]]);
// 111 «Nichts.» el humo se va; yo intacto, quitándome una pelusa del hombro
shot(124.7, 'S', null, L => { arSet(); put(ich, HERO.x, HERO.y, HERO.z, PI); actuar(ich, 0, [[0, { aRx: 1.6, aRz: -1.2, aRe: 2.2, aLx: -.15, aLz: .12, aLe: .5, headY: .4 }]], { T: L.T }); sleepy(ich, L.T); onBody(ich, 12, -.3, .15, 44, L.k, 11); }, [[.1, 'brush_off', .7]]);
// 112 «Nur meine Jacke war ein bisschen warm.» primer plano de la manga humeando un poco; la sacudo
shot(125.2, 'C', null, L => { arSet(); put(ich, HERO.x, HERO.y, HERO.z, PI); actuar(ich, 0, [[0, { aLx: 1.2, aLe: 1.4, aRx: 1.4, aRz: -.6, aRe: 1.4 + Math.sin(L.T * 18) * .3 }]], { T: L.T }); cara(ich, L.T, { expr: 'tired', mouth: 'flat' });
  SMOKE.userData.set(hp(ich).add(V(0, -3, 0)), .2, L.T, { r: 1, h: 3, s: .1, a: .5 }); onFace(ich, 5, -.8, .6, 44, L.k, 4.6); }, [[.1, 'pat_cloth', .7], [.4, 'sizzle', .4]]);
