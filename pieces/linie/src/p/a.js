// ---------- a: gancho y la regla (0 – 24,5 s) ----------
// yo en la línea delante de mi casa
const ME = V(0, 0, -126);
// 1 «Petryk! In dieser Stadt»: golpe de zoom desde lo alto de la calle: la línea roja hasta mi casa; Petryk grita a la izquierda (anillos), Papa Frita baila a la derecha; conejos y patatas a cada lado
shot(0, 'Z', null, L => { strasse(L, { shoutAlways: L.T < .6, pet: [-21, 0, -168], petS: GS * .6, petRy: .3, pf: [21, 0, -168], pfS: GS * .6, pfRy: -.3 }); herds(L, { z0: 40, z1: -118, hMode: 'jump' }); shoutRings(PET, L.T < .6 ? 1 : shoutK(L.T));
  put(ich, 0, 0, -120, 0); actuar(ich, L.lt, [[0, 'shrug']], { T: L.T }); cara(ich, L.T, { expr: 'worried' });
  orb(L.k, V(0, 23, -142), V(0, 22, -144), [170, 0, .13, 48], [138, 0, .12, 48], easeOut); sh(V(0, 0, -130), 120); }, [[0, 'whoosh_up', .5], [.1, 'crowd_cheer', .4]]);
// 2 «wohne ich genau zwischen»: yo en la línea, señalo a un lado y al otro; detrás mi casa partida
shot(wt('wohne'), 'W', null, L => { strasse(L); hasenAt(L, grid(4, -16, -112, 3.4, 4, 2, PI / 2 + .3), 'clasp'); kartsAt(L, grid(4, 12, -112, 3.6, 4, 2, -PI / 2 - .3), 'dance');
  put(ich, 0, 0, -126, 0); actuar(ich, L.lt, [[0, 'point_l'], [.55, 'point', { dur: .25 }]], { T: L.T }); talk(ich, L.T, wt('wohne'), wt('Petryk', 2), 'worried');
  orb(L.k, V(0, 4.5, -128), null, [24, .05, .08, 42], [19, -.04, .06, 42]); sh(V(0, 0, -128), 40); }, [[.1, 'cloth', .4], [.5, 'whoosh_soft', .3]]);
// 3 «Petryk»: Petryk de cerca, patas juntas bajo la barbilla, mirada chulesca; la cámara sube por él
shot(wt('Petryk', 2), 'S', null, L => { strasse(L, { noPF: true }); PET.pose(L.T, { mode: 'clasp' });
  orb(L.k, V(-58, 48, -190), V(-58, 54, -190), [64, .35, .05, 40], [56, .3, .02, 40]); sh(V(-58, 0, -190), 90); }, [[0, 'boing_metal', .3]]);
// 4 «und Papa Frita.»: Papa Frita saluda con la mano y sonríe
shot(wt('und', 1, 2), 'C', null, L => { strasse(L, { noPet: true, pfMode: 'wave' });
  orb(L.k, V(58, 40, -190), V(58, 44, -190), [92, -.35, .06, 46], [80, -.3, .05, 46]); sh(V(58, 0, -190), 90); }, [[0, 'pop', .4], [.3, 'cartoon_wave', .3]]);
// 5 «Ah, Papa Frita,»: Papa Frita baila (botes, brazos arriba), cámara baja desde el suelo; cae sal brillante
shot(wt('Ah'), 'R', null, L => { strasse(L, { noPet: true }); herds(L, { z0: -60, z1: -125, hide: false }); confRain(V(30, 0, -160), L.T, 40, 40, 30, 40);
  cm([8, 64, -88, 56, 34, -190, 50], [14, 58, -100, 58, 36, -190, 50], L.k); sh(V(58, 0, -190), 90); }, [[0, 'sparkle', .4], [.4, 'thud', .3]]);
// 6 «bien saladita!»: las patatas de la acera derecha bailan igual que él delante de la Pommesbude
shot(wt('bien'), 'F', null, L => { strasse(L, { noGiants: true }); kartsAt(L, [[22, 58, -PI / 2 - .4], [19, 54, -PI / 2 - .2], [21.5, 49.5, -PI / 2], [17, 50, -PI / 2 - .5], [16, 57, -PI / 2 - .6]], 'dance', { sync: true });
  orb(L.k, V(19, 3.6, 53.5), null, [20, -1.05, .1, 44], [16, -1.25, .08, 44]); sh(V(20, 0, 53), 30); }, [[0, 'steps', .3], [.5, 'sprinkle', .5]]);
// 7 «Petryk!»: Petryk grita a cámara desde abajo (anillos de sonido, sacudida)
shot(wt('Petryk', 3), 'C', 'punch', L => { strasse(L, { noPF: true, shoutAlways: true }); shoutRings(PET, 1);
  orb(L.k, V(-58, 52, -190), null, [44, .45, -.05, 46], [38, .42, -.08, 46]); sh(V(-58, 0, -190), 90); }, [[0, 'scream_m', .5]]);
// 8 «Und beide Seiten wollen,»: desde detrás de mí: a la izquierda los conejos, a la derecha las patatas; todos me miran y me señalan
shot(wt('Und', 1, 7), 'W', null, L => { strasse(L); hasenAt(L, grid(10, -18, -100, 3.6, 4.6, 5, PI / 2 + .25, .5, 3), 'point'); kartsAt(L, grid(10, 5, -100, 3.6, 4.6, 5, -PI / 2 - .25, .5, 4), 'wave');
  put(ich, 0, 0, -112, PI); actuar(ich, L.lt, [[0, 'shrug']], { T: L.T }); cara(ich, L.T, { expr: 'worried' });
  orb(L.k, V(0, 5, -104), V(0, 5, -102), [30, PI, .25, 46], [26, PI, .22, 46]); sh(V(0, 0, -104), 40); }, [[0, 'murmur', .4]]);
// 9 «dass ich mich entscheide.»: primer plano de mí, sudando, miro a izquierda y derecha; carteles LINKS? / RECHTS?
shot(wt('dass', 1, 8), 'Z', null, L => { strasse(L, { noGiants: true }); put(ich, 0, 0, -126, 0); const lk = Math.sin(L.lt * 6); actuar(ich, L.lt, [[0, { aLx: .4, aRx: .4, headY: lk * .5 }]], { T: L.T }); cara(ich, L.T, { expr: 'worried', mouth: 'grimace' }); sweat(ich, L.T, 2);
  badge('red', 'LINKS?', W * .25, H * .2, clamp((L.lt - .05) / .2), 1, .7); badge('gold', 'RECHTS?', W * .75, H * .2, clamp((L.lt - .35) / .2), 1, .7);
  onFace(ich, 4.6, .2, 0, 38, L.k, 3.8); sh(V(0, 0, -126), 20); }, [[0, 'gulp_nervous', .5], [.1, 'pop', .4], [.4, 'pop', .4]]);
// 10 «Denn mitten durch unsere Straße»: grúa desde lo alto a lo largo de la calle: la línea roja la parte en dos
shot(wt('Denn'), 'S', null, L => { strasse(L); herds(L, { z0: 40, z1: -118 });
  cm([0, 95, 80, 0, 0, -40, 44], [0, 70, 30, 0, 0, -80, 44], L.k); sh(V(0, 0, -50), 130); }, [[0, 'wind', .3]]);
// 11 «läuft eine rote Linie.»: cámara a ras de suelo, encima de la línea, avanza deprisa entre los pies de los dos bandos
shot(wt('läuft'), 'F', null, L => { strasse(L); hasenAt(L, grid(8, -9, 10, 3, 6, 2, PI / 2, .6, 5), 'clasp'); kartsAt(L, grid(8, 5, 10, 3, 6, 2, -PI / 2, .6, 6), 'dance');
  cm([0, 1.4, 62, 0, 1, 0, 50], [0, 1.4, 44, 0, .8, -20, 50], L.k, easeOut); sh(V(0, 0, 30), 40); }, [[0, 'zoom_in', .4], [.2, 'brush', .4]]);
// 12 «Links wohnt Petryk,»: giro hacia la izquierda: Petryk asoma por encima de los tejados de su lado
shot(wt('Links'), 'R', null, L => { strasse(L, { noPF: true }); hasenAt(L, grid(6, -20, -60, 3.4, 4, 3, PI / 2 + .2, .5, 7), 'clasp');
  cm([6, 6, -20, -40, 40, -170, 48], [0, 4, -40, -55, 46, -185, 48], L.k); sh(V(-40, 0, -120), 100); }, [[0, 'whoosh', .4]]);
// 13 «ein riesiger Hase.»: plano de abajo arriba desde sus pies: un vecino humano a su lado le llega por el tobillo
shot(wt('ein', 1, 12), 'Z', 'slow', L => { strasse(L, { noPF: true }); const c = put(EX[0], -38, 0, -180, 1.1); actuar(c, L.lt, [[0, 'shock']], { T: L.T }); cara(c, L.T, { expr: 'shock', mouth: 'o' });
  cm([-14, 40, -112, -58, 30, -192, 58], [-18, 44, -122, -58, 58, -192, 58], L.k); sh(V(-55, 0, -185), 80); }, [[0, 'steps_heavy', .5]]);
// 14 «Deshalb sagen dort alle»: la acera izquierda: familias de conejos y vecinos, todos con las patas juntas
shot(wt('Deshalb'), 'W', null, L => { strasse(L, { noGiants: true }); hasenAt(L, [[-24, 36, PI / 2 + .4], [-21, 32, PI / 2 + .2], [-24.5, 28, PI / 2 + .5], [-19, 38, PI / 2], [-22, 24, PI / 2 + .3]], 'clasp');
  orb(L.k, V(-22, 3.6, 31), null, [22, .9, .12, 44], [19, 1.1, .1, 44]); sh(V(-22, 0, 31), 30); }, [[0, 'birds', .3]]);
// 15 «den ganzen Tag nur:»: un conejo panadero, una conejita en el banco y uno en la ventana… reloj que gira (todo el día)
shot(wt('den', 1, 14), 'I', null, L => { strasse(L, { noGiants: true }); hasenAt(L, [[-26, 30.5, PI / 2 + .1], [-23.5, 35, PI / 2 + .6], [-20, 27, PI / 2 + .9]], i => ['idle', 'clasp', 'clasp'][i], { from: 5 });
  badge('big', '24/7', W / 2, H * .2, clamp(L.lt / .2), 1, .9); FX2D.push(c => { c.save(); c.translate(W / 2, H * .34); c.fillStyle = '#fff'; c.strokeStyle = '#1a1a1a'; c.lineWidth = 12; c.beginPath(); c.arc(0, 0, 90, 0, 7); c.fill(); c.stroke(); c.rotate(L.T * 9); c.fillStyle = '#1a1a1a'; c.fillRect(-5, -70, 10, 75); c.rotate(-L.T * 8.2); c.fillRect(-6, -50, 12, 55); c.restore(); });
  orb(L.k, V(-23, 3.4, 31), null, [16, 1.2, .1, 44], [14, 1.0, .1, 44]); sh(V(-23, 0, 31), 30); }, [[0, 'clock_spin', .5]]);
// 16 «Petryk,»: tres conejos gritan a la vez
shot(wt('Petryk', 1, 16), 'C', 'punch', L => { strasse(L, { noGiants: true }); hasenAt(L, [[-21, 30, PI / 2 + .3], [-23.5, 27, PI / 2 + .5], [-18.6, 26.5, PI / 2 + .2]], 'shout', { sync: true }); HASEN.slice(0, 3).forEach(h => shoutRings(h, shoutK(L.T) * .6));
  orb(L.k, V(-21, 3.6, 28), null, [15, 1.15, .06, 44], [13, 1.15, .06, 44]); sh(V(-21, 0, 28), 25); }, []);
// 17 «Petryk,»: otros conejos (niños, con gafas) en la ventana y en la puerta, gritando
shot(wt('Petryk', 2, 16), 'W', null, L => { strasse(L, { noGiants: true }); hasenAt(L, [[-26, 12, PI / 2 + .2], [-23, 9, PI / 2 + .5], [-24.5, 15, PI / 2]], 'shout', { sync: true, from: 8 }); HASEN.slice(8, 11).forEach(h => shoutRings(h, shoutK(L.T) * .5));
  orb(L.k, V(-24, 3.6, 12), null, [14, .95, .1, 44], [12.5, 1.1, .1, 44]); sh(V(-24, 0, 12), 25); }, []);
// 18 «Petryk!»: plano general del lado izquierdo: todos los conejos y Petryk gritan a la vez
shot(wt('Petryk', 3, 16), 'Z', null, L => { strasse(L, { noPF: true }); herds(L, { z0: 40, z1: -118 }); shoutRings(PET, shoutK(L.T));
  orb(L.k, V(-30, 24, -120), V(-34, 30, -140), [130, .5, .14, 50], [110, .42, .14, 50]); sh(V(-30, 0, -110), 120); }, [[0, 'shout_crowd', .5]]);
// 19 «Rechts wohnt Papa Frita,»: giro a la derecha: Papa Frita baila por encima de los tejados amarillos
shot(wt('Rechts'), 'R', null, L => { strasse(L, { noPet: true }); kartsAt(L, grid(6, 14, -60, 3.6, 4, 3, -PI / 2 - .2, .5, 8), 'dance');
  cm([-6, 46, -20, 46, 40, -180, 48], [0, 42, -40, 56, 40, -188, 48], L.k); sh(V(40, 0, -120), 100); }, [[0, 'whoosh', .4]]);
// 20 «eine riesige Kartoffel.»: de abajo arriba: su zapatilla gigante junto a una vecina que se aparta
shot(wt('eine', 1, 19), 'Z', 'slow', L => { strasse(L, { noPet: true, pfMode: 'idle' }); const c = put(EX[1], 38, 0, -180, -1.1); actuar(c, L.lt, [[0, 'recoil']], { T: L.T }); cara(c, L.T, { expr: 'shock', mouth: 'o' });
  cm([14, 40, -112, 58, 22, -192, 58], [18, 44, -122, 58, 40, -192, 58], L.k); sh(V(55, 0, -185), 80); }, [[0, 'thud', .5]]);
// 21 «Und dort tanzen alle,»: en la acera derecha todos bailan: patatas, Luca y vecinos, en la Pommesbude
shot(wt('Und', 1, 21.9), 'S', null, L => { strasse(L, { noGiants: true }); kartsAt(L, [[21, 46, -PI / 2 - .5], [18, 50, -PI / 2 - .3], [22.5, 54, -PI / 2 - .1], [17.5, 44, -PI / 2 - .7]], 'dance', { from: 6 });
  const c = put(EX[2], 20, 0, 40.5, -PI / 2 - .9); actuar(c, 0, [[0, { aLx: 2.6 + Math.sin(L.T * 6.6) * .4, aRx: 2.6 - Math.sin(L.T * 6.6) * .4, aLz: .5, aRz: .5, crouch: Math.abs(Math.sin(L.T * 6.6)) * .1 }]], { T: L.T }); laughF(c, L.T);
  orb(L.k, V(20, 3.6, 47), null, [20, -1.0, .12, 44], [17, -1.3, .1, 44]); sh(V(20, 0, 47), 30); }, [[0, 'steps', .3], [.5, 'clap', .3]]);
// 22 «von morgens bis abends.»: el mismo baile al atardecer: farolas y ventanas encendidas, el cielo naranja
shot(wt('von'), 'B', null, L => { strasse(L, { dusk: true, noPet: true }); setLights(.8); kartsAt(L, [[21, 46, -PI / 2 - .5], [18, 50, -PI / 2 - .3], [22.5, 54, -PI / 2 - .1]], 'dance', { from: 6 });
  orb(L.k, V(20.5, 3.6, 50), null, [19, -1.0, .16, 46], [15, -1.25, .12, 46]); sh(V(20, 0, 50), 30); }, [[0, 'crickets', .3]]);
