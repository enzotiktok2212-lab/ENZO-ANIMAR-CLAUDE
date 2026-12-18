// ===== C: evacuación, «no hay arriba», el archivo y el plan (108.6 – 168.2 s) =====
// 91 «Die Schulen wurden geräumt.» una profesora guía una fila de niños con mochilas por el túnel
shot(108.59, 'W', null, L => { tun({ c: V(-10, 0, 70) }); const t = put(BG[1], 4 - L.lt * 2.6, TY + Math.abs(Math.sin(L.T * 9)) * .1, 70, -PI / 2 + .5); actuar(t, 0, [[0, { ...walkP(L.T, 0), aRx: 2.4, aRz: .3, aRe: .3 }]], { T: L.T }); say(t, L, 0, 0, 'determined');
  for (let i = 0; i < 6; i++) { const c = KIDS[i]; put(c, 8 + i * 2.6 - L.lt * 2.6, TY + Math.abs(Math.sin(L.T * 10 + i)) * .12, 69 + (i % 2) * 1.6, -PI / 2 + .3); actuar(c, 0, [[0, walkP(L.T, i)]], { T: L.T }); cara(c, L.T + i, { expr: 'worried' }); attach(RUCK[i % 4], c.spine, [0, 1.1, -.9]); }
  cm([-6, 6, 73, 6, 4, 69.5, 46], [-7, 6, 72.6, 4, 4, 69.5, 44], L.k); }, [[.05, 'footsteps_crowd', .9], [.4, 'alarm_far', .5]]);
// 92 «Omas wurden in Rollstühlen» un vecino empuja a una abuela en silla de ruedas
shot(109.79, 'S', null, L => { tun({ c: V(10, 0, 70) }); const x = 16 - L.lt * 2.4; show(ROLL[0], x, TY, 69, -PI / 2); ROLL[0].wheels.forEach(w => w.rotation.x = L.T * 3); const o = OMA[0]; sit(o, x, TY + 2.25, 69, -PI / 2, L, { aLx: .6, aRx: .6, aLe: 1.2, aRe: 1.2, headY: .3 }); cara(o, L.T, { expr: 'worried' });
  const p = put(BG[6], x + 3.6, TY + Math.abs(Math.sin(L.T * 9)) * .1, 69, -PI / 2); actuar(p, 0, [[0, { ...walkP(L.T, 1), aLx: 1.3, aRx: 1.3, aLe: .4, aRe: .4 }]], { T: L.T }); cara(p, L.T, { expr: 'determined' });
  onBody(o, 13, .45, .1, 42, L.k, 11.5, null, 2.4); }, [[.05, 'wheelchair_roll', .9]]);
// 93 «durch die Gänge geschoben,» dos sillas de ruedas y familias con mochilas avanzan por el túnel
shot(110.99, 'C', null, L => { tun({ c: V(0, 0, 70) }); for (let i = 0; i < 2; i++) { const x = 6 + i * 12 - L.lt * 2.4; show(ROLL[i], x, TY, 68 + i * 3, -PI / 2); ROLL[i].wheels.forEach(w => w.rotation.x = L.T * 3); const o = OMA[i]; sit(o, x, TY + 2.25, 68 + i * 3, -PI / 2, L, { aLx: .6, aRx: .6, aLe: 1.2, aRe: 1.2 }); cara(o, L.T + i, { expr: 'worried' });
    const p = put(BG[6 + i], x + 3.6, TY, 68 + i * 3, -PI / 2); actuar(p, 0, [[0, { ...walkP(L.T, i), aLx: 1.3, aRx: 1.3, aLe: .4, aRe: .4 }]], { T: L.T }); cara(p, L.T, { expr: 'worried' }); }
  tunWalk(L, 4, 10, { x: 4, dir: -1, expr: 'worried' }); cm([-14, 9, 72, 6, 4, 70, 46], [-15, 9, 71.6, 4, 4, 70, 44], L.k); }, [[.05, 'crowd_murmur', .8]]);
// 94 «alle Richtung Schutzkuppeln.» la multitud camina hacia el cartel verde SCHUTZKUPPEL
shot(112.05, 'Z', null, L => { tun({ c: V(-90, 0, 70) }); tunWalk(L, 10, 0, { x: -84, dir: -1, gap: 4, expr: 'worried' }); cm([-70, 7, 70, -100, 8, 68, 50], [-74, 7, 70, -100, 9, 68, 48], L.k); }, [[.05, 'crowd_murmur', .9]]);
// 95 «„Jonas, warum schwimmen wir nicht einfach nach oben?“» Lotte tira de la manga de Jonas en medio de la gente
shot(113.24, 'C', null, L => { tun({ c: V(-30, 0, 70) }); put(jonas, -30, TY, 70.6, .25); actuar(jonas, 0, [[0, { aLx: .5, aLz: -.3, headX: .3, headY: -.3 }]], { T: L.T }); cara(jonas, L.T, { expr: 'worried' });
  put(lotte, -32.2, TY, 71.6, .9); actuar(lotte, 0, [[0, { aRx: 1.4 + Math.sin(L.T * 10) * .15, aRz: -.3, aRe: .4, headX: -.35, headY: .4 }]], { T: L.T }); say(lotte, L, 113.24, 115.0, 'worried');
  tunWalk(L, 6, 4, { x: -30, gap: 6, expr: 'worried' }); cm([-30.6, 4.6, 80, -31, 3.8, 71, 42], [-30.6, 4.5, 78.6, -31, 3.8, 71, 40], L.k); }, [[.1, 'tug', .6]]);
// 96 «nach oben?» mirando arriba a través del cristal: la luz lejana de la superficie
shot(114.86, 'R', null, L => { tun({ c: V(-30, 0, 70) }); put(lotte, -31, TY, 70.4, .3); actuar(lotte, 0, [[0, { headX: -.6, aRx: 2.6, aRz: .2 }]], { T: L.T }); cara(lotte, L.T, { expr: 'lookup' }); fishBy(L, V(-30, 40, 60), 80, { r: 20 });
  cm([-29.6, 2.4, 74, -31, 60, 60, 52], [-29.6, 2.4, 74, -31, 90, 58, 54], L.k); }, [[.1, 'whale_far', .5]]);
// 97 «Mira holte eine Kamera von der Oberfläche auf den Bildschirm.» Mira teclea y la tablet muestra la imagen de la superficie
shot(116.10, 'S', null, L => { tun({ c: V(-30, 0, 70) }); put(mira, -28, TY, 70, .2); holdTab(mira, L, 'cam' + Math.floor(L.T * 3), (c, w, h) => { ui(c, w, h, 'KAMERA OBERFLÄCHE 3', '#ffd23f'); c.fillStyle = '#5a5a5a'; c.fillRect(10, 30, w - 20, h - 40); c.fillStyle = '#2a2a2a'; for (let i = 0; i < 9; i++) c.fillRect(20 + i * 30, 90 - (i * 37) % 40, 22, 70 + (i * 37) % 40); });
  cara(mira, L.T, { expr: 'determined' }); tabFace(mira, L, 5.4, L.k); }, [[.1, 'tablet_tap', .8], [.5, 'static', .5]]);
// 98 imagen de la cámara: el mar gris y quieto de la superficie, un bote salvavidas vacío
shot(117.52, 'F', null, L => { surf(L.T, { c: sfp(0, 0, -20) }); feed('KAMERA OBERFLÄCHE 3', { noise: .04 }); show(BOOT, SFX, .3 + Math.sin(L.T * 2) * .3, -20, .4); cm([SFX + 10, 7, 20, SFX, 3, -20, 46], [SFX + 9, 7, 16, SFX, 3, -20, 44], L.k); }, [[.05, 'static', .7], [.2, 'wind_howl', .6]]);
// 99 «Ein fliegendes Monster schnappte sich ein leeres Rettungsboot» el monstruo baja y agarra el bote con las garras
shot(118.70, 'Z', null, L => { surf(L.T, { c: sfp(0, 0, -20) }); feed('KAMERA OBERFLÄCHE 3', { noise: .05 }); const k = clamp(L.lt / 1.1); const m = show(MON[0], SFX + lerp(30, 0, k), lerp(50, 9, easeOut(k)), -20, -PI / 2, 1.3); m.flap(L.T * 1.4); m.grab(k); m.bite(.3);
  show(BOOT, SFX, k > .9 ? (k - .9) * 30 : .3, -20, .4); cm([SFX + 8, 8, 24, SFX, 14, -20, 48], [SFX + 7, 9, 20, SFX, 16, -20, 46], L.k); }, [[.2, 'monster_screech', 1], [.8, 'wood_creak', .7]]);
// 100 «und zerriss es wie Papier.» el bote se parte en dos en el aire
shot(121.28, 'C', 'punch', L => { surf(L.T, { c: sfp(0, 0, -20) }); feed('KAMERA OBERFLÄCHE 3', { noise: .08 }); const m = show(MON[0], SFX, 18, -20, -PI / 2, 1.3); m.flap(L.T * 1.4); m.grab(1); m.bite(1);
  for (const [i, h] of BOOT2.entries()) show(h, SFX + (i ? 1 : -1) * (2 + L.lt * 8), 12 - L.lt * L.lt * 9, -20, i * PI + (i ? 1 : -1) * L.lt * 2); dust(V(SFX, 12, -20), L.t0, L.T, 12, 1.2); cm([SFX + 8, 12, 20, SFX, 14, -20, 46], [SFX + 7, 12, 16, SFX, 13, -20, 44], L.k); }, [[.05, 'rip_crash', 1], [.3, 'monster_roar', .8]]);
// 101 «Dahinter war die ganze Küste grau.» la cámara gira: la costa entera gris de ceniza
shot(122.56, 'W', null, L => { surf(L.T, { c: sfp(0, 0, -400), s: 300 }); feed('KAMERA OBERFLÄCHE 3', { noise: .05 }); cm([SFX - 40, 30, 60, SFX - 60, 40, -450, 52], [SFX + 40, 30, 60, SFX + 60, 40, -450, 52], L.k); }, [[.05, 'wind_howl', .9]]);
// 102 «Es gab kein Oben.» Jonas y Lotte, juntos, miran la tablet en silencio (zoom lento)
shot(124.18, 'B', 'slow', L => { tun({ c: V(-30, 0, 70) }); put(jonas, -30.6, TY, 70.4, .15); actuar(jonas, 0, [[0, { aLx: .5, aLz: -.4, aLe: .8, headX: .25 }]], { T: L.T }); cara(jonas, L.T, { expr: 'sad' }); put(lotte, -32.6, TY, 71, .5); actuar(lotte, 0, [[0, GEST.hug_self]], { T: L.T }); cara(lotte, L.T, { expr: 'sad' });
  cm([-31, 4.6, 79, -31.4, 3.8, 70.6, 40], [-31, 4.4, 75.6, -31.4, 3.8, 70.6, 38], L.k, easeIn); }, [[.1, 'sad_pad', .8]]);
// 103 «Dann hallte die Stimme von Doktor Brandt durch alle Lautsprecher:» los altavoces del túnel; ondas de sonido; la gente se para
shot(125.06, 'S', null, L => { tun({ c: V(-10, 0, 70) }); tunWalk(L, 6, 2, { x: -10, gap: 5, expr: 'worried' }); for (const [i, l] of LSP.entries()) l.scale.setScalar(1 + Math.max(0, Math.sin(L.T * 12 + i)) * .12);
  cm([-6, 6, 72, -10, 13, 70, 50], [-7, 6.4, 72, -10, 13.4, 70, 48], L.k); }, [[.05, 'pa_chime', 1]]);
// 104 «„Das ist ein Notfall für die ganze Stadt.“» Brandt habla al micrófono de la mesa de mando
shot(127.48, 'C', null, L => { ctrl({ T: L.T, alarm: 1, mood: 'worried' }); put(brandt, CRX, 0, 16, PI); actuar(brandt, 0, [[0, { lean: .2, aLx: .9, aRx: .9, aLe: .6, aRe: .6, headX: .15 }]], { T: L.T }); say(brandt, L, 127.48, 129.0, 'determined');
  cm([CRX + 1.2, 6.6, 6, CRX, 5.4, 16, 40], [CRX + 1, 6.4, 7.4, CRX, 5.4, 16, 38], L.k); }, [[.05, 'radio_click', .7]]);
// 105 «Neunzig Minuten.» la pantalla del túnel: 90; gente asustada delante
shot(129.06, 'Z', null, L => { tun({ c: V(-40, 0, 70) }); tScreen('n90', (c, w, h) => bigNum(c, w, h, 90, 'MINUTEN NOTLUFT', '#ff3a2a', { size: .5 })); for (let i = 0; i < 4; i++) { const c = BG[i + 8]; put(c, -44 + i * 2.8, TY, 72 + (i % 2) * 1.6, PI); actuar(c, 0, [[0, GEST.hug_self]], { T: L.T }); cara(c, L.T + i, { expr: 'scared' }); }
  cm([-40, 8.4, 74, -40, 9, 65, 44], [-40, 8.8, 71, -40, 9, 65, 40], L.k); }, [[.05, 'heartbeat', .8]]);
// 106 «Mehr hatte meine Heimat nicht mehr.» la ciudad entera, más oscura; las luces de las cúpulas tiemblan
shot(130.31, 'B', null, L => { stadt({ c: V(0, 0, -20), s: 140 }); renderer.toneMappingExposure = .8; fishBy(L, V(0, 50, 20), 60, { r: 30 }); cm([40, 60, 150, 0, 20, -50, 52], [36, 56, 140, 0, 20, -50, 50], L.k); }, [[.1, 'sad_pad', .8]]);
// ---- el archivo ----
// 107 «Doktor Brandt ließ Mira und mich ihrem Team helfen,» Brandt, en la sala de control, les hace un gesto para que la sigan
shot(131.63, 'F', null, L => { ctrl({ T: L.T, alarm: 1 }); put(brandt, CRX, 0, 6, PI - .3); actuar(brandt, L.lt, [[0, { aRx: 1.4, aRz: .4, aRe: .8 + Math.sin(L.T * 8) * .4, headY: -.3 }]], { T: L.T }); cara(brandt, L.T, { expr: 'determined' });
  put(mira, CRX - 1.6, 0, 13, PI - .2); actuar(mira, 0, [[0, walkP(L.T, 0)]], { T: L.T }); cara(mira, L.T, { expr: 'determined' }); put(jonas, CRX + 1.8, 0, 14, PI + .2); actuar(jonas, 0, [[0, walkP(L.T, 2)]], { T: L.T }); cara(jonas, L.T, { expr: 'determined' });
  cm([CRX - 1, 6, -2, CRX, 5, 10, 46], [CRX - 1, 6, -.6, CRX, 5, 10, 44], L.k); }, [[.1, 'footsteps', .7]]);
// 108 «das Stadtarchiv zu durchsuchen.» se abre el archivo: estanterías llenas de planos y polvo
shot(134.06, 'W', null, L => { arch(); put(jonas, ARX - 2, 0, 12 - L.lt * 3, PI); actuar(jonas, 0, [[0, walkP(L.T, 0)]], { T: L.T }); put(mira, ARX + 2, 0, 13 - L.lt * 3, PI); actuar(mira, 0, [[0, walkP(L.T, 1)]], { T: L.T });
  cm([ARX, 8, 22, ARX, 6, -10, 50], [ARX, 7.6, 18, ARX, 6, -10, 48], L.k); }, [[.05, 'door_creak', 1], [.4, 'dust', .6]]);
// 109 «Wir brauchten irgendeine andere Quelle für sauberes Wasser.» Jonas saca rollos de la estantería; cae polvo
shot(135.16, 'C', null, L => { arch(); put(jonas, ARX - 17, 0, -6, -PI / 2); const k = clamp(L.lt / .6); actuar(jonas, 0, [[0, { aRx: lerp(2.4, 1.2, k), aRe: .3, aLx: 1.0, aLe: .8, headX: -.2 }]], { T: L.T }); cara(jonas, L.T, { expr: 'determined' }); attach(ROLLE, jonas.aR.hand, [0, -.6, .3], [0, 0, PI / 2], 1);
  dust(V(ARX - 19, 8, -6), L.t0 + .3, L.T, 8, .5); cm([ARX - 8, 6, -5, ARX - 17, 5, -6, 44], [ARX - 9, 5.8, -5.4, ARX - 17, 5, -6, 42], L.k); }, [[.2, 'paper_roll', .9], [.5, 'cough', .4]]);
// 110 «Mira blätterte durch Baupläne,» Mira hojea planos viejos sobre la mesa
shot(137.58, 'S', null, L => { arch(); AR.MAP.draw('plan0', (c, w, h) => karte(c, w, h, {})); put(mira, ARX, 0, -5.6, 0); actuar(mira, 0, [[0, { lean: .25, aRx: 1.2 + Math.sin(L.T * 5) * .3, aRe: .5, aLx: .9, aLe: .6, headX: .45 }]], { T: L.T }); cara(mira, L.T, { expr: 'determined' });
  cm([ARX + 1, 9, 10, ARX, 5, -2, 44], [ARX + .8, 8.6, 8, ARX, 5, -2, 42], L.k); }, [[.05, 'pages', .9]]);
// 111 «die älter waren als unsere Großeltern.» primer plano del plano amarillento: VERMESSUNG 1986, telarañas
shot(139.04, 'F', null, L => { arch(); AR.MAP.draw('plan0', (c, w, h) => karte(c, w, h, {})); cm([ARX + 6, 7.6, 7, ARX + 6, 4.9, 6, 34], [ARX + 6.4, 7.2, 6.8, ARX + 6.4, 4.9, 6, 32], L.k); badge('tag', 'ÄLTER ALS OMA', W / 2, H * .14, clamp((L.lt - .4) / .3)); }, [[.1, 'paper', .7]]);
// 112 «Dann erstarrte sie.» Mira se queda congelada, con los ojos muy abiertos (zoom lento)
shot(140.63, 'B', 'slow', L => { arch(); put(mira, ARX, 0, -5.6, 0); actuar(mira, 0, [[0, { lean: .2, aRx: .9, aLx: .9, aRe: .5, aLe: .5, headX: .2 }]], { T: L.T, breathe: false, weight: false }); cara(mira, L.T, { expr: 'gasp', noBlink: true }); onFace(mira, 6, 0, 0, 40, L.k, 4.6); }, [[.1, 'tension_riser', .6]]);
// 113 «„Jonas…» Mira, sin apartar la vista, llama a Jonas
shot(141.59, 'C', null, L => { arch(); put(mira, ARX, 0, -5.6, 0); actuar(mira, 0, [[0, { lean: .2, aRx: 1.5, aRe: .2, aLx: .9, headX: .3 }]], { T: L.T }); say(mira, L, 141.59, 142.3, 'gasp'); put(jonas, ARX + 4.4, 0, -4, -.9); actuar(jonas, 0, [[0, { headY: -.6, lean: .1 }]], { T: L.T }); cara(jonas, L.T, { expr: 'worried' });
  cm([ARX + 1.6, 6.6, 6, ARX + 1.6, 5, -5, 44], [ARX + 1.4, 6.4, 5, ARX + 1.6, 5, -5, 42], L.k); }, [[.1, 'whisper', .6]]);
// 114 «was ist die Station Kaltstrom?“» el dedo de Mira sobre STATION KALTSTROM en el mapa
shot(142.31, 'Z', null, L => { arch(); AR.MAP.draw('plan1', (c, w, h) => { karte(c, w, h, {}); c.strokeStyle = '#c8202a'; c.lineWidth = 8; c.beginPath(); c.arc(w * .56, h * .54, 70, 0, 7); c.stroke(); }); put(mira, ARX + 1, 0, -2.2, 0); actuar(mira, 0, [[0, { lean: .35, aRx: 1.3, aRe: .1, headX: .5 }]], { T: L.T }); cara(mira, L.T, { expr: 'gasp' });
  cm([ARX + 1, 9.6, 4.8, ARX + 1, 4.9, 2.6, 34], [ARX + 1, 9, 4.2, ARX + 1, 4.9, 2.6, 30], L.k); }, [[.1, 'paper_tap', .7]]);
// 115 «Doktor Brandt beugte sich über ihre Schulter.» Brandt se inclina sobre el hombro de Mira
shot(143.61, 'S', null, L => { arch(); put(mira, ARX, 0, -5.6, 0); actuar(mira, 0, [[0, { lean: .25, aRx: 1.2, aLx: .9, headX: .4 }]], { T: L.T }); cara(mira, L.T, { expr: 'worried' }); put(brandt, ARX - 2.4, 0, -8.6, .35); actuar(brandt, 0, [[0, { lean: lerp(0, .4, clamp(L.lt / .6)), headX: .3, aLx: .9, aLz: -.4, aLe: .7 }]], { T: L.T }); cara(brandt, L.T, { expr: 'determined' });
  cm([ARX - .4, 7.6, 6, ARX - 1, 5.6, -6, 44], [ARX - .6, 7.4, 4.6, ARX - 1, 5.6, -6, 42], L.k); }, [[.1, 'cloth', .5]]);
// 116 «„Ein alter Ansaugschacht hinter dem Felsenkamm.» la Station Kaltstrom en la oscuridad, detrás del Felsenkamm
shot(145.71, 'W', null, L => { cyn({ c: cyp(95, 0, -290) }); cm([CYX + 60, 50, -160, CYX + 110, 16, -290, 50], [CYX + 70, 48, -170, CYX + 110, 16, -290, 48], L.k); badge('tag', 'STATION KALTSTROM', W / 2, H * .14, clamp((L.lt - .3) / .3)); }, [[.1, 'deep_rumble', .7]]);
// 117 «Er holte Wasser aus einer tiefen, kalten Strömung.» corriente azul y fría (burbujas y peces) pasando junto a la estación
shot(147.68, 'S', null, L => { cyn({ clear: 1, c: cyp(130, 0, -290) }); fishBy(L, cyp(135, 14, -290), 120, { r: 12, speed: 1.2 }); bubbles(cyp(135, 2, -290), L.T, 60, { r: 14, h: 26, v: .4 });
  cm([CYX + 140, 16, -250, CYX + 125, 14, -300, 48], [CYX + 142, 16, -256, CYX + 125, 14, -300, 46], L.k); badge('cyan', 'KALT ❄', W / 2, H * .14, clamp((L.lt - .4) / .3)); }, [[.1, 'current_flow', .9]]);
// 118 «Vor vierzig Jahren» recuerdo en sepia: la estación nueva y limpia; 40 JAHRE
shot(149.91, 'R', null, L => { cyn({ clear: 1, c: cyp(95, 0, -290) }); CY.PILE.visible = false; grade.uniforms.sepia.value = .85; cm([CYX + 30, 20, -250, CYX + 80, 12, -290, 48], [CYX + 34, 20, -256, CYX + 80, 12, -290, 46], L.k); badge('gold', 'VOR 40 JAHREN', W / 2, H * .14, clamp((L.lt - .05) / .25)); }, [[.05, 'flashback', .9]]);
// 119 «hat ein Felssturz das Haupttor blockiert.» recuerdo: rocas caen de la pared y tapan la compuerta
shot(150.77, 'C', 'punch', L => { cyn({ clear: 1, c: cyp(95, 0, -290) }); CY.PILE.visible = false; grade.uniforms.sepia.value = .85; FROCKS.forEach((r, i) => { const t0 = i * .08, k = clamp((L.lt - t0) / .6); show(r, CYX + 55 + (i % 4) * 3, lerp(50, 3 + (i % 3) * 3, easeIn(k)), -296 + (i % 3) * 5, 0, 3 + (i % 3)); r.rotation.set(L.T * 2 + i, i, 0); });
  dust(cyp(60, 2, -290), L.t0 + .5, L.T, 14, 2); SHAKE = clamp((L.lt - .5) * 2) * clamp(1 - (L.lt - .6)); cm([CYX + 20, 18, -255, CYX + 66, 14, -290, 50], [CYX + 22, 18, -258, CYX + 66, 12, -290, 48], L.k); }, [[.5, 'rockslide', 1]]);
// 120 «Wir haben die Leitung versiegelt,» recuerdo: un buzo suelda la tapa de la tubería, chispas
shot(152.46, 'S', null, L => { cyn({ clear: 1, c: cyp(95, 9, 40) }); grade.uniforms.sepia.value = .85; const c = put(CREW[0], CYX + 86, 2, 46, PI / 2 + .3); actuar(c, 0, [[0, { aRx: 1.5 + Math.sin(L.T * 20) * .05, aRe: .4, aLx: 1.3, aLe: .5 }]], { T: L.T }); cara(c, L.T, { expr: 'determined' });
  const on = Math.sin(L.T * 30) > 0; show(SPARK, CYX + 88.5, 6.6, 46.4, 0, on ? 1 : .5); SPL.intensity = on ? 300 : 120; SPL.position.set(CYX + 88.4, 6.8, 47); cm([CYX + 80, 8, 60, CYX + 88, 6, 45, 42], [CYX + 81, 8, 58, CYX + 88, 6, 45, 40], L.k); }, [[.05, 'welding', 1]]);
// 121 «und seitdem steht sie voll mit altem Wasser.“» dentro de la tubería: agua quieta, turbia, verdosa
shot(153.69, 'B', null, L => { cyn({ c: cyp(95, 9, -100) }); grade.uniforms.sepia.value = 0; TINT = 'rgba(60,80,30,.35)'; MUD2.set(cyp(95, 9, -90), 10, .6, L.T * .3, { sy: 1, roll: .1 }); cm([CYX + 95, 10, -60, CYX + 95, 9, -140, 60], [CYX + 95, 10, -70, CYX + 95, 9, -140, 58], L.k); }, [[.1, 'drip_echo', .8]]);
// 122 «Ich fuhr die alte Leitung mit dem Finger nach.» el dedo de Jonas sigue la línea discontinua del mapa
shot(155.25, 'F', null, L => { arch(); AR.MAP.draw('pipe' + Math.round(L.k * 10), (c, w, h) => { karte(c, w, h, {}); c.strokeStyle = '#c8202a'; c.lineWidth = 9; c.beginPath(); const P = [[560, 360], [540, 520], [420, 690], [240, 780]]; const s = w / 1000; c.moveTo(P[0][0] * s, P[0][1] * s); const n = L.k * 3; for (let i = 1; i <= 3; i++) { const t = clamp(n - (i - 1)); if (t <= 0) break; c.lineTo(lerp(P[i - 1][0], P[i][0], t) * s, lerp(P[i - 1][1], P[i][1], t) * s); } c.stroke(); });
  put(jonas, ARX - 1, 0, -2.4, 0); const s = AR.MAP; actuar(jonas, 0, [[0, { lean: .35, aRx: 1.25, aRe: .1, aRz: lerp(-.2, .3, L.k), headX: .5 }]], { T: L.T }); cara(jonas, L.T, { expr: 'determined' });
  cm([ARX - 1.2, 11, 6, ARX - 1.2, 4.9, 3.6, 38], [ARX - 1.2, 10.4, 5.4, ARX - 1.2, 4.9, 3.6, 34], L.k); }, [[.05, 'paper_slide', .8]]);
// 123 «Sie lief unter dem Riff hindurch, bis zu unserer Kläranlage.» travelling a lo largo de la tubería oxidada bajo el arrecife, hacia las luces de la ciudad
shot(157.06, 'W', null, L => { cyn({ clear: 1, c: cyp(95, 0, 0) }); cm([CYX + 112, 20, lerp(-80, 10, L.k), CYX + 95, 9, lerp(-20, 80, L.k), 50], [CYX + 112, 20, lerp(-60, 30, L.k), CYX + 95, 9, lerp(0, 100, L.k), 50], L.k); fishBy(L, cyp(100, 18, lerp(-40, 40, L.k)), 60, { r: 10 }); }, [[.1, 'current_flow', .7]]);
// 124 «„Sie ist noch verbunden“, sagte ich.» Jonas levanta la vista del mapa, emocionado
shot(159.54, 'C', null, L => { arch(); put(jonas, ARX - 1, 0, -5.4, 0); actuar(jonas, L.lt, [[0, { lean: .3, aRx: 1.2, headX: .4 }], [.35, { lean: -.05, aRx: 1.6, aRz: -.2, aRe: .8, headX: -.1 }]], { T: L.T }); say(jonas, L, 159.54, 161.1, 'happy'); onFace(jonas, 6, 0, -.6, 40, L.k, 5.2); }, [[.2, 'gasp', .6]]);
// 125 «„Wenn das Tor aufgeht, kommt das Wasser direkt zu uns.“» el mapa: la tubería se ilumina de la estación a la ciudad, flechas
shot(161.25, 'Z', null, L => { arch(); AR.MAP.draw('pipeOn', (c, w, h) => karte(c, w, h, { pipe: 1 })); cm([ARX, 13.4, 7, ARX, 4.9, 2.6, 46], [ARX, 12.4, 6.2, ARX, 4.9, 2.6, 42], L.k); badge('green', 'TOR AUF → WASSER', W / 2, H * .14, clamp((L.lt - .3) / .3)); }, [[.1, 'magic_hit', .7]]);
// 126 «Doktor Brandt lächelte nicht.» Brandt, seria, con los brazos cruzados
shot(163.50, 'S', null, L => { arch(); put(brandt, ARX + 3, 0, -6.4, -.3); actuar(brandt, 0, [[0, GEST.cross]], { T: L.T }); cara(brandt, L.T, { expr: 'determined' }); onFace(brandt, 5.4, 0, .4, 40, L.k, 4.8); }, [[.1, 'hmm', .5]]);
// 127 «Aber sie nickte.» asiente una vez
shot(165.13, 'C', null, L => { arch(); put(brandt, ARX + 3, 0, -6.4, -.3); actuar(brandt, 0, [[0, { ...GEST.cross, headX: Math.max(0, Math.sin(L.lt * 8)) * .35 }]], { T: L.T }); cara(brandt, L.T, { expr: 'smile' }); onFace(brandt, 5, 0, -.4, 40, L.k, 4.6); }, [[.1, 'nod', .5]]);
// 128 «„Schickt den Tauchroboter.“» Brandt habla por la radio
shot(165.73, 'F', null, L => { arch(); put(brandt, ARX + 3, 0, -6.4, -.3); actuar(brandt, 0, [[0, { aRx: 2.3, aRz: -.5, aRe: 2.4, headY: .2 }]], { T: L.T }); attach(FUNK, brandt.aR.hand, [0, -.5, .3], [0, 0, 0], 1); say(brandt, L, 165.73, 166.9, 'determined'); onBody(brandt, 11, -.2, .1, 42, L.k, 9.6, null, 3.8); }, [[.05, 'radio_click', .9]]);
// 129 «Zum ersten Mal hatte ich Hoffnung.» Jonas sonríe; Mira le da un golpe de puño
shot(167.03, 'S', null, L => { arch(); put(jonas, ARX - 1.6, 0, -2, .3); actuar(jonas, L.lt, [[0, { aRx: .4 }], [.3, { aRx: 1.5, aRe: 1.6, aRz: .3 }]], { T: L.T }); cara(jonas, L.T, { expr: 'smile' }); put(mira, ARX + 1.8, 0, -2.6, -.5); actuar(mira, L.lt, [[.3, { aLx: 1.5, aLe: 1.6, aLz: -.3 }]], { T: L.T }); cara(mira, L.T, { expr: 'happy' });
  cm([ARX, 6.2, 8, ARX, 4.8, -2.2, 42], [ARX, 6, 6.6, ARX, 4.8, -2.2, 40], L.k); }, [[.4, 'fist_bump', .8], [.5, 'hope_chime', .7]]);
