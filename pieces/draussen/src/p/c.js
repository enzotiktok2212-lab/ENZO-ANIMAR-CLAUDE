// ---------- c: las teorías, mamá y papá, la reunión en la Wippe (41,45 – 66,57 s) ----------
const PK = SP.c, WIP = () => hW(SP.WP);
// 41 «Wir haben alle eine Theorie.»: en el parque, Finn, Leon, Mia y Ben piensan; signos de interrogación sobre sus cabezas
shot(41.45, 'Z', null, L => { sfS(L); const c = V(PK.x + 14, 0, PK.z - 4); const ks = [leon, mia, ich, ben]; ks.forEach((k, i) => { pose(k, c.x - 1 + Math.abs(i - 1.5) * 1.2, 0, c.z - 4.8 + i * 3.2, PI / 2 + (i - 1.5) * .22, L, { ...(i % 2 ? PENSAR : PENSAR2) }, 'confused'); pop3('q', '?', hp(k).add(V(0, 2.4, 0)), L, .15 + i * .12, .55); }); mia.teddy.visible = false;
  crowdBox(L, c.x - 9, c.x - 6, c.z - 8, c.z + 8, 5, 41, { list: KIDS.slice(14), mode: 'look', expr: 'confused', ry: PI / 2 });
  orb(L.k, V(c.x, 3.2, c.z), null, [17, PI / 2 + .15, .14, 44], [14.5, PI / 2 + .05, .12, 42]); }, [[.15, 'hmm', .6], [.4, 'pop', .4]]);
// 42 «Leon glaubt,»: primer plano de Leon pensando (mano en la barbilla); bocadillo con una tableta
shot(43.03, 'I', null, L => { sfS(L); const c = V(PK.x + 14, 0, PK.z - 6); pose(leon, c.x, 0, c.z, PI / 2 + .3, L, PENSAR, 'sus'); bubble(leon, 'Schokolade…', L.lt / .3, 2.6);
  onBody(leon, 9, 0, .1, 40, L.k, 7.6, null, 4.2); }, [[0, 'think', .5]]);
// 43 «sie futtern heimlich»: en el salón, Mama y Papa en el sofá zampándose tabletas de Milka, felices
shot(43.71, 'W', null, L => { wzS(L); tvDraw('ps', L.T); const p = sit(papa, WZX + 2.0, 1.7, 3.0, PI - .2, L, { aRx: 1.0 + Math.max(0, Math.sin(L.T * 7)) * .55, aRe: 1.5, aRz: -.15, aLx: .3, aLe: .4 }); grin(papa, L.T, { mouth: Math.sin(L.T * 12) > 0 ? 'open_smile' : 'grin' });
  const m = sit(mama, WZX - 2.0, 1.7, 3.0, PI + .2, L, { aLx: 1.0 + Math.max(0, Math.sin(L.T * 7 + 2)) * .55, aLe: 1.5, aLz: -.15, aRx: .3, aRe: .4 }); laughF(mama, L.T);
  attach(MILKA[0], p.aR.hand, [0, -.9, .5], [PI / 2, 0, PI], .75); attach(MILKA[1], m.aL.hand, [0, -.9, .5], [PI / 2, 0, PI], .75); show(MILKA[2], WZX + .4, 1.62, -2.6, -.4, .9).rotation.x = -PI / 2;
  cm([WZX, 7.4, -8.2, WZX, 4.0, 2.6, 46], [WZX, 7.2, -7, WZX, 4.0, 2.6, 44], L.k); sh(V(WZX, 0, 0), 14); }, [[0, 'wrapper', .6], [.3, 'munch', .7]]);
// 44 «unsere ganze Milka.»: primer plano: Papa muerde la tableta; montón de Milka en la mesa
shot(44.49, 'S', 'punch', L => { wzS(L); const p = sit(papa, WZX + 1.8, 1.7, 3.0, PI, L, { aRx: 1.25, aRe: 1.6, aRz: -.15, aLx: .3, aLe: .4 }); cara(papa, L.T, { expr: 'joy', eyes: 'happy', mouth: Math.sin(L.T * 14) > 0 ? 'laugh' : 'grin' }); attach(MILKA[0], p.aR.hand, [0, -.9, .5], [PI / 2, 0, PI], .85);
  sit(mama, WZX - 1.8, 1.7, 3.0, PI, L, { aLx: 1.1, aLe: 1.4, aLz: -.15 }); laughF(mama, L.T); attach(MILKA[1], mama.aL.hand, [0, -.9, .5], [PI / 2, 0, PI], .75);
  for (let i = 0; i < 2; i++) show(MILKA[2], WZX + .4, 1.62 + i * .2, -2.6, -.4, .8).rotation.x = -PI / 2; badge('tag', 'MILKA', W / 2, H * .16, (L.lt - .1) / .3);
  const h = hp(papa); cm([h.x - 1.8, h.y + 1.6, h.z - 9, h.x - .8, h.y - 1.4, h.z, 42], [h.x - 1.5, h.y + 1.4, h.z - 7.8, h.x - .8, h.y - 1.4, h.z, 40], L.k); sh(V(WZX, 0, 0), 12); }, [[.05, 'munch', .8], [.5, 'laugh', .5]]);
// 45 «Mia glaubt,»: Mia, con su osito, pensando
shot(45.84, 'R', null, L => { sfS(L); const c = V(PK.x + 13, 0, PK.z + 2); pose(mia, c.x, 0, c.z, PI / 2 - .3, L, { ...PENSAR, aLx: .9, aLe: 1.5, aLz: -.3 }, 'sus'); mia.teddy.visible = true; bubble(mia, 'Gruselfilm?', L.lt / .3, 2.6);
  onBody(mia, 9, 0, .1, 40, L.k, 7.6, null, 4.2); }, [[0, 'think', .5]]);
// 46 «sie schauen Horrorfilme»: Mama y Papa abrazados en el sofá, muertos de miedo; vuelan las palomitas; luz roja de la tele
shot(46.56, 'C', null, L => { wzS(L); tvDraw('netflix', L.T); lp(0, WZX, 5, -6, 60, 0xff3a2a, 30); WZ.LL.intensity = 18;
  const p = sit(papa, WZX + 1.6, 1.7, 3.0, PI + .15, L, { aLx: 2.5 + Math.sin(L.T * 30) * .08, aRx: 2.5, aLz: .6, aRz: .6, aLe: .5, aRe: .5, lean: -.15 }); cara(papa, L.T, { expr: 'scream', mouth: 'scream' });
  const m = sit(mama, WZX - 1.6, 1.7, 3.0, PI - .15, L, { aLx: .9, aRx: .9, aLz: .9, aRz: .9, aLe: 1.0, aRe: 1.0, lean: -.1 }); cara(mama, L.T, { expr: 'terror', mouth: 'grimace_wide' });
  show(POPC, WZX + 3.2, 2.2, 2.6, 0, .9); for (let i = 0; i < 8; i++) { const d = DUST[i]; d.visible = true; const t = (L.lt * 1.4 + i * .13) % 1; d.position.set(WZX + 3.2 + Math.cos(i * 2.3) * t * 3, 3.6 + t * 4 - t * t * 5, 2.6 + Math.sin(i * 2.3) * t * 2); d.scale.setScalar(.22); d.material.color.setHex(0xfff4c8); d.material.opacity = 1; }
  cm([WZX, 7.4, -8.4, WZX, 4.2, 2.8, 46], [WZX, 7.1, -7.2, WZX, 4.2, 2.8, 44], L.k); sh(V(WZX, 0, 0), 14); }, [[0, 'scream_tv', .5], [.2, 'popcorn', .6]]);
// 47 «auf Netflix.»: la tele: NETFLIX y el monstruo de la peli
shot(47.40, 'F', 'punch', L => { wzS(L); tvDraw('netflix', L.T); lp(0, WZX, 5, -6, 60, 0xff3a2a, 30); WZ.LL.intensity = 10; sit(papa, WZX + 1.6, 1.7, 3.0, PI, L, GEST.cower); sit(mama, WZX - 1.6, 1.7, 3.0, PI, L, GEST.hands_face); cara(papa, L.T, { expr: 'terror' }); cara(mama, L.T, { expr: 'terror' });
  cm([WZX + .4, 6.6, 5.4, WZX, 5.4, -9.4, 44], [WZX + .3, 6.4, 3.6, WZX, 5.4, -9.4, 42], L.k); sh(V(WZX, 0, -4), 12); }, [[0, 'monster_roar', .5]]);
// 48 «Ben glaubt,»: Ben se sube las gafas y piensa
shot(48.33, 'W', null, L => { sfS(L); const c = V(PK.x + 13, 0, PK.z - 10); pose(ben, c.x, 0, c.z, PI / 2 + .25, L, [[0, { aRx: 2.2, aRz: -.45, aRe: 2.45, headX: -.1 }], [.3, PENSAR2]], 'sus'); bubble(ben, 'Zocken?', L.lt / .25, 2.6);
  onBody(ben, 8.6, 0, .1, 40, L.k, 7.4, null, 4.2); }, [[0, 'think', .5]]);
// 49 «sie zocken ohne uns»: Mama y Papa con los mandos, concentradísimos, inclinados hacia la tele
shot(48.89, 'Z', null, L => { wzS(L); tvDraw('ps', L.T); lp(0, WZX, 5, -6, 40, 0x6aa8ff, 30);
  const p = sit(papa, WZX + 1.8, 1.7, 3.0, PI, L, { aLx: .9, aRx: .9, aLz: -.3, aRz: -.3, aLe: .9, aRe: .9, lean: .3 + Math.sin(L.T * 9) * .05, twist: Math.sin(L.T * 4) * .15 }); cara(papa, L.T, { expr: 'determined', mouth: 'grimace' });
  const m = sit(mama, WZX - 1.8, 1.7, 3.0, PI, L, { aLx: .9, aRx: .9, aLz: -.3, aRz: -.3, aLe: .9, aRe: .9, lean: .3, twist: -Math.sin(L.T * 4) * .15 }); cara(mama, L.T, { expr: 'determined', mouth: 'smirk' });
  const ph = wpos(p.aL.hand).lerp(wpos(p.aR.hand), .5), mh = wpos(m.aL.hand).lerp(wpos(m.aR.hand), .5); show(PADS[0], ph.x, ph.y, ph.z - .3, PI, .9); show(PADS[1], mh.x, mh.y, mh.z - .3, PI, .9);
  cm([WZX, 7.4, -8.2, WZX, 4.2, 2.6, 46], [WZX, 7.2, -7, WZX, 4.2, 2.6, 44], L.k); sh(V(WZX, 0, 0), 14); }, [[0, 'button_mash', .7]]);
// 50 «PlayStation.»: la tele con la carrera y el rótulo PlayStation; los mandos en primer plano
shot(49.75, 'S', 'punch', L => { wzS(L); tvDraw('ps', L.T); lp(0, WZX, 5, -6, 40, 0x6aa8ff, 30); sit(papa, WZX + 1.8, 1.7, 3.0, PI, L, { aLx: 1.3, aRx: 1.3, aLz: -.3, aRz: -.3, aLe: 1.4, aRe: 1.4, lean: .3 }); sit(mama, WZX - 1.8, 1.7, 3.0, PI, L, { aLx: 1.3, aRx: 1.3, aLz: -.3, aRz: -.3, aLe: 1.4, aRe: 1.4, lean: .3 });
  cm([WZX + .2, 6.6, 5.4, WZX, 5.4, -9.4, 44], [WZX + .2, 6.4, 3.6, WZX, 5.4, -9.4, 42], L.k); sh(V(WZX, 0, -4), 12); }, [[0, 'race_car', .6]]);
// 51 «Ich hab Mama gefragt.»: Finn en el porche; Mama asoma por la puerta entreabierta
shot(50.63, 'G', null, L => { sfS(L); const h = MY; doorOpen(h, .35); atDoor2(mama, h, L, -.2, { headZ: .2, aLx: .4, aLe: 1.2 }, 'smile', { mouth: 'smile' }, outRy(h) + .4, -.2);
  const f = atDoor2(ich, h, L, 2.4, { aRx: .9, aRe: .8, aRz: .2, headX: -.1 }, 'talk', {}, outRy(h) + PI + 1.25, 2.6); talk(ich, L.T, 50.6, 51.8, 'talk');
  camHouse(h, L.k, [1.2, 12.5, 5, 7.6, 4.2, 1.2, 42], [1.2, 11, 4.8, 6.6, 4.2, 1.2, 40]); }, [[0, 'knock', .7]]);
// 52 «Sie sagte: „Wir sind nur beschäftigt.“»: Mama, despeinada y sudando, sonrisa forzada
shot(51.82, 'C', null, L => { sfS(L); const h = MY; doorOpen(h, .35); const m = atDoor2(mama, h, L, -.2, { headZ: .22 + Math.sin(L.T * 3) * .04, aLx: .5, aLe: 1.3 }, 'grin', {}, outRy(h) + .4, -.2); talk(mama, L.T, 52.4, 53.7, 'happy'); sweat(mama, L.T, 2);
  onFace(mama, 4.6, 0, .4, 40, L.k, 3.9); }, [[.6, 'awkward', .5]]);
// 53 «Ich hab Papa gefragt.»: otra noche: Papa en el porche, Finn le pregunta
shot(53.72, 'W', null, L => { sfS(L); const h = MY; doorOpen(h, .5); const p = atDoor2(papa, h, L, .9, { aLx: .2, headX: .1 }, 'smile', {}, outRy(h) + .6, -.6);
  const f = atDoor2(ich, h, L, 2.8, { aRx: 1.0, aRe: .6, aRz: .2, headX: -.25 }, 'talk', {}, outRy(h) + PI + 1.25, 2.8); talk(ich, L.T, 53.7, 55, 'talk');
  camHouse(h, L.k, [1.6, 13, 5, 8, 4.4, 1.2, 42], [1.6, 11.4, 4.8, 7, 4.4, 1.2, 40]); }, [[0, 'door_creak', .5]]);
// 54 «Er sagte: „Das verstehst du»: Papa le revuelve el pelo con cara de pillo
shot(55.05, 'R', null, L => { sfS(L); const h = MY; const p = atDoor2(papa, h, L, .9, [[0, { aRx: 1.0 }], [.25, { aRx: 1.7, aRe: .7, aRz: -.25, lean: .12 }]], 'smug', {}, outRy(h) + .6, -.6); talk(papa, L.T, 55.7, 56.5, 'smug');
  const f = atDoor2(ich, h, L, 2.2, { headX: -.3 + Math.sin(L.T * 12) * .06 * clamp(L.lt * 3 - .8) }, 'confused', {}, outRy(h) + PI + 1.25, 1.2);
  camHouse(h, L.k, [1.6, 12, 5.4, 7.2, 4.6, .4, 42], [1.6, 10.6, 5.2, 6.4, 4.6, .4, 40]); }, [[.3, 'hair_ruffle', .6]]);
// 55 «wenn du älter bist.“»: primer plano de Papa guiñando el ojo y moviendo el dedo
shot(56.46, 'Z', 'punch', L => { sfS(L); const h = MY; const p = atDoor2(papa, h, L, .9, { aRx: 1.6, aRz: -.15, aRe: 1.6, aRy: 0, headZ: -.15 }, 'wink', {}, outRy(h) + .6, -.6); p.aR.el.rotation.z = Math.sin(L.T * 14) * .3; talk(papa, L.T, 56.4, 57.3, 'wink', { eyes: 'wink' });
  onFace(papa, 4.8, 0, .2, 40, L.k, 4); }, [[.1, 'wink', .7]]);
// 56 «Dann hat er mit dem Nachbarn»: Papa y Herr Wagner, cada uno en su jardín, se miran por encima del seto con sonrisa cómplice
shot(57.36, 'I', null, L => { sfS(L); const h = MY, n = BABYH; const zm = (h.doorZ + n.doorZ) / 2; const x = -20; const sg0 = Math.sign(n.doorZ - h.doorZ); pose(papa, x, 0, zm - 1.7 * sg0, sg0 > 0 ? .78 : 2.36, L, { aRx: .6 }, 'smug', { mouth: 'smirk' });
  pose(wagner, x, 0, zm + 1.7 * sg0, sg0 > 0 ? 2.36 : .78, L, { aRx: .6 }, 'smug', { mouth: 'smirk' });
  orb(L.k, V(x, 4.2, zm), null, [14, PI / 2 + .05, .1, 44], [12, PI / 2, .1, 42]); }, [[0, 'whistle', .5]]);
// 57 «abgeklatscht.»: ¡choca esos cinco! con las manos en primer plano; Finn, detrás, no entiende nada
shot(58.02, 'F', 'punch', L => { sfS(L); const h = MY, n = BABYH; const zm = (h.doorZ + n.doorZ) / 2, sg = Math.sign(n.doorZ - h.doorZ); const x = -20; const hit = clamp((L.lt - .08) / .15);
  pose(papa, x, 0, zm - 1.5 * sg, sg > 0 ? .78 : 2.36, L, { aRx: 2.6 - hit * .3, aRz: .25 + hit * .2, aRe: .3, lean: .1 }, 'joy'); pose(wagner, x, 0, zm + 1.5 * sg, sg > 0 ? 2.36 : .78, L, { aLx: 2.6 - hit * .3, aLz: .25 + hit * .2, aLe: .3, lean: .1 }, 'joy');
  pose(ich, x + 6, 0, zm - 5.5 * sg, PI / 2 - .5 * sg, L, GEST.shrug, 'confused');
  if (L.lt > .1) { rings(wpos(papa.aR.hand).lerp(wpos(wagner.aL.hand), .5), L.T, 3, .5); badge('gold', 'HIGH FIVE!', W / 2, H * .18, (L.lt - .1) / .25); }
  orb(L.k, V(x, 5.6, zm), null, [16, PI / 2 + .12, .06, 44], [14, PI / 2 + .06, .06, 42]); }, [[.1, 'high_five', 1]]);
// 58 «So lange konnte ich nicht warten.»: Finn, decidido, aprieta los puños bajo la farola; zoom
shot(59.20, 'S', null, L => { sfS(L); const c = V(9, 0, -84); pose(ich, c.x, .3, c.z, -PI / 2 + .2, L, [[0, { aLx: .3, aRx: .3 }], [.35, { ...GEST.fists }]], 'determined', { mouth: 'grimace' });
  onBody(ich, 9, 0, .05, 40, L.k, 6.8, null, 3.8); }, [[.35, 'fist', .6]]);
// 59 «Also hab ich gestern»: Finn, de pie en el balancín, llama a todos con el walkie-talkie en alto
shot(60.72, 'C', null, L => { sfS(L); const w = WIP(); SP.WP.rotation.x = .12; const f = pose(ich, w.x, w.y + 1.35, w.z + 3.4, PI / 2, L, [[0, { aRx: 2.7, aRz: .2, aRe: .2, aLx: .3 }], [.4, { aRx: 2.9, aRz: .3, aRe: .1, aLx: 1.2, aLz: .5, aLe: .4 }]], 'determined', { mouth: 'talk_wide' });
  attach(WALKIE[0], f.aR.hand, [0, -.6, .3], [PI / 2, 0, 0], .9); orb(L.k, V(w.x, w.y + 3.8, w.z + 3.4), null, [14, PI / 2 + .35, .02, 42], [12, PI / 2 + .25, .0, 40]); }, [[0, 'walkie_beep', .8]]);
// 60 «ein Treffen an der Wippe einberufen.»: los niños entran corriendo al parque desde la calle
shot(61.73, 'R', null, L => { sfS(L); const w = WIP(); crowdBox(L, -16, -4, w.z - 14, w.z + 14, 14, 60, { list: [leon, mia, ben, ...KIDS], mode: 'run', ry: -PI / 2 + .25, speed: 6, expr: 'joy' });
  SP.WP.rotation.x = .12; pose(ich, w.x, w.y + 1.35, w.z + 3.4, PI / 2, L, { aRx: 2.7, aRz: .2, aRe: .2 }, 'joy'); attach(WALKIE[0], ich.aR.hand, [0, -.6, .3], [PI / 2, 0, 0], .9);
  cm([w.x + 26, 7, w.z + 12, w.x + 4, 3, w.z, 46], [w.x + 23, 6.6, w.z + 9, w.x + 4, 3, w.z, 44], L.k); }, [[0, 'footsteps_crowd', .7], [.3, 'kids_cheer', .4]]);
// 61 «Alle Kinder der Stadt.»: plano alto: todos los niños alrededor del balancín; Finn en medio
shot(63.42, 'Z', null, L => { sfS(L); const w = WIP(); SP.WP.rotation.x = 0; pose(ich, w.x, w.y + .9, w.z, PI / 2, L, { aRx: 2.7, aRz: .2, aRe: .2 }, 'joy', { mouth: 'open_smile' }); attach(WALKIE[0], ich.aR.hand, [0, -.6, .3], [PI / 2, 0, 0], .9);
  crowdAt(L, w.x, w.z, 24, 5, 12, 61, { list: [leon, mia, ben, ...KIDS], mode: i => i % 3 ? 'cheer' : 'look', face: V(w.x, 4, w.z), full: true });
  cm([w.x + 20, 26, w.z + 16, w.x, 1, w.z, 44], [w.x + 16, 24, w.z + 12, w.x, 1, w.z, 44], L.k); }, [[0, 'kids_cheer', .7]]);
// 62 «Sogar das Baby kam»: Mia empuja el cochecito del bebé hacia el corro; los niños se apartan
shot(64.70, 'W', null, L => { sfS(L); const w = WIP(); const q = V(w.x + 9 - L.lt * 3, 0, w.z - 8); show(KW[0], q.x, 0, q.z, PI); KW[0].userData.spin(-L.lt * 4); KW[0].userData.set('awake');
  pose(mia, q.x + 3.6, 0, q.z, -PI / 2, L, { aLx: 1.4, aRx: 1.4, aLe: .4, aRe: .4, lean: .15, ...walkP(L.T, 2) }, 'joy'); crowdAt(L, w.x, w.z, 12, 6, 11, 62, { list: KIDS, mode: 'cheer', face: q });
  cm([q.x + 4, 6, q.z - 13, q.x + 1, 2.4, q.z, 42], [q.x + 3.4, 5.6, q.z - 11, q.x + 1, 2.4, q.z, 40], L.k); }, [[0, 'stroller_roll', .7], [.3, 'kids_cheer', .5]]);
// 63 «kam im Kinderwagen.»: el bebé, muy serio, con el chupete, preparado para la misión
shot(65.68, 'F', 'punch', L => { sfS(L); const w = WIP(); const q = V(w.x + 6, 0, w.z - 8); show(KW[0], q.x, 0, q.z, PI); KW[0].userData.set('awake'); KW[0].userData.baby.rotation.y = PI / 2 + .2;
  const b = wpos(KW[0].userData.baby); cm([b.x - 5.4, b.y + 1.2, b.z - .8, b.x, b.y - .2, b.z, 38], [b.x - 4.6, b.y + 1, b.z - .6, b.x, b.y - .2, b.z, 36], L.k); sh(b, 10); }, [[0, 'baby_coo', .7]]);
