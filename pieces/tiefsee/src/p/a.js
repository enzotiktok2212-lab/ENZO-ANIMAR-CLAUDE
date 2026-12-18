// ===== A: gancho y mundo (0 – 45 s) =====
// gente que pasea por el túnel de cristal (a lo largo de x), con mochilas; n personas desde el índice from
function tunWalk(L, n = 6, from = 0, o = {}) { for (let i = 0; i < n; i++) { const c = (o.list ?? BG)[(from + i) % (o.list ?? BG).length], dir = (i % 2 ? 1 : -1) * (o.dir ?? 1), z = 66.5 + ((i * 3) % 7) * 1.25, x0 = (o.x ?? 0) + (i - n / 2) * (o.gap ?? 7) - dir * 3;
  put(c, x0 + dir * 2.2 * L.lt, TY + Math.abs(Math.sin(L.T * 9 + i)) * .12, z, dir > 0 ? PI / 2 : -PI / 2); actuar(c, 0, [[0, walkP(L.T, i)]], { T: L.T }); cara(c, L.T + i, { expr: o.expr ?? (i % 3 ? 'happy' : 'neutral'), mouth: o.expr ? undefined : (i % 3 === 1 ? 'talk' : undefined) }); } }
const fishBy = (L, c, n = 140, o = {}) => FISH.set(c, L.T, { n, r: o.r ?? 18, speed: o.speed ?? .45, seed: o.seed ?? 3, ...o });
// 1 «In dieser Stadt» golpe de zoom sobre Korallenheim: el Schulbus cruza delante, peces, la raya por encima, taxis
shot(0, 'Z', null, L => { stadt({ c: V(0, 0, 40), s: 120 }); show(BUS, lerp(-60, -20, L.k), 16, 92, PI / 2); BUS.spin(L.T); show(ROCHEN, lerp(-30, 10, L.k), 34, 60, PI / 2 + .3); ROCHEN.swim(L.T);
  show(TAXIS[0], lerp(40, 20, L.k), 22, 20, -PI / 2); show(TAXIS[1], lerp(-50, -34, L.k), 30, -10, PI / 2); fishBy(L, V(10, 22, 80), 160, { r: 22 }); tunWalk(L, 8, 0, { gap: 9 });
  cm([16, 30, 168, 0, 20, -30, 50], [12, 26, 150, 0, 22, -40, 48], L.k, easeOut); }, [[.05, 'water_whoosh', .9], [.3, 'sub_hum', .6]]);
// 2 «müssen wir unter Wasser leben.» dentro del túnel: Jonas camina hacia cámara con su mochila, peces pasan al otro lado del cristal
shot(.98, 'W', null, L => { tun(); put(jonas, -4 + L.lt * 2.4, TY + Math.abs(Math.sin(L.T * 9)) * .12, 70, PI / 2 - .5); actuar(jonas, 0, [[0, walkP(L.T, 0)], [.5, { ...walkP(L.T, 0), aRx: 2.6, aRz: .5, aRe: .4 }]], { T: L.T }); cara(jonas, L.T, { expr: 'happy' }); attach(RUCK[1], jonas.spine, [0, 1.1, -.9]);
  tunWalk(L, 5, 3, { x: -14, gap: 6 }); fishBy(L, V(-2, 10, 58), 120, { r: 12, speed: .7 }); show(SCHILD[0], lerp(12, -6, L.k), 11, 56, -PI / 2); SCHILD[0].swim(L.T);
  orb(L.k, V(-3 + L.lt * 2.4, 4.6, 70), null, [15, 1.2, .1, 44], [12.5, 1.1, .08, 42]); }, [[.1, 'footsteps', .7], [.4, 'bubbles', .6]]);
// 3 «Das da ist ein Rochen,» Jonas, de rodillas en el banco de la ventana, señala: la raya pasa por fuera
shot(1.95, 'F', null, L => { kueche(); kneel(jonas, HX + .6, BY, BZ + .4, PI + .15, L, { ...GEST.point, aRx: 1.9, aRz: -.2 }); cara(jonas, L.T, { expr: 'happy', mouth: 'talk' });
  show(ROCHEN, lerp(-14, 10, L.k), 9, HZ - 26, PI / 2 + .15); ROCHEN.swim(L.T); fishBy(L, V(0, 9, HZ - 40), 40, { r: 10 });
  cm([HX + 2.4, 8.2, HZ - 1.5, HX - .2, 7.6, HZ - 26, 44], [HX + 2, 8, HZ - 3, HX - .2, 7.6, HZ - 26, 42], L.k); }, [[.15, 'water_whoosh', .7], [.5, 'manta_swoosh', .8]]);
// 4 «so groß wie ein Auto.» desde abajo: la raya planea justo encima de un taxi, igual de larga
shot(3.02, 'S', null, L => { stadt({ c: V(0, 0, 110) }); const x = 0; const z = lerp(110, 100, L.k); show(ROCHEN, 0, 17, z, PI); ROCHEN.swim(L.T); show(TAXIS[2], .5, 7, z, PI);
  orb(L.k, V(0, 12, z), null, [32, 1.45, -.18, 46], [29, 1.35, -.22, 44]); }, [[.3, 'car_horn_soft', .6], [.1, 'bubbles', .5]]);
// 5 «Das ist unser Küchenfenster.» desde fuera: acercamiento a la ventana redonda iluminada; Jonas saluda dentro
shot(4.15, 'C', null, L => { kueche(); kneel(jonas, HX + .2, BY, BZ + .6, PI, L); actuar(jonas, L.lt, [[0, { lLx: -.05, lRx: -.05, lLk: 1.6, lRk: 1.6 }], [.05, { ...GEST.wave, lLx: -.05, lRx: -.05, lLk: 1.6, lRk: 1.6 }]], { T: L.T, weight: false }); cara(jonas, L.T, { expr: 'happy', mouth: 'open_smile' });
  fishBy(L, V(0, 12, HZ - 26), 30, { r: 9 }); cm([HX + 1.5, 8.4, HZ - 50, HX, 7.8, HZ - 10, 40], [HX + .8, 8.2, HZ - 36, HX, 7.8, HZ - 10, 38], L.k); }, [[.2, 'glass_tap', .8], [.5, 'window_knock', .5]]);
// 6 «Und das, was dahinter leuchtet,» por encima del hombro de Jonas: unas luces se acercan en el agua
shot(5.29, 'Z', null, L => { kueche(); kneel(jonas, HX + .5, BY, BZ + .4, PI - .1, L, { lean: .15, headX: -.1, aLx: .5, aLe: 1.2 }); cara(jonas, L.T, { expr: 'smile' });
  show(BUS, lerp(-16, -2, L.k), 9, HZ - 70, PI / 2 + .7); BUS.spin(L.T); cm([HX + 1.6, 7.8, HZ - 3.5, HX - .5, 8.2, HZ - 60, 40], [HX + 1.4, 7.9, HZ - 4.6, HX - .5, 8.4, HZ - 60, 34], L.k); }, [[.1, 'sonar_ping', .5], [.5, 'sub_hum', .7]]);
// 7 «ist mein Schulbus.» el Schulbus amarillo pasa de lado con niños saludando en las ventanillas
shot(6.39, 'F', null, L => { stadt({ c: V(0, 0, 100) }); show(BUS, lerp(-14, 10, L.k), 10, 104, PI / 2); BUS.spin(L.T); fishBy(L, V(0, 14, 94), 40, { r: 10 });
  orb(L.k, V(lerp(-6, 4, L.k), 9.5, 104), null, [34, .02, .06, 40], [30, -.06, .05, 38]); }, [[.05, 'bus_horn', .8], [.3, 'kids_cheer', .5]]);
// 8 «Ein U-Boot.» el bus se aleja hacia la cúpula con la hélice girando y burbujas
shot(7.37, 'W', null, L => { stadt({ c: V(0, 0, 60) }); show(BUS, 4, 12 + L.lt * 1.5, lerp(96, 80, L.k), PI - .25); BUS.spin(L.T); bubbles(V(6, 12, lerp(108, 92, L.k)), L.T, 50, { r: 3, h: 10, v: .8 });
  cm([12, 15, 130, 2, 11, 70, 46], [10, 15, 124, 2, 11, 60, 44], L.k); }, [[.1, 'propeller', .9], [.4, 'bubbles', .7]]);
// 9 «Wir leben hier unten,» grúa: de la ciudad hacia arriba, hacia la luz de la superficie
shot(8.17, 'R', null, L => { stadt({ c: V(0, 0, -40), s: 140 }); show(ROCHEN, 30, 60 + L.lt * 4, 0, -PI / 2); ROCHEN.swim(L.T); fishBy(L, V(0, 50, 30), 120, { r: 30 });
  cm([0, 30, 120, 0, 30, -60, 50], [0, 34, 110, 0, 110, -40, 54], L.k); }, [[.1, 'whale_far', .5]]);
// 10 «weil da oben das Land giftig ist» la costa gris: ruinas, charcos verdes de veneno, ceniza que cae
shot(8.97, 'C', null, L => { surf(L.T, { c: sfp(0, 0, -340) }); cm([SFX - 30, 16, -250, SFX + 10, 20, -420, 48], [SFX - 24, 14, -262, SFX + 10, 22, -420, 46], L.k);
  badge('red', 'GIFTIG', W / 2, H * .14, clamp((L.lt - .5) / .3)); }, [[.1, 'wind_howl', .8], [.6, 'geiger', .6]]);
// 11 «und der Himmel ihnen gehört:» cielo tormentoso: siluetas de monstruos que dan vueltas
shot(10.19, 'Z', null, L => { surf(L.T); MON.forEach((m, i) => { const a = L.T * .3 + i * 2.1; show(m, SFX + Math.cos(a) * 80, 110 + i * 14, -220 + Math.sin(a) * 60, -a); m.flap(L.T + i); });
  cm([SFX, 6, 40, SFX, 110, -220, 56], [SFX, 6, 34, SFX, 118, -220, 52], L.k); }, [[.1, 'thunder', .8], [.5, 'monster_screech_far', .7]]);
// 12 «fliegenden Monstern» primer plano: un monstruo pasa rugiendo junto a la cámara
shot(11.13, 'F', 'punch', L => { surf(L.T); const m = show(MON[0], SFX + lerp(30, -10, L.k), 30, -60, -PI / 2 - .3, 1.3); m.flap(L.T * 1.2); m.bite(.5 + Math.sin(L.T * 8) * .4);
  cm([SFX + 6, 26, -20, SFX + 8, 32, -60, 46], [SFX + 2, 27, -24, SFX, 32, -60, 44], L.k); }, [[0, 'monster_roar', 1], [.3, 'wings_flap', .8]]);
// 13 «mit Flügeln, so lang wie ein Fußballfeld.» el monstruo planea sobre el viejo campo de fútbol: las alas de una portería a otra
shot(12.19, 'S', null, L => { surf(L.T, { c: sfp(-110, 0, -360) }); const m = show(MON[1], SFX - 110 + lerp(-6, 6, L.k), 60, -362, PI / 2, 1.95); m.flap(L.T * .5, .2);
  cm([SFX - 110, 230, -330, SFX - 110, 2, -362, 50], [SFX - 110, 220, -336, SFX - 110, 2, -362, 48], L.k); badge('gold', '⚽ = 🦇', W / 2, H * .14, clamp((L.lt - .6) / .3)); }, [[.1, 'wings_flap', .9], [.8, 'wind_howl', .5]]);
// 14 «Sie zerreißen alles, was schwimmt.» el monstruo cae en picado sobre una boya flotante y la destroza
shot(14.10, 'C', null, L => { surf(L.T, { c: sfp(0, 0, -20) }); const k = clamp(L.lt / .9); const m = show(MON[2], SFX + lerp(20, 2, k), lerp(46, 10, easeIn(k)), -20, -PI / 2 + .4, 1.2); m.flap(L.T * 1.4); m.bite(k > .7 ? 1 : .2); m.grab(k);
  if (k < .85) show(BOOT, SFX, .3 + Math.sin(L.T * 2) * .3, -20, .4); else { for (const [i, h] of BOOT2.entries()) show(h, SFX + (i ? 1 : -1) * (L.lt - .8) * 10, 2 + (L.lt - .8) * 6, -20, i * PI); dust(V(SFX, 1, -20), L.t0 + .85, L.T, 10, 1.2); }
  cm([SFX + 4, 8, 14, SFX + 2, 12, -20, 48], [SFX + 3, 8, 10, SFX + 1, 10, -20, 46], L.k); }, [[.7, 'crash_wood', 1], [.75, 'monster_roar', .8], [.85, 'splash', .9]]);
// 15 «Aber sie tauchen nie.» desde debajo del agua, mirando arriba: la sombra del monstruo roza la superficie y no entra
shot(15.89, 'Z', null, L => { stadt({ c: V(0, 0, 0) }); const m = show(MON[0], lerp(-20, 20, L.k), 250, 40, PI / 2, 1.6); m.flap(L.T); fishBy(L, V(0, 200, 40), 80, { r: 30 });
  cm([0, 150, 60, 0, 260, 40, 56], [0, 160, 60, 0, 260, 40, 54], L.k); }, [[.1, 'muffled_screech', .8], [.4, 'underwater_ambience', .6]]);
// 16 «Deshalb beschützt uns das Meer.» la cámara baja de nuevo a la ciudad: cúpulas tranquilas, peces, la raya
shot(16.75, 'R', null, L => { stadt({ c: V(0, 0, -20), s: 140 }); show(ROCHEN, -24 + L.lt * 6, 46, 20, PI / 2); ROCHEN.swim(L.T); fishBy(L, V(10, 30, 40), 160, { r: 30 }); tunWalk(L, 8, 2, { gap: 10 });
  cm([30, 80, 140, 0, 20, -50, 52], [26, 40, 130, 0, 20, -50, 50], L.k); }, [[.1, 'calm_pad', .7]]);
// 17 «Dachte ich zumindest.» Jonas con su taza delante de la ventana; la sonrisa se le apaga y mira hacia atrás
shot(17.91, 'C', null, L => { kueche(); put(jonas, HX, 0, HZ - 3.6, .15); actuar(jonas, 0, [[0, { aRx: 1.4, aRe: 1.7, aLx: .2, headY: lerp(0, .9, easeInOut(clamp((L.lt - .4) / .5))) }]], { T: L.T }); attach(KAKAO, jonas.aR.hand, [0, -.7, .4], [0, 0, 0], .9);
  cara(jonas, L.T, { expr: L.k < .4 ? 'smile' : 'worried' }); cm([HX + .6, 5.2, HZ + 5.6, HX, 4.5, HZ - 3.6, 40], [HX + .5, 5.0, HZ + 4.2, HX, 4.5, HZ - 3.6, 38], L.k); }, [[.1, 'sip', .7], [.6, 'hmm', .5]]);
// 18 «Bis ich heute Morgen» desde fuera: Jonas mira por la ventana con los prismáticos, la cara cambia a susto
shot(18.90, 'W', null, L => { kueche(); kneel(jonas, HX, BY, BZ + .5, PI, L, { aLx: 2.2, aRx: 2.2, aLe: 1.7, aRe: 1.7, aLz: -.35, aRz: -.35, headX: -.05 }); cara(jonas, L.T, { expr: L.lt > .5 ? 'shock' : 'neutral' });
  POST.push(() => { const a = handW(jonas, 'L').lerp(handW(jonas, 'R'), .5); show(FERN, a.x, a.y + .15, a.z - .6, PI); });
  cm([HX + .3, 7.4, HZ - 26, HX, 7.2, HZ - 9, 34], [HX + .2, 7.3, HZ - 20, HX, 7.2, HZ - 9, 30], L.k); }, [[.15, 'binoculars', .8], [.6, 'tension_hit', .6]]);
// 19 «einen schwarzen Wasserfall auf dem Meeresgrund gesehen habe.» zoom lento: la cascada negra cae por la pared del cañón
shot(20.24, 'B', 'slow', L => { cyn({ clear: 1, c: cyp(0, 0, -150) }); MUD.set(cyp(0, 4, -150), 30, .6, L.T, { sy: .4 }); SPOT.intensity = 3000; SPOT.position.set(CYX, 120, -100); SPOT.target.position.set(CYX, 50, -166); SPOT.angle = .45; cm([CYX + 6, 22, 30, CYX, 40, -166, 58], [CYX + 3, 26, -30, CYX, 42, -166, 52], L.k, easeIn); }, [[.2, 'deep_rumble', .9]]);
// ---- presentación ----
// 20 «Ich heiße Jonas,» Jonas sale por la escotilla de casa al túnel y saluda a cámara; nombre
shot(21.96, 'F', null, L => { tun(); const k = clamp(L.lt / .5); put(jonas, 10 - easeOut(k) * 3, TY, 70, -PI / 2 + .9); actuar(jonas, L.lt, [[0, walkP(L.T, 0)], [.5, 'wave']], { T: L.T }); cara(jonas, L.T, { expr: 'happy', mouth: 'open_smile' }); attach(RUCK[1], jonas.spine, [0, 1.1, -.9]);
  tunWalk(L, 4, 6, { x: -16, gap: 8 }); fishBy(L, V(6, 11, 80), 70, { r: 12 }); badge('tag', 'JONAS', W / 2, H * .14, clamp((L.lt - .2) / .3)); onBody(jonas, 15, .1, .1, 42, L.k, 13); }, [[.1, 'hatch_hiss', .8], [.45, 'pop', .6]]);
// 21 «bin fünfzehn,» Jonas salta el último escalón con la mochila; 15
shot(22.87, 'I', null, L => { tun(); const k = clamp(L.lt / .45), j = Math.sin(k * PI); put(jonas, 2, TY + j * 1.4, 70, .35); actuar(jonas, 0, [[0, k < 1 ? GEST.cheer : { aRx: .4, aLx: .3 }]], { T: L.T }); cara(jonas, L.T, { expr: 'joy' }); attach(RUCK[1], jonas.spine, [0, 1.1, -.9]);
  badge('gold', '15', W / 2, H * .14, clamp((L.lt - .1) / .25)); onBody(jonas, 13, .05, .12, 42, L.k, 11.5); }, [[.05, 'jump', .8], [.4, 'land', .8]]);
// 22 «und meine Stadt heißt Korallenheim.» grúa hasta la torre KORALLENHEIM iluminada, taxis cruzando
shot(23.39, 'Z', null, L => { stadt({ c: V(46, 0, -112), s: 120 }); show(TAXIS[0], lerp(10, 40, L.k), 50, -80, PI / 2); show(TAXIS[1], lerp(80, 60, L.k), 64, -90, -PI / 2); fishBy(L, V(40, 60, -90), 90, { r: 20 });
  cm([30, 40, -20, 46, 60, -112, 50], [34, 64, -40, 46, 76, -112, 46], L.k); }, [[.2, 'shimmer', .7], [.6, 'sub_hum', .5]]);
// 23 «Hier unten bringen uns U-Boot-Taxis» tres taxis pasan en fila junto a la cámara
shot(24.80, 'W', null, L => { stadt({ c: V(0, 0, 100) }); TAXIS.forEach((t, i) => { show(t, lerp(-30, 30, L.k) - i * 10, 10 + i * 1.5, 100 + i * 4, PI / 2); }); fishBy(L, V(0, 12, 92), 40, { r: 8 });
  orb(L.k, V(lerp(-10, 10, L.k), 10, 104), null, [26, .3, .06, 44], [24, .1, .05, 42]); }, [[.1, 'sub_zip', .9], [.5, 'sub_zip', .7]]);
// 24 «zur Schule,» los taxis entran en la cúpula; la torre SCHULE al fondo, niños con mochilas en la puerta
shot(25.74, 'S', null, L => { stadt({ c: V(-24, 0, -40) }); TAXIS.forEach((t, i) => show(t, -24 + (i - 1) * 6, 26 + i * 2, lerp(10, -14, L.k) + i * 6, PI)); fishBy(L, V(-24, 30, 0), 50, { r: 10 });
  cm([-24, 30, 34, -24, 30, -72, 46], [-24, 31, 26, -24, 31, -72, 44], L.k); }, [[.1, 'sub_zip', .8], [.4, 'school_bell', .7]]);
// 25 «der Bäcker liefert Brötchen» la drone del panadero pasa con la bolsa de panecillos
shot(27.03, 'C', null, L => { stadt({ c: V(0, 0, 120) }); show(DROHNE, lerp(-8, 6, L.k), 14 + Math.sin(L.T * 3) * .4, 122, 0); DROHNE.spin(L.T); fishBy(L, V(0, 14, 110), 30, { r: 8 });
  orb(L.k, V(lerp(-6, 5, L.k), 13, 122), null, [13, .4, .1, 42], [11, .2, .08, 40]); }, [[.05, 'drone_buzz', .9]]);
// 26 «mit einer Unterwasser-Drohne,» la drone llega a la ventana; Jonas choca la mano contra el cristal
shot(28.05, 'R', null, L => { kueche(); const k = clamp(L.lt / .6); kneel(jonas, HX - .4, BY, BZ + .4, PI, L, { aRx: lerp(.6, 2.0, k), aRe: .3, aRz: .2 }); cara(jonas, L.T, { expr: 'joy' });
  show(DROHNE, HX + 1.2, 8.4 + Math.sin(L.T * 3) * .3, lerp(HZ - 22, HZ - 14.6, easeOut(k)), PI); DROHNE.spin(L.T);
  cm([HX + 5, 9, HZ - 30, HX + .4, 8, HZ - 11, 40], [HX + 4, 8.8, HZ - 27, HX + .4, 8, HZ - 11, 38], L.k); }, [[.2, 'drone_buzz', .7], [.6, 'glass_tap', .8]]);
// 27 «und mein Papa arbeitet in der Algenfarm» papá, en el pasillo entre los tanques, limpia el cristal con la esponja
shot(29.31, 'F', null, L => { stadt({ c: V(-120, 0, 24), s: 40 }); put(papa, -124.5, 0, 24.5, PI / 2 - .5); actuar(papa, 0, [[0, { aLx: 1.9 + Math.sin(L.T * 6) * .2, aLz: -.4 + Math.cos(L.T * 6) * .25, aLe: .5, aRx: .4, aRe: .6, headY: -.4 }]], { T: L.T }); cara(papa, L.T, { expr: 'happy', mouth: 'smile' });
  badge('tag', 'PAPA', W / 2, H * .14, clamp((L.lt - .3) / .3)); cm([-108, 6.6, 24.5, -124.5, 4.6, 24.5, 42], [-111, 6.4, 24.5, -124.5, 4.6, 24.5, 40], L.k); }, [[.1, 'squeak_wipe', .8], [.5, 'bubbles', .5]]);
// 28 «unter der großen Glaskuppel.» por fuera: la cúpula de la Algenfarm brilla verde y lila
shot(30.81, 'Z', null, L => { stadt({ c: V(-120, 0, 20), s: 80 }); fishBy(L, V(-110, 30, 50), 90, { r: 18 }); show(SCHILD[1], lerp(-150, -130, L.k), 40, 60, PI / 2); SCHILD[1].swim(L.T);
  cm([-60, 22, 90, -120, 18, 20, 50], [-70, 26, 86, -120, 18, 20, 48], L.k); }, [[.1, 'shimmer', .6]]);
// 29 «Da wächst unser ganzes Essen.» papá levanta un manojo de algas y lo echa en la cesta
shot(32.17, 'C', null, L => { stadt({ c: V(-120, 0, 24), s: 40 }); put(papa, -122, 0, 24.5, PI / 2); const c = clamp(L.lt / .7); actuar(papa, 0, [[0, { aRx: lerp(2.3, .9, easeInOut(c)), aRe: .5, aLx: .4, aLe: .8, lean: lerp(0, .2, c) }]], { T: L.T }); cara(papa, L.T, { expr: 'joy' });
  attach(ALGEN, papa.aR.hand, [0, -.6, .3], [0, 0, 0], 1.1); show(KORB, -119.6, 0, 26.2); cm([-112, 5.6, 24.5, -121, 4.6, 24.6, 40], [-113.5, 5.4, 24.5, -121, 4.6, 24.6, 38], L.k); }, [[.2, 'cut_plant', .8], [.6, 'basket', .6]]);
// 30 «Wir haben sogar einen Fußballplatz» niños juegan al fútbol en la cúpula: un chut, el balón vuela
shot(33.64, 'W', null, L => { stadt({ c: V(120, 0, 10), s: 50 }); for (let i = 0; i < 6; i++) { const c = KIDS[i + 2]; const x = 120 - 14 + i * 5.6, z = 10 + (i % 2 ? 5 : -5); put(c, x + Math.sin(L.T * 2 + i) * 1.5, Math.abs(Math.sin(L.T * 13 + i)) * .3, z, faceTo(V(x, 0, z), V(120, 0, 10))); actuar(c, 0, [[0, runP(L.T, i)]], { T: L.T }); cara(c, L.T + i, { expr: 'joy' }); }
  const k = clamp((L.lt - .2) / .8); show(BALL, 120 + lerp(-6, 12, k), .7 + Math.sin(k * PI) * 7, 10); BALL.rotation.x = L.T * 8;
  orb(L.k, V(122, 4, 10), null, [30, .2, .25, 46], [26, .35, .2, 44]); }, [[.2, 'kick', 1], [.3, 'kids_cheer', .6]]);
// 31 «mit echtem Rasen» primer plano: el balón rueda por el césped de verdad junto a una bota
shot(34.82, 'S', null, L => { stadt({ c: V(120, 0, 10), s: 30 }); show(BALL, 120 + lerp(-3, 3, L.k), .7, 12); BALL.rotation.z = -L.T * 6; const c = put(KIDS[4], 120 + lerp(-6, 0, L.k), 0, 14, PI / 2); actuar(c, 0, [[0, runP(L.T, 1)]], { T: L.T }); cara(c, L.T, { expr: 'joy' });
  cm([120 + lerp(-2, 3, L.k), 1.6, 21, 120 + lerp(-2, 3, L.k), 1, 12, 40], [120 + lerp(-1, 4, L.k), 1.4, 20, 120 + lerp(-1, 4, L.k), 1, 12, 38], L.k); }, [[.1, 'grass_roll', .8]]);
// 32 «unter künstlicher Sonne.» grúa hacia el sol artificial que brilla en lo alto de la cúpula
shot(35.58, 'Z', null, L => { stadt({ c: V(120, 0, 10), s: 40 }); for (let i = 0; i < 3; i++) { const c = put(KIDS[8 + i], 116 + i * 4, 0, 14, PI); actuar(c, 0, [[0, { aRx: 2.6, aRz: .3, headX: -.5 }]], { T: L.T }); cara(c, L.T + i, { expr: 'happy' }); }
  cm([120, 4, 34, 120, 10, 10, 50], [120, 6, 30, 120, 28, 10, 50], L.k); }, [[.1, 'shimmer', .8]]);
// 33 «Das ist meine kleine Schwester Lotte.» Lotte en la mesa, levanta la vista de su cuaderno y sonríe (dibujos detrás)
shot(36.53, 'F', null, L => { kueche(); sit(lotte, HX + 8, 2.75, HZ + 6.2, PI, L, { aRx: lerp(1.3, .7, clamp(L.lt / .5)), aRe: 1.3, aLx: 1.0, aLe: 1.4, headX: lerp(.45, -.05, clamp(L.lt / .5)) }); cara(lotte, L.T, { expr: L.lt > .4 ? 'happy' : 'neutral', mouth: L.lt > .4 ? 'open_smile' : 'flat' });
  show(BUCH, HX + 8, 4.45, HZ + 4.4, PI); badge('tag', 'LOTTE', W / 2, H * .14, clamp((L.lt - .3) / .3)); cm([HX + 8.3, 6.6, HZ - 3.4, HX + 8, 5.2, HZ + 6, 40], [HX + 8.2, 6.4, HZ - 2, HX + 8, 5.2, HZ + 6, 38], L.k); }, [[.2, 'pencil', .7], [.5, 'giggle', .7]]);
// 34 «Sie ist acht» Lotte, de pie en su silla, levanta las dos manos; 8
shot(37.85, 'I', null, L => { kueche(); const j = Math.abs(Math.sin(L.T * 7)) * .3; put(lotte, HX + 8, 2.75 + j, HZ + 6.2, PI); actuar(lotte, L.lt, [[0, { aLx: 2.6, aRx: 2.6, aLz: .45, aRz: .45, aLe: .4, aRe: .4 }]], { T: L.T }); cara(lotte, L.T, { expr: 'joy' });
  badge('gold', '8', W / 2, H * .14, clamp((L.lt - .1) / .25)); cm([HX + 8.2, 6.6, HZ - 5, HX + 8, 6.2, HZ + 6, 44], [HX + 8.1, 6.6, HZ - 3.6, HX + 8, 6.2, HZ + 6, 42], L.k); }, [[.1, 'pop', .8], [.3, 'giggle', .6]]);
// 35 «und malt den ganzen Tag Leuchtquallen.» primer plano del cuaderno: el lápiz de Lotte dibuja una medusa
shot(38.35, 'C', null, L => { kueche(); sit(lotte, HX + 8, 2.75, HZ + 6.2, PI, L, { aRx: 1.15 + Math.sin(L.T * 9) * .1, aRe: 1.3, aRz: Math.cos(L.T * 9) * .12, aLx: 1.0, aLe: 1.4, headX: .5 }); cara(lotte, L.T, { expr: 'happy', mouth: 'smile' });
  show(BUCH, HX + 8, 4.45, HZ + 4.4, PI); cm([HX + 8, 9.4, HZ + 1.2, HX + 8, 4.4, HZ + 4.4, 36], [HX + 8, 8.8, HZ + 1.8, HX + 8, 4.4, HZ + 4.4, 32], L.k); }, [[.05, 'pencil', .9]]);
// 36 «Leuchtquallen.» travelling por la pared del fondo llena de dibujos de medusas
shot(39.23, 'W', null, L => { kueche(); const x = lerp(3, 9, L.k); cm([HX + x, 9.4, HZ + 2, HX + x + .5, 9.4, HZ + 10.8, 44], [HX + x, 9.4, HZ + 3, HX + x + .5, 9.4, HZ + 10.8, 42], L.k); }, [[.1, 'paper', .7]]);
// 37 «„Jonas, schau!» desde fuera: Lotte se sube al banco de la ventana y señala, emocionada
shot(40.10, 'F', null, L => { kueche(); const k = clamp(L.lt / .35); put(lotte, HX - .5, BY + Math.sin(k * PI) * .8, BZ + .8, PI); actuar(lotte, L.lt, [[0, GEST.cheer], [.35, { ...GEST.point, aRx: 1.8 }]], { T: L.T }); cara(lotte, L.T, { expr: 'joy', mouth: 'talk_wide' }); lotte.blob.visible = false;
  cm([HX + .3, 6.8, HZ - 24, HX - .3, 6.4, HZ - 8, 30], [HX + .2, 6.7, HZ - 20, HX - .3, 6.4, HZ - 8, 28], L.k); }, [[.1, 'jump', .6], [.4, 'gasp_kid', .6]]);
// 38 «Die Leuchtquallen sind wieder am Walfelsen!“» las medusas brillan junto al Walfelsen
shot(40.96, 'Z', null, L => { cyn({ clear: 1, c: cyp(210, 0, -290) }); CY.WL.visible = true; for (let i = 0; i < 9; i++) { const q = show(QUAL[i], CYX + 200 + (i % 3) * 5 - 4, 14 + (i * 7) % 12 + Math.sin(L.T + i) * .6, -282 + Math.floor(i / 3) * 5 - 8); q.pulse(L.T, i); }
  cm([CYX + 196, 20, -246, CYX + 210, 15, -290, 50], [CYX + 198, 19, -254, CYX + 210, 15, -290, 46], L.k); }, [[.1, 'magic_chime', .8], [.5, 'shimmer', .6]]);
// 39 «„Lotte!» Jonas, con la taza, se gira molesto hacia la ventana donde salta Lotte
shot(42.62, 'C', null, L => { kueche(); put(jonas, HX - 2.4, 0, HZ - 1, .35); actuar(jonas, L.lt, [[0, { aRx: 1.3, aRe: 1.6, headY: .5 }], [.2, { aRx: 1.3, aRe: 1.6, aLx: .9, aLz: .4, aLe: 1.0, headY: .7 }]], { T: L.T }); attach(KAKAO, jonas.aR.hand, [0, -.7, .4], [0, 0, 0], .9); cara(jonas, L.T, { expr: 'bored', mouth: 'talk' });
  put(lotte, HX, BY, BZ + .8, PI); actuar(lotte, 0, [[0, GEST.point]], { T: L.T }); cara(lotte, L.T, { expr: 'happy' }); lotte.blob.visible = false;
  cm([HX - 1.6, 5.4, HZ + 8.5, HX - 1.6, 5.2, HZ - 6, 46], [HX - 1.7, 5.3, HZ + 7.4, HX - 1.6, 5.2, HZ - 6, 44], L.k); }, [[.1, 'sigh', .7]]);
// 40 «Das sind Quallen!» Jonas abre los brazos: fuera hay medusas; Lotte pegada al cristal
shot(43.25, 'S', null, L => { kueche(); put(jonas, HX + 1.4, 0, HZ - 3, .25); actuar(jonas, L.lt, [[0, 'shrug']], { T: L.T }); cara(jonas, L.T, { expr: 'bored', mouth: 'talk_wide' }); put(lotte, HX - .6, BY, BZ + .8, PI); actuar(lotte, 0, [[0, { aLx: 2.0, aRx: 2.0, aLz: -.3, aRz: -.3, aLe: .6, aRe: .6 }]], { T: L.T }); cara(lotte, L.T, { expr: 'happy' }); lotte.blob.visible = false;
  for (let i = 0; i < 3; i++) { const q = show(QUAL[i], HX - 2.5 + i * 2.5, 8 + Math.sin(L.T + i), HZ - 18 - i * 2); q.pulse(L.T, i); } cm([HX + 1, 4.8, HZ + 9.5, HX, 6.2, HZ - 9, 50], [HX + .8, 4.8, HZ + 8.6, HX, 6.2, HZ - 9, 48], L.k); }, [[.1, 'whoosh_soft', .4]]);
// 41 «Quallen sind überall!“» fuera: medusas por todas partes alrededor de la casa
shot(44.01, 'R', null, L => { stadt({ c: V(0, 0, 130) }); for (let i = 0; i < 12; i++) { const q = show(QUAL[i], -16 + (i % 4) * 10 + Math.sin(L.T + i) * .5, 6 + Math.floor(i / 4) * 5 + Math.sin(L.T * .8 + i), 118 - (i % 3) * 4); q.pulse(L.T, i); }
  cm([0, 10, 92, 0, 8, 130, 52], [0, 11, 98, 0, 8, 130, 50], L.k); }, [[.1, 'shimmer', .7], [.5, 'giggle', .4]]);
