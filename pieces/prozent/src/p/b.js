// ===== B: la Mensa, la hermana y el cartel, la apuesta, las cuotas, la noche del celo (45,7 – 83,4 s) =====
// 42 «Jeden Tag in der Mensa» la Mensa llena: lámparas de anillo, yo cruzando con mi bandeja entre las mesas
shot(45.7, 'S', null, L => { meSet({ c: V(MEX, 0, 0) }); walk(ich, L, MEX - 6, -1, 1.57, 2.2, 0, 'tired'); actuar(ich, 0, [[0, { aLx: 1.3, aRx: 1.3, aLe: 1.4, aRe: 1.4 }]], { T: L.T }); inHand(TRAY, ich, 'R', [-.9, .2, .7], 1, [0, PI / 2, 0]);
  crowdAt(L, MEX - 18, -10, 10, 3, 5, 3, { mode: 'sitb', seat: 2.6, full: true }); crowdAt(L, MEX + 18, -10, 8, 3, 5, 5, { mode: 'sitb', seat: 2.6, full: true, from: 10 }); const hx = ich.root.position.x; cam([hx - 3, 7.5, 9.5], [hx + .5, 4.2, -1], 48); }, [[.1, 'cafeteria', .6], [.5, 'footsteps', .5]]);
// 43 «schlägt er mir das Tablett» Falk le da un manotazo a la bandeja: la comida sale volando
shot(46.58, 'C', 'punch', L => { meSet({ c: V(MEX, 0, 0) }); put(ich, MEX, 0, 0, 1.57); actuar(ich, 0, [[0, { aLx: 1.3, aRx: 1.3, aLe: 1.2, aRe: 1.2 }]], { T: L.T }); cara(ich, L.T, { expr: 'tired' }); put(falk, MEX + 4.2, 0, .6, -1.5);
  actuar(falk, L.lt, [[0, { aRx: 1.2, aRz: -.6, aRe: 1.2 }], [.12, { aRx: 1.4, aRz: .5, aRe: .2, lean: .1 }]], { T: L.T }); grin(falk, L.T); const k = clamp(L.lt / .8); show(TRAY, MEX + 1.8 + k * 2, 4.6 + k * 4 - k * k * 6, .2, 0); TRAY.rotation.set(k * 4, PI / 2, k * 2); TRAY.userData.spill(k);
  cm([MEX + 2, 6, 14, MEX + 2, 5, .3, 44], [MEX + 2, 6, 12.5, MEX + 2, 5, .3, 42], L.k); }, [[0, 'slap', 1], [.2, 'tray_clatter', .9]]);
// 44 «aus der Hand.» la bandeja cae al suelo, patatas y la manzana rodando
shot(47.4, 'F', null, L => { meSet({ c: V(MEX, 0, 0) }); show(TRAY, MEX + 2.2, .15, -.4, .4); TRAY.userData.spill(.6 + L.k * .4); put(ich, MEX - 1, 0, -1, 1.57); actuar(ich, 0, [[0, { aLx: .6, aRx: .6, aLe: 1.2, aRe: 1.2 }]], { T: L.T }); cara(ich, L.T, { expr: 'tired' });
  cm([MEX + 1.2, 3.4, 5.6, MEX + 2.2, .6, -.4, 46], [MEX + 1.3, 3.2, 5.0, MEX + 2.2, .6, -.4, 44], L.k); }, [[.05, 'plate_break', .8], [.4, 'apple_roll', .5]]);
// 45 «„Heb's auf, Glückspilz.“» Falk de cerca, sonrisa torcida, señala al suelo
shot(48.04, 'Z', null, L => { meSet({ c: V(MEX, 0, 0) }); put(falk, MEX + 4.2, 0, .6, -1.5); actuar(falk, 0, [[0, { aRx: 1.4, aRz: .2, aRe: .2, headX: .15, lean: .05 }]], { T: L.T }); talk(falk, L.T, L.t0, L.t1, 'smug');
  for (let i = 0; i < 2; i++) { const c = SCH[26 + i]; put(c, MEX + 7, 0, -2 + i * 4.4, -1.6); actuar(c, 0, [[0, { aLx: .7, aRx: .7, aLe: 1.6, aRe: 1.6 }]], { T: L.T }); laughF(c, L.T + i); } onFace(falk, 4.4, .1, .4, 42, L.k, 4); bubble(falk, "HEB'S AUF!", (L.lt - .1) / .2, 1.8); }, [[.1, 'snicker', .7]]);
// 46 «Und ich hebe es auf.» yo me agacho y recojo las patatas, tranquilo
shot(49.42, 'W', null, L => { meSet({ c: V(MEX, 0, 0) }); show(TRAY, MEX + 1.8, .15, 1.2, .4); TRAY.userData.spill(L.k * .5); put(ich, MEX, 0, 0, 1.57); actuar(ich, 0, [[0, { crouch: .45, lean: .45, aRx: 1.2, aRe: .4, aLx: .8, headX: .3 }]], { T: L.T }); cara(ich, L.T, { expr: 'tired' });
  onBody(ich, 13, .7, .2, 42, L.k, 11.5, .8, 2.2); }, [[.2, 'pickup', .7]]);
// 47 «Jeden Tag.» la misma escena otro día (luz de mañana fría): bandeja volando otra vez
shot(50.43, 'R', null, L => { meSet({ c: V(MEX + 22, 0, -1), h: .7 }); FILL.color.setRGB(.8, .88, 1); put(ich, MEX + 24, 0, -1, -PI / 2); actuar(ich, 0, [[0, { aLx: .5, aRx: .5, aLe: 1.2, aRe: 1.2 }]], { T: L.T }); cara(ich, L.T, { expr: 'tired' }); const k = clamp(L.lt / .5);
  show(TRAY2, MEX + 22 - k * 1.5, 4.6 + k * 3 - k * k * 6.6, -1, 0); TRAY2.rotation.set(k * 5, PI / 2, k * 2); TRAY2.userData.spill(k); put(falk, MEX + 20, 0, -2, 1.2); actuar(falk, 0, [[0, { aRx: 1.4, aRz: .5, aRe: .2 }]], { T: L.T }); grin(falk, L.T);
  cm([MEX + 21, 9.5, 13, MEX + 22, 4.4, -1, 48], [MEX + 21.5, 9.5, 12, MEX + 22, 4.4, -1, 46], L.k); badge('tag', 'JEDEN TAG', W / 2, H * .17, (L.lt - .05) / .2); }, [[.05, 'slap', .8], [.25, 'tray_clatter', .7]]);
// 48 «Denn sein Vater hat noch nie» el director en su palco con los brazos cruzados, mirada fría
shot(51.13, 'S', null, L => { arSet(); const p = AR.VIPP; FILL.intensity = 40; put(dir, p.x, p.y - .6, p.z + 2, 0); actuar(dir, 0, [[0, { aLx: 1.2, aRx: 1.2, aLz: -.5, aRz: -.5, aLe: 1.8, aRe: 1.8 }]], { T: L.T }); cara(dir, L.T, { expr: 'neutral', mouth: 'flat' });
  onBody(dir, 13, 0, .08, 42, L.k, 11.5); }, [[.1, 'low_drone', .5]]);
// 49 «für ihn geklatscht.» Falk en la arena con el trofeo mira arriba buscando un aplauso; el palco quieto al fondo
shot(52.13, 'W', null, L => { arSet(); put(falk, ARX, 1.2, -8, PI); actuar(falk, 0, [[0, { aRx: 1.4, aRe: .6, headX: -.35 }]], { T: L.T }); cara(falk, L.T, { expr: 'sad', mouth: 'flat' }); inHand(POKAL, falk, 'R', [0, .3, .2], 1);
  cm([ARX + 1.5, 6.5, 4, ARX, 14, -46, 50], [ARX + 1.5, 6.5, 3, ARX, 15, -46, 48], L.k); }, [[.1, 'crowd_far', .4]]);
// 50 «Also lässt er es an mir aus.» en el pasillo de arcadas Falk me tira la mochila al suelo de una patada
shot(52.86, 'C', null, L => { hoSet({ c: V(HOX, 0, 20) }); put(falk, HOX - 1.8, 0, 20, 1.2); const k = clamp((L.lt - .2) / .5); actuar(falk, L.lt, [[0, { lRx: 0 }], [.2, { lRx: -1.4, lRk: .2, aLx: .6, aRx: -.4, lean: -.1 }]], { T: L.T }); grin(falk, L.T);
  show(BAG, HOX - .2 + k * 5, .9 + k * 3 - k * k * 3, 21, k * 4); BAG.rotation.set(0, k * 2, k * 4); put(ich, HOX + 2.4, 0, 18.6, -1.5); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T); cm([HOX + .3, 5.5, 41, HOX + .3, 3.6, 20, 46], [HOX + .6, 5.5, 39, HOX + .3, 3.6, 20, 44], L.k); }, [[.25, 'kick', .8], [.6, 'bag_drop', .6]]);
// 51 «Meine kleine Schwester hat mir ein Plakat» el cuarto de mi hermana: tumbada en el suelo pintando el cartel con rotuladores
shot(53.85, 'I', null, L => { ziSet({ day: true }); const sx = ZIX + 2, sz = 2; show(SIGN, sx, .2, sz, 0); SIGN.rotation.set(-PI / 2, 0, 0); SIGN.scale.setScalar(.8); SIGN.userData.mode('ok');
  put(schw, sx + .4, 0, sz - 3.2, 0); actuar(schw, 0, [[0, { crouch: .55, lean: .55, aRx: 1.4 + Math.sin(L.T * 8) * .15, aRe: .5, aLx: .9, aLe: .8, headX: .35 }]], { T: L.T }); cara(schw, L.T, { expr: 'happy', mouth: 'smile' });
  cm([sx + 4, 8, sz + 8, sx, 1.5, sz - 1, 46], [sx + 3.5, 7.4, sz + 7, sx, 1.5, sz - 1, 44], L.k); }, [[.1, 'marker_squeak', .8], [.5, 'kid_hum', .4]]);
// 52 «für das Turnier der Akademie gemalt.» desde arriba: el cartel «LOS BRUDA!», rotuladores de colores alrededor
shot(55.5, 'Z', null, L => { ziSet({ day: true }); const sx = ZIX + 2, sz = 2; show(SIGN, sx, .2, sz, 0); SIGN.rotation.set(-PI / 2, 0, 0); SIGN.scale.setScalar(.8); SIGN.userData.mode('ok');
  cm([sx, 9, sz + 2.4, sx, 0, sz, 42], [sx, 7.6, sz + 2.1, sx, 0, sz, 42], L.k); }, [[.1, 'marker_squeak', .7]]);
// 53 «Die Stifte hat sie von ihrem Taschengeld gekauft.» ella vacía su hucha de cerdito: monedas rebotando sobre el escritorio
shot(56.94, 'W', null, L => { ziSet({ day: true }); put(schw, ZIX, 0, 1, 0); actuar(schw, 0, [[0, { aLx: 1.6, aRx: 1.6, aLe: .9, aRe: .9, headX: .35, crouch: .2 }]], { T: L.T }); cara(schw, L.T, { expr: 'happy', mouth: 'open_smile' }); coins(V(ZIX, -1, 3.2), L, .05, 14);
  cm([ZIX + 1, 5.5, 10.5, ZIX, 2.4, 2, 44], [ZIX + 1, 5.3, 10, ZIX, 2.4, 2, 42], L.k); }, [[.1, 'coins_pour', .9]]);
// 54 «Sie hat Bruder falsch geschrieben.» el cartel de cerca: «BRUDA!» con un círculo rojo
shot(58.84, 'S', null, L => { ziSet({ day: true }); const sx = ZIX + 2, sz = 2; show(SIGN, sx, .2, sz, 0); SIGN.rotation.set(-PI / 2, 0, 0); SIGN.scale.setScalar(.8); cm([sx - .4, 5, sz + 1.8, sx - .4, 0, sz + .1, 42], [sx - .4, 4.6, sz + 1.6, sx - .4, 0, sz + .1, 42], L.k);
  const k = clamp((L.lt - .2) / .4); FX2D.push(c => { c.save(); c.strokeStyle = '#ff2a2a'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.ellipse(W / 2, H * .46, W * .42, H * .1, -.05, 0, 6.283 * k); c.stroke(); c.restore(); }); }, [[.2, 'marker_circle', .8]]);
// 55 «Sie ist 6.» ella con el diente que le falta, enseñando seis dedos. 6
shot(60.19, 'C', null, L => { ziSet({ day: true }); put(schw, ZIX, 0, 4, 0); actuar(schw, 0, [[0, { aLx: 2.4, aRx: 2.4, aLz: .4, aRz: .4, aLe: .3, aRe: .3 }]], { T: L.T }); grin(schw, L.T); onBody(schw, 10, 0, .06, 42, L.k, 9.2, null, 4.4); pct('6', (L.T - 60.45) / .2, H * .13); }, [[.2, 'pop', .7]]);
// 56 «Sie ist die Einzige,» en el patio me abraza la pierna; yo, por primera vez, sonrío
shot(60.97, 'W', null, L => { hoSet({ gold: true, c: V(HOX, 0, 20) }); put(ich, HOX, 0, 20, 0); actuar(ich, 0, [[0, { aLx: .4, aLz: -.3, aLe: 1, headX: .3 }]], { T: L.T }); cara(ich, L.T, { expr: 'warm', mouth: 'smile' }); put(schw, HOX - .4, 0, 21.6, PI - .2); actuar(schw, 0, [[0, { aLx: 1.6, aRx: 1.6, aLz: -.6, aRz: -.6, aLe: 1.2, aRe: 1.2, headX: -.4 }]], { T: L.T }); grin(schw, L.T, { eyes: 'closed' });
  onBody(ich, 13, .5, .1, 42, L.k, 11.5); }, [[.1, 'aww', .4]]);
// 57 «die mich nie Glückspilz nennt.» primer plano de los dos, ella me mira hacia arriba con su cartel
shot(62.05, 'C', null, L => { hoSet({ gold: true, c: V(HOX, 0, 20) }); put(ich, HOX, 0, 20, 0); actuar(ich, 0, [[0, { aLx: .4, aLz: -.3, aLe: 1, headX: .35 }]], { T: L.T }); cara(ich, L.T, { expr: 'warm', mouth: 'smile' }); put(schw, HOX - .4, 0, 22.4, PI - .2); actuar(schw, 0, [[0, { aRx: 2.6, aRe: .3, headX: -.45 }]], { T: L.T }); grin(schw, L.T);
  inHand(SIGN, schw, 'R', [0, 2.6, 0], .55, [0, PI - .2, 0]); cm([HOX + 5, 5, 31, HOX - .2, 4, 21, 44], [HOX + 4.5, 5, 30, HOX - .2, 4, 21, 42], L.k); }, [[.1, 'heart_soft', .5]]);
// 58 «Falk hat ihr Plakat» ella enseña orgullosa el cartel; Falk se lo arranca de las manos
shot(63.26, 'F', null, L => { hoSet({ c: V(HOX + 2, 0, 20) }); put(schw, HOX, 0, 22, .8); actuar(schw, 0, [[0, { aLx: 2.4, aRx: 2.4, aLe: .4, aRe: .4 }]], { T: L.T }); cara(schw, L.T, { expr: L.lt > .5 ? 'shock' : 'happy', mouth: L.lt > .5 ? 'o' : 'open_smile' }); put(falk, HOX + 4, 0, 23.6, -2.1);
  actuar(falk, L.lt, [[0, { aRx: .4 }], [.45, { aRx: 1.8, aLx: 1.8, aRe: .3, aLe: .3, lean: .1 }]], { T: L.T }); grin(falk, L.T); const g2 = L.lt > .55; show(SIGN, g2 ? HOX + 2.8 : HOX + 1.4, 5.4, g2 ? 23.4 : 23, 0, .55);
  cm([HOX + 2, 5, 37, HOX + 2, 4, 22.6, 44], [HOX + 2, 5, 35, HOX + 2, 4, 22.6, 42], L.k); }, [[.5, 'paper_grab', .8]]);
// 59 «vor ihren Augen zerrissen.» ¡RAS! el cartel se parte en dos delante de su cara
shot(64.12, 'C', 'punch', L => { hoSet({ c: V(HOX + 2, 0, 20) }); put(falk, HOX + 4, 0, 23.6, -2.1); const k = clamp((L.lt - .15) / .4); actuar(falk, 0, [[0, { aRx: 1.8, aLx: 1.8, aRz: -k * .8, aLz: -k * .8, aRe: .3, aLe: .3 }]], { T: L.T }); grin(falk, L.T);
  show(SIGN, HOX + 2.6, 5.4, 22.8, 0, .55); SIGN.userData.mode('torn', k); put(schw, HOX, 0, 22, .8); actuar(schw, 0, [[0, GEST.shock]], { T: L.T }); cara(schw, L.T, { expr: 'shock', mouth: 'o' });
  cm([HOX - 2, 4.6, 28, HOX + 2.4, 4.8, 23, 42], [HOX - 1.8, 4.6, 27.4, HOX + 2.4, 4.8, 23, 40], L.k); }, [[.2, 'paper_rip', 1]]);
// 60 «Sie hat erst geweint,» ella quieta con los dos trozos en las manos, el labio temblando; Falk se aleja riendo al fondo
shot(65.21, 'B', null, L => { hoSet({ c: V(HOX, 0, 20) }); put(schw, HOX, 0, 22, 0); actuar(schw, 0, [[0, { aLx: 1.1, aRx: 1.1, aLe: 1.2, aRe: 1.2, headX: .25 }]], { T: L.T }); cara(schw, L.T, { expr: 'sad', mouth: Math.sin(L.T * 30) > 0 ? 'grimace' : 'flat' });
  show(SIGN, HOX, 1.2, 23.6, 0, .4); SIGN.userData.mode('torn', .5); walk(falk, L, HOX + 5, 18, PI - .3, 2.6, 0, 'smug'); laughF(falk, L.T); onBody(schw, 10, .1, .12, 42, L.k, 9, null, 3.4); }, [[.2, 'sniff', .6]]);
// 61 «als er weg war.» ella sola en el patio enorme, lágrimas, los trozos en el suelo; la cámara se aleja (triste)
shot(66.05, 'B', null, L => { hoSet({ c: V(HOX, 0, 20) }); put(schw, HOX, 0, 22, 0); actuar(schw, 0, [[0, { aLx: 2.4, aRx: 2.4, aLz: .2, aRz: .2, aLe: 2.2, aRe: 2.2, headX: .4, crouch: .1 }]], { T: L.T }); cara(schw, L.T, { expr: 'cry', mouth: 'grimace' }); tears(schw, L.T);
  show(SIGN, HOX + 1.6, .1, 23.8, 0, .5); SIGN.rotation.set(-PI / 2, 0, .3); SIGN.userData.mode('torn', .6); cm([HOX + 2, 5, 32, HOX, 3, 22, 42], [HOX + 3, 9, 40, HOX, 3, 22, 46], L.k); }, [[.1, 'cry_soft', .7], [.4, 'wind_soft', .4]]);
// 62 «Das war sein größter Fehler.» zoom lento a mis ojos, que se entrecierran
shot(66.89, 'Z', 'slow', L => { hoSet({ c: V(HOX, 0, 10) }); put(ich, HOX, 0, 10, 0); actuar(ich, 0, [[0, { aLx: .1, aRx: .1 }]], { T: L.T }); cara(ich, L.T, { expr: 'determined', eyes: 'squint', mouth: 'flat' }); grade.uniforms.sat.value = .9; onFace(ich, 4, .1, 0, 40, L.k, 2.8); }, [[.1, 'heartbeat', .8]]);
// 63 «Denn dann hat er eine Wette gemacht.» Falk subido a una mesa de la Mensa, señalándome
shot(68.0, 'W', null, L => { meSet({ c: V(MEX - 18, 0, -10) }); put(falk, MEX - 18, 4.5, -10, .3); actuar(falk, 0, [[0, { aRx: 1.6, aRz: -.4, aRe: .1, aLx: .3, aLz: .3 }]], { T: L.T }); talk(falk, L.T, L.t0, L.t1, 'smug');
  crowdAt(L, MEX - 18, -10, 12, 6, 12, 4, { mode: 'idle', face: V(MEX - 18, 6, -10), expr: 'shock' }); cm([MEX - 10, 5, 8, MEX - 18, 8, -10, 50], [MEX - 11, 5, 6, MEX - 18, 8, -10, 48], L.k); }, [[.1, 'crowd_murmur', .5], [.3, 'table_step', .6]]);
// 64 «So laut, dass die ganze Akademie es hörte.» el castillo: el grito resuena, salen pájaros de las torres, ventanas que se abren
shot(69.47, 'R', null, L => { bgSet({ gold: true }); BIRDSON = 1; cm([BGX + 40, 30, 90, BGX, 50, -50, 52], [BGX + 34, 34, 82, BGX, 52, -50, 50], L.k); badge('q', '!!!', W / 2, H * .22, (L.lt - .1) / .25); }, [[.1, 'shout_echo', .7], [.3, 'birds_flap', .7]]);
// 65 «„Verlierst du morgen, verlässt du die Schule.“» Falk de cerca, me señala con el dedo
shot(71.39, 'C', null, L => { meSet({ c: V(MEX - 18, 0, -10) }); put(falk, MEX - 18, 4.5, -10, .3); actuar(falk, 0, [[0, { aRx: 1.7, aRz: -.1, aRe: .05, headX: .1 }]], { T: L.T }); talk(falk, L.T, L.t0, L.t1, 'angry'); onFace(falk, 4.4, -.4, .4, 42, L.k, 4); bubble(falk, 'VERLIERST DU → RAUS!', (L.lt - .1) / .2, 1.8); }, [[.1, 'whoosh_soft', .5]]);
// 66 «„Und wenn ich gewinne?“» yo, tranquilo, las manos en los bolsillos
shot(73.4, 'S', null, L => { meSet({ c: V(MEX - 18, 0, -2) }); put(ich, MEX - 18, 0, -1, PI + .3); actuar(ich, 0, [[0, { ...lazyP, headX: -.15 }]], { T: L.T }); talk(ich, L.T, L.t0, L.t1, 'tired'); onFace(ich, 4.4, .2, -.4, 42, L.k, 4); bubble(ich, 'Und wenn ich gewinne?', (L.lt - .05) / .2, 1.6); }, [[.05, 'hmm', .4]]);
// 67 «„Dann trage ich dir ein Jahr lang die Tasche.“» Falk se ríe y sujeta mi mochila con dos dedos. 1 JAHR
shot(74.23, 'W', null, L => { meSet({ c: V(MEX - 18, 0, -10) }); put(falk, MEX - 18, 4.5, -10, .3); actuar(falk, 0, [[0, { aRx: 1.5, aRe: .4, aLx: .7, aLe: 1.6, lean: .12 }]], { T: L.T }); laughF(falk, L.T); inHand(BAG, falk, 'R', [0, -1.4, .2], .9);
  onBody(falk, 14, .3, .05, 44, L.k, 12.5, null, 3.4); badge('gold', '1 JAHR', W / 2, H * .17, (L.T - 75.03) / .25); }, [[.1, 'laugh_evil', .6]]);
// 68 «Alle lachten.» toda la Mensa riéndose, señalándome
shot(75.9, 'I', null, L => { meSet({ c: V(MEX, 0, 0) }); crowdAt(L, MEX - 4, 0, 16, 5, 16, 8, { mode: i => i % 2 ? 'point' : 'cheer', face: V(MEX - 18, 4, -2) }); POST.push(() => SCH.filter(c => c.root.visible).forEach((c, i) => laughF(c, L.T + i))); cm([MEX - 16, 7, -2, MEX - 2, 4.5, 0, 52], [MEX - 15, 7, -3, MEX - 2, 4.5, 0, 50], L.k); }, [[.05, 'crowd_laugh', .8]]);
// 69 «Am Schwarzen Brett hingen sofort die Wettquoten.» el tablón del patio con un corro de alumnos delante
shot(76.69, 'S', null, L => { hoSet({ c: V(HOX - 24, 0, 14) }); for (let i = 0; i < 5; i++) { const c = SCH[i + 30]; put(c, HOX - 23 + (i % 2) * 2.4, 0, 9 + i * 2.4, -PI / 2 + (i - 2) * .12); actuar(c, 0, [[0, i % 2 ? { aRx: 1.7, aRe: .1 } : { headY: Math.sin(L.T + i) * .2 }]], { T: L.T }); cara(c, L.T + i, { expr: 'shock', mouth: 'o' }); }
  cm([HOX - 12, 8, 3.5, HOX - 27, 6.5, 13, 48], [HOX - 12.5, 8, 4, HOX - 27, 6.5, 13, 46], L.k); }, [[.1, 'paper_pin', .7], [.4, 'kids_chatter', .5]]);
// 70 «Falk gegen mich: 1 zu 50.» el papel de las cuotas de cerca: FALK 1 : 50 GLÜCKSPILZ
shot(78.47, 'Z', null, L => { hoSet({ c: V(HOX - 24, 0, 14) }); const p = HO.SBP; cm([p.x + 8, p.y + .2, p.z - 4.6, p.x, p.y, p.z, 42], [p.x + 7, p.y + .2, p.z - 4, p.x, p.y, p.z, 40], L.k); pct('1 : 50', (L.T - 79.06) / .25, H * .15, 'red', 1.4); }, [[.6, 'cash_register', .7]]);
// 71 «In der Nacht hörte ich durch die Wand,» de noche: yo en la cama con los ojos abiertos mirando la pared
shot(79.89, 'B', null, L => { ziSet(); lie(ich, ZIX - 8, 3.6, -7, PI, L, { aLx: .2, aRx: .2, aLz: .2, aRz: .2 }); cara(ich, L.T, { expr: 'neutral', eyes: 'side_l', noBlink: true }); TL.color.setRGB(.55, .65, 1); TL.intensity = 22; TL.position.set(ZIX - 4, 9, -10);
  cm([ZIX - 1, 8, 6, ZIX - 8, 3.6, -6, 44], [ZIX - 2, 7.6, 4.6, ZIX - 8, 3.6, -6, 42], L.k); }, [[.1, 'night_crickets', .5], [.6, 'clock_tick', .5]]);
// 72 «wie meine Schwester Klebeband abriss.» la pared del cuarto; detrás, el ruido: RRRITSCH
shot(81.35, 'F', null, L => { ziSet(); lie(ich, ZIX - 8, 3.6, -7, PI, L, { aLx: .2, aRx: .2 }); cara(ich, L.T, { expr: 'confused', eyes: 'side_l', noBlink: true }); TL.color.setRGB(1, .86, .6); TL.intensity = 10; TL.position.set(ZIX - 15, 2, -2);
  cm([ZIX + 4, 6, 4, ZIX - 15.5, 6, -3, 46], [ZIX + 3, 6, 3, ZIX - 15.5, 6, -3, 44], L.k); badge('q', 'RRRITSCH', W / 2, H * .3, (L.lt - .1) / .2); }, [[.1, 'tape_rip', 1], [.5, 'tape_rip', .8]]);
// 73 «Stundenlang.» el reloj de la mesilla: 23:58 → 03:12
shot(82.86, 'R', null, L => { ziSet(); show(TAFEL, ZIX + 8, 5.6, -10, 0, .22); const m = Math.floor(lerp(23 * 60 + 58, 27 * 60 + 12, easeOut(L.k))); tafel(['', String(Math.floor(m / 60) % 24).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0')], '#ff3a3a');
  cm([ZIX + 8, 6.2, -6.4, ZIX + 8, 5.6, -10, 40], [ZIX + 8, 6.2, -6.8, ZIX + 8, 5.6, -10, 40], L.k); }, [[.05, 'clock_tick_fast', .7]]);
