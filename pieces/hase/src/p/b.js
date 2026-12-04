// ---------- b: nadie conoce a ningún Patrick, la ráfaga de gritos, la búsqueda (20,10 – 46,55 s) ----------
// 20 «Aber niemand in unserer Familie»: la familia en el salón se mira y se encoge de hombros; «?» sobre las cabezas
shot(20.10, 'W', null, L => { inside(1, 34); use('EZ'); const fam = [[mama, -3.4, 0], [papa, 0, 0], [ich, 3.2, 0], [OLD[1], -6.6, 0]];
  fam.forEach(([c, x], i) => { put(c, EZX + x, 0, -7, (x > 0 ? -.2 : .2)); act(c, L, [[0, { aLx: .2, aRx: .2 }], [.3 + i * .08, { aLx: .7, aRx: .7, aLz: .5, aRz: .5, aLe: 1.5, aRe: 1.5, headY: Math.sin(i * 2) * .4 }, { anti: 1 }]]); cara(c, L.T, { expr: 'confused', mouth: 'wavy' });
    if (at(L, .35 + i * .08)) badge3('q', '?', hp(c).add(V(0, 2.4 * (c.spec.scale || 1), 0)), (L.lt - .35 - i * .08) * 3, .55); });
  const e = easeInOut(L.k); cam([EZX + lerp(-2, 1, e), 5, lerp(5, 3.5, e)], [EZX - .6, 3.4, -7], 50); }, [[.35, 'pop', .5], [.5, 'pop', .5]]);
// 21 «kennt einen»: un árbol genealógico en la pared: ningún Patrick; cartel PATRICKS: 0
shot(21.10, 'Z', null, L => { inside(1, 34); use('EZ'); const c = put(papa, EZX - 4, 0, -8, .4); act(c, L, [[0, { aRx: 1.7, aRz: -.2, aRe: .1, headY: -.4 }]]); cara(c, L.T, { expr: 'confused', mouth: 'o' }); const k = put(ich, EZX - 1, 0, -7, .1); act(k, L, [[0, { aLx: .8, aLe: 1.8, headX: .1 }]]); cara(k, L.T, { expr: 'worried' });
  NB('FAMILIE: 0 PATRICKS', L, .15, 'red', .2, .8); const e = easeOut(L.k); cam([EZX + lerp(-1, -2.5, e), 4.8, lerp(4, 2.6, e)], [EZX - 2.6, 3.6, -8], 46); }, [[.15, 'buzzer_wrong', .7]]);
// 22 PATRICK! en el salón, sobre la mesa
shot(22.50, 'C', 'punch', L => { inside(1, 34); use('EZ'); const c = hase(bernd, L, EZX, 3.6, 0, 0); grita(c, L); EZ.T.children.forEach((o, i) => { if (i > 6 && o.isMesh && o.geometry.type === 'SphereGeometry') o.position.y += Math.abs(Math.sin(L.T * 30 + i)) * .2 * (1 - L.k); });
  caraHase(c, 5, .2, 0, 44, L.k, 4.4); }, [[0, 'whoosh_up', .4]]);
// 23 «Onkel Bernd kannte nicht mal einen»: álbum de fotos: Bernd en vida rodeado de amigos… ningún Patrick (cartel con X)
shot(23.40, 'S', null, L => { strasse_(); const b = put(berndM, -18, 0, -7.4, .2); act(b, L, [[0, { aRx: 1.2, aRe: 1.4, aRz: .3, headY: .3 }]]); cara(b, L.T, { expr: 'angry', mouth: lips(L, 23.4, 24.95, 'frown') });
  crowdBox(L, -24, -12, -8.4, -6, 4, 3, { mode: 'talk', avoid: [[-18, -7.4]] }); NB('BERND KANNTE: 0', L, .25, 'red', .18, .8); if (at(L, .6)) badge('x', '', W * .8, H * .2, (L.lt - .6) * 3, 1, .5);
  const e = easeInOut(L.k); cam([-18 + lerp(-2, 1, e), 4.8, lerp(4, 2.4, e)], [-18, 3.4, -7.4], 50); }, [[.6, 'buzzer_wrong', .6]]);
// 24 PATRICK! en el porche, el cartero da un salto
shot(24.95, 'F', 'punch', L => { strasse_(); const c = hase(bernd, L, 0, .4, -8.2, 0); grita(c, L); const p = put(postb, 3.2, 0, -5.5, -.9); act(p, L, [[0, 'cower']]); cara(p, L.T, { expr: 'shock', mouth: 'o' }); p.root.position.y = Math.max(0, Math.sin(L.lt * 6)) * .8;
  caraHase(c, 5.2, .4, .5, 44, L.k, 4.4); }, [[0, 'whoosh_up', .4]]);
// 25 «Beim Abendessen»: la familia cenando (asado, patatas, lombarda); Bernd-Hase sentado en la cabecera
shot(25.80, 'I', null, L => { familieAmTisch(L); const c = hase(bernd, L, EZX - 6.5, 0, 0, PI / 2, { ears: 'grumpy' }); act(c, L, [[0, sitPose({ aLx: .7, aRx: .7, aLe: 1.2, aRe: 1.2 })]]); c.root.position.y = sitY(c, 2.4) + .9; cara(c, L.T, { expr: 'angry', mouth: 'flat' });
  [mama, papa, ich].forEach((p, i) => { act(p, L, [[0, sitPose({ aRx: .9 + Math.sin(L.T * 5 + i) * .4, aRe: 1.4, aLx: .6, aLe: 1.2 })]]); cara(p, L.T, { expr: 'happy', mouth: Math.sin(L.T * 7 + i) > .3 ? 'talk' : 'smile' }); });
  NB('ABENDESSEN', L, .1, 'big', .17, .85); const e = easeInOut(L.k); cam([EZX + lerp(5, 3, e), 7.8, lerp(9, 8, e)], [EZX - 1, 3.4, 0], 50); }, [[0, 'cutlery', .7]]);
// 26 PATRICK! en la cena: las patatas saltan del plato, la familia se cae hacia atrás
shot(26.95, 'G', 'punch', L => { familieAmTisch(L); const c = hase(bernd, L, EZX - 6.5, 3.6, 0, PI / 2); grita(c, L); [mama, papa, ich, OLD[1]].forEach((p, i) => { act(p, L, [[0, sitPose({ aLx: 2.4, aRx: 2.4, aLz: .5, aRz: .5, lean: -.2 })]]); cara(p, L.T, { expr: 'shock', mouth: 'o' }); });
  EZ.T.children.forEach((o, i) => { if (o.isMesh && o.geometry.type === 'SphereGeometry') o.position.y = 3.95 + Math.max(0, Math.sin(clamp(L.lt * 3) * PI)) * (1.5 + (i % 3) * .6); });
  const hh = hp(c); cam([hh.x + 6.6, hh.y + 1.4, hh.z + lerp(.8, .4, L.k)], [hh.x, hh.y - .2, hh.z], 44); }, [[0, 'whoosh_up', .4], [.1, 'plates', .7]]);
// 27 «Im Bingosaal»: Bernd-Hase sentado en la mesa del bingo
shot(27.85, 'W', null, L => { inside(1, 30); use('BI'); const c = hase(bernd, L, BX + 9.6, 3.4, -2.2, 0, { ears: 'grumpy' }); act(c, L, [[0, sitPose({ aLx: 1.2, aRx: 1.2, aLz: -.5, aRz: -.5, aLe: 1.6, aRe: 1.6 })]]); c.root.position.y = 3.4 - 2.05 * .82 + 1.1; cara(c, L.T, { expr: 'angry', mouth: 'frown' });
  const o = hase(oma, L, BX + 12.4, 3.4, -2.2, -.2, { ears: 'idle' }); attach(DAUBER, o.aR.hand, [0, -.6, .3], [PI, 0, 0], .9); act(o, L, [[0, { aRx: 1.1 + Math.sin(L.T * 8) * .2, aRe: 1.3 }]]); cara(o, L.T, { expr: 'happy', mouth: 'smile' });
  const e = easeInOut(L.k); cam([BX + 11 + lerp(-3, 0, e), 6.4, lerp(8, 6.4, e)], [BX + 11, 4.6, -2.2], 46); }, [[0, 'crowd_murmur', .4]]);
// 28 «direkt neben Oma»: los dos juntos; flecha NEBEN OMA
shot(28.85, 'R', null, L => { inside(1, 30); use('BI'); const c = hase(bernd, L, BX + 10.2, 3.4, -2.2, .15, { ears: 'grumpy' }); act(c, L, [[0, { aLx: 1.2, aRx: 1.2, aLz: -.5, aRz: -.5, aLe: 1.6, aRe: 1.6 }]]); cara(c, L.T, { expr: 'angry', mouth: 'frown' });
  const o = hase(oma, L, BX + 12.2, 3.4, -2.2, -.15, { ears: 'idle' }); act(o, L, [[0, { aLx: 1.6, aLe: .4, aLz: .1, headY: .4 }]]); cara(o, L.T, { expr: 'warm', mouth: 'smile' });
  if (at(L, .2)) badge3('tag', 'NEBEN OMA', hp(o).add(V(-.8, 2.6, 0)), (L.lt - .2) * 3, .8); const e = easeOut(L.k); cam([BX + 11.2, 5.6, lerp(6, 4.8, e)], [BX + 11.2, 4.7, -2.2], 44); }, [[.2, 'pop', .6]]);
// 29 PATRICK! en el bingo: a Oma se le vuelan las gafas y los cartones salen volando
shot(30.10, 'C', 'punch', L => { inside(1, 30); use('BI'); const c = hase(bernd, L, BX + 10.2, 3.4, -2.2, .15); grita(c, L); const o = hase(oma, L, BX + 12.2, 3.4, -2.2, -.5, { ears: 'back' }); act(o, L, [[0, { aLx: 2.2, aRx: 2.2, aLz: .6, aRz: .6, lean: -.2 }]]); cara(o, L.T, { expr: 'shock', mouth: 'o' });
  const ft = L.lt; const k = show(KARTE, BX + 12 + ft * 2, 3.6 + ft * 4 - ft * ft * 4, -1.6 + ft, 0); k.rotation.set(ft * 6, ft * 4, 0);
  const hh = hp(c); cam([hh.x + 1, hh.y + .8, hh.z + lerp(5.6, 4.8, L.k)], [hh.x + .8, hh.y - .1, hh.z], 46); }, [[0, 'whoosh_up', .4], [.05, 'paper', .6]]);
// 30 «Um vier Uhr nachts»: mi cuarto de noche; el despertador marca 4:00; duermo
shot(31.30, 'B', null, L => { szNacht(30, 0); const k = put(ich, SX, 3.4, -6.5, 0); k.root.rotation.x = -PI / 2; k.root.position.set(SX, 3.6, -8.2); act(k, L, [[0, { aLx: .2, aRx: .2 }]]); cara(k, L.T, { eyes: 'closed', mouth: 'o', noBlink: true }); SZ.duv.scale.y = 1 + Math.sin(L.T * 2) * .05;
  NB('4:00', L, .1, 'red', .17, 1.1); const e = easeInOut(L.k); cam([SX + lerp(8, 6, e), lerp(8, 7, e), lerp(2, 0, e)], [SX + 4, 3.6, -8], 46); }, [[0, 'clock_tick', .7], [.1, 'owl', .4]]);
// 31 «am Ende von meinem Bett»: a los pies de la cama, dos ojos brillando: Bernd-Hase mirándome
shot(32.44, 'Z', 'slow', L => { szNacht(16, 0); const c = hase(bernd, L, SX, 2.6, 2.6, PI, { ears: 'grumpy' }); act(c, L, [[0, { aLx: .3, aRx: .3, headX: .15 }]]); cara(c, L.T, { eyes: 'angry', mouth: 'frown', noBlink: true }); lp(1, SX, 4.6, 6, 6, 0x6a8aff, 14);
  const k = put(ich, SX, 3.6, -8.2, 0); k.root.rotation.x = -PI / 2; cara(k, L.T, { eyes: 'closed', noBlink: true });
  NB('AM BETTENDE', L, .2, 'big', .17, .8); const e = easeIn(L.k); cam([SX, lerp(6.4, 5.8, e), -8 + lerp(0, 2, e)], [SX, 4.4, 2.6], 46); }, [[.1, 'creak', .7]]);
// 32 PATRICK! a las 4: yo salto de la cama gritando; el conejo grita en el borde
shot(34.00, 'F', 'punch', L => { szNacht(30, 18); const c = hase(bernd, L, SX, 2.6, 2.6, PI); grita(c, L, { rayos: true }); const k = put(ich, SX - 1.5, 2.4 + Math.max(0, Math.sin(clamp(L.lt * 2.4) * PI)) * 2.6, -4, 0); act(k, L, [[0, { aLx: 2.8, aRx: 2.8, aLz: .7, aRz: .7, lLx: .6, lRx: -.4 }]]); cara(k, L.T, { expr: 'shock', mouth: 'o' });
  const hh = hp(c); cam([hh.x + 2.4, hh.y + 1.2, hh.z - 6], [hh.x, hh.y, hh.z - 1], 52); }, [[0, 'whoosh_up', .4], [.05, 'scream_kid', .4]]);
// 33 «Also haben wir gesucht»: Papa y yo salimos a la calle con una lupa y una linterna; Bernd-Hase saltando detrás
shot(34.95, 'W', null, L => { strasse_(); const x0 = -6 + L.lt * 2.6; const p = put(papa, x0, 0, 1.2, PI / 2 - .4); act(p, L, [[0, walkP(L.T, 0)]]); cara(p, L.T, { expr: 'determined' }); const k = put(ich, x0 + 2.4, 0, 2.8, PI / 2 - .5); act(k, L, [[0, { ...walkP(L.T, 1), aRx: 1.6, aRe: .3 }]]); cara(k, L.T, { expr: 'determined', mouth: 'flat' });
  const c = hase(bernd, L, x0 - 3, 0, 2.2, PI / 2 - .4, { ears: 'idle' }); hop(c, L, 0, .5, 2.6); c.root.position.x = x0 - 3; cara(c, L.T, { expr: 'angry' }); crowdBox(L, -18, 22, -8, -6, 4, 6, { mode: 'look' });
  NB('DIE SUCHE', L, .2, 'gold', .17, .9); const e = easeInOut(L.k); cam([x0 + 6, 4.4, 12], [x0 + .6, 2.8, 1.8], 48); }, [[0, 'footsteps', .6]]);
// 34 «Im Einwohnermeldeamt»: la funcionaria en el mostrador teclea «PATRICK»
shot(36.30, 'S', null, L => { inside(1.1, 34, 'small_empty_house'); use('AM'); const b = put(beamtin, AMX + 1, 0, -6.6, 0); act(b, L, [[0, { aLx: 1.3, aRx: 1.3, aLe: 1.5, aRe: 1.5, aLz: -.1 + Math.sin(L.T * 22) * .05, aRz: -.1 - Math.sin(L.T * 24) * .05, headY: .4 }]]); cara(b, L.T, { expr: 'neutral', mouth: 'flat' });
  AM.screen('PATRICK'.slice(0, Math.floor(clamp(L.lt / .8) * 7)), 0); const p = put(papa, AMX - 2.5, 0, -1.4, PI - .4); act(p, L, [[0, { aLx: .6, aLe: 1.6 }]]); cara(p, L.T, { expr: 'worried' });
  NB('EINWOHNERMELDEAMT', L, .1, 'big', .15, .62); const e = easeInOut(L.k); cam([AMX + lerp(-2, 0, e), 6.2, lerp(6, 4.6, e)], [AMX + 1.6, 4.6, -5], 48); }, [[0, 'typing', .8]]);
// 35 «gibt es keinen»: el monitor: 0 TREFFER en rojo
shot(37.30, 'I', null, L => { inside(1.1, 34, 'small_empty_house'); use('AM'); AM.screen('PATRICK', at(L, .25) ? 1 : 0); const b = put(beamtin, AMX + 1, 0, -6.6, 0); act(b, L, [[0, { aLx: .7, aRx: .7, aLz: .6, aRz: .6, aLe: 1.5, aRe: 1.5 }]]); cara(b, L.T, { expr: 'confused', mouth: 'wavy' });
  const m = wpos(AM.mon).add(V(0, 1.8, 0)); cam([m.x + lerp(-.6, .4, L.k), m.y + .3, m.z + lerp(4.4, 3.6, L.k)], [m.x, m.y, m.z], 46); }, [[.25, 'buzzer_wrong', .8]]);
// 36 PATRICK! sobre el mostrador del Amt; los papeles vuelan
shot(38.30, 'C', 'punch', L => { inside(1.1, 34, 'small_empty_house'); use('AM'); AM.screen('PATRICK', 1); const c = hase(bernd, L, AMX - 2, 3.8, -4, 0); grita(c, L); const b = put(beamtin, AMX + 1.4, 0, -6.6, -.3); act(b, L, [[0, { aLx: 2.4, aRx: 2.4, aLz: .6, aRz: .6, lean: -.2 }]]); cara(b, L.T, { expr: 'shock', mouth: 'o' });
  caraHase(c, 5.2, .3, .6, 44, L.k, 4.4); }, [[0, 'whoosh_up', .4], [.05, 'paper', .6]]);
// 37 «Die Polizei kennt keinen»: delante de la Polizeiwache, el policía niega con la cabeza; POLIZEI: 0
shot(39.18, 'W', null, L => { strasse_(); const p = put(poli, 150, 0, -5.4, -.25); act(p, L, [[0, { headY: Math.sin(L.T * 10) * .4, aLx: .7, aRx: .7, aLz: .5, aRz: .5, aLe: 1.4, aRe: 1.4 }]]); cara(p, L.T, { expr: 'confused', mouth: 'frown' }); PW.lb.material.emissiveIntensity = Math.sin(L.T * 12) > 0 ? 3 : .3;
  const k = put(ich, 146.5, 0, -3.4, .9); act(k, L, [[0, { aRx: 1.3, aRe: .4 }]]); cara(k, L.T, { expr: 'worried' }); NB('POLIZEI: 0 PATRICKS', L, .3, 'red', .17, .8);
  const e = easeInOut(L.k); cam([150 + lerp(-3, 0, e), 5, lerp(6.5, 5, e)], [150, 4, -6], 50); }, [[0, 'siren_short', .4], [.3, 'buzzer_wrong', .6]]);
// 38 PATRICK! sobre el techo del coche patrulla, con las luces azules
shot(40.70, 'F', 'punch', L => { strasse_(); PW.lb.material.emissiveIntensity = Math.sin(L.T * 16) > 0 ? 4 : .3; const cp = wpos(PW.car); const c = hase(bernd, L, cp.x - .3, 4.45, cp.z, -.3); grita(c, L, {}); lp(0, cp.x, 6, cp.z + 2, Math.sin(L.T * 16) > 0 ? 40 : 0, 0x2a6aff, 18);
  caraHase(c, 5.6, .4, -.4, 46, L.k, 4.6); }, [[0, 'whoosh_up', .4], [.05, 'siren_short', .5]]);
// 39 «Der Briefträger hat noch nie»: el cartero de amarillo reparte por la calle (camina, mete cartas en los buzones)
shot(41.55, 'S', null, L => { strasse_(); const x0 = -24 + L.lt * 2.4; const p = put(postb, x0, 0, -6.2, PI / 2); act(p, L, [[0, { ...walkP(L.T, 0), aRx: 1.2, aRe: .8 }]]); cara(p, L.T, { expr: 'happy', mouth: 'smile' }); attach(BRIEF, p.aR.hand, [0, -.7, .4], [0, 0, 0], .8);
  crowdBox(L, -40, -6, 3, 5, 3, 4, { mode: 'walk', ry: -PI / 2 }); NB('BRIEFTRÄGER', L, .15, 'big', .17, .85); const e = easeInOut(L.k); cam([x0 + 4, 4, 6], [x0, 3.2, -6.2], 48); }, [[0, 'footsteps', .5]]);
// 40 «einen einzigen Brief gebracht»: primer plano de la carta: «An: PATRICK? — UNBEKANNT»; BRIEFE: 0
shot(43.15, 'R', null, L => { strasse_(); const p = put(postb, -18, 0, -6.2, .3); act(p, L, [[0, { aRx: 1.6, aRe: .5, headX: .2 }]]); cara(p, L.T, { expr: 'confused', mouth: 'wavy' }); const br = attach(BRIEF, p.aR.hand, [0, -.8, .5], [-.2, 0, 0], 1.3);
  const bp = wpos(br); NB('BRIEFE: 0', L, .5, 'red', .19, .9); cam([bp.x + lerp(.4, -.3, L.k), bp.y + .5, bp.z + lerp(4.6, 3.8, L.k)], [bp.x, bp.y + .2, bp.z], 44); }, [[.1, 'paper', .6], [.5, 'buzzer_wrong', .5]]);
// 41 «an einen»: el cartero mira el buzón vacío, se rasca la cabeza
shot(44.30, 'Z', null, L => { strasse_(); const p = put(postb, -18, 0, -6.6, -.3); act(p, L, [[0, { aRx: 2.8, aRe: 1.8, aRz: -.3, headY: -.3 }]]); cara(p, L.T, { expr: 'confused', mouth: 'o' }); if (at(L, .2)) badge3('q', '?', hp(p).add(V(0, 2.4, 0)), (L.lt - .2) * 3, .6);
  const e = easeOut(L.k); cam([-18 + lerp(3, 1.5, e), 4.6, lerp(1, -1, e)], [-18, 3.6, -6.6], 46); }, [[.2, 'pop', .5]]);
// 42 PATRICK! saliendo del buzón azul (la tapa sale volando)
shot(45.10, 'G', 'punch', L => { strasse_(); const c = hase(bernd, L, -15.8, .8, -7.7, -.2); grita(c, L); const p = put(postb, -18.6, 0, -6.2, .4); act(p, L, [[0, { aLx: 2.4, aRx: 2.4, aLz: .6, aRz: .6, lean: -.25 }]]); cara(p, L.T, { expr: 'shock', mouth: 'o' }); p.root.position.y = Math.max(0, Math.sin(L.lt * 5)) * .6;
  caraHase(c, 5.4, .4, .4, 46, L.k, 4.6); }, [[0, 'whoosh_up', .4], [.05, 'metal_clank', .5]]);
