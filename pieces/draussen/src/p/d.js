// ---------- d: el plan, las puertas, la cuenta atrás y el HUSS final (66,57 – fin) ----------
// pizarra de tiza en el suelo del parque (plan: casas, flechas, 21:30)
const PLAN = P_(textPlane(9, 7, 450, 350, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(255,255,255,.92)'; c.fillStyle = 'rgba(255,255,255,.92)'; c.lineWidth = 7; c.lineCap = 'round';
  for (const [x, y] of [[70, 90], [200, 70], [330, 95], [110, 250], [300, 250]]) { c.strokeRect(x - 35, y - 20, 70, 50); c.beginPath(); c.moveTo(x - 45, y - 20); c.lineTo(x, y - 55); c.lineTo(x + 45, y - 20); c.stroke(); }
  c.strokeStyle = 'rgba(255,230,90,.95)'; for (const [x, y] of [[70, 90], [200, 70], [330, 95], [110, 250], [300, 250]]) { c.beginPath(); c.moveTo(w / 2, h / 2 + 10); c.lineTo(x, y + 45); c.stroke(); }
  c.fillStyle = 'rgba(255,230,90,.95)'; c.font = `700 52px ${FONT}`; c.textAlign = 'center'; c.fillText('21:30', w / 2, h / 2 + 28); }, .05));
PLAN.rotation.x = -PI / 2; PLAN.userData.noOutline = true;
const TILESTEP = P_(new THREE.Group()); { box(2.2, 2.6, 2.2, mat(0x3a4a3a, { roughness: .5 }), .2, TILESTEP, 0, 1.3, 0); box(2.4, .3, 2.4, mat(0x3a4a3a), .1, TILESTEP, 0, 2.7, 0); }
// 64 «Der Plan war einfach:»: Finn, de rodillas, dibuja el plan con tiza; los demás miran
shot(66.57, 'I', null, L => { sfS(L); const w = WIP(); const c = V(w.x + 8, .12, w.z + 6); show(PLAN, c.x, .12, c.z, 0).rotation.set(-PI / 2, 0, PI / 2);
  const f = pose(ich, c.x - 2.6, 0, c.z - 4.4, .2, L, { crouch: .9, lLx: 1.6, lRx: .5, lLk: 2.0, lRk: 1.8, lean: .5, aRx: 1.2 + Math.sin(L.T * 9) * .25, aRz: Math.sin(L.T * 6) * .3, aRe: .2, headX: .45 }, 'determined');
  [leon, mia, ben].forEach((k, i) => pose(k, c.x + 4.4, 0, c.z - 3 + i * 3, -PI / 2 - (i - 1) * .3, L, { lean: .25, headX: .35, aLx: .4, aRx: .4 }, 'determined')); mia.teddy.visible = true;
  cm([c.x + 1, 14, c.z + 9, c.x, 1, c.z - .4, 44], [c.x + .6, 13, c.z + 7.4, c.x, 1, c.z - .4, 42], L.k); }, [[0, 'chalk', .8]]);
// 65 «Um halb zehn»: el reloj de pulsera de Finn: 21:30
shot(67.74, 'C', 'punch', L => { sfS(L); const f = pose(ich, 9, .3, -84, -PI / 2, L, { aLx: 1.5, aLz: -.6, aLe: 1.9, headX: .35 }, 'determined'); const u = wpos(f.aL.hand); UHR2.userData.set('21:30', '#3aff8a'); cm([u.x - 4.2, u.y + 2.2, u.z + .2, u.x, u.y + .2, u.z, 40], [u.x - 3.6, u.y + 1.9, u.z + .2, u.x, u.y + .2, u.z, 38], L.k); show(UHR2, u.x - .25, u.y + .25, u.z, 0, .62); UHR2.lookAt(camera.position); sh(u, 10); }, [[0, 'beep', .8]]);
// 66 «schleichen wir alle nach Hause.»: plano bajo: los niños cruzan la calle de puntillas hacia sus casas
shot(68.36, 'W', null, L => { sfS(L); [ich, leon, mia, ben, ...KIDS.slice(0, 8)].forEach((k, i) => { const row = Math.floor((i + 1) / 2), x = (i % 2 ? 1 : -1) * row * 2.2 + L.lt * 1.4 * (i % 2 ? 1 : -1), z = -58 - row * 3.4; put(k, x, 0, z, (i % 2 ? .5 : -.5)); actuar(k, 0, [[0, { ...GEST.sneak, ...tipP(L.T, i) }]], { T: L.T }); cara(k, L.T, { expr: 'sus', mouth: 'smirk' }); }); mia.teddy.visible = false;
  cm([0, 4.4, -44, 0, 3, -66, 50], [0, 4.2, -46.5, 0, 3, -66, 48], L.k); }, [[0, 'sneak_steps', .7]]);
// 67 «Und alle machen gleichzeitig»: cenital: todas las manos juntas en el centro
shot(69.95, 'R', null, L => { sfS(L); const w = WIP(); const c = V(w.x + 9, 0, w.z); const ks = [ich, leon, mia, ben, ...KIDS.slice(0, 4)]; ks.forEach((k, i) => { const a = i / ks.length * PI * 2, r = 3.6; pose(k, c.x + Math.cos(a) * r, 0, c.z + Math.sin(a) * r, Math.atan2(-Math.cos(a), -Math.sin(a)), L, { aRx: 1.55, aRe: .1, aRz: -.1, lean: .2, headX: .3 }, 'determined'); });
  cm([c.x + .1, 17 - L.k * 2, c.z + .4, c.x, 2, c.z, 46], [c.x + .1, 15, c.z + .4, c.x, 2, c.z, 44], L.k); if (L.lt > .5) badge('gold', 'GLEICHZEITIG!', W / 2, H * .18, (L.lt - .5) / .3); }, [[.4, 'team_clap', .7]]);
// 68 «die Tür auf.»: primer plano de un picaporte que baja (la puerta de casa, desde dentro)
shot(71.27, 'F', null, L => { flurS(L, { door: 50, h: .3 }); FL.sign.visible = false; FL.knob.rotation.z = -clamp(L.lt / .5) * .5; const k = wpos(FL.knob);
  cm([k.x - .6, k.y + 1, k.z + 4.6, k.x - .4, k.y, k.z, 36], [k.x - .5, k.y + .9, k.z + 3.8, k.x - .4, k.y, k.z, 34], L.k); sh(k, 10); }, [[.2, 'door_handle', .8]]);
// 69 «Halb zehn.»: reloj de pared de la cocina: 21:30
shot(72.25, 'Z', 'punch', L => { kuecheS(L); show(UHR, KUX - 1.0, 5.5, -1.0, -.35); UHR.userData.set('21:30', '#3aff8a'); cm([KUX - 2.2, 6.8, 5.6, KUX - 1.0, 5.5, -1, 40], [KUX - 2.0, 6.6, 4.4, KUX - 1.0, 5.5, -1, 38], L.k); }, [[0, 'clock_ding', .8]]);
// 70 «Wir teilen uns auf.»: plano aéreo: los niños se separan corriendo cada uno a su casa
shot(72.97, 'S', null, L => { sfS(L); HS.forEach(h => rollH(h, 1)); [ich, leon, mia, ben, ...KIDS.slice(0, 12)].forEach((k, i) => { const s = i % 2 ? 1 : -1; const z = -40 - i * 4.5; const x = s * (2 + L.lt * 9); put(k, x, Math.abs(Math.sin(L.T * 13 + i)) * .3, z, s * PI / 2); actuar(k, 0, [[0, runP(L.T, i)]], { T: L.T }); cara(k, L.T, { expr: 'determined' }); });
  cm([0, 34, -18, 0, 0, -70, 46], [0, 32, -24, 0, 0, -72, 46], L.k); }, [[0, 'footsteps_run', .7]]);
// 71 «Ich bin durchs Küchenfenster rein,»: Finn se cuela por la ventana lateral de la cocina (las piernas fuera)
shot(73.93, 'C', null, L => { sfS(L); const h = MY; rollH(h, 0); const wl = h.g.localToWorld(V(h.wid / 2 + .2, h.base + 3.6, -1)); const k = clamp(L.lt / 1.3);
  const bz = wl.z - 1.8; put(ich, wl.x, 2.6 + k * 1.0, bz + k * .6, .3); actuar(ich, 0, [[0, { ...climbP(L.T, 1), aLx: 2.3, aRx: 2.3, lean: .15 + k * .3 }]], { T: L.T, weight: false }); ich.blob.visible = false; cara(ich, L.T, { expr: 'determined', mouth: 'grimace' });
  show(TILESTEP, wl.x, 0, bz, 0);
  cm([wl.x + 9, wl.y + 1.6, wl.z - 5, wl.x, wl.y - .6, wl.z - 1.2, 46], [wl.x + 8, wl.y + 1.4, wl.z - 4.4, wl.x, wl.y - .6, wl.z - 1.2, 44], L.k); sh(wl, 14); }, [[0, 'window_slide', .7], [.4, 'cloth', .5]]);
// 72 «die Treppe hoch.»: Finn sube de puntillas por la escalera (de frente)
shot(75.45, 'W', null, L => { treppeS(L); const stepY = k => 26 - k * 1.9 + .3, stepZ = k => -k * 2.4; const kk = lerp(9, 6.6, L.k), k0 = Math.floor(kk), fr = kk - k0; const y = lerp(stepY(k0), stepY(k0 + 1), fr), z = lerp(stepZ(k0), stepZ(k0 + 1), fr);
  put(ich, TRX, y, z, 0); actuar(ich, 0, [[0, { ...tipP(L.T), lLx: .6 + Math.sin(L.T * 6) * .4, lRx: .6 - Math.sin(L.T * 6) * .4 }]], { T: L.T }); cara(ich, L.T, { expr: 'sus', mouth: 'flat' });
  const hh = hp(ich); cm([TRX + 1.4, hh.y + 7.6, hh.z + 6.6, TRX, hh.y - .6, hh.z, 48], [TRX + 1.2, hh.y + 7.0, hh.z + 5.8, TRX, hh.y - .6, hh.z, 46], L.k); sh(V(TRX, hh.y, hh.z), 16); }, [[0, 'creak', .6], [.5, 'creak', .4]]);
// 73 «In der ganzen Stadt»: el barrio entero de noche, con las persianas cerradas, en silencio
shot(76.19, 'I', null, L => { sfS(L); HS.forEach(h => rollH(h, 1)); cm([60, 90, 80, -10, 0, -60, 46], [56, 84, 70, -10, 0, -64, 46], L.k); }, [[0, 'crickets', .6]]);
// 74 «greifen kleine Hände»: la mano de Finn se acerca al picaporte (pasillo de su casa)
shot(77.17, 'S', null, L => { flurS(L, { door: 45, h: .3 }); FL.sign.visible = false; const f = anDerTuer(ich, L, clamp(L.lt / .6)); flCam(L, f, .75, .62, -.6); }, [[0, 'tiptoe', .6]]);
// 75 «nach den Türklinken.»: Mia y Ben, cada uno en su casa, con la mano en el picaporte
shot(77.89, 'Z', null, L => { flurS(L, { door: 45, h: .35 }); FL.sign.visible = false; const c = anDerTuer(L.lt < .7 ? mia : ben, L, 1); flCam(L, c, .8, .7); }, [[0, 'door_handle', .4], [.7, 'door_handle', .4]]);
// 76 «Leon flüstert ins Walkie-Talkie:»: Leon, en su pasillo, susurra al walkie
shot(79.31, 'R', null, L => { flurS(L, { door: 40, h: .35 }); FL.sign.visible = false; const l = anDerTuer(leon, L, 0, { pose: { aLx: 1.6, aLz: .2, aLe: 2.2, headX: .1 }, expr: 'sus', ex: {} }); show(WALKIE[1], 0, 0, 0); const lh = wpos(l.aL.hand); WALKIE[1].position.copy(lh).add(V(0, .6, 0)); WALKIE[1].rotation.set(0, PI + .75, 0);
  talk(leon, L.T, 79.3, 80.9, 'sus'); if (L.lt > .2) bubble(leon, 'psst…', (L.lt - .2) / .3, 2.4); flCam(L, l, .8, .68); }, [[0, 'walkie_static', .7]]);
// 77–79 «Drei. Zwei. Eins.»: Finn, Mia y Ben con la mano en el picaporte; número enorme en cada uno
const cuenta = (ch, n, tr) => shot(wt(new RegExp('^' + n), 80.5), tr, 'punch', L => { flurS(L, { door: 45, h: .3 }); FL.sign.visible = false; const c = anDerTuer(ch, L, 1); badge(n === 'Eins' ? 'red' : 'gold', { Drei: '3', Zwei: '2', Eins: '1' }[n], W * .78, H * .3, L.lt / .2, 1, 2.0); flCam(L, c, .9, .8); }, [[0, 'heartbeat', .9]]);
cuenta(ich, 'Drei', 'F'); cuenta(mia, 'Zwei', 'C'); cuenta(ben, 'Eins', 'W');
// 80 «Und jedes Kind der Stadt»: aérea del barrio en silencio un segundo antes
shot(82.60, 'Z', null, L => { sfS(L); HS.forEach(h => rollH(h, 1)); cm([-40, 40, -10, 10, 2, -80, 46], [-36, 36, -18, 10, 2, -82, 46], L.k); }, [[0, 'silence_hum', .5]]);
// 81 «macht die Tür auf und …»: ZOOM LENTO: Finn baja el picaporte, la puerta se abre y le baña la luz
shot(83.70, 'F', 'slow', L => { flurS(L, { door: 30 + L.k * 60, h: .3 }); FL.sign.visible = false; FL.knob.rotation.z = -.5; FL.DOOR.rotation.y = easeIn(clamp((L.lt - .4) / 1.1)) * .6; const f = anDerTuer(ich, L, 1, { expr: 'shock', ex: { mouth: 'o' } }); lp(0, FLX + .5, 5, -30.5, 40 + L.k * 120, 0xffd8a0, 24); flCam(L, f, 1, .72); }, [[0, 'door_creak', .8]]);
// 82 HUSS: aérea de todo el barrio temblando
shot(85.16, 'C', null, L => { sfS(L); HS.forEach(h => rollH(h, 1)); hussFX(L); cm([30, 46, 10, -6, 4, -70, 48], [28, 44, 6, -6, 4, -70, 48], L.k); });
// 83 HUSS: nuestra casa tiembla; el gato, en el césped, da un bote
shot(85.48, 'G', null, L => { sfS(L); HS.forEach(h => rollH(h, 1)); const h = MY; const k = dP(h, 10, 0); show(KATER, k.x, Math.abs(Math.sin(L.T * 9)) * 1.2, k.z, outRy(h) - .4, .7); KATER.userData.set('shock'); hussFX(L, { off: 1 }); camHouse(h, L.k, [6, 18, 3, 1, 7, 0, 52], [6, 17, 3, 1, 7, 0, 52]); });
// 84 HUSS: Finn, iluminado por la puerta abierta, con la boca abierta (fin)
shot(85.84, 'F', 'punch', L => { flurS(L, { door: 90, h: .3 }); FL.sign.visible = false; FL.knob.rotation.z = -.5; FL.DOOR.rotation.y = .6; const f = anDerTuer(ich, L, 0, { pose: { ...GEST.shock, lean: -.12 }, expr: 'shock', ex: { mouth: 'grimace_wide', eyes: 'wide' } }); lp(0, FLX + .5, 5, -30.5, 170, 0xffd8a0, 24);
  hussFX(L, { off: 2, pos: [[.25, .12], [.75, .16], [.5, .08]] }); hussHit(L, 1); flCam(L, f, .78, .68); }, [[.3, 'gasp', .6]]);
