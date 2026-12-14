// ---------- d: la mudanza y la noche de las tijeras (101,3 – 140,3 s) ----------
// 72 «Doch dann, am Dienstag,» calendario en la pared de la cocina: «DIENSTAG»
shot(wt('Doch', 1, 101) - .02, 'W', null, L => { kueche(L); show(KAL2, KUX + 2.8, 9.4, -12.5, 0, 1.3); sit(paul, KUX - 1.6, 1.6, 2, 0, L); sit(ronja, KUX + 1.6, 1.6, 2, 0, L); cara(paul, L.T, { expr: 'happy' }); grin(ronja, L.T); paar(paul, ronja, L.T, { k: .85, kp: V(KUX, 3.2, 3.6), ks: .8 });
  cm([KUX + 1, 8.6, -4, KUX + 2.8, 9.4, -12.5, 40], [KUX + 1.6, 8.8, -5.6, KUX + 2.8, 9.4, -12.5, 40], L.k); }, [[.1, 'page', .5]]);
// 73 «stand ihre Mutter in unserer Küche.» Frau Falk entra en la cocina
shot(wt('stand', 1, 102) - .02, 'S', null, L => { kueche(L); const k = easeOut(clamp(L.lt / .8)); put(falk, KUX + 12 - k * 5, 0, 6, -PI / 2); actuar(falk, 0, [[0, k < 1 ? walkP(L.T, 1) : GEST.idle]], { T: L.T }); cara(falk, L.T, { expr: 'sad' });
  sit(paul, KUX - 1.6, 1.6, 2, 0, L); sit(ronja, KUX + 1.6, 1.6, 2, 0, L); cara(paul, L.T, { expr: 'neutral', eyes: 'side_r' }); cara(ronja, L.T, { expr: 'worried', eyes: 'side_r' }); paar(paul, ronja, L.T, { k: .85, kp: V(KUX, 3.2, 3.6), ks: .8 });
  cm([KUX - 6, 8, 11, KUX + 3, 5.4, 3, 50], [KUX - 5, 7.6, 10.6, KUX + 3, 5.4, 3, 50], L.k); }, [[.1, 'door_open', .6], [.4, 'steps', .4]]);
// 74 «Mit einem Umzugskarton unter dem Arm.» la caja «MÜNCHEN»
shot(wt('Mit', 1, 103.5) - .02, 'Z', null, L => { kueche(L); put(falk, KUX + 7, 0, 6, -PI / 2 + .3); actuar(falk, 0, [[0, { aRx: .6, aRz: .2, aRe: 1.2 }]], { T: L.T }); cara(falk, L.T, { expr: 'sad' });
  POST.push(() => { const h = handP(falk, 'R'); show(KARTON, h.x, h.y - 1.4, h.z + .4, -PI / 2 + .3, 1); });
  POST.push(() => { const p = wpos(KARTON); cam([p.x - 5.2, p.y + 2.6, p.z + 3.6], [p.x, p.y + 1.6, p.z], 40 - L.k * 3); }); }, [[.1, 'box', .6]]);
// 75 «Neuer Job.» el móvil con la oferta de trabajo
shot(wt('Neuer') - .02, 'C', 'punch', L => { kueche(L); put(falk, KUX + 7, 0, 6, -PI / 2 + .3); actuar(falk, 0, [[0, { aLx: 1.7, aLz: -.1, aLe: 1.3 }]], { T: L.T }); cara(falk, L.T, { expr: 'sad' });
  POST.push(() => { const h = handP(falk, 'L'); show(PHONE, h.x - .5, h.y + .8, h.z, -PI / 2 + .3, 1.3); });
  POST.push(() => { const p = wpos(PHONE); cam([p.x - 3.6, p.y + .4, p.z + 1.1], [p.x, p.y, p.z], 36); }); }, [[0, 'phone_buzz', .6]]);
// 76 «In München, siebenhundert Kilometer weit weg.» el cartel de carretera «München 700 km»
shot(wt('In', 1, 106) - .02, 'W', null, L => { haus(L); show(WEG, PHX - 30, 0, 32, .3); crowdAt(L, PHX - 30, 30, 0, 1, 2, 1, {});
  orb(L.k, V(PHX - 30, 8.4, 32), null, [18, .4, .05, 46], [14, .3, .05, 46]); sh(V(PHX - 30, 0, 32), 30); }, [[.1, 'car_pass', .5]]);
// 77 «Am Samstag würden sie fahren.» calendario: «SAMSTAG» marcado en rojo
shot(wt('Am', 1, 108) - .02, 'I', null, L => { kueche(L); show(KAL, KUX + 2.8, 9.4, -12.5, 0, 1.3);
  cm([KUX + 2.8, 9.6, -6.4, KUX + 2.8, 9.4, -12.5, 36], [KUX + 2.8, 9.6, -7.8, KUX + 2.8, 9.4, -12.5, 34], L.k); }, [[.2, 'marker', .6]]);
// 78 «Keiner sprach es aus.» silencio en la cocina: todos miran al suelo
shot(wt('Keiner') - .02, 'B', null, L => { kueche(L, { dim: 1 }); sit(paul, KUX - 1.6, 1.6, 2, 0, L, { headX: .3 }); sit(ronja, KUX + 1.6, 1.6, 2, 0, L, { headX: .3 }); cara(paul, L.T, { expr: 'sad' }); cara(ronja, L.T, { expr: 'sad' }); paar(paul, ronja, L.T, { k: .85, kp: V(KUX, 3.2, 3.6), ks: .8 });
  [[mama, -5, 5.6, .8], [papa, 5, 5.6, -.8], [falk, 0, -3.4, 0]].forEach(([c, x, z, r]) => { put(c, KUX + x, 0, z, r); actuar(c, 0, [[0, { headX: .35, aLx: .1 }]], { T: L.T }); cara(c, L.T, { expr: 'sad' }); });
  cm([KUX, 13, 11.4, KUX, 4, 1, 52], [KUX, 12.4, 10.8, KUX, 4, 1, 52], L.k); }, [[.1, 'clock_tick', .5], [.6, 'clock_tick', .5]]);
// 79 «Aber jeder in dieser Küche dachte es.» barrido lento por las caras: mamá, papá, Frau Falk
shot(wt('Aber', 1, 110) - .02, 'W', null, L => { kueche(L, { dim: 1 }); [[mama, -4], [papa, 0], [falk, 4]].forEach(([c, x]) => { put(c, KUX + x, 0, 2, 0); actuar(c, 0, [[0, { headX: .15 }]], { T: L.T }); cara(c, L.T, { expr: 'worried' }); });
  cm([KUX - 5, 7, 12, KUX - 3, 6.4, 2, 44], [KUX + 5, 7, 12, KUX + 3, 6.4, 2, 44], L.k); }, [[.2, 'drone_low', .4]]);
// 80 «Eine Schnur musste abgeschnitten werden.» las tijeras sobre la mesa (zoom lento)
shot(wt('Eine', 1, 111.5) - .02, 'F', 'slow', L => { kueche(L, { dim: 1 }); show(SCHERE, KUX, 2.7, 1, 0, 1); SCHERE.rotation.set(-PI / 2, 0, .6);
  cm([KUX + 1, 6, 7, KUX, 2.7, 1, 40], [KUX + .5, 4.4, 3.6, KUX, 2.7, 1, 36], L.k); }, []);
// Ronja sentada en su colchón, girada hacia Paul y un poco hacia la cámara
const RRY = -PI / 2 + .55, RON = (L, pose = {}) => sit(ronja, ZPX - 1.4, 1.6, -3.2, RRY, L, pose);
const ronCam = (d, k = 0, d2 = null, dy = 0, side = 0) => POST.push(() => onFace(ronja, d, dy, side, 40, k, d2));
const scherAt = (p, open = .2, s = 1) => { show(SCHERE2, p.x, p.y, p.z, 0, s); SCHERE2.rotation.set(0, .5, PI - .25); SCHERE2.open(open); };
// 81 «In dieser Nacht wachte ich auf,» Paul abre los ojos en la oscuridad
shot(wt('In', 1, 113) - .02, 'B', null, L => { noche(L, .85); RON(L, { headX: .2 }); cara(ronja, L.T, { expr: 'sad' }); cara(paul, L.T, { eyes: L.lt < .35 ? 'closed' : 'wide', mouth: 'flat', noBlink: true });
  lieCam(paul, 8, 1.4, L.k); }, [[.35, 'gasp', .4]]);
// 82 «weil die Luftmatratze quietschte.» el colchón se hunde: Ronja se incorpora
shot(wt('weil', 1, 114) - .02, 'S', null, L => { noche(L, .85); const k = easeOut(clamp(L.lt / .7)); const j = Math.sin(L.T * 14) * .08 * (1 - k); MATR.position.y = Math.max(0, j);
  if (k < 1) { lie(ronja, ZPX - 1.2, 1.9, -1.2, 0, L); ronja.root.rotation.x = -PI / 2 + k * 1.4; } else RON(L); cara(ronja, L.T, { expr: 'determined' }); cara(paul, L.T, { expr: 'shock' });
  cm([ZPX - 6.4, 8.6, 4.4, ZPX - 1.6, 3.6, -3, 44], [ZPX - 6, 8.2, 3.6, ZPX - 1.6, 3.8, -3, 44], L.k); POST.push(() => { MATR.position.y = 0; }); }, [[.05, 'squeak', .8], [.4, 'squeak', .7]]);
// 83 «Ronja saß im Dunkeln.» Ronja sentada en la oscuridad, la luna por la ventana
shot(wt('Ronja', 1, 115.8) - .02, 'F', null, L => { noche(L, .85); RON(L, { headX: .25 }); cara(ronja, L.T, { expr: 'sad', eyes: 'down' }); cara(paul, L.T, { expr: 'shock' }); ronCam(7.4, L.k, 6.4, .6, -1); }, [[.2, 'heartbeat', .6]]);
// 84 «Mit Mamas großer Stoffschere in der Hand.» la tijera grande brilla en su mano
shot(wt('Mit', 1, 117) - .02, 'Z', null, L => { noche(L, .85); RON(L, { aRx: 1.3, aRe: .9, headX: .35 }); cara(ronja, L.T, { expr: 'sad', eyes: 'down' });
  POST.push(() => { const h = handP(ronja, 'R'); scherAt(h.clone().add(V(0, .4, 0)), .1, 1.1); SCHERE2.rotation.set(0, RRY, -.3); }); ronCam(5.6, L.k, 4.8, -.6, .8); }, [[.2, 'metal_shine', .6]]);
// 85 «Direkt über dem Knoten.» la tijera justo encima del nudo
shot(wt('Direkt') - .02, 'S', null, L => { noche(L, .85); RON(L, { aRx: 1.7, aRe: .4, lean: .35, headX: .45 }); cara(ronja, L.T, { expr: 'sad', eyes: 'down' });
  POST.push(() => scherAt(KPB.clone().add(V(.3, 1.6, .2)), .15)); cm([ZPX - 4.4, 8.4, 3.4, KPB.x, KPB.y + 1, KPB.z, 40], [ZPX - 4.4, 8, 2.4, KPB.x, KPB.y + 1, KPB.z, 38], L.k); }, [[.2, 'tense_hit', .5]]);
// 86 «An meiner Schnur.» la tijera en la cuerda ROJA de Paul (golpe)
shot(wt('An', 1, 119.8) - .02, 'C', 'punch', L => { noche(L, .85); cara(paul, L.T, { expr: 'shock' }); RON(L, { aRx: 1.7, aRe: .4, lean: .35 });
  POST.push(() => { const h = handP(paul, 'L'); const p = h.clone().lerp(KPB, .55); scherAt(p.clone().add(V(0, 1.4, 0)), .3); cam([p.x + 1.4, p.y + 4.6, p.z + 4.6], [p.x, p.y + .8, p.z], 38); }); }, [[0, 'hit_dark', .6]]);
// 87 «Es tut mir leid, flüsterte sie.» Ronja llora
shot(wt('Es', 1, 120.6) - .02, 'B', null, L => { noche(L, .85); RON(L, { aRx: 1.2, aRe: .9, headX: .1 }); talk(ronja, L.T, L.t0, L.t1, 'cry'); tears(ronja, L.T);
  POST.push(() => { const h = handP(ronja, 'R'); scherAt(h.clone().add(V(0, .4, 0)), .1, 1.1); SCHERE2.rotation.set(0, RRY, -.3); }); ronCam(6.4, L.k, 5.8, .2, .6); }, [[.2, 'sob', .4]]);
// 88 «Wenn ich warte, bis die Erwachsenen entscheiden,» Ronja más cerca, llorando
shot(wt('Wenn', 1, 122) - .02, 'F', null, L => { noche(L, .85); RON(L, { aRx: 1.2, aRe: .9 }); talk(ronja, L.T, L.t0, L.t1, 'cry'); tears(ronja, L.T); ronCam(5.2, L.k, 4.6, .3, -.5); }, []);
// 89 «entscheiden sie sich vielleicht für mich.» Ronja mira hacia arriba, a su globo amarillo
shot(wt('entscheiden', 1, 123) - .02, 'S', null, L => { noche(L, .85); RON(L, { aRx: 1.0, aRe: .8, headX: -.55 }); talk(ronja, L.T, L.t0, L.t1, 'cry', { eyes: 'up' }); tears(ronja, L.T);
  cm([ZPX - 5.6, 4.6, 2.6, ZPX - 2.2, 8.6, -4, 50], [ZPX - 5.8, 4.4, 2, ZPX - 2.4, 9.6, -4, 50], L.k); }, [[.3, 'sob', .3]]);
// 90 «Die Schere öffnete sich.» la tijera se abre alrededor de la cuerda roja (zoom lento)
shot(wt('Die', 1, 125) - .02, 'Z', 'slow', L => { noche(L, .85); cara(paul, L.T, { expr: 'shock' }); RON(L, { aRx: 1.7, aRe: .4, lean: .35 });
  POST.push(() => { const h = handP(paul, 'L'); const p = h.clone().lerp(KPB, .55); scherAt(p.clone().add(V(0, 1.4, 0)), .2 + L.k * .9); cam([p.x + 1.4, p.y + 4.6 - L.k * 1.2, p.z + 4.6 - L.k * 1.4], [p.x, p.y + .9, p.z], 38); }); }, [[.2, 'scissors_open', .7]]);
// 91 «Warte, flüsterte ich.» Paul levanta la mano y susurra
shot(wt('Warte', 1, 126) - .02, 'C', null, L => { noche(L, .85, { pp: { aRx: 1.6, aRz: .2 } }); talk(paul, L.T, L.t0, L.t1, 'worried'); RON(L, { aRx: 1.7, aRe: .4, lean: .35 }); cara(ronja, L.T, { expr: 'cry' }); lieCam(paul, 8.6, -1.6, L.k); }, []);
// 92 «Dann griff ich nach dem Knoten,» su mano llega al nudo; Ronja mira
shot(wt('Dann', 1, 127.4) - .02, 'S', null, L => { noche(L, .12, { pp: { aLx: .2, aLz: -1.6 } }); RON(L, { aRx: 1.3, aRe: .6 }); cara(ronja, L.T, { expr: 'cry', eyes: 'down' }); cara(paul, L.T, { expr: 'determined' });
  cm([ZPX - 4.4, 9.4, 4, KPB.x, KPB.y, KPB.z, 44], [ZPX - 4.4, 9, 3, KPB.x, KPB.y, KPB.z, 42], L.k); }, [[.2, 'sheets', .5]]);
// 93 «so wie jede Nacht seit sechs Wochen,» la casa bajo la luna; «6 Wochen»
shot(wt('so', 1, 128) - .02, 'B', null, L => { haus(L, { night: 1 }); badge('num', '6 Wochen', W * .5, H * .2, (L.lt - .3) / .2, 1, 1.1); sterne(L.T, 1, 13, .03, .1);
  orb(L.k, V(PHX + 2, 10, -6), null, [56, -.25, .16, 46], [50, -.15, .14, 46]); sh(V(PHX, 0, -6), 40); }, [[.1, 'owl', .4], [.4, 'clock_tick', .4]]);
// 94 «und zog die letzte Schlinge auseinander.» los dedos deshacen lo último del nudo
shot(wt('und', 1, 130.3) - .02, 'Z', null, L => { noche(L, .12 * (1 - L.k), { pp: { aLx: .2, aLz: -1.6 }, ks: .9 }); RON(L, { aRx: 1.3, aRe: .6 }); cara(paul, L.T, { expr: 'determined' });
  POST.push(() => { const s = SEG[2]; s.visible = true; s.set(KPB.clone().add(V(.3, .1, .2)), KPB.clone().add(V(.6 + L.k * 1.2, .6 + L.k * .6, .4)), .1, 0, .05); });
  cm([ZPX - 3.4, 6.6, 0, ZPX - 4.4, 4, -4, 32], [ZPX - 3.6, 6.2, -1, ZPX - 4.4, 4, -4, 30], L.k); }, [[.3, 'rope_slip', .7]]);
// las dos cuerdas ya separadas: de cada mano a su globo (d = separación)
function libres(L, d, y = 9, sw = .3) { POST.push(() => { const ha = handP(paul, 'L'), hb = handP(ronja, 'R'); balPlace(paul, L.T, { from: ha, base: V(KPB.x - .8 - d, y, KPB.z), sway: sw, sag: .6 }); balPlace(ronja, L.T, { from: hb, base: V(KPB.x + .8 + d, y, KPB.z), sway: sw, sag: .6 }); }); }
// 95 «Unsere Schnüre glitten voneinander weg.» las dos cuerdas se separan; cada una vuelve a su globo
shot(wt('Unsere', 1, 131.5) - .02, 'S', null, L => { zimmer(L, { night: 1 }); lie(paul, ZPX - 8, 3.6, -3, 0, L); cara(paul, L.T, { expr: 'warm' }); RON(L, { aRx: 1.3, aRe: .6 }); cara(ronja, L.T, { expr: 'shock' });
  libres(L, easeOut(clamp(L.lt / 1.6)) * 1.0, 9.5);
  cm([ZPX - 4.4, 8.6, 3.6, ZPX - 4.4, 5.4, -4, 52], [ZPX - 4.4, 8.4, 2.6, ZPX - 4.4, 5.8, -4, 52], L.k); }, [[.1, 'rope_slip', .5]]);
// 96 «Und unsere Ballons schwebten langsam auseinander.» arriba, junto al techo, los dos globos se separan despacio (zoom lento)
shot(wt('Und', 1, 133.6) - .02, 'B', 'slow', L => { zimmer(L, { night: 1 }); lie(paul, ZPX - 8, 3.6, -3, 0, L); RON(L, { aRx: .4, headX: -.4 }); cara(ronja, L.T, { expr: 'shock', eyes: 'up' }); cara(paul, L.T, { expr: 'warm', eyes: 'up' });
  libres(L, .2 + easeInOut(L.k) * 1.7, 10.4, .2);
  cm([ZPX - 4.4, 5.4, 6, ZPX - 4.4, 11.6, -4.6, 54], [ZPX - 4.4, 5.6, 4.6, ZPX - 4.4, 12, -4.6, 52], L.k); }, [[.2, 'music_box', .5]]);
// 97 «Zwei Ballons.» los dos globos separados; «2»
shot(wt('Zwei', 1, 136) - .02, 'I', null, L => { zimmer(L, { night: 1 }); lie(paul, ZPX - 8, 3.6, -3, 0, L); RON(L, { aRx: .4 }); cara(ronja, L.T, { expr: 'shock' }); cara(paul, L.T, { expr: 'warm' }); libres(L, 1.9, 10.4, .2);
  badge('num', '2', W * .5, H * .16, (L.lt - .05) / .15, 1, 1.5);
  cm([ZPX - 4.4, 7, 8, ZPX - 4.4, 9, -4.6, 56], [ZPX - 4.4, 7, 7.4, ZPX - 4.4, 9, -4.6, 56], L.k); }, [[.05, 'ding_reveal', .6]]);
// 98 «Nicht einer.» golpe: los dos, cada uno con su globo
shot(wt('Nicht', 1, 136.7) - .02, 'C', 'punch', L => { zimmer(L, { night: 1 }); lie(paul, ZPX - 8, 3.6, -3, 0, L); RON(L, { aRx: .4 }); cara(ronja, L.T, { expr: 'shock' }); cara(paul, L.T, { expr: 'warm' }); libres(L, 1.9, 10.4, .2);
  cm([ZPX - 1, 8, 8, ZPX - 4.6, 5.6, -4, 54], [ZPX - 1.2, 8, 7.4, ZPX - 4.6, 5.6, -4, 54], L.k); }, [[0, 'hit_dark', .5]]);
// 99 «Ronja erstarrte. Die Schere noch in der Luft.» Ronja congelada con la tijera en alto (zoom lento hasta el final)
shot(wt('Ronja', 1, 137.4) - .02, 'F', 'slow', L => { zimmer(L, { night: 1 }); lie(paul, ZPX - 8, 3.6, -3, 0, L); cara(paul, L.T, { expr: 'warm' }); RON(L, { aRx: 2.4, aRe: .3, headX: -.05 }); cara(ronja, L.T, { eyes: 'wide', mouth: 'o', noBlink: true }); tears(ronja, L.T);
  POST.push(() => { const h = handP(ronja, 'R'); scherAt(h.clone().add(V(0, .9, 0)), .6, 1.1); SCHERE2.rotation.set(0, RRY, 0); }); libres(L, 1.9, 10.4, .2);
  ronCam(8.4, L.k, 6.2, 1.2, .4); }, [[.1, 'freeze', .5]]);
