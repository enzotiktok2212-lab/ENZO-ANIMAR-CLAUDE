// ===== C: el Bootshaus, el salto, la ciudad de abajo, Günther y el cuarto de abajo (75,5 – 124,2 s) =====
const HOLE = V(BHX, 0, -2);
const lidOpen = a => { BH.B.LID.rotation.x = -a; };
function darkUnder(o = {}) { utSet({ fd: o.fd ?? .012, fog: [.06, .09, .14], h: .45, sun: .2, fill: o.fill ?? 10, exp: .9 }); }
// grupo de Geister de pie alrededor de un punto (de abajo), mirándolo
function geistRing(L, c, n, r0, r1, o = {}) { const r = RNG(o.seed ?? 4); GEIST.filter(g => !g.root.visible).slice(o.from ?? 0, (o.from ?? 0) + n).forEach((g, i) => { const a = (i + r() * .6) / n * PI * 2 + (o.a0 ?? 0), d = r0 + r() * (r1 - r0); const x = c.x + Math.sin(a) * d, z = c.z + Math.cos(a) * d;
  geistStand(g, x, c.y, z, Math.atan2(c.x - x, c.z - z) + (r() - .5) * .3, L, i, { up: o.up ?? .3, headX: o.headX ?? 0, expr: o.expr }); if (o.walk) { const k = o.walk * L.lt; g.root.position.x += Math.sin(g.root.rotation.y) * k; g.root.position.z += Math.cos(g.root.rotation.y) * k; } }); }
// 60 «Im Bootshaus hinter dem Rathaus» de noche, detrás del Rathaus: el cobertizo cubierto de nieve; Mats se acerca a escondidas con la linterna
shot(75.45, 'R', null, L => { stSet({ night: true, c: V(34, 0, -110) }); put(mats, 40 - L.lt * 1.6, 0, -100 - L.lt * 2, PI + .4); actuar(mats, 0, [[0, 'sneak']], { T: L.T }); cara(mats, L.T, { expr: 'worried' }); inHand(LAMPE, mats, 'R', [0, -.4, .4], 1.2);
  TL.intensity = 90; TL.position.copy(hp(mats)).add(V(0, 1, -3)); cm([56, 8, -84, 34, 6, -118, 48], [54, 7, -88, 34, 6, -118, 46], L.k); }, [[.1, 'footsteps_snow', .7], [.6, 'owl', .4]]);
// 61 «gibt es ein Loch im Eis,» dentro: el haz de la linterna barre el suelo y encuentra el agujero redondo
shot(76.97, 'W', null, L => { bhSet({ night: true, fill: 4 }); put(mats, BHX + 4, 0, 8, PI + .3); actuar(mats, 0, [[0, { aRx: 1.3, aRe: .2, lean: .2, headX: .3 }]], { T: L.T }); cara(mats, L.T, { expr: 'gasp' }); inHand(LAMPE, mats, 'R', [0, -.4, .4], 1.2);
  TL.intensity = 260; TL.position.set(lerp(BHX + 6, BHX, L.k), 4, lerp(2, -1, L.k)); cm([BHX - 4, 9, 12, BHX, 0, -2, 48], [BHX - 3, 8, 10, BHX, 0, -2, 46], L.k); }, [[.1, 'wood_creak', .7]]);
// 62 «mit einem Deckel aus Eisen.» primer plano de la tapa: remaches, óxido, ANNO 1899
shot(77.87, 'C', null, L => { bhSet({ night: true, fill: 4 }); TL.intensity = 180; TL.position.set(BHX + 2, 4, 2); cm([BHX + 4, 7, 5, BHX, 0, -2, 42], [BHX + 3.4, 6.2, 4, BHX, 0, -2, 40], L.k); }, [[.1, 'metal_tap', .8]]);
// 63 «Er geht nur von oben auf.» Mats tira de la argolla; la tapa se levanta chirriando
shot(78.63, 'S', null, L => { bhSet({ night: true, fill: 6 }); const a = easeInOut(clamp((L.lt - .2) / 1)) * 1.9; lidOpen(a); put(mats, BHX, 0, 4.6, PI); actuar(mats, 0, [[0, { crouch: .45, lean: .5, aLx: 1.4, aRx: 1.4, aLe: .4, aRe: .4, headX: .2, lLx: .9, lRx: .5, lLk: 1.2, lRk: 1 }]], { T: L.T }); cara(mats, L.T, { expr: 'determined', mouth: 'grimace' }); sweat(mats, L.T, 1);
  TL.intensity = 140; TL.position.set(BHX + 3, 5, 6); cm([BHX + 9, 6, 7, BHX, 2, 0, 46], [BHX + 8, 6.4, 6, BHX, 2, 0, 44], L.k); }, [[.2, 'metal_creak_long', 1]]);
// 64 «Und seit hundertsiebenundzwanzig Jahren» la tapa abierta suelta polvo y escarcha; 127 JAHRE
shot(80.05, 'F', null, L => { bhSet({ night: true, fill: 6 }); lidOpen(1.9); dust(V(BHX, .5, -3), L.t0, L.T, 14, 1.2); TL.intensity = 140; TL.position.set(BHX + 3, 5, 4); cm([BHX + 8, 5, 4, BHX, 1, -2, 48], [BHX + 7.4, 5.4, 3.4, BHX, 1, -2, 46], L.k); badge('gold', '127 JAHRE', W / 2, H * .2, clamp((L.lt - .1) / .25)); }, [[.1, 'dust_puff', .8]]);
// 65 «hatte ihn niemand geöffnet.» cenital: el agujero negro; zoom lento hacia lo oscuro
shot(81.57, 'Z', 'slow', L => { bhSet({ night: true, fill: 4 }); lidOpen(1.9); TL.intensity = 100; TL.position.set(BHX + 2, 5, 2); cm([BHX + .5, 10, -1.4, BHX, 0, -2, 46], [BHX + .2, 4, -1.8, BHX, 0, -2, 40], L.k, easeIn); }, [[.2, 'wind_hole', .8]]);
// 66 «Ich holte tief Luft» Mats al borde del agujero, el pecho se hincha, vaho
shot(82.8, 'C', null, L => { bhSet({ night: true, fill: 10 }); lidOpen(1.9); put(mats, BHX, 0, 1.6, PI); const b = Math.sin(clamp(L.lt / .7) * PI); actuar(mats, 0, [[0, { aLx: .2 + b * .3, aRx: .2 + b * .3, aLz: .3 + b * .3, aRz: .3 + b * .3, headX: -.2 * b, sx: b * .06 }]], { T: L.T }); cara(mats, L.T, { expr: 'determined', mouth: b > .5 ? 'o' : 'flat' }); breath(mats, L);
  onFace(mats, 5, 1, 1, 40, L.k, 4.4); }, [[.05, 'breath_in', 1]]);
// 67 «und sprang.» salta y desaparece en el agujero; salpican esquirlas
shot(83.56, 'Z', 'punch', L => { bhSet({ night: true, fill: 10 }); lidOpen(1.9); const k = clamp(L.lt / .55); put(mats, BHX, lerp(1.4, -9, k * k) + Math.sin(k * PI) * 2, lerp(1.6, -2, k), PI); actuar(mats, 0, [[0, { aLx: 2.8, aRx: 2.8, aLz: .3, aRz: .3, lLk: .6, lRk: .6 }]], { T: L.T }); cara(mats, L.T, { expr: 'scared', mouth: 'o' });
  shards(V(BHX, .1, -2), L, .35, 14, .7); cm([BHX + 5, 7, 6, BHX, 0, -2, 50], [BHX + 4.6, 7.6, 5.6, BHX, -1, -2, 52], L.k); }, [[.05, 'jump', .8], [.4, 'ice_splash', 1]]);
// 68 «Es war kalt,» abajo, oscuro: Mats temblando, abrazándose, escarcha en el borde del encuadre
shot(84.19, 'F', null, L => { darkUnder({ fill: 18 }); put(mats, 0, UY, 30, PI); actuar(mats, 0, [[0, { ...GEST.hug_self, ...shiver(L.T, 2) }]], { T: L.T }); cara(mats, L.T, { expr: 'scared', mouth: 'grimace' }); breath(mats, L); FROST = .8;
  inHand(LAMPE, mats, 'R', [0, -.4, .4], 1.2); onBody(mats, 9, 0, .1, 42, L.k, 8); }, [[.05, 'teeth_chatter', .9], [.3, 'wind_cold', .8]]);
// 69 «und ich konnte fast nichts sehen.» el haz de la linterna corta la niebla negra-azul; sombras al fondo
shot(84.93, 'W', null, L => { darkUnder({ fd: .02, fill: 4 }); put(mats, 0, UY, 30, PI + Math.sin(L.T * 2) * .4); actuar(mats, 0, [[0, { aRx: 1.4, aRe: .2, lean: .1 }]], { T: L.T }); cara(mats, L.T, { expr: 'scared' }); inHand(LAMPE, mats, 'R', [0, -.4, .4], 1.2);
  TL.intensity = 300 * (Math.sin(L.T * 31) > -.7 ? 1 : .2); TL.position.set(Math.sin(L.T * 2) * 3, UY + 4, 24); geistRing(L, V(0, UY, 30), 5, 14, 20, { up: .2 }); FROST = .5; cm([2, UY + 5, 38, 0, UY + 4, 20, 50], [1, UY + 5, 36, 0, UY + 4, 20, 48], L.k); }, [[.1, 'flashlight_flicker', .8], [.6, 'moan', .5]]);
// 70 «Doch plötzlich kamen sie von allen Seiten,» los Geister salen de la niebla por todos lados y caminan hacia él
shot(86.18, 'S', null, L => { darkUnder({ fd: .009, fill: 14 }); put(mats, 0, UY, 30, PI); actuar(mats, 0, [[0, 'recoil']], { T: L.T }); cara(mats, L.T, { expr: 'terror' }); inHand(LAMPE, mats, 'R', [0, -.4, .4], 1.2); TL.intensity = 200; TL.position.set(0, UY + 6, 30);
  geistRing(L, V(0, UY, 30), 14, 9, 16, { up: .9, walk: 1.4, headX: .1 }); cm([0, UY + 22, 46, 0, UY + 2, 30, 52], [0, UY + 20, 44, 0, UY + 2, 30, 50], L.k); }, [[.05, 'moan_crowd', 1], [.4, 'footsteps_drag', .8]]);
// 71 «mit ausgestreckten Händen.» POV de Mats: garras que se acercan a cámara (zoom lento, golpe)
shot(88.02, 'Z', 'slow', L => { darkUnder({ fd: .009, fill: 20 }); for (let i = 0; i < 3; i++) geistStand(GEIST[i], -3.2 + i * 3.2, UY, 23 + Math.abs(i - 1) * 1.6 + L.lt * 1.6, 0, L, i, { up: .55, headX: .15 }); TL.intensity = 160; TL.position.set(0, UY + 6, 33);
  cm([0, UY + 6.2, 34, 0, UY + 5.6, 20, 50], [0, UY + 6, 31, 0, UY + 5.6, 20, 46], L.k, easeIn); }, [[.1, 'moan_deep', .9]]);
// 72 «Ich machte die Augen zu.» primer plano: Mats cierra los ojos con fuerza; se oscurece
shot(89.42, 'B', null, L => { darkUnder({ fill: 20 }); put(mats, 0, UY, 30, PI); actuar(mats, 0, [[0, 'cower']], { T: L.T }); cara(mats, L.T, { eyes: 'closed', mouth: 'grimace', noBlink: true }); DARK = .5 * L.k; const h = hp(mats); cm([h.x, h.y + .4, h.z - 5.6, h.x, h.y + .3, h.z, 40], [h.x, h.y + .4, h.z - 4.6, h.x, h.y + .3, h.z, 38], L.k); }, [[.05, 'heartbeat', 1]]);
// 73 «Dann legte mir jemand eine Decke um.» una mano huesuda le pone una manta de cuadros sobre los hombros
shot(90.39, 'I', null, L => { darkUnder({ fd: .006, fill: 26 }); put(mats, 0, UY, 30, PI); actuar(mats, 0, [[0, { aLx: .9, aRx: .9, aLz: -.5, aRz: -.5, aLe: 1.6, aRe: 1.6, headX: .1 }]], { T: L.T }); cara(mats, L.T, { expr: 'confused' });
  const d = clamp(L.lt / .5); attach(DECKE, mats.spine, [0, lerp(3.2, .8, d), 0], [0, 0, 0], 1); geistStand(guenther, 1.6, UY, 27.4, -.6, L, 0, { up: .1, headX: .2 });
  actuar(guenther, 0, [[0, { aLx: 1.3, aRx: 1.3, aLz: -.3, aRz: -.4, aLe: .5, aRe: .5, lean: .2 }]], { T: L.T }); onBody(mats, 11, .5, .12, 42, L.k, 10); }, [[.2, 'cloth_wrap', 1]]);
// 74 «Unter dem Eis war kein Wasser.» plano general: calle seca bajo el techo de hielo; la luz gris baja de arriba
shot(91.76, 'R', null, L => { utSet({ fd: .004 }); put(mats, 0, UY, 30, PI); attach(DECKE, mats.spine, [0, .8, 0], [0, 0, 0], 1); cara(mats, L.T, { expr: 'gasp' }); geistRing(L, V(0, UY, 40), 6, 8, 14, { up: 0, headX: 0, seed: 7 });
  cm([10, UY + 4, 46, 0, UY + 12, 0, 54], [8, UY + 6, 44, 0, UY + 16, 0, 54], L.k); badge('cyan', 'KEIN WASSER', W / 2, H * .2, clamp((L.lt - .2) / .25)); }, [[.1, 'whoosh_soft', .5], [.4, 'drip', .6]]);
// 75 «Da war eine Stadt.» grúa: la ciudad de abajo entera, con su Rathaus, faroles fríos y gente gris
shot(92.98, 'Z', 'punch', L => { utSet({ fd: .003 }); geistRing(L, V(0, UY, 10), 16, 6, 40, { up: 0, headX: 0, walk: 1, seed: 9 }); cm([26, UY + 12, 44, 0, UY + 6, 0, 54], [30, UY + 24, 46, 0, UY + 4, -10, 56], L.k); }, [[0, 'impact_soft', .6], [.2, 'town_ambience', .6]]);
// 76 «Sie hatten Häuser.» fachadas con ventanas: Geister asomados, uno sacude una alfombra
shot(93.85, 'W', null, L => { utSet({ fd: .003, c: V(-60, UY, 0) }); for (let i = 0; i < 3; i++) geistStand(GEIST[10 + i], -60 + 4, UY, -10 + i * 9, PI / 2, L, i, { up: 0, headX: 0 }); cm([-34, UY + 9, 10, -64, UY + 10, -2, 50], [-36, UY + 9, 6, -64, UY + 10, -2, 48], L.k); }, [[.1, 'door_creak', .5]]);
// 77 «Sie hatten eine Schule.» el cartel SCHULE; niños-Geist con mochilas caminando en fila
shot(94.47, 'S', null, L => { utSet({ fd: .003, c: V(-50, UY, -20) }); [0, 3, 6, 9].forEach((g, i) => { const c = GEIST[g]; geistStand(c, -46 + L.lt * 2, UY, -14 - i * 3.6, PI + .2, L, i, { up: 0, headX: 0 }); actuar(c, 0, [[0, walkP(L.T, i)]], { T: L.T }); c.root.position.x -= L.lt * 0; });
  cm([-30, UY + 7, -6, -58, UY + 9, -20, 50], [-31, UY + 7, -8, -58, UY + 9, -20, 48], L.k); }, [[.1, 'school_bell_dull', .6]]);
// 78 «Sie hatten sogar einen Metzger.» la Metzgerei de abajo, gris; el Metzger sale con el delantal
shot(95.49, 'C', null, L => { utSet({ fd: .003, c: V(50, UY, 8) }); geistStand(duerr, 50, UY, 8, -PI / 2, L, 0, { up: 0, headX: 0 }); actuar(duerr, 0, [[0, walkP(L.T * .6, 0)]], { T: L.T }); cm([28, UY + 6, 18, 56, UY + 7, 6, 48], [30, UY + 6, 16, 56, UY + 7, 6, 46], L.k); }, [[.1, 'door_bell_dull', .6]]);
// 79 «Er war spindeldürr.» se gira de perfil: flaquísimo; al lado, foto del gordo Wamsler (comparación)
shot(96.53, 'F', null, L => { utSet({ fd: .003, c: V(50, UY, 8) }); geistStand(duerr, 50, UY, 8, PI, L, 0, { up: 0, headX: 0 }); actuar(duerr, 0, [[0, { aLx: .2, aRx: .2, aLz: .1, aRz: .1, headY: .6 }]], { T: L.T });
  onBody(duerr, 16, PI / 2 + .3, .1, 42, L.k, 14, null, 3.8); badge('cyan', 'SPINDELDÜRR', W / 2, H * .2, clamp((L.lt - .1) / .25)); }, [[.1, 'boing_thin', .7]]);
// 80 «Es waren keine Geister.» golpe: Mats entre ellos; los monstruos se quitan la capucha… y siguen siendo ellos, pero sonríen tímidos
shot(97.38, 'Z', 'punch', L => { utSet({ fd: .004 }); put(mats, 0, UY, 20, PI); attach(DECKE, mats.spine, [0, .8, 0], [0, 0, 0], 1); cara(mats, L.T, { expr: 'gasp' }); geistRing(L, V(0, UY, 20), 8, 6, 10, { up: 0, headX: 0, seed: 12 });
  cm([0, UY + 10, 36, 0, UY + 5, 18, 50], [0, UY + 9, 34, 0, UY + 5, 18, 48], L.k); badge('red', 'KEINE GEISTER', W / 2, H * .2, clamp((L.lt - .05) / .2)); }, [[0, 'hit_dark', .8]]);
// 81 «Sie waren nur blass und blau,» primeros planos encadenados: caras pálidas, venas azules
shot(98.44, 'S', null, L => { utSet({ fd: .003 }); const g = GEIST[(Math.floor(L.lt * 2.2) % 3) * 4 + 1]; geistStand(g, 0, UY, 10, 0, L, 1, { up: 0, headX: -.1 }); const h = hp(g); cm([h.x + .6, h.y + .9, h.z + 6.6, h.x, h.y + .7, h.z, 40], [h.x + .4, h.y + .9, h.z + 5.8, h.x, h.y + .7, h.z, 38], L.k); }, [[.1, 'whoosh_soft', .4]]);
// 82 «weil sie nie Sonne bekommen hatten.» miran todos hacia arriba, al techo de hielo gris y lechoso
shot(99.5, 'R', null, L => { utSet({ fd: .003 }); geistRing(L, V(0, UY, 10), 10, 3, 12, { up: .2, headX: -.8, seed: 3 }); cm([0, UY + 3, 30, 0, UY + 24, 0, 56], [0, UY + 2.5, 28, 0, UY + 30, 0, 58], L.k); }, [[.1, 'wind_low', .6]]);
// 83 «Von oben klingt es wie Stöhnen.» arriba: una niña se tapa los oídos sobre el hielo
shot(100.89, 'W', null, L => { stSet({ c: V(10, 0, 20) }); const c = KIDS[14]; put(c, 10, 0, 20, PI * .9); actuar(c, 0, [[0, { aLx: 2.3, aRx: 2.3, aLz: -.7, aRz: -.7, aLe: 2.2, aRe: 2.2, lean: .1 }]], { T: L.T }); cara(c, L.T, { expr: 'scared', mouth: 'grimace' }); unterEis(L, 10, 24, 6, { sp: 5, cols: 3 });
  onBody(c, 10, .2, .2, 44, L.k, 9); }, [[.05, 'moan_crowd', .9]]);
// 84 «Aber hier unten verstand ich die Wörter.» abajo: una Geist mujer le susurra al oído
shot(102.12, 'C', null, L => { utSet({ fd: .004 }); put(mats, 0, UY, 20, PI - .4); attach(DECKE, mats.spine, [0, .8, 0], [0, 0, 0], 1); actuar(mats, 0, [[0, 'listen']], { T: L.T }); cara(mats, L.T, { expr: 'confused' });
  geistStand(GEIST[4], -2.4, UY, 19, PI / 2 - .3, L, 0, { up: 0, headX: .2 }); actuar(GEIST[4], 0, [[0, { lean: .35, headX: .3, aRx: 1.4, aRz: -.4, aRe: 1.6 }]], { T: L.T }); onFace(mats, 6, 1, 2.4, 42, L.k, 5.4); }, [[.1, 'whisper', 1]]);
// 85 «Sie sagten:» la multitud de Geister frente a él
shot(103.78, 'I', null, L => { utSet({ fd: .004 }); geistRing(L, V(0, UY, 16), 12, 5, 12, { up: 0, headX: 0, a0: PI * .7, seed: 15 }); put(mats, 0, UY, 22, PI); cara(mats, L.T, { expr: 'neutral' }); attach(DECKE, mats.spine, [0, .8, 0], [0, 0, 0], 1);
  cm([0, UY + 8, 34, 0, UY + 5, 14, 52], [0, UY + 7.6, 32, 0, UY + 5, 14, 50], L.k); }, [[.1, 'crowd_murmur_low', .7]]);
// 86 «Bitte.» todos juntan las manos; BITTE
shot(104.46, 'F', 'punch', L => { utSet({ fd: .004 }); geistRing(L, V(0, UY, 16), 12, 5, 12, { up: 0, headX: 0, a0: PI * .7, seed: 15 }); GEIST.forEach(g => { if (g.root.visible) actuar(g, 0, [[0, { aLx: 1.5, aRx: 1.5, aLz: -.35, aRz: -.35, aLe: .7, aRe: .7, headX: .15 }]], { T: L.T }); });
  cm([0, UY + 7, 30, 0, UY + 5.4, 14, 46], [0, UY + 6.6, 29, 0, UY + 5.4, 14, 44], L.k); badge('cyan', 'BITTE', W / 2, H * .2, clamp((L.lt - .02) / .15)); }, [[0, 'whisper_crowd', 1]]);
// 87 «Dann fragte mich ein alter Mann,» Günther se acerca encorvado, con su chaqueta de botones
shot(104.91, 'W', null, L => { utSet({ fd: .004, c: V(0, UY, 20) }); geistStand(guenther, 3 - L.lt * 1.2, UY, 16 + L.lt * 1.4, -.5, L, 0, { up: 0, headX: .2 }); actuar(guenther, 0, [[0, { ...walkP(L.T * .6, 0), lean: .3 }]], { T: L.T }); onBody(guenther, 13, .3, .1, 42, L.k, 11); }, [[.1, 'footsteps_drag', .7]]);
// 88 «ob Hilde immer noch jeden Morgen klopft.» Günther hace el gesto de golpear tres veces hacia arriba; bocadillo «Hilde?»
shot(106.05, 'C', null, L => { utSet({ fd: .004 }); geistStand(guenther, 0, UY, 16, 0, L, 0, { up: 0, headX: -.2 }); const kt = [.2, .45, .7]; let d = 1; for (const t of kt) { const x = L.lt - t; if (x >= 0 && x < .2) d = Math.min(d, x / .2); }
  actuar(guenther, 0, [[0, { aRx: lerp(2.9, 2.4, d), aRz: .2, aRe: lerp(.4, 1.1, d), headX: -.4 }]], { T: L.T }); bubble(guenther, 'Hilde?', clamp((L.lt - .1) / .25), 1.6); onBody(guenther, 11, -.2, .1, 42, L.k, 10); }, [[.2, 'knock_air', .5], [.45, 'knock_air', .5], [.7, 'knock_air', .5]]);
// 89 «Er hieß wirklich Günther.» Mats boquiabierto; en la chaqueta, una plaquita: GÜNTHER
shot(107.52, 'Z', 'punch', L => { utSet({ fd: .004 }); geistStand(guenther, 0, UY, 16, .2, L, 0, { up: 0, headX: 0 }); put(mats, 5.5, UY, 19, -PI / 2 - .4); cara(mats, L.T, { expr: 'gasp' }); attach(DECKE, mats.spine, [0, .8, 0], [0, 0, 0], 1);
  badge3('tag', 'GÜNTHER', hp(guenther).add(V(0, -2.4, 1)), clamp((L.lt - .05) / .2), 1); onBody(guenther, 9, .2, .05, 40, L.k, 8, null, 3.6); }, [[0, 'ding_reveal', .8]]);
// 90 «Mein Freund zeigte mir sein Zimmer.» el amigo abre la puerta de su cuarto (el de abajo) y le hace pasar
shot(108.6, 'S', null, L => { zuSet({ deep: false }); geistStand(freund, ZIX + 6, -18, 6, -PI / 2 - .4, L, 0, { up: 0, headX: 0 }); actuar(freund, 0, [[0, { aLx: 1.2, aLz: .5, aLe: .3, aRx: .2 }]], { T: L.T }); put(mats, ZIX + 10, -18, 9, -PI / 2 - .6); attach(DECKE, mats.spine, [0, .8, 0], [0, 0, 0], 1); cara(mats, L.T, { expr: 'neutral' });
  cm([ZIX - 6, -11, 12, ZIX + 6, -14, 2, 50], [ZIX - 5, -11, 11, ZIX + 6, -14, 2, 48], L.k); }, [[.1, 'door_creak', .7]]);
// 91 «Es lag genau unter meinem.» contrapicado: a través del techo de hielo se ve la cama de Mats de arriba
shot(109.94, 'R', null, L => { zuSet({ deep: false }); put(mats, ZIX + 2, -18, 4, PI); attach(DECKE, mats.spine, [0, .8, 0], [0, 0, 0], 1); actuar(mats, 0, [[0, { headX: -.8 }]], { T: L.T }); cara(mats, L.T, { expr: 'gasp' });
  cm([ZIX + 5, -16, 10, ZIX - 6, 0, -4, 56], [ZIX + 4, -16.4, 9, ZIX - 6, 0, -4, 58], L.k); }, [[.1, 'whoosh_up', .5]]);
// 92 «Da war ein Bett.» la cama de abajo, igual que la suya pero gris
shot(111.24, 'W', null, L => { zuSet({ deep: false }); cm([ZIX - 2, -11, 8, ZIX - 8, -14, -4, 46], [ZIX - 3, -11.4, 7, ZIX - 8, -14, -4, 44], L.k); }, [[.1, 'room_tone', .5]]);
// 93 «Da war ein Stuhl.» la silla
shot(112.03, 'S', null, L => { zuSet({ deep: false }); cm([ZIX + 3, -12, 2, ZIX + 9, -14.5, -6, 44], [ZIX + 4, -12.2, 1.4, ZIX + 9, -14.5, -6, 42], L.k); }, [[.05, 'chair_creak', .5]]);
// 94 «Und auf dem Boden lag Schnee.» el suelo entero cubierto de nieve
shot(112.63, 'C', null, L => { zuSet({ deep: false }); put(freund, 0, 0, 0); freund.root.visible = false; cm([ZIX + 10, -12, 9, ZIX + 4, -17.6, 2, 48], [ZIX + 9, -12.6, 8, ZIX + 4, -17.6, 2, 46], L.k); }, [[.1, 'snow_crunch', .6]]);
// 95 «Ich wischte ihn weg.» Mats de rodillas barre la nieve con el brazo
shot(113.75, 'F', null, L => { zuSet(); const k = clamp(L.lt / .8); ZUSCHNEE.scale.x = 1 - .34 * k; ZUSCHNEE.position.x = -14.5 * .34 * k; put(mats, ZIX + 8, -18, 6, -PI / 2); actuar(mats, 0, [[0, { crouch: .55, lean: .55, lLx: 1, lRx: 1, lLk: 1.5, lRk: 1.5, aRx: 1.2 + Math.sin(L.T * 12) * .5, aRz: .4 + Math.sin(L.T * 12) * .4, aLx: .6, headX: .5 }]], { T: L.T }); cara(mats, L.T, { expr: 'determined' });
  cm([ZIX + 2, -12, 11, ZIX + 9, -17, 4, 46], [ZIX + 3, -12.4, 10, ZIX + 9, -17, 4, 44], L.k); }, [[.1, 'snow_brush', 1], [.5, 'snow_brush', .8]]);
// 96 «Darunter war Eis.» el hielo limpio aparece bajo la nieve
shot(114.69, 'I', null, L => { zuSet(); ZUSCHNEE.scale.x = .66; ZUSCHNEE.position.x = -4.9; cm([ZIX + 10, -13, 6, ZIX + 10, -18, 3, 44], [ZIX + 10, -13.6, 5.4, ZIX + 10, -18, 3, 42], L.k); }, [[.1, 'ice_creak', .7]]);
// 97 «Und unter dem Eis schwebte noch jemand.» cenital, zoom lento: bajo ese hielo, más abajo, otro Geist mucho más pálido, boca arriba
shot(115.57, 'Z', 'slow', L => { zuSet(); ZUSCHNEE.scale.x = .66; ZUSCHNEE.position.x = -4.9; lie(PALE[0], ZIX + 10, -21.4, 3, PI, L, { aLx: 2.9, aRx: 2.9, aLz: .3, aRz: .3 }); PALE[0].blob.visible = false; cara(PALE[0], L.T, {});
  cm([ZIX + 10.6, -7, 5, ZIX + 10, -22, 3, 50], [ZIX + 10.3, -11, 4, ZIX + 10, -22, 3, 42], L.k, easeIn); }, [[.1, 'moan_far', .9]]);
// 98 «Viel blasser als er.» primer plano de la cara blanca, casi transparente, ojos blancos
shot(117.46, 'C', null, L => { zuSet(); ZUSCHNEE.scale.x = .66; ZUSCHNEE.position.x = -4.9; lie(PALE[0], ZIX + 10, -21.4, 3, PI, L, { aLx: 2.9, aRx: 2.9 }); PALE[0].blob.visible = false; const h = hp(PALE[0]); cm([h.x + .3, h.y + 6, h.z + 1.4, h.x, h.y, h.z, 40], [h.x + .2, h.y + 5.2, h.z + 1.1, h.x, h.y, h.z, 38], L.k); }, [[.1, 'moan_far', .6]]);
// 99 «Mit ausgestreckten Händen.» las manos pálidas apretadas contra el hielo desde abajo
shot(118.62, 'S', null, L => { zuSet(); ZUSCHNEE.scale.x = .66; ZUSCHNEE.position.x = -4.9; lie(PALE[0], ZIX + 10, -20.4 - Math.max(0, Math.sin(L.T * 3)) * .2, 3, PI, L, { aLx: 3.0, aRx: 3.0, aLz: .45, aRz: .45 }); PALE[0].blob.visible = false; cm([ZIX + 11, -13, 2, ZIX + 10, -18.6, 4, 42], [ZIX + 10.8, -13.6, 2.4, ZIX + 10, -18.6, 4, 40], L.k); }, [[.1, 'hand_ice', .9]]);
// 100 «Mein Freund schob den Schnee zurück.» el amigo empuja la nieve con las dos manos y lo tapa
shot(119.67, 'W', null, L => { zuSet(); const k = clamp(L.lt / 1.1); ZUSCHNEE.scale.x = .66 + .34 * k; ZUSCHNEE.position.x = -4.9 * (1 - k); geistStand(freund, ZIX + 4 + k * 4, -18, 3, PI / 2, L, 0, { up: 0, headX: .4 }); actuar(freund, 0, [[0, { ...GEST.push, crouch: .4 }]], { T: L.T });
  put(mats, ZIX + 12, -18, 9, -PI * .8); cara(mats, L.T, { expr: 'shock' }); attach(DECKE, mats.spine, [0, .8, 0], [0, 0, 0], 1); cm([ZIX - 2, -11, 12, ZIX + 8, -15, 3, 48], [ZIX - 1, -11.4, 11, ZIX + 8, -15, 3, 46], L.k); }, [[.1, 'snow_push', 1]]);
// 101 «Er konnte mich nicht ansehen.» el amigo de espaldas, la cabeza gacha
shot(121.26, 'F', null, L => { zuSet({ deep: false }); geistStand(freund, ZIX + 6, -18, 3, PI * .15, L, 0, { up: 0, headX: .55 }); actuar(freund, 0, [[0, 'slump']], { T: L.T }); onBody(freund, 11, PI + .5, .14, 42, L.k, 9.5); }, [[.1, 'sad_note', .5]]);
// 102 «Er sagte nur:» primer plano lateral del amigo, mirando al suelo
shot(122.39, 'C', null, L => { zuSet({ deep: false }); geistStand(freund, ZIX + 6, -18, 3, PI * .15, L, 0, { up: 0, headX: .45 }); actuar(freund, 0, [[0, { headX: .45, lean: .1 }]], { T: L.T }); const h = hp(freund); cm([h.x + 3.6, h.y + .2, h.z + 3.2, h.x, h.y + .3, h.z, 40], [h.x + 3.2, h.y + .2, h.z + 2.8, h.x, h.y + .3, h.z, 38], L.k); }, [[.1, 'breath_out', .4]]);
// 103 «Man gewöhnt sich daran.» zoom lento hacia su cara; braam
shot(123.07, 'Z', 'slow', L => { zuSet({ deep: false }); geistStand(freund, ZIX + 6, -18, 3, PI * .3, L, 0, { up: 0, headX: .3 }); const h = hp(freund); cm([h.x + 2.4, h.y + .4, h.z + 5, h.x, h.y + .4, h.z, 44], [h.x + 1.4, h.y + .4, h.z + 3.2, h.x, h.y + .4, h.z, 38], L.k, easeIn); }, [[.1, 'wind_low', .6]]);
