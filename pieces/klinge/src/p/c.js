// ===== C: la transformación, el peñasco, el Kerker y el dragón (100,5 – 163,2 s) =====
// 86 «Und dann begann mein rostiges Schwert,» de noche junto a la hoguera, miro la espada: tiembla
shot(100.48, 'B', null, L => { waSet({ night: true, fill: 12 }); show(FEUER, WAX + 2, 0, 3, 0); sit(held, WAX - 1.6, 1.4, 2, .9, L, { aRx: 1.2, aRe: .9, aLx: .9, aLe: 1.3, headX: .25 }); holdSw(HSW, held, 'R', 2.2, { rz: Math.sin(L.T * 40) * .03 * L.k }); cara(held, L.T, { expr: 'confused' });
  HSW.userData.morph(.15); onBody(held, 13, .5, .16, 42, L.k, 12, .4, 3.4); }, [[.1, 'campfire', .7], [.6, 'metal_rattle', .5]]);
// 87 «sich zu verwandeln.» la espada se eleva sola de mis manos, girando, con grietas rojas
shot(101.93, 'S', null, L => { waSet({ night: true, fill: 12 }); show(FEUER, WAX + 2, 0, 3, 0); sit(held, WAX - 1.6, 1.4, 2, .9, L, { aRx: .6, aLx: .6, aLe: .6, aRe: .6, lean: -.15, headX: -.3 }); cara(held, L.T, { expr: 'shock', mouth: 'o' });
  const k = easeOut(L.k); show(HSW, WAX + .2, 5 + k * 2.5, 2.4, L.T * 3, 1.3); HSW.userData.morph(.2 + k * .15); RL.color.setHex(0xff3a2a); RL.intensity = 20 * k; RL.position.set(WAX + .2, 7, 3); aura(L, V(WAX + .2, 6 + k * 2.5, 2.4), 0xff3a2a, 40, 1.2);
  cm([WAX - 3, 4, 14, WAX, 6.5, 2.4, 44], [WAX - 3, 4, 13, WAX, 7, 2.4, 42], L.k); }, [[.05, 'magic_rise', .9]]);
// 88 «Der Rost bröckelte ab,» el óxido cae a trozos
shot(102.63, 'W', null, L => { waSet({ night: true, fill: 12 }); show(HSW, WAX + .2, 7.5, 2.4, .4 + L.T * .4, 1.4); HSW.rotation.z = .25; HSW.userData.morph(.35 + L.k * .3); rustFall(L, HSW, 0, 40); RL.color.setHex(0xff3a2a); RL.intensity = 16; RL.position.set(WAX + .2, 9, 4);
  const m = swMid(HSW); cm([m.x + 3, m.y, m.z + 6, m.x, m.y, m.z, 42], [m.x + 2.6, m.y + .2, m.z + 5.4, m.x, m.y, m.z, 40], L.k); }, [[.05, 'rust_crumble', 1], [.5, 'rust_crumble', .7]]);
// 89 «die Klinge wurde schwarz,» la hoja ya negra brillante
shot(103.92, 'Z', null, L => { waSet({ night: true, fill: 12 }); show(HSW, WAX + .2, 7.5, 2.4, .9, 1.4); HSW.rotation.z = .25; HSW.userData.morph(lerp(.7, .9, L.k)); HSW.userData.rm.opacity = 0; RL.color.setHex(0xff3a2a); RL.intensity = 10; RL.position.set(WAX + .2, 9, 4);
  const m = swMid(HSW); cm([m.x - 2.5, m.y - 1, m.z + 5, m.x, m.y + .3, m.z, 40], [m.x - 2.2, m.y - .8, m.z + 4.6, m.x, m.y + .3, m.z, 38], L.k); }, [[.05, 'dark_whoosh', .8]]);
// 90 «und seltsame rote Zeichen» las runas rojas se encienden una a una
shot(104.76, 'F', null, L => { waSet({ night: true, fill: 12 }); show(HSW, WAX + .2, 7.5, 2.4, .9, 1.4); HSW.rotation.z = .25; HSW.userData.morph(1); HSW.userData.rm.opacity = clamp(L.lt / .8); RL.color.setHex(0xff2a2a); RL.intensity = 18 * clamp(L.lt / .8); RL.position.set(WAX + .2, 8, 4);
  const m = swMid(HSW); cm([m.x + 1.5, m.y + .5, m.z + 4.5, m.x, m.y + .2, m.z, 40], [m.x + 1.2, m.y + .4, m.z + 4, m.x, m.y + .2, m.z, 38], L.k); }, [[.05, 'rune_glow', 1], [.4, 'heartbeat', .7]]);
// 91 «leuchteten darauf auf.» mi cara iluminada en rojo desde abajo
shot(105.9, 'C', null, L => { waSet({ night: true, fill: 6 }); show(FEUER, WAX + 2, 0, 3, 0); put(held, WAX - 1.6, 0, 2, .9); actuar(held, 0, [[0, { aRx: 1.6, aRe: 1.2, aLx: 1.4, aLe: 1.4, headX: .15 }]], { T: L.T }); holdSw(blackSw(), held, 'R', 2.4); cara(held, L.T, { expr: 'shock', mouth: 'o' }); swGlow(L, 1.4);
  onFace(held, 5, -.3, -.7, 40, L.k, 4.5); }, [[.1, 'magic_hum', .8]]);
// 92 «Zeichen,» las runas en primerísimo plano
shot(107.18, 'S', null, L => { waSet({ night: true, fill: 6 }); show(HSW, WAX + .2, 7.5, 2.4, .9, 1.4); HSW.rotation.z = .25; HSW.userData.morph(1); RL.color.setHex(0xff2a2a); RL.intensity = 18; RL.position.set(WAX + .2, 8, 4);
  const m = swMid(HSW); cm([m.x + .8, m.y + 1.2, m.z + 2.6, m.x, m.y + 1, m.z, 36], [m.x + .8, m.y + .4, m.z + 2.4, m.x, m.y + .2, m.z, 36], L.k); });
// 93 «die niemand in der ganzen Stadt lesen konnte.» el guardián del altar mira la espada y se encoge de hombros; gente con «?»
shot(107.73, 'W', null, L => { stSet({ c: V(0, 0, 10) }); put(held, -2.4, 0, 12, .5); actuar(held, 0, [[0, { aRx: 1.5, aRe: .4, aLx: .3 }]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.5); cara(held, L.T, { expr: 'worried' }); swGlow(L, .6);
  put(waechter, 2.2, 0, 13, -.7); actuar(waechter, 0, [[0, { aRx: 1.0, aRe: 1.6 }], [.6, GEST.shrug]], { T: L.T }); cara(waechter, L.T, { expr: 'confused' }); [VOLK[6], VOLK[9]].forEach((c, i) => { put(c, (i ? 5.5 : -6), 0, 8, i ? -.4 : .4); actuar(c, 0, [[0, GEST.think]], { T: L.T }); cara(c, L.T + i, { expr: 'confused' }); badge3('q', '?', hp(c).add(V(0, 2.4, 0)), (L.lt - .2 - i * .15) / .2, .7); });
  cm([0, 6, 30, 0, 4.6, 11, 44], [0, 6, 28.5, 0, 4.6, 11, 42], L.k); }, [[.3, 'hmm', .7]]);
// 94 «Vier Monate später» la plaza, un título de juego: 4 MONATE SPÄTER
shot(109.63, 'F', null, L => { stSet({ c: V(0, 0, 0), sh: 70 }); ALT.set('idle', 1, L.T); plazaCrowd(L, 14, 'walk', { r0: 16, r1: 34 }); cm([0, 20, 60, 0, 10, -20, 48], [0, 18, 56, 0, 10, -20, 46], L.k); panel('4 MONATE SPÄTER', null, 'y', L.lt / .2); }, [[.05, 'whoosh_up', .7], [.2, 'crowd_murmur', .4]]);
// 95 «lag mein Multiplikator bei fünfhundert.» yo con la espada negra al hombro, panel CURSED BLADE ×500
shot(110.7, 'Z', null, L => { stSet({ c: V(0, 0, 20) }); put(held, 0, 0, 20, 0); actuar(held, 0, [[0, raiseP({ aRx: 2.8 })]], { T: L.T }); holdSw(blackSw(), held, 'R', .2); grin(held, L.T); swGlow(L, 1); aura(L, swMid(HSW), 0xff2a2a, 40, 1.2);
  onBody(held, 15, .2, .02, 44, L.k, 14, .1); panel('VERFLUCHTE KLINGE', '×' + countUp(10, 500, L.lt / .7), 'r', L.lt / .2, { vc: '#ff4a4a' }); }, [[.05, 'counter', .7], [.7, 'dark_hit', .8]]);
// 96 «Mit einem einzigen Schlag» frente al peñasco del patio (lleno de marcas de golpes), levanto la espada
shot(112.07, 'W', null, L => { stSet({ c: V(36, 0, -60) }); ST.PUP.forEach(d => d.visible = false); put(held, 36, 0, -51.5, PI); const k = clamp(L.lt * .5); actuar(held, 0, [[0, swingP(k * .7)]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.5); cara(held, L.T, { expr: 'determined' }); swGlow(L, 1);
  cm([58, 8, -40, 36.5, 4.5, -55.5, 44], [58.5, 8, -40.5, 36.5, 4.5, -55.5, 42], L.k); }, [[.3, 'sword_draw', .7]]);
// 97 «spaltete ich einen Felsen,» el peñasco se parte en dos con un destello rojo
shot(113.2, 'Z', 'punch', L => { stSet({ c: V(36, 0, -60) }); ST.PUP.forEach(d => d.visible = false); FELS.split(easeOut(clamp((L.lt - .12) / .6))); put(held, 36, 0, -51.5, PI); actuar(held, 0, [[0, swingP(clamp(.36 + L.lt))]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.5); cara(held, L.T, { expr: 'angry', mouth: 'grimace' }); swGlow(L, 1.5);
  sparks(L, V(36, 4, -58), .1, { n: 80, col: 0xff3a2a, v: 10, s: .4 }); rocks(L, V(36, 3, -60), .12, 12, 1); dust(V(36, 0, -60), .15, L.lt, 10, 1.4); cm([59, 9, -40, 36.5, 4, -56, 46], [59.5, 9.5, -39.5, 36.5, 4, -56, 48], L.k); }, [[.1, 'whoosh_big', 1], [.15, 'rock_split', 1]]);
// 98 «an dem sogar der Ritter gescheitert war.» el caballero, al lado, deja caer la espada; boquiabierto
shot(114.35, 'C', null, L => { stSet({ c: V(36, 0, -60) }); FELS.split(1); put(ritter, 42, 0, -52, -2.3); actuar(ritter, 0, [[0, GEST.shock]], { T: L.T }); show(RSW, 42.5, .2, -50.5, 0, 1).rotation.set(PI / 2, 0, .3); if (ritter.props.visor) ritter.props.visor.rotation.x = -1.2; cara(ritter, L.T, { expr: 'shock', mouth: 'o' });
  onBody(ritter, 12, -.1, .08, 42, L.k, 11); }, [[.1, 'metal_drop', .9], [.3, 'gasp', .6]]);
// 99 «Aber vom König war ich» miro hacia el castillo: la espada de oro brilla en lo alto
shot(115.88, 'W', null, L => { stSet({ gold: true, c: V(0, 0, 10) }); put(held, 0, 0, 14, PI); actuar(held, 0, [[0, { headX: -.35, aRx: .3 }]], { T: L.T }); holdSw(blackSw(), held, 'R', .5); swGlow(L, .5);
  cm([3, 4, 24, 0, 30, -120, 46], [3, 4.5, 22, 0, 34, -120, 46], L.k); }, [[.1, 'wind', .5]]);
// 100 «immer noch meilenweit entfernt.» el rey en el balcón del castillo, lejísimos
shot(117.0, 'S', null, L => { stSet({ gold: true, c: V(0, 0, -100), sh: 80 }); put(koenig, 0, 30.8, -116, 0); actuar(koenig, 0, [[0, GEST.cross]], { T: L.T }); cara(koenig, L.T, { expr: 'smug' }); show(KSW, 3, 31, -114.5, 0, 1.2).rotation.z = .3;
  cm([0, 27, -76, 0, 33.5, -116, 26], [0, 27.5, -79, 0, 33.5, -116, 24], L.k); }, [[.1, 'fanfare_far', .5]]);
// 101 «Fünfhundert gegen vierzigtausend.» panel de comparación
shot(118.02, 'Z', 'punch', L => { stSet({ gold: true, c: V(0, 0, 10) }); put(held, 0, 0, 14, .3); actuar(held, 0, [[0, { aRx: .5, aRe: .4 }]], { T: L.T }); holdSw(blackSw(), held, 'R', .6); cara(held, L.T, { expr: 'determined' }); swGlow(L, .6);
  onBody(held, 15, .3, .1, 42, L.k, 14); panel('VERGLEICH', 'DU ×500   KÖNIG ×40.000', 'y', L.lt / .2, { vs: 52, w: 760 }); }, [[.05, 'impact', .7]]);
// 102 «Eines Nachts,» luna llena sobre el bosque y el molino viejo
shot(119.61, 'B', null, L => { waSet({ night: true }); cm([WAX + 10, 6, 20, WAX + 34, 18, -46, 44], [WAX + 10, 6.5, 18, WAX + 34, 19, -46, 42], L.k); }, [[.1, 'owl', .7], [.2, 'wind_night', .5]]);
// 103 «als ich ein starkes Monster jagte,» persigo a un lobo de piedra junto al molino
shot(120.19, 'W', null, L => { waSet({ night: true, c: V(WAX + 26, 0, -30) }); const w = WOLF[1]; show(w.g, WAX + 24 + L.lt * 6, 0, -22 - L.lt * 4, 2.2, 1); w.run(L.T); caminar(held, L.lt, { x: WAX + 16, z: -18, ry: 2.2, run: true, T: L.T }); holdSw(blackSw(), held, 'R', 1.1); cara(held, L.T, { expr: 'determined' }); swGlow(L, .8);
  cm([WAX + 36, 6, -16, WAX + 21, 3.5, -22, 46], [WAX + 37, 6, -18, WAX + 23, 3.5, -24, 46], L.k); }, [[.05, 'run_steps', .7], [.3, 'growl', .6]]);
// 104 «brach plötzlich der Boden» el suelo se agrieta bajo mis pies
shot(121.79, 'C', 'punch', L => { waSet({ night: true, c: V(WAX + 26, 0, -30) }); WA.LOCH.visible = L.lt > .4; put(held, WAX + 26, 0, -30, 2.4); actuar(held, 0, [[0, L.lt < .4 ? runP(L.T, 0) : GEST.shock]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.1); cara(held, L.T, { expr: 'shock', mouth: 'o' }); dust(V(WAX + 26, 0, -30), .3, L.lt, 12, 1.4); SHAKE = .6;
  cm([WAX + 33, 5.5, -36, WAX + 26, 3.4, -30, 46], [WAX + 33.4, 5.5, -36.4, WAX + 26, 3.4, -30, 46], L.k); }, [[.05, 'crack_ground', 1], [.4, 'rumble', .8]]);
// 105 «unter mir ein.» caigo por el agujero (vista cenital)
shot(122.7, 'R', null, L => { waSet({ night: true, c: V(WAX + 26, 0, -30) }); WA.LOCH.visible = true; const k = easeIn(clamp(L.lt / .8)); put(held, WAX + 26, -k * 8, -30, 0); actuar(held, 0, [[0, { aLx: 2.8, aRx: 2.8, aLz: .6, aRz: .6, lLx: .5, lRx: -.3, lLk: .6, lRk: .6 }]], { T: L.T }); cara(held, L.T, { expr: 'shock', mouth: 'grimace' }); held.blob.visible = false;
  cm([WAX + 26.5, 16, -27, WAX + 26, 0, -30, 50], [WAX + 26.5, 18, -27.5, WAX + 26, -2, -30, 50], L.k); }, [[.05, 'fall_scream', .8], [.1, 'rocks_fall', .7]]);
// 106 «Ich stürzte unter der alten Mühle» caigo por el aire oscuro, con el rayo de luna
shot(123.62, 'S', null, L => { keSet({ fill: 8 }); const k = clamp(L.lt / 1.3); put(held, KEX, lerp(27, 4, easeIn(k)), 22, L.lt * 2); held.root.rotation.x = .3; actuar(held, 0, [[0, { aLx: 2.6, aRx: 2.4, aLz: .8, aRz: .8, lLx: .6, lRx: -.2, lLk: .8, lRk: .4 }]], { T: L.T }); cara(held, L.T, { expr: 'shock', mouth: 'grimace' }); held.blob.visible = false;
  for (let i = 0; i < 6; i++) show(ROCKS[i], KEX + Math.sin(i * 2) * 3, lerp(29, 2, easeIn(clamp(k * 1.1 - i * .05))), 22 + Math.cos(i * 3) * 3, i + L.T, .6);
  cm([KEX + 10, 10, 34, KEX, 12, 20, 50], [KEX + 10, 8, 34, KEX, 8, 20, 50], L.k); }, [[.05, 'fall_whoosh', 1]]);
// 107 «in einen versteckten Kerker.» aterrizo en el suelo de piedra: polvo; la sala se pierde en la oscuridad
shot(124.9, 'Z', 'punch', L => { keSet({ fill: 10 }); put(held, KEX, 0, 22, PI); actuar(held, 0, [[0, { crouch: lerp(.9, .4, clamp(L.lt / .6)), lLx: 1.1, lLk: 1.4, lRx: .2, lRk: 1.2, lean: .4, aRx: .4, aLx: 1.2, aLz: .5 }]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.4); cara(held, L.T, { expr: 'determined', mouth: 'grimace' }); swGlow(L, .8);
  dust(V(KEX, 0, 22), 0, L.lt, 14, 1.6); cm([KEX + 4, 3, 36, KEX, 4, 10, 46], [KEX + 3.5, 3.2, 35, KEX, 4, 10, 44], L.k); }, [[0, 'land_heavy', 1], [.2, 'cave_echo', .7]]);
// 108 «Darin hingen uralte,» las antorchas se encienden una tras otra a lo largo de la sala
shot(126.38, 'W', null, L => { keSet({ fill: 10 }); KE.TL.forEach((l, i) => l.userData.base = 220 * clamp((L.lt - (i >> 1) * .12) / .2)); put(held, KEX, 0, 22, PI); actuar(held, 0, [[0, { aRx: .8, aRe: .4, headY: Math.sin(L.T) * .4 }]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.2); cara(held, L.T, { expr: 'shock', mouth: 'o' }); swGlow(L, .8);
  cm([KEX - 4, 6, 34, KEX, 7, -30, 50], [KEX - 4, 6.5, 32, KEX, 7, -30, 48], L.k); }, [[.05, 'torch_ignite', .8], [.3, 'torch_ignite', .6], [.6, 'torch_ignite', .6]]);
// 109 «legendäre Waffen an den Wänden.» travelling por la pared llena de armas antiguas
shot(127.58, 'S', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); cm([KEX + 19, 13, 16 - L.lt * 6, KEX + 29, 13, 8 - L.lt * 6, 44], [KEX + 19, 13, 10 - L.lt * 6, KEX + 29, 13, 2 - L.lt * 6, 44], L.k); }, [[.05, 'whoosh_soft', .5], [.3, 'metal_ring', .4]]);
// 110 «Und auf jeder leuchteten genau dieselben roten Zeichen» las runas de las armas brillan, pulsando
shot(128.72, 'Z', null, L => { keSet({ fill: 8 }); KE.TL.forEach(l => l.userData.base = 220); const p = firstWeapR().getWorldPosition(V(0, 0, 0)); RUNEM.forEach(m => { if (m !== HSW.userData.rm) m.opacity = .6 + Math.sin(L.T * 6) * .4; }); RL.color.setHex(0xff2a2a); RL.intensity = 8; RL.position.copy(p).add(V(-3, 0, 0));
  cm([p.x - 9, p.y + 1, p.z + 3, p.x, p.y + 1, p.z, 40], [p.x - 8, p.y + 1, p.z + 2.4, p.x, p.y + 1, p.z, 38], L.k); }, [[.05, 'rune_glow', .9], [.5, 'heartbeat', .6]]);
// 111 «wie auf meinem Schwert.» mi espada pulsa al mismo ritmo, las armas de las paredes detrás
shot(130.3, 'C', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); RUNEM.forEach(m => m.opacity = .6 + Math.sin(L.T * 6) * .4); put(held, KEX + 18, 0, 10, PI / 2 + .3); actuar(held, 0, [[0, { aRx: 1.6, aRz: -.2, aRe: 1.3 }]], { T: L.T }); holdSw(blackSw(), held, 'R', 2.2); HSW.userData.rm.opacity = .6 + Math.sin(L.T * 6) * .4; cara(held, L.T, { expr: 'shock', mouth: 'o' }); swGlow(L, 1 + Math.sin(L.T * 6) * .4);
  onBody(held, 11, -.4, .08, 42, L.k, 10); }, [[.05, 'heartbeat', .8]]);
// 112 «Plötzlich leuchteten in der Dunkelheit» el fondo de la sala, negro; me giro
shot(132.12, 'W', 'slow', L => { keSet({ fill: 8 }); KE.TL.forEach(l => l.userData.base = 220); put(held, KEX, 0, 14, PI + Math.sin(L.T) * .1); actuar(held, 0, [[0, guardP()]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.4); swGlow(L, .8);
  cm([KEX + 6, 5, 26, KEX + 1.5, 6, -60, 46], [KEX + 5.5, 5, 24, KEX + 1.5, 7, -60, 42], L.k); });
// 113 «zwei riesige rote Augen auf.» dos ojos rojos se abren en la oscuridad
shot(133.6, 'C', 'slow', L => { keSet({ fill: 0 }); KE.TL.forEach(l => l.userData.base = 60); const D = drAt(-70); D.pose(L.T, { lower: .55, glow: 0, eyeL: clamp((L.lt - .3) / .5) }); D.eyes.forEach(e => e.scale.y = clamp((L.lt - .3) / .4) + .02); KE.RED.intensity = 60 * clamp((L.lt - .4) / .6);
  drCam(L, 40, 0, 1, 40, 28); }, [[.3, 'eyes_open', 1], [.6, 'low_drone', .8]]);
// 114 «Der Boden bebte,» cae polvo del techo, me tambaleo
shot(135.23, 'R', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); SHAKE = 1; put(held, KEX, 0, 14, PI); actuar(held, 0, [[0, GEST.brace]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.4); cara(held, L.T, { expr: 'shock', mouth: 'grimace' }); swGlow(L, .8);
  for (let i = 0; i < 8; i++) { const k = (L.lt * 1.6 + i * .13) % 1; show(ROCKS[i], KEX + Math.sin(i * 2.3) * 8, 28 - k * 28, 14 + Math.cos(i * 1.7) * 8, i + L.T * 3, .5); } dust(V(KEX, 12, 10), 0, L.lt, 10, 1.6);
  onBody(held, 12, .3, .1, 44, L.k, 11); }, [[.02, 'rumble', 1], [.2, 'rocks_fall', .7]]);
// 115 «und ein legendärer Drache kam heraus.» el dragón sale de la oscuridad, contrapicado, alas abriéndose
shot(135.87, 'Z', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); const D = drAt(-42 + L.lt * 8); D.pose(L.T, { lower: .1, wing: easeOut(clamp(L.lt / 1.4)) * .8, open: .25 }); D.walk(L.T); KE.RED.intensity = 90; SHAKE = .3;
  put(held, KEX, 0, -2, PI); actuar(held, 0, [[0, GEST.recoil]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.4); swGlow(L, .8);
  cm([KEX + 7, 3, 10, KEX, 13, -40, 56], [KEX + 7, 2.5, 8, KEX, 14, -40, 56], L.k); }, [[.05, 'dragon_step', 1], [.4, 'dragon_roar', 1], [.8, 'wings', .7]]);
// 116 «Es war derselbe Drache,» la cabeza del dragón de cerca, vetas rojas, gruñido
shot(137.69, 'W', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); const D = drAt(-60); D.pose(L.T, { lower: .2, open: .15 }); KE.RED.intensity = 60;
  drCam(L, 24, .7, 1, 42, 22); }, [[.05, 'dragon_growl', .9]]);
// 117 «der einst die Vorfahren des Königs herausgefordert hatte.» recuerdo en sepia: un rey antiguo con la espada de oro frente al dragón, en la plaza
shot(138.84, 'F', null, L => { stSet({ c: V(0, 0, 10), sh: 70 }); GRAY = .25; TINT = 'rgba(140,100,40,.28)'; show(DR.g, 0, 0, -20, 0, 1); DR.pose(L.T, { lower: .2, wing: .9, open: .6, raise: .5 });
  put(koenig, 0, 0, 18, PI); actuar(koenig, 0, [[0, raiseP()]], { T: L.T }); holdSw(KSW, koenig, 'R', .1); SL.color.setHex(0xffd060); SL.intensity = 100; SL.position.copy(swTip(KSW));
  cm([14, 6, 40, 0, 16, -6, 50], [13, 6, 38, 0, 16, -6, 50], L.k); }, [[.05, 'flashback', .8], [.4, 'dragon_roar', .6], [.6, 'sword_clang', .5]]);
// 118 «Ich hob mein Schwert,» alzo la espada negra: las runas arden
shot(140.91, 'C', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); put(held, KEX, 0, -2, PI); const k = easeOut(clamp(L.lt / .4)); actuar(held, 0, [[0, raiseP({ aRx: lerp(1.2, 2.9, k) })]], { T: L.T }); holdSw(blackSw(), held, 'R', .2); cara(held, L.T, { expr: 'determined', mouth: 'grimace' }); swGlow(L, 1.6); aura(L, swMid(HSW), 0xff2a2a, 40, 1);
  onBody(held, 14, .45, .02, 44, L.k, 13, .35); }, [[.05, 'sword_draw', 1], [.2, 'rune_glow', .7]]);
// 119 «denn ich dachte, das wäre mein Ende.» primer plano: sudor, miedo; la sombra del dragón encima
shot(141.82, 'S', 'slow', L => { keSet({ fill: 8 }); KE.TL.forEach(l => l.userData.base = 180); put(held, KEX, 0, -2, PI); actuar(held, 0, [[0, raiseP()]], { T: L.T }); holdSw(blackSw(), held, 'R', .2); cara(held, L.T, { expr: 'worried', mouth: 'grimace' }); sweat(held, L.T); swGlow(L, 1.2); KE.RED.intensity = 75;
  onFace(held, 5.4, -.2, .4, 40, L.k, 4.4); DARK = .1 * L.k; }, [[.1, 'heartbeat', 1]]);
// 120 «Aber statt mich anzugreifen,» la cabeza del dragón baja hacia mí… y se detiene
shot(143.32, 'W', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); const D = drAt(-28); D.pose(L.T, { lower: lerp(.3, .75, easeOut(L.k)), open: .1 }); KE.RED.intensity = 60; put(held, KEX, 0, -2, PI); actuar(held, 0, [[0, raiseP()]], { T: L.T }); holdSw(blackSw(), held, 'R', .2); swGlow(L, 1.2);
  cm([KEX + 16, 5, 8, KEX, 8, -12, 50], [KEX + 15, 5, 7, KEX, 8, -12, 48], L.k); }, [[.05, 'dragon_breath', .8]]);
// 121 «starrte er auf mein Schwert.» desde detrás de la cabeza del dragón: mi espada con sus runas
shot(144.48, 'C', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); const D = drAt(-28); D.pose(L.T, { lower: .75, open: .1 }); put(held, KEX, 0, -2, PI); actuar(held, 0, [[0, raiseP()]], { T: L.T }); holdSw(blackSw(), held, 'R', .2); cara(held, L.T, { expr: 'worried' }); swGlow(L, 1.4);
  const e = DR.eyeP(), m = swMid(HSW); cm([e.x + 12, e.y + 1, e.z + 4, m.x, m.y - 1, m.z, 46], [e.x + 11.5, e.y + 1, e.z + 4.5, m.x, m.y - 1, m.z, 44], L.k); }, [[.1, 'low_drone', .7]]);
// 122 «Seine riesigen roten Augen wurden groß.» los ojos del dragón se abren enormes
shot(145.79, 'Z', 'punch', L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); const D = drAt(-28); D.pose(L.T, { lower: .75, wide: L.lt > .15, eyeL: 1.6 }); KE.RED.intensity = 75;
  drCam(L, 22, .15, 1.5, 36, 20); }, [[.12, 'dramatic_hit', 1]]);
// 123 «Dann kam er langsam auf mich zu.» el dragón avanza despacio, yo pequeño delante
shot(147.89, 'S', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); const D = drAt(-34 + L.lt * 4); D.pose(L.T, { lower: .45 }); D.walk(L.T * .7); KE.RED.intensity = 60; SHAKE = .2;
  put(held, KEX, 0, 0, PI); actuar(held, 0, [[0, guardP()]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.4); swGlow(L, 1);
  cm([KEX - 14, 4, 14, KEX, 8, -14, 50], [KEX - 13.5, 4, 13, KEX, 8, -13, 50], L.k); }, [[.1, 'dragon_step', .8], [.6, 'dragon_step', .8]]);
// 124 «Woher hast du dieses Schwert?» el dragón habla, voz profunda; la mandíbula se mueve con las palabras
shot(149.19, 'C', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); const D = drAt(-28); D.pose(L.T, { lower: .65, open: talkJaw(L.T, 149.19, 150.31), eyeL: 1.2 }); KE.RED.intensity = 66;
  drCam(L, 26, .55, 2, 42, 24); }, [[.05, 'dragon_rumble', .7]]);
// 125 «Ich wich einen Schritt zurück.» retrocedo un paso
shot(150.48, 'W', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); const k = easeOut(clamp(L.lt / .5)); put(held, KEX, 0, 0 + k * 2, PI); actuar(held, 0, [[0, { ...GEST.recoil, aRx: 1.2 }]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.3); cara(held, L.T, { expr: 'worried', mouth: 'o' }); swGlow(L, 1);
  onBody(held, 13, .5, .08, 44, L.k, 12, .4); }, [[.1, 'footstep_stone', .8]]);
// 126 «Der Drache senkte seinen gewaltigen Kopf» la cabeza baja hasta mi altura
shot(151.72, 'S', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); const D = drAt(-26); D.pose(L.T, { lower: lerp(.6, 1, easeInOut(clamp(L.lt / 1.2))) }); KE.RED.intensity = 66; put(held, KEX, 0, 2, PI); actuar(held, 0, [[0, guardP()]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.4); cara(held, L.T, { expr: 'worried' }); swGlow(L, 1);
  cm([KEX + 18, 6, 4, KEX, 6, -6, 48], [KEX + 17, 5, 3, KEX, 5, -6, 46], L.k); }, [[.1, 'dragon_breath', .8]]);
// 127 «und sah mir direkt in die Augen.» cara a cara de perfil: su ojo enorme y mi cara
shot(153.2, 'C', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); const D = drAt(-26); D.pose(L.T, { lower: 1, eyeL: 1.2 }); KE.RED.intensity = 66; put(held, KEX, 0, 2, PI); actuar(held, 0, [[0, guardP({ headX: -.1 })]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.4); cara(held, L.T, { expr: 'shock', mouth: 'o' }); swGlow(L, 1);
  const h = hp(held), s = DR.snoutP(); const mid = h.clone().lerp(s, .6); cm([mid.x + 13.5, mid.y + 1, mid.z + 3, mid.x, mid.y, mid.z, 50], [mid.x + 13, mid.y + 1, mid.z + 3, mid.x, mid.y, mid.z, 48], L.k); }, [[.1, 'heartbeat', .8]]);
// 128 «Dann öffnete er langsam sein Maul.» la mandíbula se abre: dientes, brillo rojo en la garganta
shot(154.79, 'Z', 'slow', L => { keSet({ fill: 8 }); KE.TL.forEach(l => l.userData.base = 200); const D = drAt(-26); D.pose(L.T, { lower: 1, open: easeInOut(clamp(L.lt / 1.4)) * .9 }); KE.RED.intensity = 75;
  drCam(L, 26, .3, 1, 44, 23); }, [[.1, 'jaw_creak', .9], [.6, 'fire_build', .8]]);
// 129 «Ich war sicher, jetzt würde er mich verbrennen.» cierro los ojos y me encojo; la luz roja crece
shot(156.29, 'S', null, L => { keSet({ fill: 6 }); KE.TL.forEach(l => l.userData.base = 180); put(held, KEX, 0, 2, PI); actuar(held, 0, [[0, GEST.cower]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.4); cara(held, L.T, { expr: 'cry', eyes: 'closed', mouth: 'grimace' }); sweat(held, L.T);
  RL.color.setHex(0xff4a1a); RL.intensity = 15 + L.k * 50; RL.position.copy(hp(held)).add(V(0, 2, -4)); onFace(held, 5.6, -.6, .5, 40, L.k, 4.8); TINT = `rgba(180,40,0,${(L.k * .25).toFixed(3)})`; }, [[.1, 'fire_build', 1], [.8, 'heartbeat', .8]]);
// 130 «Aber statt mich anzugreifen,» silencio: abro un ojo
shot(158.06, 'C', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); put(held, KEX, 0, 2, PI); actuar(held, 0, [[0, { ...GEST.cower, crouch: .3 }]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.4); cara(held, L.T, { expr: 'worried', eyes: L.lt > .4 ? 'squint' : 'closed', mouth: 'flat', noBlink: true }); swGlow(L, .8);
  onFace(held, 5, -.4, -.4, 38, L.k, 4.6); }, [[.4, 'blink', .6]]);
// 131 «sprach er.» la boca del dragón, a un metro de mí
shot(159.24, 'Z', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); const D = drAt(-26); D.pose(L.T, { lower: 1, open: .25 }); KE.RED.intensity = 66;
  drCam(L, 22, -.6, 1, 42, 21); }, [[.05, 'dragon_rumble', .5]]);
// 132 «Ich warte seit tausenden Jahren» el dragón habla, ojos brillando
shot(159.81, 'W', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); const D = drAt(-26); D.pose(L.T, { lower: .95, open: talkJaw(L.T, 159.81, 161.0), eyeL: 1.3 }); KE.RED.intensity = 72;
  drCam(L, 24, .45, 1.5, 42, 22); }, [[.05, 'dragon_rumble', .6]]);
// 133 «auf jemanden wie dich.» plano general: el dragón con la cabeza baja y yo con la espada que brilla entre los dos
shot(161.0, 'S', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); const D = drAt(-26); D.pose(L.T, { lower: 1, open: talkJaw(L.T, 161.0, 162.0), eyeL: 1.3 }); KE.RED.intensity = 72; put(held, KEX, 0, 2, PI); actuar(held, 0, [[0, { aRx: 1.4, aRe: .4 }]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.4); cara(held, L.T, { expr: 'shock', mouth: 'o' }); swGlow(L, 1.4);
  cm([KEX - 16, 6, 18, KEX, 6, -8, 50], [KEX - 15, 6.5, 17, KEX, 6.5, -8, 50], L.k); }, [[.05, 'magic_hum', .6]]);
// 134 «Teil zwei kommt bald.» alejamiento: la sala, el dragón y yo; panel TEIL 2 KOMMT BALD
shot(162.16, 'B', null, L => { keSet({ fill: 10 }); KE.TL.forEach(l => l.userData.base = 220); const D = drAt(-26); D.pose(L.T, { lower: 1, eyeL: 1.2 }); KE.RED.intensity = 72; put(held, KEX, 0, 2, PI); actuar(held, 0, [[0, { aRx: 1.4, aRe: .4 }]], { T: L.T }); holdSw(blackSw(), held, 'R', 1.4); swGlow(L, 1.4);
  cm([KEX + 10, 12, 30, KEX, 8, -10, 50], [KEX + 12, 16, 38, KEX, 8, -10, 50], L.k); panel('TEIL 2', 'KOMMT BALD', 'y', L.lt / .25, { vs: 80 }); }, [[.05, 'sting_end', .9]]);
