// ===== A: gancho, el rey, la ceremonia, la espada oxidada (0 – 53,5 s) =====
// 1 «In dieser Stadt hat jede Waffe» golpe de zoom sobre la plaza soleada: el castillo con la espada de oro, gente armada con etiquetas ×N flotando
shot(0, 'Z', null, L => { stSet({ c: V(0, 0, 10), sh: 70 }); ALT.set('idle', 1, L.T);
  armed(VOLK[0], SW[0], -7, 22, .35, L, { aRx: 1.5 }); armed(VOLK[1], SW[1], 6, 26, -.4, L, { aRx: 2.6 }); armed(VOLK[3], SW[3], -2, 30, .1, L, { aRx: 1.9 }); armed(JUNG[0], SW[4], 3, 18, -.2, L, { aRx: 1.3 });
  [VOLK[0], VOLK[1], VOLK[3], JUNG[0]].forEach((c, i) => cara(c, L.T + i, { expr: 'happy' }));
  plazaCrowd(L, 14, i => ['walk', 'talk', 'idle', 'wave'][i % 4], { cz: 24, r0: 8, r1: 26, face: V(0, 4, 60) });
  cm([0, 26, 78, 0, 16, -10, 48], [0, 14, 52, 0, 8, 10, 46], L.k, easeOut);
  mult('×7', swTip(SW[0]), (L.lt - .15) / .2); mult('×12', swTip(SW[1]), (L.lt - .3) / .2, '#3aff8a'); mult('×3', swTip(SW[3]), (L.lt - .45) / .2); mult('×5', swTip(SW[4]), (L.lt - .6) / .2, '#3ae8ff'); },
  [[.3, 'sword_draw', .6], [.6, 'crowd_murmur', .5]]);
// 2 «Schadensmultiplikator.» herrero levanta una espada recién forjada; el panel DAMAGE MULTIPLIER aparece
shot(1.22, 'F', null, L => { stSet({ c: V(40, 0, 30) }); const c = VOLK[4]; armed(c, SW[2], 38, 36, -2.2, L, { aRx: lerp(1.2, 2.5, easeOut(L.k * 2)), aRe: .3 }, 1.2); cara(c, L.T, { expr: 'happy', mouth: 'open_smile' });
  onBody(c, 10, .35, .06, 40, L.k, 9); panel('DAMAGE MULTIPLIER', null, 'y', (L.lt - .1) / .25); mult('×12', swTip(SW[2]), (L.lt - .3) / .2); sparks(L, swTip(SW[2]), .35, { n: 30, col: 0xffd23f, v: 3, g: 2, s: .25 }); },
  [[.2, 'anvil', .7], [.4, 'sparkle', .6]]);
// 3 «Siehst du den Ritter da?» el caballero cruza la plaza, la gente se aparta a su paso
shot(2.43, 'W', null, L => { stSet({ c: V(0, 0, 30) }); const p = caminar(ritter, L.lt, { x: -3, z: 18, ry: .25, speed: 3.2, T: L.T }); holdSw(RSW, ritter, 'R', .3, { rz: .2 });
  plazaCrowd(L, 10, 'back', { cx: p.x, cz: p.z + 6, r0: 7, r1: 15, face: ritter.root.position, gap: 1.4 });
  onBody(ritter, 13, .5, .08, 42, L.k, 11, .3); }, [[.05, 'armor_step', .8], [.5, 'armor_step', .8]]);
// 4 «Sein Schwert hat einen dreißigfachen» desenvaina la espada: destello en la hoja
shot(3.31, 'C', null, L => { stSet({ c: V(0, 0, 20) }); put(ritter, 0, 0, 20, .1); const k = easeOut(clamp(L.lt / .45)); actuar(ritter, 0, [[0, { aRx: lerp(.3, 2.6, k), aRz: .2, aRe: lerp(1, .1, k), aLx: .5, aLe: .8, headX: -.2 }]], { T: L.T }); holdSw(RSW, ritter, 'R', lerp(.3, .1, k));
  onBody(ritter, 9, -.25, .02, 42, L.k, 8, -.1, 3.9); if (L.lt > .4) sparks(L, swTip(RSW), .4, { n: 25, col: 0xffffff, v: 2, g: 0, s: .3, dur: .5 }); }, [[.1, 'sword_draw', 1], [.45, 'shing', .8]]);
// 5 «Multiplikator.» la hoja en primer plano, panel DAMAGE CHECK ×30
shot(4.45, 'S', null, L => { stSet({ c: V(0, 0, 20) }); put(ritter, 0, 0, 20, .1); actuar(ritter, 0, [[0, { aRx: 2.6, aRz: .2, aRe: .1, aLx: .5, aLe: .8, headX: -.2 }]], { T: L.T }); holdSw(RSW, ritter, 'R', .1); cara(ritter, L.T, { expr: 'smug' });
  const t = swMid(RSW); cm([t.x + 5, t.y - 1, t.z + 7, t.x, t.y, t.z, 38], [t.x + 4, t.y - .5, t.z + 6, t.x, t.y + .4, t.z, 36], L.k); panel('DAMAGE CHECK', '×30', 'y', (L.lt - .05) / .25); }, [[.1, 'ding_good', .7]]);
// 6 «Das heißt, jeder Schlag von ihm» golpe contra un muñeco de entrenamiento (de tres cuartos, se le ve la cara)
shot(5.44, 'W', null, L => { stSet({ c: V(34, 0, -40) }); put(ritter, 30.5, 0, -36.5, 2.4); const k = clamp(L.lt / 1.1); actuar(ritter, 0, [[0, swingP(k)]], { T: L.T }); holdSw(RSW, ritter, 'R', 1.5); cara(ritter, L.T, { expr: 'angry', mouth: 'grimace' });
  cm([27, 6.5, -52, 32, 4.8, -38.5, 46], [27.6, 6.5, -52.6, 32, 4.8, -38.5, 44], L.k); }, [[.3, 'whoosh', .7], [.62, 'hit_wood', .9]]);
// 7 «trifft dreißigmal härter als normal.» el muñeco sale volando hecho astillas; panel comparación
shot(6.72, 'Z', 'punch', L => { stSet({ c: V(34, 0, -40) }); put(ritter, 30.5, 0, -36.5, 2.4); actuar(ritter, 0, [[0, swingP(.75)]], { T: L.T }); holdSw(RSW, ritter, 'R', 1.5); cara(ritter, L.T, { expr: 'smug' });
  const d = ST.PUP[0]; d.position.set(34 + L.lt * 9, Math.max(0, L.lt * 14 - 16 * L.lt * L.lt), -40 - L.lt * 6); d.rotation.z = -L.lt * 4; dust(V(34, 0, -40), 0, L.lt, 8, 1); sparks(L, V(33, 4.5, -39.5), 0, { n: 60, col: 0xd8b070, v: 9, s: .4 });
  cm([26, 7, -55, 33, 5, -39, 50], [25.4, 7.5, -55.6, 34, 5, -40, 52], L.k); panel('NORMAL: 10   ×30: 300', null, 'y', (L.lt - .15) / .25, { w: 760 }); }, [[0, 'impact', 1], [.1, 'wood_break', .8]]);
// 8 «Deshalb traut sich niemand,» la gente baja la mirada; el caballero de brazos cruzados
shot(8.18, 'R', null, L => { stSet({ c: V(0, 0, 24) }); put(ritter, 0, 0, 24, 0); actuar(ritter, 0, [[0, GEST.cross]], { T: L.T }); holdSw(RSW, ritter, 'R', -1.4); cara(ritter, L.T, { expr: 'smug' });
  plazaCrowd(L, 10, 'back', { cz: 24, r0: 7, r1: 14, face: V(0, 4, 24), gap: 1.6 }); onBody(ritter, 14, 0, .2, 44, L.k, 12); }, [[.2, 'crowd_murmur', .5]]);
// 9 «ihn herauszufordern.» un chico con espada de madera la suelta y sale corriendo; el caballero al fondo
shot(9.24, 'C', null, L => { stSet({ c: V(0, 0, 24) }); const c = JUNG[3]; const run = L.lt > .35; if (!run) { put(c, -1.5, 0, 22, PI * .9); actuar(c, 0, [[0, GEST.shock]], { T: L.T }); show(HOLZ, -1, 3, 20.6, 0).rotation.z = -L.lt * 4; } else { caminar(c, L.lt - .35, { x: -1.5, z: 22, ry: -.9, run: true, T: L.T }); show(HOLZ, -1, .3, 20.6, 0, 1).rotation.set(PI / 2, 0, .4); }
  cara(c, L.T, { expr: 'shock', mouth: 'grimace' }); put(ritter, 2, 0, 12, -.2); actuar(ritter, 0, [[0, GEST.cross]], { T: L.T }); cara(ritter, L.T, { expr: 'smug' });
  cm([-3, 5.5, 36, 0, 4.5, 17, 44], [-3.5, 5.5, 35, 0, 4.5, 17, 44], L.k); }, [[.3, 'drop_wood', .8], [.45, 'run_steps', .6]]);
// 10 «Aber die stärkste Waffe» grúa por el castillo hasta la espada de oro gigante con su halo
shot(10.08, 'S', null, L => { stSet({ c: V(0, 0, -100), sh: 110 }); cm([0, 10, 10, 0, 30, -100, 50], [0, 34, 20, 0, 70, -130, 46], L.k); }, [[.1, 'choir', .6], [.3, 'whoosh_up', .6]]);
// 11 «gehört dem König.» el rey en el trono con su guardia, zoom
shot(11.0, 'Z', null, L => { stSet({ c: V(0, 0, -86) }); kingSit(L); holdSw(KSW, koenig, 'R', .25); guards(L); cm([0, 10, -58, 0, 9, -89, 46], [0, 9.6, -66, 0, 9, -89, 42], L.k); }, [[.05, 'fanfare', .8]]);
// 12 «Sein legendäres Schwert» el rey se levanta y alza la espada de oro: rayos de luz
shot(12.15, 'F', null, L => { stSet({ c: V(0, 0, -86) }); put(koenig, 0, 3, -84, 0); const k = easeOut(clamp(L.lt / .5)); actuar(koenig, 0, [[0, raiseP({ aRx: lerp(.6, 3, k) })]], { T: L.T }); holdSw(KSW, koenig, 'R', .1); cara(koenig, L.T, { expr: 'determined' });
  SL.color.setHex(0xffd060); SL.intensity = 120 * k; SL.position.copy(swTip(KSW)); aura(L, swMid(KSW), 0xffe070, 50, 2); guards(L); onBody(koenig, 15, .15, .05, 46, L.k, 14, .05, 5.4); }, [[.1, 'magic_hit', .8], [.3, 'choir', .5]]);
// 13 «hat einen unglaublichen» la hoja de oro con gemas de cerca, de lado
shot(13.4, 'S', null, L => { stSet({ c: V(0, 0, -86) }); put(koenig, 0, 3, -84, 0); actuar(koenig, 0, [[0, raiseP()]], { T: L.T }); holdSw(KSW, koenig, 'R', .1); cara(koenig, L.T, { expr: 'determined' }); SL.color.setHex(0xffd060); SL.intensity = 80; SL.position.copy(swTip(KSW));
  const t = swMid(KSW); aura(L, t, 0xffe070, 40, 2); cm([t.x + 7, t.y - 2.5, t.z + 5, t.x, t.y - .5, t.z, 40], [t.x + 6.4, t.y - 1.5, t.z + 5.6, t.x, t.y + .5, t.z, 38], L.k); }, [[.1, 'shimmer', .7]]);
// 14 «vierzigtausendfachen Multiplikator,» la gente se arrodilla; panel LEGENDARY HEIRLOOM con la cuenta
shot(14.5, 'Z', null, L => { stSet({ c: V(0, 0, -70) }); put(koenig, 0, 3, -84, 0); actuar(koenig, 0, [[0, raiseP()]], { T: L.T }); holdSw(KSW, koenig, 'R', .1); SL.color.setHex(0xffd060); SL.intensity = 300; SL.position.copy(swTip(KSW)); guards(L);
  crowdAt(L, 0, -58, 14, 4, 18, 9, { mode: 'kneel', face: V(0, 6, -86), gap: 2.2 }); cm([12, 6, -40, 0, 9, -84, 46], [9, 7, -46, 0, 9, -84, 44], L.k);
  panel('LEGENDARY HEIRLOOM', '×' + countUp(1, 40000, (L.lt - .1) / 1.1), 'y', (L.lt) / .25, { vs: 96 }); }, [[.1, 'counter', .6], [1.2, 'ding_good', .8]]);
// 15 «und seine Familie bewacht es» dos guardias cruzan las lanzas delante del rey
shot(16.06, 'W', null, L => { stSet({ c: V(0, 0, -86) }); kingSit(L); holdSw(KSW, koenig, 'R', .25); const k = easeOut(clamp(L.lt / .4));
  [-1, 1].forEach((s, i) => { const w = WACH[i]; put(w, s * 2.6, 3, -78, -s * .5); actuar(w, 0, [[0, { aRx: lerp(.2, 1.6, k), aRz: -s * .1 * 0, aRe: .2, aLx: .3 }]], { T: L.T }); cara(w, L.T, { expr: 'determined' }); holdSw(SW[i], w, 'R', lerp(1.4, .5, k), { rz: s * -.6 * k }); });
  cm([0, 8, -60, 0, 8, -84, 44], [0, 8, -63, 0, 8, -84, 42], L.k); }, [[.3, 'sword_clang', .8]]);
// 16 «seit neun Generationen.» estatuas de piedra de los reyes antepasados a los lados de la alfombra; panel FAMILY HEIRLOOM 9 GENERATIONEN
shot(17.1, 'R', null, L => { stSet({ c: V(0, 0, -60) }); STAT.forEach((k, i) => { const s = i === 1 ? 1 : -1; show(SOCK[i], s * 6, 1.5, -64 + i * 9, 0); statue(k, s * 6, -64 + i * 9, -s * .5); });
  cm([0, 7, -26, 0, 8, -60, 48], [0, 7.5, -30, 0, 8, -60, 46], L.k); panel('FAMILY HEIRLOOM', '9 GENERATIONEN', 'y', (L.lt - .1) / .25, { vs: 70 }); }, [[.2, 'choir', .5], [.4, 'stone_scrape', .4]]);
// 17 «Ein einziger Schlag damit,» el rey da un tajo al aire: onda dorada
shot(18.2, 'F', null, L => { stSet({ c: V(0, 0, -86) }); put(koenig, 0, 3, -84, 0); const k = clamp(L.lt / 1.0); actuar(koenig, 0, [[0, swingP(k)]], { T: L.T }); holdSw(KSW, koenig, 'R', .1); cara(koenig, L.T, { expr: 'angry', mouth: 'grimace' });
  SL.color.setHex(0xffd060); SL.intensity = 120; SL.position.copy(swTip(KSW)); if (k > .4) sparks(L, swTip(KSW), .42, { n: 90, col: 0xffd060, v: 14, g: 0, s: .5, dur: .7 });
  onBody(koenig, 12, -.4, .02, 44, L.k, 11, -.2, 4.2); }, [[.3, 'whoosh_big', 1], [.45, 'magic_hit', .9]]);
// 18 «und eine ganze Burgmauer stürzt ein.» un muro de bloques se derrumba: piedras, polvo
shot(19.45, 'Z', 'punch', L => { stSet({ gold: true, c: V(-40, 0, -60) }); muro(L, -40, -62, .08); dust(V(-40, 1, -62), .1, L.lt, 20, 2.4); rocks(L, V(-40, 4, -62), .1, 14, 1.4);
  cm([-30, 7, -30, -40, 5, -62, 46], [-31, 8, -28, -40, 4, -62, 48], L.k); }, [[0, 'impact', 1], [.1, 'rocks_fall', 1], [.4, 'rumble', .7]]);
// 19 «Doch niemand ahnte,» la gente se dispersa; en medio, yo (pequeño) mirando el castillo
shot(21.09, 'B', 'slow', L => { stSet({ gold: true, c: V(0, 0, 30) }); put(held, 0, 0, 30, PI); actuar(held, 0, [[0, { headX: -.3, aLx: .1, aRx: .1 }]], { T: L.T }); cara(held, L.T, { expr: 'neutral' });
  plazaCrowd(L, 12, 'walk', { cz: 30, r0: 6, r1: 20, face: V(0, 0, 80) }); cm([0, 4, 44, 0, 8, -40, 46], [0, 4.6, 38, 0, 9, -40, 44], L.k); });
// 20 «dass ausgerechnet ich ihm eines Tages» primer plano: mi cara; un destello rojo fugaz (la espada negra del futuro)
shot(22.08, 'C', null, L => { stSet({ gold: true, c: V(0, 0, 30) }); put(held, 0, 0, 30, 0); actuar(held, 0, [[0, { aRx: .3, headX: .05 }]], { T: L.T }); cara(held, L.T, { expr: 'determined' });
  const f = L.lt > .55 && L.lt < .85; if (f) { TINT = 'rgba(120,0,10,.35)'; holdSw(HSW, held, 'R', 1.2); HSW.userData.morph(1); actuar(held, 0, [[0, { aRx: 1.4, aRe: .6, headX: .05 }]], { T: L.T }); RL.intensity = 120; RL.position.copy(swMid(HSW)); }
  onFace(held, 4.2, .1, .4, 38, L.k, 3.8); }, [[.55, 'heartbeat', 1], [.6, 'dark_hit', .7]]);
// 21 «gefährlich werden würde.» el rey entorna los ojos desde el balcón
shot(23.2, 'W', null, L => { stSet({ c: V(0, 0, -86) }); kingSit(L, { aRx: 1.9, aRz: -.5, aRe: 2.3 }, 'sus'); onFace(koenig, 5, .1, -.6, 38, L.k, 4.4); }, [[.2, 'tension', .6]]);
// 22 «Denn an deinem sechzehnten Geburtstag» la pancarta 16. GEBURTSTAG sobre el altar, los jóvenes llegan
shot(24.28, 'S', null, L => { stSet({ c: V(0, 0, 10) }); show(BAN16, 0, 15, -4, 0); ALT.set('idle', 1, L.T); cola(L, 7, 0, { hop: .3 }); cm([0, 9, 46, 0, 9, 0, 46], [0, 10, 40, 0, 10, 0, 44], L.k); }, [[.1, 'fanfare', .7], [.4, 'crowd_cheer', .4]]);
// 23 «bekommt jeder eine» una chica delante del altar: la luz baja y le entrega un escudo
shot(25.6, 'F', null, L => { stSet({ c: V(0, 0, 0) }); const c = JUNG[1]; put(c, 0, 2, 5.6, 0); actuar(c, 0, [[0, { aLx: 1.4, aRx: 1.4, aLe: .6, aRe: .6, headX: -.15 }]], { T: L.T }); cara(c, L.T, { expr: 'shock', mouth: 'open_smile' });
  ALT.set('blue', clamp(L.lt / .3), L.T); show(SHLD[1], 0, lerp(16, 6.4, easeOut(clamp(L.lt / .7))), 7.4, Math.sin(L.T * 3) * .5, 1.1); onBody(c, 13, .25, .14, 46, L.k, 11.5, .2, 4); }, [[.05, 'magic_beam', .8]]);
// 24 «zufällige Waffe.» armas girando sobre el altar como una ruleta: ?
shot(26.4, 'R', null, L => { stSet({ c: V(0, 0, 0) }); ALT.set('blue', 1, L.T); const ws = [SW[0], SW[2], SHLD[0], SW[5], SHLD[1]];
  ws.forEach((w, i) => { const a = L.T * 4 + i / ws.length * 2 * PI; show(w, Math.cos(a) * 4.4, 9 + Math.sin(L.T * 3 + i) * .3, Math.sin(a) * 4.4, Math.sin(L.T * 2 + i) * .4, 1.1); }); badge('q', '?', W / 2, H * .22, clamp(L.lt / .2));
  cm([0, 8, 22, 0, 9, 4, 44], [0, 8.5, 20, 0, 9, 4, 42], L.k); }, [[.05, 'spin', .8], [.6, 'tick', .5]]);
// 25 «Die ganze Stadt versammelt sich dafür» gran plano de la plaza llena, desde lo alto de una torre
shot(27.4, 'W', null, L => { stSet({ c: V(0, 0, 10), sh: 80 }); show(BAN16, 0, 15, -4, 0); ALT.set('idle', 1, L.T); plazaCrowd(L, 24, i => ['cheer', 'talk', 'wave', 'idle'][i % 4], { r0: 16, r1: 44, gap: .5 }); cola(L, 6);
  cm([-40, 40, 70, 0, 4, 0, 44], [-30, 38, 66, 0, 4, 0, 42], L.k); }, [[.1, 'crowd_cheer', .6], [.4, 'bells', .5]]);
// 26 «auf dem Marktplatz,» banderines, puestos y gente animando a pie de calle
shot(28.5, 'S', null, L => { stSet({ c: V(30, 0, 24) }); crowdAt(L, 30, 22, 10, 3, 12, 14, { mode: i => ['cheer', 'clap', 'wave'][i % 3], face: V(0, 4, 0), gap: 1.2 }); cm([18, 5, 46, 34, 7, 18, 46], [22, 5, 44, 34, 7, 18, 44], L.k); }, [[.1, 'crowd_cheer', .5]]);
// 27 «vor dem alten Altar.» el altar de cerca: runas brillando, el guardián con su túnica blanca
shot(29.62, 'Z', null, L => { stSet({ c: V(0, 0, 0) }); ALT.set('idle', 1, L.T); put(waechter, 0, 2, -4, 0); actuar(waechter, 0, [[0, { aLx: 1.6, aRx: 1.6, aLz: -.3, aRz: -.3, aLe: .4, aRe: .4, headX: -.1 }]], { T: L.T }); cara(waechter, L.T, { expr: 'neutral' });
  cm([6, 4, 18, 0, 4, -2, 44], [5, 4.6, 16, 0, 4.6, -2, 42], L.k); }, [[.1, 'magic_hum', .6]]);
// 28 «Mein bester Freund war vor mir dran.» mi amigo sube al altar y se gira hacia mí con el pulgar arriba; yo en la cola
shot(30.57, 'W', null, L => { stSet({ c: V(0, 0, 8) }); ALT.set('idle', 1, L.T); put(freund, -1, 2, 5.6, .3); actuar(freund, 0, [[0, { aRx: 1.4, aRz: .2, aRe: 1.5, headY: .2 }]], { T: L.T }); grin(freund, L.T);
  put(held, 2.2, 0, 13, PI + .3); actuar(held, 0, [[0, { aRx: 2.5, aRz: .3, aRe: .4 }]], { T: L.T }); cara(held, L.T, { expr: 'happy', mouth: 'open_smile' });
  cm([-4, 6, 24, 0, 4.5, 8, 44], [-3.4, 6, 23, 0, 4.5, 8, 42], L.k); }, [[.2, 'footsteps', .6]]);
// 29 «Der Altar leuchtete blau,» columna de luz azul detrás de mi amigo; él abre los brazos
shot(32.01, 'F', null, L => { stSet({ c: V(0, 0, 0) }); ALT.set('blue', clamp(L.lt / .3), L.T); put(freund, 0, 2, 5.6, 0); actuar(freund, 0, [[0, { aLx: .6, aRx: .6, aLz: .9, aRz: .9, aLe: .2, aRe: .2, headX: -.15 }]], { T: L.T }); cara(freund, L.T, { expr: 'shock', mouth: 'o' });
  cm([0, 5, 30, 0, 10, 2, 50], [0, 5, 27, 0, 11, 2, 50], L.k); }, [[.02, 'magic_beam', 1]]);
// 30 «und er bekam ein legendäres Schwert» la espada azul baja girando por el rayo hasta sus manos
shot(33.33, 'C', null, L => { stSet({ c: V(0, 0, 0) }); ALT.set('blue', 1, L.T); put(freund, 0, 2, 5.6, 0); actuar(freund, 0, [[0, { aLx: 1.5, aRx: 1.5, aLe: .4, aRe: .4, headX: -.3 }]], { T: L.T }); cara(freund, L.T, { expr: 'shock', mouth: 'open_smile' });
  const k = easeOut(clamp(L.lt / 1.1)), y = lerp(17, 6.2, k); show(FSW, 0, y, 7.6, (1 - k) * 9, 1.1); aura(L, V(0, y + 1.5, 7.6), 0x6ae8ff, 40, 1.4); SL.color.setHex(0x6ae8ff); SL.intensity = 120; SL.position.set(0, y + 1, 8.5);
  onBody(freund, 16, -.15, .22, 46, L.k, 15, -.1, 5.4); }, [[.1, 'shimmer', .8], [1.1, 'shing', .7]]);
// 31 «mit einem neunzigfachen Multiplikator.» la levanta: panel LEGENDARY WEAPON ×90
shot(34.7, 'Z', null, L => { stSet({ c: V(0, 0, 0) }); ALT.set('blue', .5, L.T); put(freund, 0, 2, 5.6, 0); actuar(freund, 0, [[0, raiseP()]], { T: L.T }); holdSw(FSW, freund, 'R', .1); grin(freund, L.T); SL.color.setHex(0x6ae8ff); SL.intensity = 120; SL.position.copy(swTip(FSW)); aura(L, swMid(FSW), 0x6ae8ff, 40, 1.4);
  onBody(freund, 14, .25, .05, 46, L.k, 13, .15, 5.2); panel('LEGENDARY WEAPON', '×90', 'p', (L.lt - .05) / .25); }, [[.05, 'level_up', .8]]);
// 32 «Die Leute jubelten,» la plaza estalla: confeti
shot(36.59, 'W', null, L => { stSet({ c: V(0, 0, 18) }); plazaCrowd(L, 18, 'cheer', { cz: 6, r0: 12, r1: 26, gap: .9 }); confetti(V(0, 6, 14), L.t0, L.T, 80, 1.2); cm([0, 7, 44, 0, 6, 10, 46], [0, 7, 40, 0, 6, 10, 44], L.k); }, [[.05, 'crowd_cheer', 1], [.2, 'confetti_pop', .6]]);
// 33 «und sogar der König klatschte.» el rey aplaude en el trono
shot(37.33, 'C', null, L => { stSet({ c: V(0, 0, -86) }); const j = Math.sin(L.T * 14); sit(koenig, 0, ESTR.seat.y, -89, 0, L, { aLx: 1.3, aRx: 1.3, aLz: -.25 - j * .25, aRz: -.25 - j * .25, aLe: 1.3, aRe: 1.3 }); cara(koenig, L.T, { expr: 'happy', mouth: 'open_smile' }); guards(L);
  onFace(koenig, 7, -.2, .5, 40, L.k, 6.2); }, [[.05, 'clap', .9]]);
// 34 «Dann war ich dran.» doy un paso al frente en el altar, trago saliva, sudor
shot(38.58, 'S', null, L => { stSet({ c: V(0, 0, 6) }); ALT.set('idle', 1, L.T); caminar(held, L.lt, { x: 0, y: 2, z: 4.6, ry: 0, speed: 2, stopAt: .45, T: L.T }); cara(held, L.T, { expr: 'worried', mouth: 'flat' }); sweat(held, L.T);
  cm([2.5, 5.5, 18, 0, 4.8, 6, 42], [2, 5.5, 16.5, 0, 4.8, 6, 40], L.k); }, [[.1, 'gulp', .8], [.3, 'footsteps', .5]]);
// 35 «Der Altar flackerte…» las runas parpadean detrás de mí
shot(39.51, 'F', null, L => { stSet({ c: V(0, 0, 0) }); ALT.set('flicker', L.k * .6, L.T); put(held, 0, 2, 5.6, 0); actuar(held, 0, [[0, { aLx: 1.4, aRx: 1.4, aLe: .6, aRe: .6, headX: -.1 }]], { T: L.T }); cara(held, L.T, { expr: 'worried', mouth: 'o' });
  cm([0, 6, 22, 0, 4.6, 4, 46], [0, 5.8, 20, 0, 4.6, 4, 44], L.k); }, [[.05, 'electric_flicker', .8]]);
// 36 «und ging aus.» se apaga: la plaza se queda en silencio, gente con la boca abierta
shot(40.4, 'C', 'punch', L => { stSet({ c: V(0, 0, 10) }); ALT.set('off'); grade.uniforms.sat.value = .9; plazaCrowd(L, 14, 'shock', { cz: 4, r0: 14, r1: 24, gap: 1.0 }); put(held, 0, 2, 5.6, 0); actuar(held, 0, [[0, GEST.shock]], { T: L.T }); cara(held, L.T, { expr: 'shock', mouth: 'o' });
  cm([0, 9, 40, 0, 5, 4, 46], [0, 9, 38, 0, 5, 4, 46], L.k); }, [[0, 'power_down', .9], [.2, 'crowd_gasp', .7]]);
// 37 «Und ich bekam ein rostiges Schwert» cae al altar con un ruido sordo, levantando polvo
shot(41.17, 'W', null, L => { stSet({ c: V(0, 0, 0) }); ALT.set('off'); const k = clamp(L.lt / .35); show(HSW, 0, lerp(11, 5.85, easeIn(k)), 0, 0, 1.2).rotation.set(PI / 2, 0, .3 + (k < 1 ? 0 : Math.sin(L.lt * 30) * .05 * Math.exp(-L.lt * 5)));
  if (k >= 1) dust(V(0, 5.6, 0), .35, L.lt, 6, .5); cm([4, 9.5, 10, 0, 5.8, 0, 42], [3.6, 9, 9, 0, 5.8, 0, 40], L.k); }, [[.35, 'clunk', 1], [.5, 'dust', .5]]);
// 38 «mit einem lächerlichen Multiplikator» lo levanto: se desprende un trozo de óxido
shot(42.6, 'S', null, L => { stSet({ c: V(0, 0, 0) }); ALT.set('off'); put(held, 0, 2, 5.6, 0); actuar(held, 0, [[0, { aRx: 1.25, aRe: .3, aLx: .3, headX: .15, headY: .25 }]], { T: L.T }); holdSw(HSW, held, 'R', 1.0); cara(held, L.T, { expr: 'confused' }); rustFall(L, HSW, .3, 18);
  onBody(held, 11, .45, .05, 42, L.k, 10, .35, 4.2); }, [[.3, 'rust_crumble', .7]]);
// 39 «von null Komma drei.» panel COMMON WEAPON ×0,3 en rojo, zoom a mi cara
shot(43.8, 'C', 'punch', L => { stSet({ c: V(0, 0, 0) }); ALT.set('off'); put(held, 0, 2, 5.6, 0); actuar(held, 0, [[0, { aRx: 1.25, aRe: .3, aLx: .3 }]], { T: L.T }); holdSw(HSW, held, 'R', 1.0); cara(held, L.T, { expr: 'shock', mouth: 'grimace' });
  onFace(held, 6, -.4, -1, 40, L.k, 5.4); panel('COMMON WEAPON', '×0,3', 'r', (L.lt - .02) / .25, { vc: '#ff6a6a' }); }, [[0, 'fail_horn', .8]]);
// 40 «Das heißt, ich machte weniger Schaden» golpeo un muñeco: la espada rebota, ni lo mueve (cámara del lado del muñeco)
shot(45.2, 'W', null, L => { stSet({ c: V(42, 0, -46) }); const d = ST.PUP[1]; put(held, 38.4, 0, -42.6, 2.4); const k = clamp(L.lt / 1.2); actuar(held, 0, [[0, k < .5 ? swingP(k) : { ...swingP(.5), aRx: 2.2 - (k - .5) * 2, lean: -.2 }]], { T: L.T }); holdSw(HSW, held, 'R', 1.4);
  cara(held, L.T, { expr: k > .5 ? 'shock' : 'determined', mouth: k > .5 ? 'grimace' : 'flat' }); d.rotation.z = k > .45 ? Math.sin(L.lt * 40) * .02 * Math.exp(-(L.lt - .55) * 6) : 0;
  cm([35.6, 6.5, -55, 40, 4.6, -44.2, 44], [36, 6.5, -54.4, 40, 4.6, -44.2, 42], L.k); if (k > .45) badge('red', '-0,3', W * .62, H * .3, (L.lt - .55) / .2); }, [[.3, 'whoosh', .6], [.6, 'tink', 1]]);
// 41 «als mit meinen bloßen Händen.» suelto la espada y le pego un puñetazo: se mueve más; panel HÄNDE ×1 > SCHWERT ×0,3
shot(46.9, 'Z', null, L => { stSet({ c: V(42, 0, -46) }); const d = ST.PUP[1]; put(held, 38.4, 0, -42.6, 2.4); const k = clamp(L.lt / .6); actuar(held, 0, [[0, { aRx: 1.6, aRe: lerp(1.8, .1, easeOut(k)), aLx: .4, lean: .2 * k, twist: -.3 * k, lLx: .4, lRx: -.3 }]], { T: L.T }); cara(held, L.T, { expr: 'determined', mouth: 'grimace' });
  show(HSW, 36.8, .2, -41, 0, 1).rotation.set(PI / 2, 0, 1); d.rotation.z = k >= 1 ? Math.sin((L.lt - .6) * 20) * .25 * Math.exp(-(L.lt - .6) * 3) : 0;
  cm([35.6, 6.5, -55, 40, 4.6, -44, 44], [35.2, 7, -55.6, 40, 4.6, -44, 46], L.k); panel('HÄNDE ×1   >   SCHWERT ×0,3', null, 'o', (L.lt - .3) / .25, { w: 820 }); }, [[.55, 'punch', .9], [.8, 'cartoon_boing', .5]]);
// 42 «Alle haben mich ausgelacht.» la plaza entera se ríe y me señala
shot(48.27, 'C', null, L => { stSet({ c: V(0, 0, 10) }); put(held, 0, 2, 5.6, 0); actuar(held, 0, [[0, GEST.slump]], { T: L.T }); holdSw(HSW, held, 'R', .4); cara(held, L.T, { expr: 'sad' });
  plazaCrowd(L, 18, 'laugh', { cz: 4, r0: 13, r1: 26, gap: .8, face: V(0, 4, 5) }); cm([0, 12, 38, 0, 4, 5, 48], [0, 11, 35, 0, 4, 5, 46], L.k); }, [[.05, 'crowd_laugh', 1]]);
// 43 «Sogar mein bester Freund.» mi amigo se ríe con su espada azul apoyada en el hombro
shot(49.5, 'W', null, L => { stSet({ c: V(0, 0, 18) }); put(freund, 0, 0, 18, .25); actuar(freund, 0, [[0, { aRx: 2.3, aRz: -.6, aRe: 2.2, aLx: 1.0, aLz: -.3, aLe: 1.8, lean: .12 + Math.abs(Math.sin(L.T * 9)) * .1 }]], { T: L.T }); holdSw(FSW, freund, 'R', 2.8, { rz: .9 }); laughF(freund, L.T); SL.color.setHex(0x6ae8ff); SL.intensity = 40; SL.position.copy(swMid(FSW));
  onBody(freund, 12, .35, .06, 42, L.k, 11, .25, 4); }, [[.05, 'laugh_boy', .9]]);
// 44 «Weil ich mich so schämte,» me voy cabizbajo, una lágrima; la gente al fondo sigue riéndose
shot(50.58, 'B', null, L => { stSet({ gold: true, c: V(0, 0, 30) }); caminar(held, L.lt, { x: 0, z: 26, ry: 0, speed: 2, tired: 1, T: L.T, extra: { headX: .4 } }); holdSw(HSW, held, 'R', .5); cara(held, L.T, { expr: 'cry' }); tears(held, L.T);
  plazaCrowd(L, 8, 'laugh', { cz: 16, r0: 7, r1: 15, gap: 2.4, face: held.root.position }); onBody(held, 13, 0, .14, 42, L.k, 12, 0, 3.8); }, [[.1, 'sad_sting', .7]]);
// 45 «ging ich allein in den Wald,» el camino del bosque, yo pequeño entre árboles enormes
shot(51.77, 'W', null, L => { waSet({ c: V(WAX, 0, 20) }); caminar(held, L.lt, { x: WAX + 1, z: 40, ry: PI - .12, speed: 2.6, T: L.T }); holdSw(HSW, held, 'R', 1.9); cara(held, L.T, { expr: 'sad' });
  cm([WAX - 4, 5, 60, WAX, 7, 20, 50], [WAX - 3, 6, 58, WAX, 8, 20, 50], L.k); }, [[.05, 'forest_birds', .7], [.3, 'leaves', .5]]);
// 46 «um zu trainieren.» tajos al aire en el claro; caen hojas
shot(52.81, 'F', null, L => { waSet({ c: V(WAX, 0, 0) }); put(held, WAX, 0, 0, .3); const k = (L.lt * 1.6) % 1; actuar(held, 0, [[0, swingP(k)]], { T: L.T }); holdSw(HSW, held, 'R', 1.5); cara(held, L.T, { expr: 'determined', mouth: 'grimace' });
  onBody(held, 14, .2, .12, 44, L.k, 13, .2, 4); }, [[.25, 'whoosh', .5], [.4, 'whoosh', .4]]);
