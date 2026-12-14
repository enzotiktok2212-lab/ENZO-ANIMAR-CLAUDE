// ---------- b: la Kirmes, el nudo, los padres, pegados (27,5 – 59,7 s) ----------
const SPIN = (T, t0, w = 1.6) => (T - t0) * w;   // ángulo del carrusel
// 19 «Doch dann, am ersten Ferientag» la feria: noria, luces, gente con globos; «FERIEN!»
shot(wt('Doch', 1, 27) - .02, 'Z', null, L => { feld(L); KM.pose(L.T * 1.4, .75); KM.WHEEL.rotation.z = L.T * .12;
  crowdAt(L, KMX, 30, 16, 6, 22, 21, { mode: i => i % 3 ? 'walk' : 'cheer', full: true });
  badge('gold', 'FERIEN!', W * .5, H * .17, (L.lt - .2) / .2, 1, 1.1);
  cm([KMX - 10, 18, 78, KMX, 12, 10, 52], [KMX - 6, 14, 70, KMX, 12, 10, 52], L.k, easeOut); sh(V(KMX, 0, 20), 60); }, [[0, 'crowd', .5], [.2, 'fanfare', .5]]);
// 20 «auf der Kirmes,» Paul llega con su algodón de azúcar (solo, apartado)
shot(wt('auf', 1, 28.5) - .02, 'S', null, L => { feld(L); KM.pose(L.T * 1.4, .75); walk(paul, L, KMX + 2, 30, PI, 2, 0, 'happy');
  crowdAt(L, KMX + 2, 26, 8, 7, 16, 23, { mode: 'walk' });
  orb(L.k, V(KMX + 2, 6, 28 - L.lt * 2), null, [20, PI + .3, .12, 46], [17, PI + .2, .12, 46]); sh(V(KMX, 0, 26), 40); }, [[.1, 'steps', .4], [.3, 'organ', .4]]);
// 21 «sprang mir im Kettenkarussell» Paul en su silla, el carrusel arranca
shot(wt('sprang', 1, 29) - .02, 'W', null, L => { feld(L); const ang = SPIN(L.T, 29, 1.0), phi = .25 + L.k * .3; KM.pose(ang, phi); rider(paul, 0, L); cara(paul, L.T, { expr: 'happy' });
  EX.slice(0, 8).forEach((c, i) => { rider(c, ((2 + i * 2) % 16) || 15, L); cara(c, L.T + i, { expr: 'joy' }); });
  orb(L.k, V(KMX, 12, 0), null, [52, .4, .12, 48], [46, .55, .14, 48]); sh(V(KMX, 0, 0), 50); }, [[0, 'organ', .5], [.3, 'chains', .5]]);
// 22 «jemand von hinten auf den Sitz.» ¡Ronja salta de su silla a la de Paul! él se asusta
shot(wt('jemand', 1, 30.5) - .02, 'C', 'punch', L => { feld(L); const ang = SPIN(L.T, 29, 1.0), phi = .55; KM.pose(ang, phi); rider(paul, 0, L, { aLx: 1.6, aRx: 1.6, aLz: .6, aRz: .6 }); cara(paul, L.T, { expr: 'shock', mouth: 'o' });
  const S = KM.SEATS[0]; const k = easeOut(clamp(L.lt / .35)); attach(ronja.root, S.seat, [0, sitY(ronja, .2) + 1.2 + (1 - k) * 1.5, -1.2 - (1 - k) * 2.5]); actuar(ronja, 0, [[0, { aLx: 2.0, aRx: 2.0, aLz: .3, aRz: .3, lLx: 1.2, lRx: 1.0, lLk: 1.2, lRk: 1.2 }]], { T: L.T, weight: false }); laughF(ronja, L.T); ronja.blob.visible = false;
  POST.push(() => { const p = hp(paul); const dir = V(Math.sin(ang), 0, -Math.cos(ang)); cam([p.x + 9, p.y + 3.4, p.z + 10], [p.x, p.y - .6, p.z], 46); }); }, [[.05, 'land', .6], [.1, 'girl_laugh', .5]]);
// 23 «Es war Ronja Falk aus meiner Klasse.» primer plano de Ronja riéndose; etiqueta con su nombre
shot(wt('Es', 1, 31.7) - .02, 'F', null, L => { feld(L); const ang = SPIN(L.T, 29, 1.2); KM.pose(ang, .6); rider(paul, 0, L); cara(paul, L.T, { expr: 'shock' }); const S = KM.SEATS[0]; attach(ronja.root, S.seat, [0, sitY(ronja, .2) + 1.2, -1.2]); actuar(ronja, 0, [[0, { aLx: 1.6, aRx: 2.6, aRz: .4, lLx: 1.2, lRx: 1.0, lLk: 1.2, lRk: 1.2 }]], { T: L.T, weight: false }); laughF(ronja, L.T); ronja.blob.visible = false;
  badge('tag', 'Ronja Falk · 6b', W * .5, H * .2, (L.lt - .3) / .2);
  POST.push(() => { const p = hp(ronja); cam([p.x + 5.6, p.y + 1.6, p.z + 5.6], [p.x, p.y - .3, p.z], 40); }); }, [[.2, 'girl_laugh', .5]]);
// 24 «Sie wollte mich nur ärgern.» Ronja le tira de la capucha; Paul enfadado
shot(wt('Sie', 1, 33.3) - .02, 'R', null, L => { feld(L); const ang = SPIN(L.T, 29, 1.2); KM.pose(ang, .6); rider(paul, 0, L, { headX: -.2 }); cara(paul, L.T, { expr: 'angry' }); const S = KM.SEATS[0]; attach(ronja.root, S.seat, [0, sitY(ronja, .2) + 1.2, -1.2]); actuar(ronja, 0, [[0, { aLx: 1.6, aRx: 1.9 + Math.sin(L.T * 10) * .3, aRe: .6, lLx: 1.2, lRx: 1.0, lLk: 1.2, lRk: 1.2 }]], { T: L.T, weight: false }); grin(ronja, L.T, { mouth: 'tongue' }); ronja.blob.visible = false;
  POST.push(() => { const p = hp(paul); cam([p.x - 8, p.y + 2.6, p.z + 8], [p.x, p.y + .2, p.z], 44); }); }, [[.1, 'cloth', .5], [.5, 'girl_laugh', .4]]);
// 25 «Wir drehten uns zwanzig Runden lang,» carrusel a toda velocidad (plano general), contador «20»
shot(wt('Wir', 1, 34.5) - .02, 'W', null, L => { feld(L); const ang = SPIN(L.T, 29, 2.6); KM.pose(ang, 1.0); rider(paul, 0, L); cara(paul, L.T, { expr: 'scared', mouth: 'o' }); const S = KM.SEATS[0]; attach(ronja.root, S.seat, [0, sitY(ronja, .2) + 1.2, -1.2]); actuar(ronja, 0, [[0, { aLx: 2.8, aRx: 2.8, aLz: .5, aRz: .5, lLx: 1.2, lRx: 1.0, lLk: 1.2, lRk: 1.2 }]], { T: L.T, weight: false }); laughF(ronja, L.T); ronja.blob.visible = false;
  EX.slice(0, 8).forEach((c, i) => { rider(c, ((2 + i * 2) % 16) || 15, L); laughF(c, L.T + i); });
  const n = Math.min(20, Math.floor(1 + L.k * 22)); badge('num', String(n), W * .5, H * .16, 1, 1, 1.4);
  orb(L.k, V(KMX, 10, 0), null, [56, .6, .16, 50], [50, .9, .16, 50]); sh(V(KMX, 0, 0), 50); }, [[0, 'whirl', .6], [.6, 'chains', .5], [1.2, 'whirl', .5]]);
// 26 «bis ich nicht mehr wusste, wo oben und unten ist.» cámara que da vueltas; Paul mareado
shot(wt('bis', 1, 35.5) - .02, 'R', null, L => { feld(L); const ang = SPIN(L.T, 29, 2.6); KM.pose(ang, 1.0); rider(paul, 0, L, { headZ: Math.sin(L.T * 5) * .3 }); cara(paul, L.T, { eyes: 'squint', mouth: 'wavy', noBlink: true }); sweat(paul, L.T);
  POST.push(() => { const p = hp(paul); cam([p.x + 5 * Math.cos(L.T * 4), p.y + 1.5, p.z + 5 * Math.sin(L.T * 4)], [p.x, p.y, p.z], 46); camera.up.set(Math.sin(L.T * 3) * .6, 1, 0); camera.lookAt(p); }); }, [[.2, 'dizzy', .6], [1, 'whirl', .5]]);
// 27 «Als ich aussteigen wollte,» el carrusel se para; Paul baja de la silla
shot(wt('Als', 1, 37.9) - .02, 'S', null, L => { feld(L); KM.pose(3.0, 0); const k = clamp(L.lt / 1.0); const S = KM.SEATS[0]; S.s.updateMatrixWorld(true); const sp = S.seat.getWorldPosition(V(0, 0, 0));
  put(paul, sp.x + 2.4 * k, 0, sp.z + 2.6 * k, faceTo(sp, V(KMX + 40, 0, 40))); actuar(paul, 0, [[0, walkP(L.T, 0)]], { T: L.T }); cara(paul, L.T, { expr: 'tired' });
  put(ronja, sp.x - 1.2, 0, sp.z - .6, faceTo(sp, V(KMX + 40, 0, 40))); actuar(ronja, 0, [[0, { aLx: .3, aRx: .5 }]], { T: L.T }); grin(ronja, L.T);
  POST.push(() => { const p = hp(paul); cam([p.x + 4, 7, p.z + 16], [p.x - 1, 5, p.z], 46); }); }, [[.1, 'step', .5], [.4, 'chains', .3]]);
// 28 «riss es meinen Arm nach hinten.» ¡tirón! el brazo de Paul sale hacia atrás, la cuerda tensa hacia Ronja
shot(wt('riss', 1, 39) - .02, 'C', 'punch', L => { feld(L); KM.pose(3.0, 0); const j = easeOut(clamp(L.lt / .2));
  put(paul, KMX + 12, 0, 16, .5); actuar(paul, 0, [[0, { aLx: -1.2 * j, aLz: .3, lean: -.25 * j, headX: -.2, lLx: -.3, lRx: .3 }]], { T: L.T, weight: false }); cara(paul, L.T, { expr: 'shock', mouth: 'o' });
  put(ronja, KMX + 8, 0, 12.5, .5); actuar(ronja, 0, [[0, { aRx: 1.0 * j, aRz: -.3, lean: .25 * j }]], { T: L.T, weight: false }); cara(ronja, L.T, { expr: 'shock' });
  paar(paul, ronja, L.T, { k: 1, kh: 1.0, sagA: .02, sagB: .02 });
  orb(L.k, V(KMX + 10, 5, 14.5), null, [19, 1.6, .12, 46], [17, 1.5, .12, 46]); sh(V(KMX + 10, 0, 14), 30); }, [[.02, 'rope_tight', .8], [.05, 'ouch', .4]]);
// 29 «Unsere Schnüre hatten sich zu einem dicken Knoten verdreht.» el nudo gordo, rojo y amarillo; los dos globos aplastados (zoom lento)
shot(wt('Unsere', 1, 40.4) - .02, 'Z', 'slow', L => { feld(L); KM.pose(3.0, 0); put(paul, KMX + 10.6, 0, 15, PI / 2 - .3); put(ronja, KMX + 14.4, 0, 15, -PI / 2 + .3); cara(paul, L.T, { expr: 'shock', eyes: 'down' }); cara(ronja, L.T, { expr: 'shock', eyes: 'down' });
  actuar(paul, 0, [[0, { aLx: 1.2, aLz: .1, headX: .35 }]], { T: L.T }); actuar(ronja, 0, [[0, { aRx: 1.2, aRz: .1, headX: .35 }]], { T: L.T });
  paar(paul, ronja, L.T, { k: 1, ks: 1.4, kp: V(KMX + 12.5, 4.6, 16), up: 6 });
  cm([KMX + 12.5, 7, 28, KMX + 12.5, 6, 16, 46], [KMX + 12.5, 6.2, 23, KMX + 12.5, 5.4, 16, 42], L.k); sh(V(KMX + 12, 0, 15), 30); }, [[.2, 'rope_twist', .6]]);
// 30 «Unsere Eltern versuchten es sechs Stunden lang.» cocina: las dos familias alrededor del nudo; reloj «6 Std.»
shot(wt('Unsere', 1, 42.9) - .02, 'W', null, L => { kueche(L); sit(paul, KUX - 1.6, 1.6, 2, 0, L); sit(ronja, KUX + 1.6, 1.6, 2, 0, L); cara(paul, L.T, { expr: 'tired' }); cara(ronja, L.T, { expr: 'tired' });
  paar(paul, ronja, L.T, { k: 1, kp: V(KUX, 3.2, 3.6), ks: .8 }); put(mama, KUX - 5, 0, 5.6, .8); put(papa, KUX + 5, 0, 5.6, -.8); put(falk, KUX, 0, -3.4, 0);
  for (const c of [mama, papa, falk]) { actuar(c, 0, [[0, { aLx: 1.1, aRx: 1.1, aLe: .9, aRe: .9, lean: .3 }]], { T: L.T }); cara(c, L.T, { expr: 'worried' }); }
  badge('num', `${Math.min(6, 1 + Math.floor(L.k * 6.5))} Std.`, W * .5, H * .16, 1, 1, 1.1);
  cm([KUX, 13, 11, KUX, 4, 1, 50], [KUX - 1, 12, 10.5, KUX, 4, 1.5, 50], L.k); }, [[.1, 'clock_tick', .6], [.7, 'clock_tick', .6]]);
// 31 «Mit Speiseöl,» mamá echa aceite sobre el nudo
shot(wt('Mit', 1, 44.9) - .02, 'S', null, L => { kueche(L); sit(paul, KUX - 1.6, 1.6, 2, 0, L); sit(ronja, KUX + 1.6, 1.6, 2, 0, L); cara(paul, L.T, { expr: 'sus' }); cara(ronja, L.T, { expr: 'sus' }); const kp = V(KUX, 3.2, 3.6);
  paar(paul, ronja, L.T, { k: 1, kp, ks: .8 }); put(mama, KUX - 2.6, 0, 6.4, 2.4); actuar(mama, 0, [[0, { aRx: 1.6, aRz: -.2, aRe: .4, lean: .25 }]], { T: L.T }); cara(mama, L.T, { expr: 'determined' });
  POST.push(() => { const h = handP(mama, 'R'); show(OEL, h.x, h.y - .3, h.z, 0, 1); OEL.rotation.z = -2.0; OEL.position.set(kp.x - .6, kp.y + 2.2, kp.z); OILD.forEach((d, i) => { const t = (L.T * 2 + i / 10) % 1; d.visible = true; d.position.set(kp.x - .3 + Math.sin(i) * .1, kp.y + 1.6 - t * 1.6, kp.z); }); });
  cm([KUX + 3, 7, 11.6, KUX - .4, 4.6, 3.6, 42], [KUX + 2.6, 6.8, 11, KUX - .4, 4.6, 3.6, 42], L.k); }, [[.1, 'pour', .6]]);
// 32 «einer Pinzette» papá con las pinzas, la lengua fuera de concentración
shot(wt('einer', 1, 45.5) - .02, 'F', null, L => { kueche(L); sit(paul, KUX - 1.6, 1.6, 2, 0, L); sit(ronja, KUX + 1.6, 1.6, 2, 0, L); cara(paul, L.T, { expr: 'worried' }); cara(ronja, L.T, { expr: 'worried' }); const kp = V(KUX, 3.2, 3.6);
  paar(paul, ronja, L.T, { k: 1, kp, ks: .8 }); put(papa, KUX + 3.6, 0, 5.8, -2.4); actuar(papa, 0, [[0, { aRx: 1.5, aRz: .1, aRe: .7, lean: .45, crouch: .3 }]], { T: L.T }); cara(papa, L.T, { expr: 'determined', mouth: 'tongue' });
  POST.push(() => { show(PINZ, kp.x + .2, kp.y + .7, kp.z + .5, 0, 1); PINZ.rotation.z = .4 + Math.sin(L.T * 12) * .1; });
  cm([KUX - 4, 7.4, 12, KUX, 5, 5, 42], [KUX - 3.6, 7.2, 11.4, KUX, 5, 5, 42], L.k); }, [[.1, 'tweezers', .6]]);
// 33 «und Opas Lupe.» Opa con la lupa: su ojo enorme
shot(wt('und', 1, 46) - .02, 'I', null, L => { kueche(L); sit(paul, KUX - 1.6, 1.6, 2, 0, L); sit(ronja, KUX + 1.6, 1.6, 2, 0, L); const kp = V(KUX, 3.2, 3.6); paar(paul, ronja, L.T, { k: 1, kp, ks: .8 });
  put(opa, KUX, 0, 7.2, PI); actuar(opa, 0, [[0, { aRx: 1.5, aRe: .9, lean: .5, crouch: .4, headX: .3 }]], { T: L.T }); cara(opa, L.T, { expr: 'sus', eyes: 'wide' });
  POST.push(() => { const h = hp(opa); show(LUPE, h.x + .1, h.y + .3, h.z - 1.2, PI, 1.4); });
  POST.push(() => { const h = hp(opa); cam([h.x + 5.4, h.y + 2.2, h.z - 5.4], [h.x - .4, h.y - .2, h.z - 1.2], 42); }); }, [[.1, 'hmm', .5]]);
// 34 «Und jeder Erwachsene sagte:» los adultos niegan con la cabeza
shot(wt('Und', 1, 47.2) - .02, 'W', null, L => { kueche(L); [[mama, -4.5], [papa, -1.5], [falk, 1.5], [opa, 4.5]].forEach(([c, x], i) => { put(c, KUX + x, 0, 0, 0); actuar(c, 0, [[0, { ...GEST.cross, headY: Math.sin(L.T * 7 + i) * .35 }]], { T: L.T }); cara(c, L.T, { expr: 'sad' }); });
  cm([KUX, 7.5, 11.6, KUX, 6.5, 0, 52], [KUX, 7.2, 11, KUX, 6.5, 0, 52], L.k); }, [[.1, 'sigh', .5]]);
// 35 «Der geht nie wieder auf.» el nudo bajo la lámpara (golpe)
shot(wt('Der', 1, 48.3) - .02, 'C', 'punch', L => { kueche(L, { dim: 1 }); sit(paul, KUX - 1.6, 1.6, 2, 0, L); sit(ronja, KUX + 1.6, 1.6, 2, 0, L); const kp = V(KUX, 3.2, 3.6); paar(paul, ronja, L.T, { k: 1, kp, ks: .9 });
  cara(paul, L.T, { expr: 'shock' }); cara(ronja, L.T, { expr: 'shock' });
  cm([KUX, 5, 9, KUX, 3.4, 3.6, 34], [KUX, 4.8, 8.4, KUX, 3.4, 3.6, 34], L.k); }, [[0, 'gong_low', .6]]);
// 36 «Also ging Ronja ab jetzt überall mit,» andan por la plaza atados; Paul delante enfurruñado, Ronja detrás
shot(wt('Also', 1, 49.6) - .02, 'W', null, L => { stadt(L); walk(paul, L, -1.6, 4, 0, 2.2, 0, 'angry'); walk(ronja, L, 1.6, 4, 0, 2.2, 2, 'neutral'); paar(paul, ronja, L.T, { k: 1 });
  crowdAt(L, 0, 6, 8, 9, 20, 25, { mode: 'walk' });
  orb(L.k, V(0, 7, 4 + L.lt * 2.2), null, [24, .1, .12, 46], [21, 0, .12, 46]); sh(V(0, 0, 8), 40); }, [[.1, 'steps', .5]]);
// 37 «wo ich hinging.» a la panadería, a la escuela, al fútbol: puesto de pretzels
shot(wt('wo', 1, 50.8) - .02, 'S', null, L => { stadt(L); put(paul, 27, 0, 30, -.5); put(ronja, 30.6, 0, 31.6, -.5); actuar(paul, 0, [[0, { aRx: 1.4, aRe: .4 }]], { T: L.T }); cara(paul, L.T, { expr: 'sus' }); actuar(ronja, 0, [[0, { aLx: .3 }]], { T: L.T }); grin(ronja, L.T); paar(paul, ronja, L.T, { k: 1 });
  POST.push(() => { const h = handP(paul, 'R'); show(BREZEL, h.x, h.y, h.z + .4, 0, 1.4); });
  orb(L.k, V(28.8, 6, 31), null, [19, -.9, .12, 46], [17, -.7, .12, 46]); sh(V(30, 0, 30), 30); }, [[.1, 'bell_shop', .5], [.5, 'crunch', .4]]);
// 38 «Mit vierzig Zentimetern Schnur zwischen uns.» primer plano de la cuerda entre los dos: «40 cm»
shot(wt('vierzig') - .02, 'F', null, L => { stadt(L); put(paul, -1.6, 0, 10, .25); put(ronja, 1.6, 0, 10, -.25); actuar(paul, 0, [[0, { aLx: .6, aLz: .3 }]], { T: L.T }); actuar(ronja, 0, [[0, { aRx: .6, aRz: .3 }]], { T: L.T }); cara(paul, L.T, { expr: 'bored' }); cara(ronja, L.T, { expr: 'sus' });
  paar(paul, ronja, L.T, { k: 1, kh: .2, ks: .7, sagA: .3, sagB: .3 }); badge('big', '40 cm', W * .5, H * .26, (L.lt - .3) / .2, 1, 1.1);
  orb(L.k, V(0, 4.4, 10), null, [15, 0, .08, 44], [13, 0, .08, 44]); sh(V(0, 0, 10), 20); }, [[.3, 'measure', .6]]);
// 39 «Sie schlief auf einer Luftmatratze neben meinem Bett.» cuarto de noche: Paul en la cama, Ronja en el colchón; los globos en el techo
shot(wt('Sie', 1, 54.2) - .02, 'B', null, L => { zimmer(L, { night: 1 }); lie(paul, ZPX - 8, 3.6, -3, 0, L); sleepF(paul, L.T); lie(ronja, ZPX - 1.2, 1.9, -1.2, 0, L); sleepF(ronja, L.T);
  paar(paul, ronja, L.T, { k: 1, kp: V(ZPX - 4.4, 4.2, -4), up: 7.5 });
  cm([ZPX + 6, 12, 10, ZPX - 4.5, 3.6, -4.5, 50], [ZPX + 5, 11.5, 9, ZPX - 4.5, 3.8, -4.5, 50], L.k); }, [[.1, 'snore', .4], [.6, 'squeak', .3]]);
// 40 «Und vor dem Badezimmer warteten wir» Ronja espera fuera del baño (la cuerda pasa por debajo de la puerta)
shot(wt('Und', 1, 56.4) - .02, 'W', null, L => { flurS(L); put(ronja, FLX + 3.6, 0, -6.6, -2.4); actuar(ronja, 0, [[0, { ...GEST.cross, headY: Math.sin(L.T * 2) * .2 }]], { T: L.T }); cara(ronja, L.T, { expr: 'bored' });
  POST.push(() => { const h = handP(ronja, 'R'); const s = SEG[0]; s.visible = true; s.set(h, V(FLX + .2, .2, -9.6), .6, 0); balPlace(ronja, L.T, {}); });
  orb(L.k, V(FLX + 2, 5.5, -7.5), null, [15, .5, .1, 48], [13, .4, .1, 48]); }, [[.2, 'toilet_flush', .4], [.6, 'tap_foot', .5]]);
// 41 «abwechselnd.» y ahora le toca a Paul esperar fuera
shot(wt('abwechselnd') - .02, 'S', null, L => { flurS(L); put(paul, FLX - 3.6, 0, -6.6, 2.4); actuar(paul, 0, [[0, { ...GEST.cross, headY: Math.sin(L.T * 2) * .2 }]], { T: L.T }); cara(paul, L.T, { expr: 'bored' });
  POST.push(() => { const h = handP(paul, 'L'); const s = SEG[0]; s.visible = true; s.set(h, V(FLX - .2, .2, -9.6), .6, 0); balPlace(paul, L.T, {}); });
  orb(L.k, V(FLX - 2, 5.5, -7.5), null, [15, -.5, .1, 48], [13, -.4, .1, 48]); }, [[.2, 'tap_foot', .5]]);
// 42 «Ich hasste jede einzelne Sekunde.» Paul furioso, brazos cruzados (golpe)
shot(wt('Ich', 1, 58.2) - .02, 'C', 'punch', L => { stadt(L); put(paul, -1.6, 0, 10, .2); put(ronja, 1.6, 0, 10, -.2); actuar(paul, 0, [[0, GEST.cross]], { T: L.T }); cara(paul, L.T, { expr: 'furious' }); actuar(ronja, 0, [[0, { aRx: .4 }]], { T: L.T }); cara(ronja, L.T, { expr: 'sus' }); paar(paul, ronja, L.T, { k: 1 });
  onFace(paul, 4.2, .2, -.6, 40, L.k, 3.8); sh(V(0, 0, 10), 20); }, [[0, 'grr', .5]]);
