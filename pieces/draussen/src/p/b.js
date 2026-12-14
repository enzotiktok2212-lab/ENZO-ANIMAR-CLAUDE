// ---------- b: Leon, los gatos, las persianas, HUSS y los tres ejemplos (17,51 – 41,45 s) ----------
// 18 «Leon nimmt seine Bettdecke mit»: Leon sale de su casa con el edredón a cuestas y bostezando
shot(17.51, 'C', null, L => { sfS(L); const h = LEONH; doorOpen(h, 1); const out = 1.2 + L.lt * 2.2;
  const l = atDoor2(leon, h, L, out, { ...walkP(L.T, 2), aRx: -.45, aRz: .25, aRe: .1, lean: .18 }, L.lt > .6 ? 'yawn' : 'tired', {}, null, 0); const dq = dP(h, out - 3.2, floorY(out - 3.2) + .3, .9); show(DECKE, dq.x, dq.y, dq.z, outRy(h) + .2).rotation.x = .25; DECKE.scale.setScalar(.8); DECKE.userData.pillow.visible = false; l.teddy && (l.teddy.visible = false);
  camHouse(h, L.k, [2.4, 12, 5.4, 5.5, 3.6, .3, 42], [3.2, 10.5, 5.2, 4.5, 3.6, .3, 40]); }, [[.1, 'cloth', .6], [.7, 'yawn', .6]]);
// 19 «und schläft auf der Wippe.»: Leon dormido en el balancín con el edredón; el balancín se mece; zzz
shot(18.73, 'S', null, L => { sfS(L); const tilt = Math.sin(L.T * 1.4) * .06 - .04; lieOnWippe(leon, L, tilt); cara(leon, L.T, { expr: 'sleepy', eyes: 'closed', mouth: 'wavy' });
  const w = hW(SP.WP); show(DECKE, w.x, w.y + 1.05 - Math.sin(tilt) * 3, w.z + 1.2, 0).rotation.set(-tilt, PI / 2, 0); DECKE.scale.set(.62, .55, .7); DECKE.userData.pillow.visible = false; const hd = hp(leon); show(PILLOW, hd.x, hd.y - .7, hd.z - .2, 0, .6); zzz(hd.clone().add(V(0, 1.2, 0)), L.T);
  cm([w.x + 8.5, w.y + 4.4, hd.z + 1.4, w.x, hd.y - .3, hd.z + 1.1, 44], [w.x + 7.4, w.y + 4.0, hd.z + 1.3, w.x, hd.y - .3, hd.z + 1.1, 42], L.k); sh(w, 16); }, [[0, 'snore', .6], [.3, 'creak', .4]]);
// 20 «Sogar die Katzen»: un padre en bata saca a la gata gris con los brazos estirados
shot(19.96, 'R', null, L => { sfS(L); const h = HS[hIdx(-1, -18)]; doorOpen(h, 1); const p = atDoor2(ELT[3], h, L, .6 + L.lt * 1.2, { aLx: 1.45, aRx: 1.45, aLe: .2, aRe: .2, aLz: -.12, aRz: -.12, lean: .12 }, 'smile', { mouth: 'smile' });
  const hm = wpos(p.aL.hand).lerp(wpos(p.aR.hand), .5); show(KATZ2, hm.x + h.side * -.4, hm.y - 1.5, hm.z, outRy(h), .55); KATZ2.userData.set('shock'); KATZ2.userData.still(L.T); KATZ2.userData.legs.forEach((l, i) => l.rotation.x = .5 + Math.sin(L.T * 14 + i) * .4);
  camHouse(h, L.k, [1.8, 11, 4.6, -5, 3.8, 0, 42], [1.8, 9.5, 4.4, -4.2, 3.8, 0, 40]); }, [[0, 'cat_meow', .7]]);
// 21 «werden rausgesetzt.»: dos gatas sentadas en el felpudo; la puerta se cierra detrás; se miran indignadas
shot(20.78, 'I', 'punch', L => { sfS(L); const h = HS[hIdx(-1, -18)]; doorOpen(h, 1 - clamp(L.lt / .3)); const a = dP(h, 1.4, floorY(1.4), -1), b = dP(h, 1.4, floorY(1.4), 1.2);
  show(KATZ2, a.x, a.y, a.z, outRy(h) + .5, .6); KATZ2.userData.set(L.lt > .35 ? 'shock' : 'calm'); KATZ2.userData.still(L.T); KATZ2.userData.head.rotation.y = L.lt > .45 ? .5 : 0;
  show(KATZ3, b.x, b.y, b.z, outRy(h) - .5, .55); KATZ3.userData.set(L.lt > .35 ? 'shock' : 'calm'); KATZ3.userData.still(L.T + 1); KATZ3.userData.head.rotation.y = L.lt > .45 ? -.5 : 0;
  camHouse(h, L.k, [1.4, 8.5, 3.6, .1, 2.6, .1, 42], [1.4, 7.4, 3.4, .1, 2.6, .1, 40]); KATZ2.rotation.y = faceTo(KATZ2.position, camera.position) + .35; KATZ3.rotation.y = faceTo(KATZ3.position, camera.position) - .35; }, [[.3, 'door_slam', .8], [.4, 'cat_hiss', .5]]);
// 22 «Unser Kater geht inzwischen»: nuestro gato naranja sale solo por la puerta, cola en alto; Finn en el césped lo mira
shot(21.84, 'W', null, L => { sfS(L); const h = MY; doorOpen(h, 1); const k = dP(h, -.6 + L.lt * 2.2, floorY(1)); show(KATER, k.x, k.y, k.z - .4, outRy(h), .7); KATER.userData.walk(L.T, .8); KATER.userData.set('bored');
  const f = atDoor2(ich, h, L, 8.6, { headX: .2, aLx: .2, aRx: .2 }, 'confused', {}, outRy(h) + PI - .5, 3.2);
  camHouse(h, L.k, [1.6, 12, 5.2, -3.6, 2.8, .6, 42], [1.6, 10.5, 4.8, -3, 2.8, .6, 40]); }, [[0, 'cat_purr', .6]]);
// 23 «freiwillig.»: plano bajo: el gato baja los escalones, sin prisa, con cara de «ya está»
shot(23.00, 'Z', null, L => { sfS(L); const h = MY; const out = 3.4 + L.lt * 2.8; const k = dP(h, out, floorY(out)); show(KATER, k.x, k.y, k.z, outRy(h), .7); KATER.userData.walk(L.T, .8); KATER.userData.set('bored');
  cm([k.x + 7.4, 1.6, k.z + 2.4, k.x, 1.4, k.z, 40], [k.x + 6.2, 1.5, k.z + 1.8, k.x + 1, 1.4, k.z, 38], L.k); sh(k, 14); }, [[0, 'paw_steps', .5]]);
// 24 «Er hat genug gehört.»: primer plano del gato aburrido; mira atrás a la casa y vuelve con cara de hartazgo
shot(23.84, 'F', 'punch', L => { sfS(L); const h = MY; const k = dP(h, 8.2, 0); show(KATER, k.x, 0, k.z, outRy(h), .7); KATER.userData.still(L.T); KATER.userData.set('bored'); KATER.userData.head.rotation.y = L.lt > .25 && L.lt < .7 ? .55 : 0;
  const hd = wpos(KATER.userData.head); cm([hd.x + 4.2, hd.y + .3, hd.z + .4, hd.x, hd.y, hd.z, 34], [hd.x + 3.6, hd.y + .2, hd.z + .3, hd.x, hd.y, hd.z, 32], L.k); sh(hd, 10); }, [[.3, 'cat_meow_low', .5]]);
// 25 «Dann gehen überall»: primer plano de una ventana: la persiana baja
shot(25.00, 'S', null, L => { sfS(L); const h = MY; rollH(h, L.lt / .8); const q = dP(h, 0, 4.9, -h.DX + h.wid * .22 * -1);
  const wq = h.g.localToWorld(V(h.wid * .24, h.base + 7.4 + 3.6, h.d / 2)); cm([wq.x + 9, wq.y + .4, wq.z + 1.6, wq.x, wq.y - .3, wq.z, 42], [wq.x + 7.8, wq.y + .3, wq.z + 1.3, wq.x, wq.y - .3, wq.z, 40], L.k); }, [[0, 'shutter_down', .8]]);
// 26 «die Rollläden runter.»: a lo largo de la calle las persianas bajan una tras otra; quedan los niños fuera
shot(25.82, 'R', null, L => { sfS(L); HS.forEach((h, i) => rollH(h, clamp(L.lt * 1.6 - Math.abs(h.zc + 40) / 120))); crowdBox(L, -8, 8, -80, -30, 9, 21, { list: KIDS, mode: 'look', expr: 'worried', face: V(-30, 6, -55) });
  cm([10, 14, -10, -14, 5, -60, 46], [6, 12, -16, -14, 5, -64, 44], L.k); }, [[0, 'shutter_down', .6], [.4, 'shutter_down', .5]]);
// 27 «Und alle Eltern fangen an zu hussen.»: ZOOM LENTO hacia nuestra casa con todo cerrado; Finn y los niños miran en silencio
shot(26.92, 'C', 'slow', L => { sfS(L); HS.forEach(h => rollH(h, 1)); const h = MY;
  atDoor2(ich, h, L, 11, { aLx: .3, aLe: .4, headX: -.2 }, 'worried', { mouth: 'frown' }, outRy(h) + PI - 1.0, -3.2); atDoor2(mia, h, L, 12.4, { headX: -.2 }, 'worried', {}, outRy(h) + PI + 1.0, 3.2); atDoor2(ben, h, L, 13.6, { headX: -.2 }, 'worried', {}, outRy(h) + PI - 1.1, -6.6); mia.teddy.visible = true;
  camHouse(h, L.k, [11, 17, 3.6, .4, 6.4, 0, 52], [11, 12.5, 3.6, .3, 6.6, 0, 48]); }, [[0, 'crickets', .5]]);
// 28–31 HUSS ×5: las casas tiemblan
shot(28.94, 'C', null, L => { sfS(L); HS.forEach(h => rollH(h, 1)); const h = MY; atDoor2(ich, h, L, 11, { ...GEST.recoil }, 'shock', { mouth: 'grimace' }, outRy(h) + PI - 1.0, -3.2); atDoor2(mia, h, L, 12.4, { ...GEST.shock }, 'shock', { mouth: 'o' }, outRy(h) + PI + 1.0, 3.2); mia.teddy.visible = true;
  hussFX(L); camHouse(h, L.k, [11, 12.5, 3.6, .3, 6.6, 0, 48], [11, 11.6, 3.6, .3, 6.6, 0, 48]); });
shot(29.53, 'G', null, L => { sfS(L); HS.forEach(h => rollH(h, 1)); const tilt = Math.sin(L.T * 22) * .12; lieOnWippe(leon, L, tilt); cara(leon, L.T, { expr: 'shock', mouth: 'o' }); const w = hW(SP.WP);
  hussFX(L, { off: 1 }); cm([w.x + 16, 7, w.z + 12, w.x - 2, 4, w.z - 3, 50], [w.x + 15, 7, w.z + 11, w.x - 2, 4, w.z - 3, 50], L.k); });
shot(30.11, 'Z', null, L => { sfS(L); HS.forEach(h => rollH(h, 1)); hussFX(L, { off: 2 }); cm([0, 70, 40, 0, 0, -70, 50], [0, 66, 34, 0, 0, -72, 50], L.k); });
shot(30.57, 'C', null, L => { sfS(L); HS.forEach(h => rollH(h, 1)); const h = BABYH; const q = dP(h, 9, 0); show(KW[0], q.x, 0, q.z, 0); KW[0].userData.set('awake'); KW[0].userData.baby.rotation.y = PI / 2;
  hussFX(L, { off: 3 }); const b = wpos(KW[0].userData.baby); cm([b.x + 9, b.y + 1.4, b.z + 1.6, b.x - 6, b.y + 4.6, b.z, 50], [b.x + 8, b.y + 1.3, b.z + 1.4, b.x - 6, b.y + 4.6, b.z, 50], L.k); });
// 32 «Einmal hat Papa uns bei Gewitter»: tormenta: los niños empapados en la acera bajo la lluvia; relámpagos
shot(30.98, 'F', null, L => { sfS(L, 'night', { fill: 18, fog: .0022 }); HS.forEach(h => rollH(h, 1)); const c = V(12.4, 0, -66);
  [ich, mia, ben, ...KIDS.slice(0, 4)].forEach((k, i) => pose(k, 12.4 + (i % 2) * 1.2, .3, -60 - i * 2.4, -PI / 2 + (i % 3 - 1) * .3, L, { ...GEST.hug_self, aLz: -.8 + Math.sin(L.T * 30 + i) * .05 }, i % 2 ? 'sad' : 'worried', { mouth: Math.sin(L.T * 25 + i) > 0 ? 'grimace' : 'frown' }));
  lluvia(V(8, 0, -66), L.T); blitz(L, [.15, .9]); cm([3, 5, -58, 12.4, 3.6, -66, 44], [3.6, 4.8, -62, 12.4, 3.4, -68, 42], L.k); }, [[0, 'rain_heavy', .7], [.15, 'thunder', .9]]);
// 33 «rausgeschickt.»: Papa en la puerta, seco y sonriente, dice adiós y cierra; relámpago
shot(32.42, 'W', null, L => { sfS(L, 'night', { fill: 18, fog: .0022 }); const h = MY; doorOpen(h, 1 - clamp((L.lt - .45) / .3)); const p = atDoor2(papa, h, L, .5, [[0, 'wave'], [.45, { aRx: 1.2, aRe: .4 }]], 'grin', {}, null, -.4);
  lluvia(dP(h, 4, 0), L.T); blitz(L, [.35]); camHouse(h, L.k, [.5, 10, 5.2, 3, 4.8, -.2, 42], [.5, 8.6, 5, 2.6, 4.8, -.2, 40]); }, [[.35, 'thunder', .8], [.75, 'door_close', .7]]);
// 34 «Es war sein Geburtstag.»: el porche decorado: banderines ALLES GUTE PAPA, tarta en la ventana… y nosotros fuera bajo la lluvia
shot(33.27, 'I', null, L => { sfS(L, 'night', { fill: 18, fog: .0022 }); const h = MY; const w = h.g.localToWorld(V(h.DX + 1.6, h.base + 6.1, h.d / 2 + 4.5)); show(WIMPEL, w.x, w.y, w.z, outRy(h)).scale.setScalar(.7);
  const t = h.g.localToWorld(V(h.DX + 3.4, h.base + .25, h.d / 2 + 2)); show(TORTE, t.x, t.y, t.z, 0, 1.1); HERZ.slice(0, 2).forEach((b, i) => { const p = h.g.localToWorld(V(h.DX + (i ? 4.6 : -3.2), h.base + .2, h.d / 2 + 4.4)); show(b, p.x, p.y, p.z, 0, .5); });
  lluvia(dP(h, 4, 0), L.T); camHouse(h, L.k, [3, 14, 4.6, 2, 4.8, 1.2, 46], [3, 11.5, 4.6, 1.6, 4.8, 1.2, 44]); }, [[0, 'rain_heavy', .5], [.3, 'party_horn', .5]]);
// 35 «Am Valentinstag»: la puerta con globos de corazón y el calendario con el 14 de febrero marcado
shot(34.47, 'C', 'punch', L => { sfS(L); const h = MY; const c = h.g.localToWorld(V(h.DX, h.base + 4.6, h.d / 2 + .5)); show(KAL.feb, c.x, c.y, c.z, outRy(h), .8);
  HERZ.forEach((b, i) => { const p = h.g.localToWorld(V(h.DX + (i % 2 ? 2.6 + Math.floor(i / 2) * .9 : -2.6 - Math.floor(i / 2) * .9), h.base + .2, h.d / 2 + 1.2 + Math.floor(i / 2) * 1.2)); show(b, p.x, p.y, p.z, 0, .55); b.userData.h.rotation.y = Math.sin(L.T * 1.5 + i) * .3; });
  camHouse(h, L.k, [0, 11, 5.2, .2, 5.2, 0, 46], [0, 9.4, 5, .2, 5.2, 0, 44]); }, [[0, 'pop', .6]]);
// 36 «mussten wir das ganze Wochenende»: de día: los niños, en pijama, desayunan sentados en el bordillo; SA → SO
shot(35.29, 'S', null, L => { sfS(L, 'day'); HS.forEach(h => rollH(h, 1)); [ich, leon, mia, ben, ...KIDS.slice(5, 9)].forEach((k, i) => sit(k, 11.2 - (i % 2) * .2, .6, -52 - i * 2.6, -PI / 2, L, { aLx: 1.3, aRx: .4 + Math.max(0, Math.sin(L.T * 4 + i)) * 1.2, aRe: 1.8, aLe: 1.6, headX: .1 })); [ich, leon, mia, ben, ...KIDS.slice(5, 9)].forEach((k, i) => cara(k, L.T, { expr: i % 2 ? 'bored' : 'tired' }));
  badge('tag', L.lt < .7 ? 'SAMSTAG' : 'SONNTAG', W / 2, H * .17, 1); cm([2, 5.4, -48, 11.6, 3, -60, 44], [2.6, 5.2, -54, 11.6, 3, -64, 42], L.k); }, [[0, 'birds', .6], [.7, 'clock_tick_fast', .5]]);
// 37 «draußen bleiben.»: de noche otra vez: todos dormidos en el césped con edredones
shot(36.75, 'R', null, L => { sfS(L); const h = MY; HS.forEach(hh => rollH(hh, 1)); [ich, leon, mia].forEach((k, i) => { const p = dP(h, 9 + i * 2.6, 0, -3 + i * 3); put(k, p.x, .5, p.z, 0); k.root.rotation.set(-PI / 2, 0, 0, 'YXZ'); k.root.rotation.y = PI / 2; k.blob.visible = false; actuar(k, 0, [[0, { aLz: .1, aRz: .1 }]], { T: L.T, weight: false }); cara(k, L.T, { expr: 'sleepy', eyes: 'closed', mouth: 'wavy' }); });
  const d = dP(h, 11.6, .6, 0); show(DECKE, d.x, .4, d.z, PI / 2).scale.set(1.6, 1, 2.2); DECKE.userData.pillow.visible = false; zzz(dP(h, 11, 3, 0), L.T); camHouse(h, L.k, [11, 9, 7.6, 3, 1, 0, 44], [11, 8, 7, 2.6, 1, 0, 42]); }, [[0, 'snore',.5], [.2, 'crickets', .5]]);
// 38 «Und deshalb kriegt jeden November»: otoño: hojas cayendo, el calendario pasa a NOVIEMBRE
shot(37.65, 'Z', null, L => { sfS(L, 'dusk'); const h = MY; const c = h.g.localToWorld(V(h.DX, h.base + 4.6, h.d / 2 + .5)); show(KAL.nov, c.x, c.y, c.z, outRy(h), .8); leaves(c, L.T, 40, 8);
  camHouse(h, L.k, [0, 9, 5.4, .4, 4.8, 0, 44], [0, 7.4, 5, .2, 4.8, 0, 40]); }, [[0, 'wind', .6], [.2, 'paper_flip', .7]]);
// 39 «die halbe Straße»: a lo largo de la calle salen cochecitos con bebés de muchas casas; hojas
shot(39.07, 'W', null, L => { sfS(L, 'dusk'); const hs = HS.filter(h => h.zc < -5 && h.zc > -130).slice(0, 5); hs.forEach((h, i) => { doorOpen(h, 1); const out = 6 + L.lt * 2.4; const q = dP(h, out, 0); show(KW[i], q.x, 0, q.z, outRy(h) - PI / 2); KW[i].userData.spin(L.lt * 5); KW[i].userData.set(i % 2 ? 'sleep' : 'awake'); atDoor2(ELT[i + 3], h, L, out - 3.4, { aLx: 1.4, aRx: 1.4, aLe: .4, aRe: .4, lean: .15, ...walkP(L.T, i) }, 'happy', { mouth: 'open_smile' }); });
  leaves(V(-10, 0, -40), L.T, 40, 20); cm([2, 6.5, -8, -14, 2.6, -40, 44], [0, 6, -14, -14, 2.6, -44, 42], L.k); }, [[0, 'stroller_roll', .6], [.3, 'baby_coo', .5]]);
// 40 «ein kleines Geschwisterchen.»: un niño mira al bebé nuevo del cochecito con cara de «¿de dónde ha salido?»; +1
shot(40.03, 'F', null, L => { sfS(L, 'dusk'); const c = V(12.4, .3, -50); show(KW[1], c.x, .3, c.z, PI); KW[1].userData.set('awake'); KW[1].userData.baby.rotation.y = PI / 2 - .4;
  const k = pose(KIDS[3], c.x - .2, .3, c.z - 4.4, 0, L, [[0, { headX: .35, lean: .15 }], [.5, { ...GEST.shrug }]], 'confused'); pop3('green', '+1', V(c.x, 6.5, c.z), L, .3);
  leaves(c, L.T, 30, 10); orb(L.k, V(c.x, 3.4, c.z - 2), null, [12, -PI / 2 - .35, .14, 40], [10, -PI / 2 - .2, .12, 38]); sh(c, 14); }, [[.3, 'pop', .6], [.4, 'baby_laugh', .6]]);
