// ---------- a: gancho y la regla (0 – 17,51 s) ----------
// 1 «In dieser Stadt»: GANCHO en la calle de noche. Mama empuja a Finn (pijama, almohada) fuera de casa; en el porche de al lado otro padre saca a su hija.
shot(0, 'W', 'hook', L => { sfS(L); const h = MY; doorOpen(h, 1);
  atDoor2(mama, h, L, .5, [[0, { aLx: .8, aRx: .8, aLe: .6, aRe: .6 }], [.2, { ...GEST.push, lean: .2 }]], 'happy', { mouth: 'open_smile' }, outRy(h) + .35, -1.2);
  const f = atDoor2(ich, h, L, 1.6 + L.lt * 2.4, [[0, { ...GEST.recoil }], [.3, { ...walkP(L.T, 1), lean: .25, aLx: .25, aLe: .2, aRx: 1.2, aRz: .6, aRe: .4 }]], 'shock', { mouth: 'o' }, null, 1.6); attach(PILLOW, f.aL.hand, [0, -1.0, .2], [0, PI / 2, 0], .55);
  const h2 = BABYH; doorOpen(h2, 1); atDoor2(ELT[1], h2, L, .4, 'wave', 'happy', { mouth: 'open_smile' }); atDoor2(KIDS[4], h2, L, 2.4 + L.lt * 1.6, walkP(L.T, 3), 'sad');
  camHouse(h, L.k, [1.4, 22, 8.5, 9, 4.4, .6, 48], [1.4, 17, 7, 7, 4.2, .4, 46]); }, [[0, 'door_open', .6], [.2, 'push', .5]]);
// 2 «schicken die Eltern ihre»: enfrente, el padre de Leon le saca de la mano y le da la almohada; Leon con el gorro de dormir, enfurruñado
shot(0.90, 'Z', null, L => { sfS(L); const h = LEONH; doorOpen(h, 1);
  const p = atDoor2(ELT[0], h, L, .6, [[0, { aRx: 1.2, aRe: .4, aLx: .3 }], [.4, 'wave']], 'happy', { mouth: 'smile' }, null, .8);
  const l = atDoor2(leon, h, L, 1.8 + L.lt * 1.4, { ...walkP(L.T, 2), lean: .1, headX: .2 }, 'sad', { mouth: 'frown' }, null, -.6);
  crowdBox(L, -6, 6, -26, -18, 3, 4, { list: KIDS.slice(10), mode: 'walk', ry: i => PI + (i - 1) * .3, expr: 'sad' });
  camHouse(h, L.k, [1.4, 15, 6, -1.5, 4, .2, 42], [1.4, 12.5, 5.6, -1, 4, .2, 40]); }, [[.1, 'footsteps', .5]]);
// 3 «Kinder jede einzelne»: grúa sobre la calle: en todas las casas se abren las puertas y salen niños; los padres dicen adiós
shot(1.96, 'F', null, L => { sfS(L); const hs = HS.filter(h => h.zc < -10 && h.zc > -120); hs.forEach((h, i) => { doorOpen(h, clamp(L.lt * 3 - i * .15)); if (i < ELT.length - 2) atDoor2(ELT[(i + 2) % ELT.length], h, L, .3, 'wave', 'happy', { mouth: 'open_smile' }); if (i < 12) atDoor2(KIDS[i], h, L, 3.4 + L.lt * 3, walkP(L.T, i), 'sad'); });
  crowdBox(L, -7, 7, -100, -30, 10, 9, { list: KIDS.slice(12), mode: 'walk', ry: i => (i % 2 ? .2 : PI - .2), expr: 'sad' });
  cm([22, 26, -20, -4, 0, -62, 46], [18, 21, -28, -4, 0, -66, 44], L.k); }, [[0, 'door_open', .4], [.3, 'crowd_murmur', .4]]);
// 4 «Nacht nach draußen»: la puerta se cierra de golpe delante de Finn, que se queda con la almohada en el porche
shot(3.30, 'S', 'punch', L => { sfS(L); const h = MY; doorOpen(h, .45 * (1 - clamp((L.lt - .05) / .25)));
  const f = atDoor2(ich, h, L, 1.6, [[0, { aLx: .9, aLe: 1.7, aRx: .3 }], [.35, { ...GEST.recoil, aLx: 1.1, aLe: 1.8 }]], L.lt > .35 ? 'shock' : 'sad', { mouth: L.lt > .35 ? 'o' : 'frown' }, outRy(h) + PI + .9, -.4); attach(PILLOW, f.aL.hand, [0, -1.0, .2], [0, PI / 2, 0], .55);
  const q = doorPt(h); cm([q.x + 1.0, 4.4, q.z + 7.6, q.x + 1.3, 3.9, q.z - .3, 44], [q.x + 1.1, 4.2, q.z + 6.8, q.x + 1.3, 3.9, q.z - .3, 42], L.k); }, [[.3, 'door_slam', .9], [.35, 'lock', .4]]);
// 5 HUSS: la casa tiembla detrás de Finn, que se encoge en el césped
shot(4.36, 'C', null, L => { sfS(L); const h = MY; const f = atDoor2(ich, h, L, 7.2, { ...GEST.cower, crouch: .25 }, 'shock', { mouth: 'grimace' }, outRy(h) - .25); attach(PILLOW, f.aL.hand, [0, -1.0, .2], [0, PI / 2, 0], .55);
  hussFX(L); camHouse(h, L.k, [7.2, 13, 1.2, 1.6, 6.2, 0, 58], [7.2, 11.8, 1.2, 1.4, 6.4, 0, 58]); });
// 6 HUSS: toda la fila de casas tiembla; los niños de la acera dan un salto
shot(4.95, 'G', null, L => { sfS(L); crowdBox(L, -13, -9, -110, -30, 8, 5, { list: KIDS, mode: 'shock', ry: PI / 2 - .3 });
  hussFX(L, { off: 2 }); cm([12, 9, -40, -26, 8, -80, 46], [12, 9, -46, -26, 8, -84, 44], L.k); });
// 7 «Denn jeden Abend um»: en la cocina, Finn mira el despertador: 19:59
shot(5.55, 'R', null, L => { kuecheS(L); const f = sit(ich, KUX - 3.4, 2.8, -5.6, 0, L, { aLx: 1.2, aRx: 1.2, aLe: 1.6, aRe: 1.6, aLz: -.3, aRz: -.3, headX: .15 }); cara(ich, L.T, { expr: 'worried', mouth: 'frown' });
  show(UHR, KUX - .6, 5.5, -2.2, -.5); UHR.userData.set(Math.floor(L.T * 2) % 2 ? '19:59' : '19 59');
  cm([KUX - 1.6, 9.6, 3.6, KUX - 2.4, 6.6, -4.4, 44], [KUX - 1.8, 9.3, 2.6, KUX - 2.4, 6.6, -4.4, 42], L.k); }, [[0, 'tick', .5], [.5, 'tick', .5]]);
// 8 «Punkt acht»: 20:00 (golpe de zoom); Finn da un respingo
shot(6.54, 'I', 'punch', L => { kuecheS(L); const T8 = wt(/acht/, 6); const on = L.T >= T8; sit(ich, KUX - 3.4, 2.8, -5.6, 0, L, on ? { ...GEST.shock, headX: -.1 } : { aLx: 1.2, aRx: 1.2, aLe: 1.6, aRe: 1.6 }); cara(ich, L.T, { expr: on ? 'shock' : 'worried', mouth: on ? 'o' : 'frown' });
  show(UHR, KUX - 3.4, 5.5, -1.4, 0); UHR.userData.set('20:00', on ? '#ffd23f' : '#ff4a3a'); if (on) badge('gold', '20:00 UHR', W / 2, H * .2, (L.T - T8) / .3);
  cm([KUX - 3.4, 7.4, 4.6, KUX - 3.4, 6.0, -3, 40], [KUX - 3.4, 7.2, 3.8, KUX - 3.4, 6.0, -3, 38], L.k); }, [[.24, 'alarm_ring', .7]]);
// 9 «sagt Mama: „Geh schön draußen»: Mama se agacha dulcemente y señala la puerta; Finn la mira con cara de «otra vez no»
shot(7.25, 'W', null, L => { kuecheS(L); const m = pose(mama, KUX + 10, 0, 2, -.75, L, [[0, { lean: .1 }], [.25, { lean: .32, crouch: .12, aRx: 1.5, aRz: .25, aRe: .1, aLx: .5, aLe: 1.2, headZ: .15 }]], 'warm');
  talk(mama, L.T, 7.8, 9.6, 'warm'); const f = pose(ich, KUX + 6.4, 0, 4.2, .85, L, { headX: -.25, aLx: .2, aRx: .2 }, 'bored', { mouth: 'frown' });
  orb(L.k, V(KUX + 8.2, 3.6, 3.1), null, [15, .1, .12, 42], [12.5, 0, .1, 40]); }, [[.3, 'cloth', .4]]);
// 10 «spielen, Schatz.“»: en la puerta, Mama le da la almohada a Finn y le lanza un beso (corazón)
shot(8.40, 'Z', null, L => { sfS(L); const h = MY; doorOpen(h, 1); const m = atDoor2(mama, h, L, .4, [[0, { aRx: 1.3, aRe: .3, lean: .12 }], [.5, { aRx: 2.0, aRz: -.3, aRe: 1.9, headZ: .2 }]], 'warm', { mouth: L.lt > .5 ? 'smile' : 'open_smile' }, null, -.6);
  const f = atDoor2(ich, h, L, 2.2, { aLx: 1.0, aLe: 1.6, headX: .1 }, 'sad', { mouth: 'frown' }, outRy(h) + PI + 1.1, 2.0); attach(PILLOW, f.aL.hand, [0, -1.0, .2], [0, PI / 2, 0], .55);
  if (L.lt > .55) badge('heart', '', W * .42, H * .3 - (L.lt - .55) * 120, (L.lt - .55) / .3, clamp(2 - L.lt), .9);
  camHouse(h, L.k, [1.4, 13, 5.2, 7, 4.4, .8, 42], [1.4, 11, 5, 6, 4.4, .8, 40]); }, [[.55, 'kiss', .7]]);
// 11 «Dann schließt sie die Tür ab.»: dentro, Mama gira la llave con una sonrisa
shot(9.55, 'C', null, L => { flurS(L, { door: 0, h: .55, fill: 20 }); FL.sign.visible = false; show(KEYL, FLX + 1.7, 4.3, -29.25, 0); const n = WORDS.filter(w => w[0] <= L.T && /ab\.|Dreimal/.test(w[2])).length; KEYL.userData.turn(-(clamp((L.T - wt(/^ab/, 9.5)) / .25)) * PI);
  const m = pose(mama, FLX + .4, 0, -26.9, PI + 1.35, L, [[0, { aRx: 1.3, aRe: .6, aRz: -.1 }], [.6, { aRx: 1.3, aRe: .6, aRz: -.1, lean: .05 }]], 'smug', { mouth: 'smirk' });
  cm([FLX - 4.6, 5.8, -22.6, FLX + .6, 4.8, -28.2, 46], [FLX - 4.0, 5.6, -23.4, FLX + .6, 4.8, -28.2, 44], L.k); sh(V(FLX, 0, -27), 14); }, [[.7, 'key_turn', .8]]);
// 12 «Dreimal.»: primer plano de la llave: tres vueltas (1, 2, 3) — clic en cada una
shot(10.80, 'F', 'punch', L => { flurS(L, { door: 0, h: .6, fill: 22 }); FL.sign.visible = false; show(KEYL, FLX + 1.7, 4.3, -29.25, 0); const n = Math.min(3, Math.floor(L.lt / .18) + 1); const fr = clamp((L.lt % .18) / .12);
  KEYL.userData.turn(-(n - 1 + fr) * PI); for (let i = 0; i < n; i++) badge(i === 2 ? 'gold' : 'red', String(i + 1) + '×', W * (.28 + i * .22), H * .14, (L.lt - i * .18) / .2, 1, .9);
  cm([FLX + 2.4, 5.2, -24.4, FLX + 1.7, 4.3, -29.2, 34], [FLX + 2.2, 5.0, -25.2, FLX + 1.7, 4.3, -29.2, 34], L.k); sh(V(FLX, 0, -27), 10); }, [[0, 'click', .8], [.18, 'click', .8], [.36, 'click', .9]]);
// 13 «Also landet jedes Kind»: plano bajo en la calle: decenas de niños en pijama caminan hacia la cámara con almohadas y peluches
shot(11.40, 'S', null, L => { sfS(L); const z0 = -70; const ks = [leon, mia, ben, ...KIDS.slice(0, 14)]; ks.forEach((c, i) => { const x = ((i * 37) % 17) - 8, z = z0 - (i % 6) * 4.4 - Math.floor(i / 6) * 2; walk(c, L, x, z, Math.sin(i) * .15, 2.2, i, { expr: i % 3 ? 'sad' : 'bored', pose: i % 4 === 1 ? { aLx: .9, aLe: 1.6 } : {} }); if (c.teddy) c.teddy.visible = true; });
  cm([0, 4.2, z0 + 10, 0, 3.2, z0 - 8, 46], [0, 4.0, z0 + 7, 0, 3.0, z0 - 8, 44], L.k); }, [[0, 'footsteps_crowd', .5]]);
// 14 «der Stadt auf der Straße.»: grúa: niños sentados en el bordillo y en medio de la calle, aburridos
shot(12.60, 'R', null, L => { sfS(L); KIDS.slice(0, 18).forEach((c, i) => { const s = i % 2 ? 1 : -1, x = s * (9.6 - (i % 3) * 2.4), z = -40 - i * 3.8; if (i % 3 === 0) sit(c, x, .6, z, s > 0 ? -PI / 2 : PI / 2, L, { aLx: 1.0, aRx: 1.0, aLe: 1.6, aRe: 1.6, headX: .25 }); else pose(c, x, 0, z, s > 0 ? -PI / 2 + .4 : PI / 2 - .4, L, i % 3 === 1 ? { aLx: .4, aRx: .4, headX: .2 } : 'shrug', 'bored'); });
  sit(ich, -4, .1, -66, .6, L, { aLx: 1.1, aRx: 1.1, aLe: 1.7, aRe: 1.7 }); cara(ich, L.T, { expr: 'sad' });
  cm([2, 6, -50, -2, 2, -72, 44], [6, 22, -40, -1, 0, -78, 48], L.k, easeInOut); }, [[.1, 'crickets', .5]]);
// 15 «Im Schlafanzug.»: travelling por una fila de niños en pijama (rayas, lunares, cuadros, gorros de dormir, zapatillas, peluches)
shot(13.89, 'I', null, L => { sfS(L); const ks = [mia, ben, ...KIDS.slice(1, 9)]; ks.forEach((c, i) => { pose(c, 12.4, .3, -40 - i * 2.7, -PI / 2 + Math.sin(i * 3) * .25, L, i % 3 === 0 ? { aRx: 2.0, aRe: 2.3, aRz: -.35, headX: -.25 } : { headX: .05, aLx: .2 + (i % 2) * .6, aLe: (i % 2) * 1.6 }, i % 3 === 0 ? 'yawn' : i % 2 ? 'bored' : 'sad'); if (c.teddy) c.teddy.visible = true; });
  cm([4, 4.4, -40, 12.4, 3.4, -42, 42], [4, 4.4, -58, 12.4, 3.4, -60, 42], L.k, t => t); }, [[0, 'yawn', .5]]);
// 16 «Das Baby von nebenan»: en la casa de al lado, la madre saca el cochecito al porche sonriendo
shot(14.90, 'W', null, L => { sfS(L); const h = BABYH; doorOpen(h, 1); const q = dP(h, .8 + L.lt * 1.6, floorY(1)); show(KW[0], q.x, floorY(1) - .2, q.z + .6, outRy(h) - PI / 2); KW[0].userData.spin(L.lt * 3); KW[0].userData.set('awake');
  const m = atDoor2(ELT[1], h, L, -1.6 + L.lt * 1.6, { aLx: 1.4, aRx: 1.4, aLe: .5, aRe: .5, lean: .15 }, 'happy', { mouth: 'open_smile' }, null, .6);
  camHouse(h, L.k, [1.6, 16, 6, 6.5, 3.6, -.4, 42], [1.6, 13.5, 5.6, 5.5, 3.6, -.4, 40]); }, [[0, 'door_open', .6], [.2, 'stroller_roll', .6]]);
// 17 «im Kinderwagen rausgeschoben.»: el cochecito rueda solo por el camino hacia la acera; el bebé, con chupete, mira con los ojos como platos
shot(16.02, 'Z', null, L => { sfS(L); const h = BABYH; const out = 7 + L.lt * 3.2; const q = dP(h, out, 0); show(KW[0], q.x, 0, q.z + .6, outRy(h) - PI / 2); KW[0].userData.spin(L.lt * 6); KW[0].userData.set('awake'); KW[0].userData.baby.rotation.y = PI / 2 + Math.sin(L.T * 3) * .15;
  const b = wpos(KW[0].userData.baby); cm([b.x + 6.4, b.y + 1.8, b.z + 1.2, b.x, b.y - .3, b.z, 40], [b.x + 5.2, b.y + 1.5, b.z + .9, b.x, b.y - .3, b.z, 38], L.k); sh(b, 14); }, [[0, 'stroller_roll', .7], [.6, 'baby_coo', .6]]);
