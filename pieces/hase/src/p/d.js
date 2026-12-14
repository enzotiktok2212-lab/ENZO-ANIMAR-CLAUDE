// ---------- d: la ventana de enfrente, la casa abandonada, la luz y la cortina (66,90 – 88,74 s) ----------
// 60 «Bernd sagt es gar nicht zu uns»: la familia en el porche; Bernd-Hase de espaldas a ellos, mirando a la calle
shot(66.90, 'W', null, L => { strasse_(); [[mama, -2.4], [papa, 0], [ich, 2.2]].forEach(([c, x], i) => { put(c, x, .4, -8.4, 0); act(c, L, [[0, { aLx: .4, aRx: .4, headY: .2 }]]); cara(c, L.T, { expr: 'confused' }); });
  const c = hase(bernd, L, 2.5, 0, -4.4, -.3, { ears: 'up' }); act(c, L, [[0, { headX: -.2 }]]); cara(c, L.T, { expr: 'angry' }); NB('NICHT ZU UNS', L, .2, 'red', .16, .85);
  const e = easeInOut(L.k); cam([lerp(2.4, 1.2, e), 4.4, lerp(6, 4.6, e)], [.8, 3.2, -6.4], 50); }, []);
// 61 «Er sagt es immer zum selben Fenster»: por encima del hombro de Bernd: al otro lado de la calle, la ventana de arriba
shot(68.50, 'Z', null, L => { gold(); use('ST'); spukFill(); const c = hase(bernd, L, -1.4, 0, -4, PI * .08, { ears: 'up' }); cara(c, L.T, { expr: 'angry' }); const f = FENSTER(); const e = easeInOut(L.k); cam([lerp(1, 1.6, e), 4.2, -9.2], [f.x, lerp(6, 8.6, e), f.z], 50); }, [[0, 'wind', .5]]);
// 62 «zum selben Fenster» (2): la ventana tapiada se acerca; cartel IMMER DASSELBE FENSTER
shot(69.50, 'I', 'slow', L => { gold(); use('ST'); spukFill(); const f = FENSTER(); NB('IMMER DIESES FENSTER', L, .1, 'big', .16, .75); cam([f.x - 1, f.y - 1.4, f.z - lerp(12, 8, L.k)], [f.x, f.y, f.z], 44); }, []);
// 63 «Zum Haus gegenüber»: plano general de la casa abandonada, atardecer, hojas volando
shot(70.65, 'G', null, L => { gold(); use('ST'); spukFill(); const e = easeInOut(L.k); cam([lerp(-6, 4, e), 5, -8], [0, 7, 14], 56); NB('GEGENÜBER', L, .2, 'big', .16, .85); }, [[0, 'wind', .6], [.1, 'crow', .5]]);
// 64 «Da wohnt seit elf Jahren»: el porche hundido y el cartel BETRETEN VERBOTEN
shot(71.85, 'S', null, L => { gold(); use('ST'); spukFill(); const e = easeInOut(L.k); cam([lerp(3, 4.2, e), 3, lerp(1, 2.6, e)], [5.5, 2.2, 7.3], 46); NB('LEER: 11 JAHRE', L, .2, 'red', .17, .9); }, [[0, 'creak', .6]]);
// 65 «niemand mehr»: telarañas, polvo, la puerta tapiada con tablas en X
shot(72.80, 'Z', null, L => { gold(); use('ST'); spukFill(); const e = easeInOut(L.k); cam([lerp(1.5, .4, e), 3.4, lerp(3, 5, e)], [0, 3, 12.5], 46); }, [[0, 'wind', .5]]);
// 66 «Die Fenster sind mit Brettern vernagelt»: primer plano de las tablas
shot(73.75, 'R', null, L => { gold(); use('ST'); spukFill(); const e = easeInOut(L.k); cam([4.2 + lerp(-1.5, 1, e), 3.6, lerp(5, 7, e)], [4.2, 3.6, 12.5], 44); NB('VERNAGELT', L, .2, 'big', .16, .9); }, [[0, 'hammer', .7]]);
// 67 «vernagelt» (2): la ventana de arriba tapiada, la cámara sube
shot(74.70, 'W', null, L => { gold(); use('ST'); spukFill(); const f = FENSTER(); cam([f.x + 1, lerp(4, 7, L.k), 5.5], [f.x, f.y, f.z], 46); }, [[0, 'creak', .5]]);
// 68 «Die Kinder sagen»: dos niños en la valla rota señalando la casa, asustados
shot(75.65, 'S', null, L => { gold(); use('ST'); spukFill(); const a = put(KIDS[0], -1.3, 0, 6.2, PI + .3), b = put(KIDS[1], 1.3, 0, 6.4, PI - .3); act(a, L, [[0, { aRx: 2.2, aRe: .2, aRz: -.1 }]]); act(b, L, [[0, 'cower']]); cara(a, L.T, { expr: 'scared', mouth: 'o' }); cara(b, L.T, { expr: 'scared', mouth: 'grimace' });
  const e = easeInOut(L.k); cam([lerp(-1, 1, e), 3.4, lerp(-4.4, -3.4, e)], [0, 3.6, 6.3], 50); }, [[0, 'kids_whisper', .5]]);
// 69 «da spukt es»: los niños huyen corriendo; SPUKHAUS
shot(76.60, 'F', null, L => { gold(); use('ST'); spukFill(); const a = put(KIDS[0], -1.3 - L.lt * 1.4, 0, 6.2 - L.lt * 6, PI + .25), b = put(KIDS[1], 1.3 + L.lt * 1.4, 0, 6.4 - L.lt * 6, PI - .25); [a, b].forEach((c, i) => { act(c, L, [[0, runP(L.T, i)]]); cara(c, L.T, { expr: 'shock', mouth: 'o' }); });
  NB('SPUKHAUS!', L, .1, 'red', .17, 1); cam([0, 4, -6.5 - L.k], [0, 4.2, 6], 54); }, [[0, 'run', .5], [.1, 'kids_scream', .4]]);
// 70 «Aber letzte Nacht»: la calle de noche, luna, farolas; la casa a oscuras
shot(77.55, 'B', null, L => { strasse_(true); spukFill(true); lp(0, 0, 30, 30, 0, 0x9ab8ff, 1); const e = easeInOut(L.k); cam([lerp(-4, -2, e), 5, -7], [0, 7, 14], 52); NB('LETZTE NACHT', L, .15, 'big', .16, .85); }, [[0, 'owl', .5], [.1, 'cricket', .5]]);
// 71 «brannte in diesem Fenster Licht»: la ventana de arriba se enciende, cálida, entre las tablas
shot(78.50, 'Z', 'slow', L => { strasse_(true); spukFill(true); spukLicht(ST.SPUK, at(L, .45), 0); const f = FENSTER(); if (at(L, .45)) lp(1, f.x, f.y, f.z + .8, 30, 0xffb050, 14); cam([f.x - .6, f.y - 1.4, f.z - lerp(14, 10, L.k)], [f.x, f.y, f.z], 46); }, [[.45, 'light_on', .8]]);
// 72 «Licht» (2): plano más cerca: la luz parpadea, sombra detrás de las tablas
shot(79.40, 'I', null, L => { strasse_(true); spukFill(true); spukLicht(ST.SPUK, Math.sin(L.T * 9) > -.7, 0); const f = FENSTER(); lp(1, f.x, f.y, f.z + .8, 24, 0xffb050, 12); cam([f.x + lerp(.8, -.2, L.k), f.y - .6, f.z - lerp(6, 5, L.k)], [f.x, f.y, f.z], 42); }, [[0, 'buzz_light', .6]]);
// 73 «Onkel Bernd ist aufs Fensterbrett gesprungen»: Bernd salta al alféizar de nuestra ventana (de noche)
shot(80.45, 'W', null, L => { strasse_(true); const up = easeOut(kk(L, .1, .6)); const c = hase(bernd, L, 4.8, lerp(0, 2.3, up) + Math.sin(up * PI) * 1.4, -11.4 + lerp(4.4, 0, up), PI / 2 + .3, { ears: 'up' }); act(c, L, [[0, { aLx: -.9, aRx: -.9, aLz: .3, aRz: .3, lLx: -.6, lRx: -.6 }]]); cara(c, L.T, { expr: 'determined' });
  lp(1, 4.8, 4, -9, 14, 0xffc070, 12); const cp_ = c.root.position; cam([lerp(13.4, 12.4, L.k), 5.6, cp_.z + 6], [cp_.x, cp_.y + 2.8, cp_.z], 50); }, [[.1, 'jump', .6], [.6, 'thud', .5]]);
// 74 «gesprungen» (2): Bernd en el alféizar, de perfil, mirando al otro lado; la ventana de enfrente encendida al fondo
shot(81.40, 'G', null, L => { strasse_(true); spukLicht(ST.SPUK, true, 0); const c = hase(bernd, L, 4.8, 2.3, -11.7, PI * .02, { ears: 'up' }); cara(c, L.T, { expr: 'angry' }); const f = FENSTER(); lp(1, f.x, f.y, f.z + .8, 24, 0xffb050, 14);
  cam([lerp(9.2, 8.2, L.k), 6, -5.4], [4.8, 5.2, -11.4], 48); }, [[0, 'wind', .5]]);
// 75 «Er hat es angestarrt»: primer plano de Bernd, la luz de enfrente en los ojos; zoom lento
shot(82.50, 'Z', 'slow', L => { strasse_(true); spukLicht(ST.SPUK, true, 0); const c = hase(bernd, L, 4.8, 2.3, -11.3, 0, { ears: 'up' }); act(c, L, [[0, { headX: -.15 }]]); cara(c, L.T, { eyes: 'squint', mouth: 'frown', noBlink: true }); lp(1, 4.8, 5, -6, 18, 0xffb050, 14); caraHase(c, 3.6, .2, 0, 40, L.k, 2.6); }, []);
// 76 «und geschrien»: toma aire, se le hincha el pecho, orejas que suben despacio
shot(83.80, 'C', null, L => { strasse_(true); spukLicht(ST.SPUK, true, 0); const c = hase(bernd, L, 4.8, 2.3, -11.3, 0); orejas(c, L.T, 'up', kk(L, 0, .6)); const s = 1 + kk(L, 0, .6) * .12; c.spine.scale.set(s, s, s); act(c, L, [[0, { lean: .1, headX: .15 }]]); cara(c, L.T, { eyes: 'angry', mouth: 'o', noBlink: true }); lp(1, 4.8, 5, -6, 18, 0xffb050, 14); boca(c, .45 * kk(L, 0, .6), L);
  caraHase(c, 4.2, .2, 0, 42, L.k, 3.6); }, [[0, 'inhale', .7]]);
// 77 PATRICK! (de noche): rayos y la calle tiembla
shot(84.45, 'C', 'punch', L => { strasse_(true); spukLicht(ST.SPUK, true, 0); const c = hase(bernd, L, 4.8, 2.3, -11.3, PI * .03); grita(c, L); lp(1, 4.8, 5, -6, 22, 0xffb050, 14); caraHase(c, 5, .3, .4, 46, L.k, 4.2); }, [[0, 'whoosh_up', .4], [.1, 'dogs_bark', .4]]);
// 78 «Das Licht ging aus»: la ventana de enfrente se apaga de golpe
shot(85.30, 'B', null, L => { strasse_(true); spukFill(true); const on = !at(L, .4); spukLicht(ST.SPUK, on, 0); const f = FENSTER(); if (on) lp(1, f.x, f.y, f.z + .8, 24, 0xffb050, 14); cam([f.x - .4, f.y - 1.2, f.z - lerp(9, 8, L.k)], [f.x, f.y, f.z], 44); }, [[.4, 'switch_off', .9]]);
// 79 «und der Vorhang ging zu»: la cortina roja se cierra despacio (desde dentro), una silueta se adivina
shot(86.75, 'Z', 'slow', L => { strasse_(true); spukFill(true); spukLicht(ST.SPUK, true, 0); ST.SPUK.glow.emissiveIntensity = .5; spukLicht.call(null, ST.SPUK, true, easeInOut(kk(L, .1, .9))); ST.SPUK.glow.emissiveIntensity = .7; const f = FENSTER();
  cam([f.x, f.y - .3, f.z - lerp(5.4, 4.4, L.k)], [f.x, f.y, f.z], 42); }, [[.1, 'curtain', .8]]);
// 80 «Von innen.»: la cortina cerrada; viñeta roja, todo se oscurece
shot(87.95, null, null, L => { strasse_(true); spukFill(true); spukLicht(ST.SPUK, true, 1); ST.SPUK.glow.emissiveIntensity = .4; const f = FENSTER(); TINT = `rgba(90,0,0,${(.15 + L.k * .25).toFixed(3)})`; DARK = clamp((L.lt - .5) * 1.2) * .8;
  cam([f.x, f.y - .2, f.z - lerp(4.2, 3.4, L.k)], [f.x, f.y, f.z], 40); }, [[0, 'braam', .9]]);
