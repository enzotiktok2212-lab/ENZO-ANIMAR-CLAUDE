// ---------- a: gancho, Linus y Mama, los amigos, la nariz en el cristal, «Darf ich raus?» (0 – 18,26 s) ----------
// 1 «In diesem Dorf darf jedes»: GANCHO. Calle del pueblo: Ben y Mila pasan a toda velocidad en bici hacia la cámara, niños corriendo detrás con un balón
shot(0, 'Z', 'hook', L => { dorf_(); const b = radeln(ben, L, BIKES[0], -16, 1.6, PI / 2, 11, 0, { mouth: 'laugh' }); radeln(mila, L, BIKES[1], -21, -1.4, PI / 2, 11, 2);
  corre(KIDS[0], L, -26, 3, PI / 2, 9, 1); corre(KIDS[1], L, -29, -.5, PI / 2, 9, 3); corre(KIDS[2], L, -31, 2, PI / 2, 9, 5); show(BALL, -22 + L.lt * 9, .7 + Math.abs(Math.sin(L.T * 8)) * 1.2, .5).rotation.z = -L.T * 9;
  const px = b.root.position.x, e = easeOut(L.k); cam([px + lerp(9, 6, e), lerp(2.6, 3.2, e), lerp(9, 7, e)], [px - 1, 2.4, .6], 50); },
  [[0, 'bell_far', .8], [.1, 'wheels', .7], [.5, 'kids_laugh', .6]]);
// 2 «Kind raus»: la puerta de Hanna se abre de golpe y sale de un salto, brazos arriba
shot(.98, 'W', null, L => { dorf_(); const d = doorW(D.HS.hanna); openDoor(D.HS.hanna.userData.door, kk(L, 0, .2)); const k = easeOut(kk(L, .08, .5));
  const h = put(hanna, d.x, Math.sin(clamp(k) * PI) * .9, d.z - .4 - k * 4.2, PI); act(h, L, [[0, { aLx: 2.8, aRx: 2.8, aLz: .5, aRz: .5, lLx: -.6, lLk: 1.2 }], [.5, { aLx: 2.9, aRx: 2.9, aLz: .4, aRz: .4 }]]); laughF(h, L.T);
  NB('RAUS!', L, .2, 'gold', .2, 1.1); const e = easeInOut(L.k); cam([d.x + lerp(4, 2.5, e), lerp(3, 3.6, e), d.z - lerp(11, 9.5, e)], [d.x, 2.6, d.z - 2.5], 46); },
  [[0, 'door_open', .8], [.15, 'jump', .6], [.4, 'cheer', .5]]);
// 3 «raus»: la plaza de la fuente: un grupo de niños cruza corriendo y riendo
shot(1.70, 'S', null, L => { dorf_(); [0, 1, 2, 3, 4].forEach(i => corre(KIDS[i % 6], L, -10 - i * 2.4, 3.5 - (i % 3) * 2.4, PI / 2 + .1, 10, i)); corre(hanna, L, -4, 1, PI / 2, 10, 7);
  const px = -6 + L.lt * 10; cam([px + 6, 2.2, -5], [px - 1, 2.6, 2.4], 54); },
  [[0, 'run_cobble', .7], [.2, 'kids_laugh', .5]]);
// 4 «Nur ich nicht.»: zoom lento a LA VENTANA: Linus detrás del cristal, triste, una mano en el cristal
shot(2.29, 'I', 'slow', L => { dorf_(); const w = WIN(); const c = enVentana(linus, L); act(c, L, [[0, { aRx: 1.9, aRe: 1.2, aRz: -.1, headX: .12 }]]); cara(c, L.T, { expr: 'sad', mouth: 'wavy' });
  crowdBox(L, -14, 10, 1, 3, 3, 4, { list: KIDS.slice(3), mode: 'run', ry: PI / 2 });
  NB('NUR ICH NICHT', L, .2, 'red', .17, .8); const e = easeIn(L.k); cam([w.x + lerp(3, 1, e), lerp(4.4, w.y - .2, e), w.z + lerp(16, 6.2, e)], [w.x, w.y - .5, w.z], 46); },
  [[.2, 'sad_tone', .7]]);
// 5 «HUSS! HUSS! HUSS!»: en su cuarto, Linus hace el gesto del meme (dedo en los labios); tres golpes de zoom
shot(3.20, 'C', 'punch', L => { inside(1, 30); use('ZI'); const c = put(linus, ZX, 0, -4, 0); const { n, kh } = huss(c, L, [.04, .42, .78]); rayos(L, kh);
  onFace(c, [7.5, 6.4, 5.4, 4.6][n], 0, 0, 40); camera.fov *= 1 - kh * .12; },
  [[.04, 'chist', 1], [.42, 'chist', 1], [.78, 'chist', 1]]);
// 6 «Ich heiße Linus»: Linus saluda en su cuarto (la ventana detrás); cartel LINUS
shot(4.38, 'R', null, L => { inside(1, 30); use('ZI'); const c = put(linus, ZX + 1, 0, -5, -.15); act(c, L, [[0, 'wave']]); talk(c, L.T, 4.38, 5.66, 'happy');
  tag(c, 'LINUS', kk(L, .3, .7) * 1.4); const e = easeInOut(L.k); cam([ZX + lerp(4, 2, e), lerp(4.6, 4.2, e), lerp(5, 3.4, e)], [ZX + 1, 3.6, -5], 46); },
  [[.3, 'pop', .7]]);
// 7 «und meine Mama»: el pasillo: Mama delante de la puerta de casa, brazos cruzados, cara seria; cartel MAMA
shot(5.66, 'W', null, L => { inside(1, 30); use('FL'); const m = put(mama, KX, 0, -7.4, 0); act(m, L, [[0, CROSS]]); cara(m, L.T, { expr: 'angry', mouth: 'flat' });
  tag(m, 'MAMA', kk(L, .1, .5) * 1.4); const e = easeOut(L.k); cam([KX + lerp(-3, -1.5, e), lerp(4.6, 4.8, e), lerp(4, 2.4, e)], [KX, 4.2, -7.4], 46); },
  [[0, 'steps', .5], [.15, 'pop', .6]]);
// 8 «lässt mich keinen Schritt»: Linus va de puntillas a la puerta… y la mano de Mama lo para en seco: 0 SCHRITTE
shot(6.66, 'F', 'punch', L => { inside(1, 30); use('FL'); const m = put(mama, KX + .6, 0, -7.6, -.5); act(m, L, [[0, 'cross'], [.25, { aRx: 1.6, aRz: -.3, aRe: .1, lean: .05 }]]); cara(m, L.T, { expr: 'angry', mouth: 'grimace' });
  const k = easeOut(kk(L, 0, .3)); const c = put(linus, KX - 2.2 + k * .6, 0, -3.6 - k * 1.4, PI - .5); act(c, L, [[0, 'sneak'], [.3, { lean: -.15, aLx: .6, aRx: .6, aLz: .6, aRz: .6 }]]); cara(c, L.T, { expr: at(L, .3) ? 'shock' : 'sus', mouth: at(L, .3) ? 'o' : 'flat' });
  NB('0 SCHRITTE', L, .3, 'red', .2, .95); cam([KX - 4.5, 4.6, -9.2], [KX - 1.2, 3, -4.4], 50); },
  [[.05, 'steps', .4], [.3, 'freeze', .8]]);
// 9 «vor die Tür»: primer plano de la puerta: la mano de Mama echa la llave; TÜR ZU
shot(7.55, 'C', null, L => { inside(1, 30); use('FL'); const m = put(mama, KX + 1.2, 0, -8.4, -1.3); act(m, L, [[0, { aRx: 1.5, aRz: -.1, aRe: .4, headY: -.3 }], [.35, { aRx: 1.5, aRz: -.1, aRe: .4, aRy: .8, headY: -.3 }]]); cara(m, L.T, { expr: 'determined', mouth: 'flat' });
  const c = put(linus, KX - 2.4, 0, -3.2, PI - .6); act(c, L, [[0, 'slump']]); cara(c, L.T, { expr: 'sad', mouth: 'wavy' });
  NB('TÜR ZU', L, .35, 'red', .2, .9); const e = easeInOut(L.k); cam([KX + lerp(4.8, 4.2, e), 4.4, lerp(-2.6, -3.6, e)], [KX + .6, 3.6, -9], 46); },
  [[.35, 'cerrojo', 1], [.4, 'keys', .6]]);
// 10 «Meine Freunde fahren mit dem Rad»: Ben, Mila y Hanna en bici por la calle; la cámara viaja con ellos
shot(8.51, 'W', null, L => { dorf_(); radeln(ben, L, BIKES[0], -14, -1.6, PI / 2, 9, 0); radeln(mila, L, BIKES[1], -19, 1.4, PI / 2, 9, 2); const h = radeln(hanna, L, BIKES[2], -11, 2.6, PI / 2, 9, 4);
  tag(ben, 'MEINE FREUNDE', kk(L, .1, .5) * 1.3, 3.4); const px = -14 + L.lt * 9; cam([px + 1.4, 3.4, 8], [px - 1.4, 2.4, .6], 56); },
  [[0, 'bell_far', .8], [.1, 'wheels', .7]]);
// 11 «zum Freibad»: el Freibad: Ben salta en bomba al agua; salpicadura; niños en el agua aplauden
shot(9.63, 'Z', null, L => { day(); use('FB'); const t = clamp((L.lt - .1) / .6), x0 = FBX - 9, z0 = 13.4; const c = put(ben, x0, t > 0 ? 5.2 * t * (1 - t) * 1.3 - (t > .8 ? (t - .8) * 9 : 0) : .4, z0 - t * 4.5, PI);
  act(c, L, [[0, { aLx: 2.6, aRx: 2.6, aLz: .4, aRz: .4 }], [.3, { lLx: 1.8, lRx: 1.8, lLk: 2.2, lRk: 2.2, aLx: .9, aRx: .9, aLe: 2, aRe: 2, crouch: .1 }]]); laughF(c, L.T); if (t >= 1) c.root.visible = false;
  splash(L, V(x0, -.2, z0 - 4.5), .7, 1.1); [3, 4].forEach((i, j) => { const k = put(KIDS[i], FBX + 1 + j * 4, -2.6, 6 - j * 2, PI + .5 - j); act(k, L, [[0, { aLx: 2.6, aRx: 2.6, aLz: .6, aRz: .6 }]]); laughF(k, L.T); k.blob.visible = false; });
  NB('FREIBAD', L, .15, 'cyan', .17, .9); cam([x0 - 8, 4.6, z0 - 15], [x0, 1.6, z0 - 2], 50); },
  [[.1, 'jump', .7], [.72, 'chapoteo', 1], [.8, 'splash', .7]]);
// 12 «und kicken auf dem Bolzplatz»: Mila chuta, el balón entra en la portería, la red se hincha; Hanna celebra
shot(10.73, 'S', null, L => { day(); use('BZ'); const c = put(mila, BZX + 14, 0, 1.4, PI / 2); act(c, L, [[0, { lRx: -.6, aLx: .4, aRx: -.4 }], [.22, { lRx: 1.6, lRk: .2, aLx: -.5, aRx: .7, lean: -.1 }], [.6, { aLx: 2.8, aRx: 2.8, aLz: .4, aRz: .4 }]]); if (at(L, .6)) laughF(c, L.T); else cara(c, L.T, { expr: 'determined', mouth: 'flat' });
  const t = clamp((L.lt - .22) / .45), bx = lerp(BZX + 15.2, BZX + 29, t), by = .7 + Math.sin(t * PI) * 2.4; show(BALL, bx, by, lerp(1.4, .2, t)).rotation.z = -L.T * 14; BZ.T2.userData.net.position.x = 2.2 + (t >= 1 ? Math.exp(-(L.lt - .67) * 6) * .9 : 0);
  const h = put(hanna, BZX + 20, 0, -4, -.6); if (at(L, .67)) { crowdGuy(h, BZX + 20, -4, L, 3, { mode: 'cheer' }); } else { act(h, L, [[0, { aLx: .3, aRx: .3 }]]); cara(h, L.T, { expr: 'shock', mouth: 'o' }); }
  NB('TOR!', L, .7, 'gold', .2, 1.1); cam([BZX + 10.5, 3.6, 9.5], [BZX + 19.5, 2, -.5], 54); },
  [[.22, 'kick', 1], [.67, 'trash_hit', .5], [.7, 'cheer', .7]]);
// 13 «und ich drücke mir am Fenster»: desde dentro, detrás de Linus: las manos en el cristal, mirando la calle (zoom lento)
shot(12.10, 'I', 'slow', L => { inside(1, 30); use('ZI'); const c = put(linus, ZX, .1, ZI.fz + 1.6, PI); act(c, L, [[0, { aLx: 2.3, aRx: 2.3, aLz: .5, aRz: .5, aLe: .8, aRe: .8, lean: .15 }]]); cara(c, L.T, { expr: 'sad', mouth: 'wavy' });
  const e = easeIn(L.k); cam([ZX + lerp(2.4, 1, e), lerp(3.9, 3.7, e), ZI.fz + lerp(10, 6.4, e)], [ZX, 3.6, ZI.fz - 6], 48); },
  [[.1, 'sigh', .8]]);
// 14 «die Nase platt»: desde fuera: la cara aplastada contra el cristal (nariz chafada); golpe de zoom
shot(13.08, 'C', 'punch', L => { dorf_(); const w = WIN(); const c = enVentana(linus, L, { back: .15, dy: .25 }); act(c, L, [[0, { aLx: 2.4, aRx: 2.4, aLz: .65, aRz: .65, aLe: .7, aRe: .7, lean: .2 }]]); cara(c, L.T, { eyes: 'closed', mouth: 'grimace', noBlink: true });
  const sq = .72 + Math.sin(L.T * 5) * .02; c.head.scale.set(1.08, .98, sq); NB('PLATT', L, .25, 'big', .18, .9);
  const hh = hp(c); cam([hh.x + .4, hh.y + .6, w.z + lerp(6.4, 5.4, easeInOut(L.k))], [hh.x, hh.y + .4, w.z], 44); },
  [[0, 'thud', .8], [.25, 'glass_rattle', .6]]);
// 15 «„Darf ich raus?"»: en el pasillo, Linus junta las manos con ojos de cachorro
shot(14.46, 'W', null, L => { inside(1, 30); use('FL'); const c = put(linus, KX - .6, 0, -2.6, PI - .2); act(c, L, [[0, { aLx: 1.05, aRx: 1.05, aLz: -.45, aRz: -.45, aLe: 1.2, aRe: 1.2, headX: -.15, headZ: .12 }]]); talk(c, L.T, 14.46, 15.26, 'worried', { eyes: 'wide' });
  const m = put(mama, KX + .4, 0, -7.4, .1); act(m, L, [[0, CROSS]]); cara(m, L.T, { expr: 'angry', mouth: 'flat' }); frage(L, 'Darf ich raus?', .05, c, 2.2);
  const e = easeInOut(L.k); cam([KX + lerp(-5.6, -5, e), 4.4, lerp(-6.4, -5.8, e)], [KX - .4, 3.4, -2.6], 46); },
  [[.05, 'bubble', .6]]);
// 16 «„Nein."»: Mama, primer plano: NEIN y el dedo que dice que no
shot(15.26, 'C', 'punch', L => { inside(1, 30); use('FL'); const m = put(mama, KX, 0, -7, 0); act(m, L, [[0, { aRx: 2.1, aRe: 1.6, aRz: -.25, aRy: Math.sin(L.T * 16) * .35, headY: Math.sin(L.T * 16) * .12 }]]); talk(m, L.T, 15.26, 15.88, 'angry');
  NB('NEIN', L, .02, 'red', .2, 1.3); onFace(m, 6, 0, .3, 40, L.k, 5.2); },
  [[.02, 'slam', .6], [.1, 'tick_hollow', .5]]);
// 17 «„Und wenn ich mein Zimmer aufräume?"»: a toda prisa, Linus tira los juguetes a la caja (rayas de velocidad)
shot(15.88, 'R', null, L => { inside(1, 30); use('ZI'); const kx = ZX - 2, kz = -1; show(KISTE, kx, 0, kz, 0); const c = put(linus, kx + 2.6, 0, kz + 2.4, -.9 + Math.sin(L.T * 14) * .3);
  act(c, L, [[0, { aRx: 2.2 + Math.sin(L.T * 20) * .8, aLx: 1.6 - Math.sin(L.T * 20) * .8, aRe: .5, aLe: .5, lean: .2 }]]); cara(c, L.T, { expr: 'determined', mouth: 'grin' });
  TOYS.forEach((t, i) => { const k = ((L.lt * 2.6 + i / TOYS.length) % 1); const sx = kx + 3.6 + (i % 3) * 1.2, sz = kz + 3.4 - (i % 2) * 1.6; t.visible = true; t.position.set(lerp(sx, kx, k), .5 + Math.sin(k * PI) * 3.2, lerp(sz, kz, k)); t.rotation.set(k * 9, k * 7, 0); });
  rayos(L, .6); talk(c, L.T, 15.88, 16.68, 'happy'); const e = easeOut(L.k); cam([kx + lerp(9, 8, e), 6, kz + lerp(10, 9, e)], [kx + 1.4, 2.4, kz + 1], 48); },
  [[0, 'rummage', .8], [.2, 'toy', .6], [.45, 'toy', .5]]);
// 18 «aufräume?»: el cuarto reluciente (destellos); Linus lo presenta con los brazos abiertos y sonrisa enorme
shot(16.68, 'F', null, L => { inside(1, 34); use('ZI'); show(KISTE, ZX - 2, 0, -1, 0); const c = put(linus, ZX + 1, 0, 1.6, -.2); act(c, L, [[0, { aLx: 1.2, aRx: 1.2, aLz: 1.1, aRz: 1.1, aLe: .2, aRe: .2, headZ: .1 }]]); grin(c, L.T);
  funk(L, V(ZX - 2, 3, -1), .05); funk(L, V(ZX + 6, 4, -4), .2); NB('BLITZBLANK', L, .15, 'cyan', .18, .9); const e = easeInOut(L.k); cam([ZX + lerp(3, 4.5, e), 5, lerp(10, 9, e)], [ZX + .5, 3, 0], 50); },
  [[.05, 'sparkle', .9], [.3, 'ding_soft', .6]]);
// 19 «„Trotzdem nicht."»: Mama da media vuelta en la puerta del cuarto; TROTZDEM NICHT; a Linus se le cae la mandíbula
shot(17.40, 'S', 'punch', L => { inside(1, 30); use('ZI'); const m = put(mama, ZX - 4, 0, 6.5, lerp(.6, PI + .6, easeInOut(kk(L, .15, .55)))); act(m, L, [[0, CROSS]]); talk(m, L.T, 17.40, 18.26, 'angry');
  const c = put(linus, ZX + 1.5, 0, 1.4, -.8); act(c, L, [[0, 'shock']]); cara(c, L.T, { expr: 'shock', mouth: 'o', eyes: 'wide' }); c.head.position.y += 0;
  NB('TROTZDEM NICHT', L, .1, 'red', .18, .85); cam([ZX + 6.4, 4.4, 4], [ZX - 1.2, 3.2, 3.6], 50); },
  [[.1, 'sad_tone', .6], [.5, 'steps', .4]]);
