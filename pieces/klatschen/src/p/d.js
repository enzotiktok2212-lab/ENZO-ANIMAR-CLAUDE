// ---------- d: «Schneller!», la lavadora que no existe y la puerta (56,21 – 71,8 s) ----------
// 48 «Schneller!»: la casa tiembla MÁS rápido; un coche aparcado pita con las luces y el vecino de enfrente enciende la luz
shot(56.21, 'R', 'punch', L => { mondS(L); const p = DP(); shakeHouse(MH, L.T * 1.7, 1.4); MT.NIGHTW.forEach((w, i) => w.material.emissiveIntensity = (i % 3 ? .1 : .6 + Math.abs(Math.sin(L.T * 22 + i)) * 1.6));
  rings(V(p.x - 6, 10, p.z), L.T * 1.8, 4, 1.4); badge('red', 'SCHNELLER!', W / 2, H * .2, L.lt / .25, 1, 1.1);
  cm([p.x + 20, 4, p.z - 10, p.x - 6, 9, p.z, 50], [p.x + 18, 4.4, p.z - 8, p.x - 6, 9, p.z, 48], L.k); sh(V(p.x - 4, 0, p.z), 30); }, [[0, 'shake', .6], [.2, 'alarm_soft', .4]]);
// 49 «Mama? Papa?»: Mika grita hacia la puerta con las manos en la boca
shot(57.10, 'S', null, L => { flurS(L, { door: 70 }); flurShake(L, .4); const m = pose(mika, FLX + .4, 0, DOORZ + 4.6, PI + .15, L, { aLx: 2.1, aRx: 2.1, aLz: -.3, aRz: -.3, aLe: 2.2, aRe: 2.2, lean: -.05 }, 'shout', { mouth: 'o' }); torch(m, 0);
  bubble(m, 'MAMA? PAPA?', (L.lt - .1) / .3, 1.6); doorCam(m, 4.2, 3.6, 1.6, L.k, .6, 46); }, [[0, 'shout_m', .3]]);
// 50 «Habt ihr das Klatschen gehört?»: plano medio, se encoge de hombros, «?» grande
shot(58.22, 'W', null, L => { flurS(L, { door: 50 }); const m = pose(mika, FLX + .4, 0, DOORZ + 4.6, PI - .25, L, [[0, GEST.shrug]], 'confused', { mouth: 'talk' }); torch(m, 0);
  pop3('q', '?', hp(m).add(V(-1.6, 2.2, 0)), L, .5); doorCam(m, 4.2, 3.8, -1.4, L.k, .5, 44); }, [[.5, 'pop', .4]]);
// 51 «Mama sagte: Hmm…»: la puerta cerrada de frente; detrás suena la voz de mamá: bocadillo «HMM…» desde la puerta
shot(59.45, 'I', null, L => { flurS(L, { door: 50 }); const s = hW(FL.sign); if (L.lt > .7) badge3('bubble', 'HMM…', s.clone().add(V(-.6, 1.6, .5)), (L.lt - .7) / .3);
  cm([s.x - .8, 5.8, s.z + 12, s.x, 5.6, s.z, 46], [s.x - .6, 5.8, s.z + 10, s.x, 5.6, s.z, 44], L.k); sh(V(FLX, 0, DOORZ + 3), 14); }, [[.2, 'silence_tick', .4], [.7, 'pop', .4]]);
// 52 «nein, Schatz.»: la cara de Mika, aliviado a medias, bocadillo «NEIN, SCHATZ.» desde la puerta
shot(61.09, 'F', null, L => { flurS(L, { door: 50 }); const m = pose(mika, FLX + .4, 0, DOORZ + 4.2, PI + .2, L, { aRx: .4 }, 'confused', { mouth: 'flat' }); torch(m, 0);
  badge('tag', 'NEIN, SCHATZ.', W / 2, H * .2, L.lt / .25); doorCam(m, 3.6, 3, -.8, L.k); }, [[0, 'pop', .4]]);
// 53 «Das ist bestimmt die Waschmaschine.»: (lo que dice mamá) una lavadora que centrifuga y tiembla, con burbujas; «WASCHMASCHINE?»
shot(62.14, 'P', null, L => { waschS(L); show(WASHER, WKX - 6, 0, -6.6, 0, 1.1); WASHER.position.x += Math.sin(L.T * 40) * .08; WASHER.rotation.z = Math.sin(L.T * 33) * .02; WK.HOLE.visible = false;
  badge('cyan', 'WASCHMASCHINE?', W / 2, H * .2, L.lt / .3, 1, .9); grade.uniforms.lift.value = .03;
  cm([WKX - 4, 6, 6, WKX - 6, 3, -6.6, 44], [WKX - 4.6, 5.4, 3.6, WKX - 6, 3, -6.6, 42], L.k); sh(V(WKX - 6, 0, -6), 16); }, [[0, 'machine_shake', .6], [.2, 'water_slosh', .5]]);
// 54 «Komm nicht rein!»: la puerta: bocadillo rojo enorme «KOMM NICHT REIN!»; Mika da un respingo hacia atrás
shot(63.60, 'C', 'punch', L => { flurS(L, { door: 70 }); flurShake(L, .3); const m = pose(mika, FLX + 1.6, 0, DOORZ + 5.6 + easeOut(clamp(L.lt / .3)) * 1.2, PI + .3, L, [[0, GEST.recoil]], 'shock', { mouth: 'o', eyes: 'wide' }); torch(m, 0);
  badge('red', 'KOMM NICHT REIN!', W / 2, H * .2, L.lt / .2, 1, .95);
  cm([FLX + 5, 6.4, DOORZ + 15, FLX + .4, 5, DOORZ + 2, 46], [FLX + 4.4, 6.2, DOORZ + 13.4, FLX + .4, 5, DOORZ + 2, 44], L.k); sh(V(FLX, 0, DOORZ + 5), 16); }, [[0, 'slam', .5], [.05, 'gasp', .5]]);
// 55 «Wir haben gar keine Waschmaschine.»: en el lavadero: el hueco VACÍO, el barreño con tabla de lavar; Mika lo señala con cara de póquer
shot(64.54, 'Z', null, L => { waschS(L); WK.HOLE.visible = true; const m = pose(mika, WKX - 1, 0, -3, -.5, L, [[0, { aLx: .2 }], [.3, GEST.point_l]], 'sus', { mouth: 'flat' }); torch(m, 0);
  badge('red', '0 WASCHMASCHINEN', W / 2, H * .17, (L.lt - .4) / .3, 1, .8);
  cm([WKX + 2, 6.4, 10, WKX - 3, 3.8, -5, 46], [WKX + 1.4, 6, 8, WKX - 3, 3.8, -5, 44], L.k); sh(V(WKX - 3, 0, -4), 16); }, [[0, 'record_scratch', .5], [.4, 'pop', .4]]);
// 56 «Ich hatte Angst.»: de vuelta en el pasillo, Mika tiembla y suda, la luz de la rendija vuelve a latir
shot(66.12, 'R', null, L => { flurS(L, { door: 40 + Math.abs(Math.sin(L.T * 8)) * 30 }); const m = pose(mika, FLX + .4 + Math.sin(L.T * 40) * .03, 0, DOORZ + 4, PI, L, { aLx: .9, aRx: .9, aLz: -.2, aRz: -.2, aLe: 1.6, aRe: 1.6, crouch: .1 }, 'worried', { mouth: 'grimace' }); torch(m, 0); sweat(m, L.T, 2);
  doorCam(m, 3.2, 2.7, .8, L.k); }, [[0, 'shiver', .5]]);
// 57 «Aber ich musste es wissen.»: se seca el sudor, frunce el ceño, decidido; contrapicado
shot(67.06, 'W', null, L => { flurS(L, { door: 60 }); const m = pose(mika, FLX + .4, 0, DOORZ + 4, PI, L, [[0, { aRx: 2.2, aRe: 2.2, aRz: .4 }], [.5, { aLx: .9, aRx: .9, aLe: 2.2, aRe: 2.2, aLz: .3, aRz: .3, headX: -.1 }]], 'determined', { mouth: 'flat' }); torch(m, 0);
  const h = hp(m); cm([h.x - 2, h.y - 2.4, h.z - 5, h.x, h.y - .2, h.z, 44], [h.x - 1.6, h.y - 2, h.z - 4.2, h.x, h.y - .2, h.z, 42], L.k); sh(V(FLX, 0, DOORZ + 4), 14); }, [[.4, 'whoosh_up', .5]]);
// 58 «Ich griff nach der Klinke…»: primerísimo plano: su mano se acerca y agarra el picaporte dorado; tiembla
shot(68.50, 'I', 'slow', L => { flurS(L, { door: 70 }); const m = pose(mika, FLX + 2.4, 0, DOORZ + 2.2, PI - .1, L, [[0, { aRx: .8, aRe: .6 }], [.5, { aRx: 1.45, aRe: .25, aRz: -.05, lean: .08 }]], 'worried', { mouth: 'flat' }); torch(m, 0);
  const k = hW(FL.knob); cm([k.x + 2.4, k.y + 1.2, k.z + 4, k.x, k.y, k.z, 40], [k.x + 1.6, k.y + .9, k.z + 2.8, k.x, k.y, k.z, 38], L.k); sh(k, 10); }, [[.4, 'click_metal', .5]]);
// 59 «und öffnete die Tür.»: la puerta se abre hacia dentro, una luz blanca cegadora sale y baña a Mika; su cara de horror; final en blanco
shot(69.62, 'F', null, L => { flurS(L, { door: 60 + L.k * 400 }); const e = easeIn(clamp(L.lt / 1.2)); FL.DOOR.rotation.y = -e * 1.5;
  const m = pose(mika, FLX + 1.6, 0, DOORZ + 3, PI, L, [[0, { aRx: 1.4, aRe: .25 }], [.5, { ...GEST.shock }]], 'shock', { mouth: 'o', eyes: 'wide' }); torch(m, 0);
  grade.uniforms.flash.value = clamp((L.lt - 1.3) / .8) * .95; FILL.color.setRGB(1, 1, 1); doorCam(m, 2.4, 1.6, .6, L.k, .2, 44); }, [[0, 'door_open', .7], [.1, 'wood_creak', .6], [.6, 'riser_short', .6], [1.4, 'braam', .8]]);
