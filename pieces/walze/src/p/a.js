// ===== A: gancho y cómo vive el pueblo (0 – 46,8 s) =====
// 1 «In dieser Stadt darfst du nie stehen bleiben.» golpe de zoom: la ciudad entera trotando por el valle (casas sobre ruedas tiradas por caballos, gente),
//   la Walze de piedra detrás tapando medio cielo, polvo; el cartel STEHEN VERBOTEN a un lado del camino
shot(0, 'Z', null, L => { const zW = valle(L, { m: 'grau', zW: -40, n: 34, spread: 120, steine: 14, mo: { fog: .0007 } }); zugHaus(L, 0, -9, 40); zugHaus(L, 1, 10, 70); pueblo(L, 0, 120, 34, 30, 120, { seed: 3 });
  show(SCHILD_STEH, 19, 0, 150 + 7 * L.lt, -.4); cm([4, 10, 250, 0, 90, 0, 56], [3, 9, 236, 0, 96, 0, 54], L.k, easeOut); sh(V(0, 0, 140), 120); }, [[.02, 'deep_rumble', .9], [.1, 'crowd_run', .6], [.3, 'horse_trot', .5]]);
// 2 «bleiben.» corredores en primer plano pasando a cámara (Lotta y los niños), polvo detrás
shot(1.2, 'W', null, L => { valle(L, { m: 'grau', zW: 0, n: 20 }); jog(lotta, L, -1.5, 90, 0, 7, 0, 'worried'); jog(KIDS[0], L, 3, 86, -.05, 7, 2, 'neutral'); jog(KIDS[1], L, -5, 84, .05, 7, 4, 'worried'); pueblo(L, 0, 70, 18, 24, 30, { seed: 9, from: 2 });
  cm([3, 4, 112, 0, 4.5, 90, 40], [2, 4, 117, 0, 4.5, 96, 38], L.k); sh(V(0, 0, 90), 40); }, [[.05, 'footsteps_run', .8]]);
// 3 «Nie.» golpe al cartel: STEHEN VERBOTEN, la gente pasa trotando delante
shot(1.93, 'C', 'punch', L => { valle(L, { m: 'grau', zW: -10, n: 16 }); show(SCHILD_STEH, 0, 0, 100, 0); pueblo(L, 0, 92, 10, 20, 14, { seed: 4 });
  cm([0, 9.5, 114, 0, 9.4, 100, 40], [0, 9.5, 112, 0, 9.4, 100, 38], L.k); sh(V(0, 0, 100), 30); }, [[.0, 'sign_slam', .8]]);
// 4 «Denn hinter uns rollt eine Walze aus Stein,» a ras del suelo entre los pies que corren, mirando atrás y arriba: la Walze rodando
shot(2.34, 'R', null, L => { const zW = valle(L, { m: 'grau', zW: -20, n: 30, spread: 60, steine: 16 }); pueblo(L, 0, 50, 24, 22, 40, { seed: 11 });
  cm([2, 1.2, 66, 0, 70, -20, 62], [2, 1.4, 70, 0, 110, -20, 62], L.k); sh(V(0, 0, 40), 60); }, [[.05, 'deep_rumble', 1], [.4, 'rocks_fall', .6]]);
// 5 «höher als die Berge.» plano aéreo lateral: la Walze más alta que las montañas del valle
shot(3.4, 'F', null, L => { valle(L, { m: 'day', zW: -40, n: 24, spread: 400, ss: 3 }); pueblo(L, 0, 60, 30, 26, 120, { seed: 6 });
  cm([900, 90, 520, 0, 140, -120, 46], [860, 100, 500, 0, 150, -120, 46], L.k); sh(V(0, 0, 0), 300); badge('big', 'HÖHER ALS DIE BERGE', W / 2, H * .17, clamp((L.lt - .6) / .3)); }, [[.1, 'wind_strong', .6], [.6, 'deep_rumble', .7]]);
// 6 «Alles, was sie berührt,» la Walze llega a un cobertizo y su valla
shot(4.94, 'S', null, L => { TAL.squash.visible = true; const zW = valle(L, { m: 'day', zW: -42, v: 9, n: 24, spread: 60, steine: 10 }); TAL.squash.position.z = -26 + 0;
  cm([60, 14, 40, -20, 10, -10, 50], [56, 14, 38, -20, 12, -14, 48], L.k); sh(V(-20, 0, 0), 60); }, [[.2, 'wood_creak', .8], [.6, 'rocks_fall', .6]]);
// 7 «wird flacher als ein Blatt Papier.» el cobertizo aplastado bajo la Walze, queda fino como papel; badge PAPIER
shot(5.96, 'C', null, L => { TAL.squash.visible = true; TAL.squash.position.z = -26; const k = easeIn(clamp(L.lt / .45)); TAL.squash.scale.set(1, lerp(1, .02, k), 1); const zW = valle(L, { m: 'day', zW: -40, v: 6, n: 30, spread: 60 });
  cm([70, 4, 30, -24, 3, -20, 46], [66, 4, 28, -24, 3, -20, 44], L.k); sh(V(-24, 0, -10), 60); badge('red', 'FLACH WIE PAPIER', W / 2, H * .62, clamp((L.lt - .5) / .3)); }, [[.05, 'crash_wood', 1], [.4, 'paper_slap', .9]]);
// 8 «Und sie rollt Tag und Nacht,» lapso: el cielo pasa de día a noche detrás de la Walze, el pueblo sigue corriendo
shot(7.35, 'I', null, L => { const nk = smoothstep01(L.k); if (nk < .5) valle(L, { m: 'day', zW: -30, n: 20 }); else valle(L, { m: 'night', zW: -30, n: 12, fill: 30 }); pueblo(L, 0, 60, 26, 24, 60, { seed: 13 });
  if (nk >= .5) BETT.slice(0, 3).forEach((b, i) => bettZug(L, i, (i - 1) * 8, 40 + i * 10, 0, { lamp: true }));
  cm([-120, 30, 220, 0, 80, -20, 54], [-110, 30, 210, 0, 86, -20, 54], L.k); sh(V(0, 0, 60), 120); badge('tag', nk < .5 ? 'TAG' : 'NACHT', W / 2, H * .17, 1); }, [[.1, 'clock_fast', .7], [.5, 'night_crickets', .6]]);
// 9 «genau so schnell wie jemand, der joggt.» travelling lateral: Bernd trota y la Walze detrás a su mismo ritmo
shot(8.47, 'W', null, L => { const zW = valle(L, { m: 'day', zW: -50, n: 26 }); const z = jog(bernd, L, 6, 40, 0, 7, 0, 'neutral').root.position.z; pueblo(L, -6, 50, 10, 10, 30, { seed: 21 });
  cm([46, 8, z - 6, 6, 10, z - 14, 48], [46, 8, z, 6, 10, z - 8, 48], L.k); sh(V(6, 0, z), 50); tacho(7, clamp((L.lt - .2) / .3)); }, [[.1, 'footsteps_run', .8], [.5, 'deep_rumble', .5]]);
// 10 «Solange du joggst, holt sie dich nicht ein.» Lotta trota tranquila, la Walze no se acerca: ✓
shot(10.12, 'Z', null, L => { valle(L, { m: 'day', zW: -40, n: 22 }); const z = jog(lotta, L, 0, 60, 0, 7, 0, 'happy').root.position.z; grin(lotta, L.T);
  cm([5, 5, z + 16, 0, 5, z, 40], [4, 5, z + 14, 0, 5, z, 38], L.k); sh(V(0, 0, z), 40); badge('green', '✓ SICHER', W / 2, H * .18, clamp((L.lt - .3) / .3)); }, [[.2, 'ding_good', .6], [.5, 'footsteps_run', .6]]);
// 11 «Aber wenn du stehen bleibst …» zoom lento: un corredor se para a mirar el móvil; la sombra de la Walze le cae encima
shot(11.8, 'F', 'slow', L => { const c = RUN[7]; valle(L, { m: 'grau', zW: -40 + 0, v: 7, n: 26, steine: 10 }); put(c, 0, 0, 30, PI * .9); actuar(c, 0, [[0, GEST.phone_look]], { T: L.T }); cara(c, L.T, { expr: 'neutral' }); inHand(HANDY, c, 'R', [0, .1, .25], .8); HANDY.S.draw(.1, L.T);
  pueblo(L, 0, 70, 12, 22, 30, { seed: 17 }); cm([14, 6, 62, 0, 30, 0, 56], [6, 5, 48, 0, 6, 28, 44], L.k, easeIn); sh(V(0, 0, 30), 60); }, [[.1, 'heartbeat', .6]]);
// 12 «dann schon.» golpe: la Walze pasa por donde estaba; nube de polvo y su gorra cae plana
shot(13.04, 'C', 'punch', L => { valle(L, { m: 'grau', zW: 28, v: 3, n: 36, spread: 50, ss: 1.4, steine: 14 }); show(SPRUNG, 0, -40, 0);
  cm([30, 6, 80, 0, 14, 30, 54], [32, 6, 82, 0, 16, 30, 54], L.k); sh(V(0, 0, 40), 60); }, [[0, 'impact_big', 1], [.1, 'rocks_fall', .8], [.3, 'dust_puff', .7]]);
// 13 «Deshalb machen wir hier alles im Laufen.» un panadero trota con una bandeja de Brezeln y una señora lee el periódico corriendo
shot(13.54, 'W', null, L => { valle(L, { m: 'day', zW: -80, n: 10 }); pueblo(L, 0, 40, 16, 22, 50, { seed: 23 }); jog(tante, L, -3, 44, 0, 7, 1, 'happy'); jog(mirko, L, 3, 42, 0, 7, 3, 'happy');
  cm([-14, 6, 64, 0, 4, 46, 46], [-12, 6, 68, 0, 4, 50, 44], L.k); sh(V(0, 0, 48), 50); }, [[.1, 'footsteps_run', .7], [.5, 'crowd_murmur', .4]]);
// 14 «Sogar schlafen.» una cama con ruedas: el vecino la empuja, en la cama ronca un señor
shot(15.17, 'R', null, L => { valle(L, { m: 'day', zW: -80, n: 10 }); bettZug(L, 0, 0, 40, 0, { sleeper: bernd, pusher: RUN[3] }); pueblo(L, 0, 70, 10, 22, 30, { seed: 31 });
  cm([16, 9, 72, 0, 3, 46, 44], [14, 9, 74, 0, 3, 48, 42], L.k); sh(V(0, 0, 50), 40); badge('bubble', 'Zzz', W * .62, H * .3, clamp((L.lt - .2) / .3)); }, [[.1, 'snore', .8], [.5, 'bed_creak', .5]]);
// 15 «Unsere Betten haben Räder,» primer plano a ras del suelo de las ruedas girando, el polvo saltando
shot(16.08, 'S', null, L => { valle(L, { m: 'day', zW: -120, n: 6 }); const zz = bettZug(L, 1, 0, 30, 0, { sleeper: RUN[9] }); cm([7, 1.4, zz + 2, 2.5, 1.2, zz - 4, 40], [7, 1.4, zz + 6, 2.5, 1.2, zz, 38], L.k); sh(V(0, 0, zz), 20); }, [[.05, 'wheel_roll', .8], [.4, 'gravel', .5]]);
// 16 «und die Nachbarn schieben sie abwechselnd.» dos vecinos se cambian el sitio en el asa
shot(17.2, 'Z', null, L => { valle(L, { m: 'day', zW: -100, n: 8 }); const zz = bettZug(L, 2, 0, 30, 0, { sleeper: RUN[11], pusher: L.k < .5 ? RUN[4] : RUN[5], i: 1 }); const o = L.k < .5 ? RUN[5] : RUN[4]; jog(o, L, 4.5, 30 - 9.5, 0, 7, 3, 'happy'); actuar(o, 0, [[0, { ...runK(L.T, 3), aRx: 2.2, aRz: .3 }]], { T: L.T });
  cm([-20, 10, zz + 8, 0, 3, zz - 4, 46], [-18, 10, zz + 10, 0, 3, zz - 3, 44], L.k); sh(V(0, 0, zz), 30); badge('tag', 'SCHICHTWECHSEL', W / 2, H * .17, clamp((L.lt - .5) / .3)); }, [[.4, 'clap_solo', .6], [.5, 'bed_creak', .5]]);
// 17 «Heute schiebst du,» Paul empuja la cama de Bernd (pesadísimo), sudando
shot(18.78, 'C', null, L => { valle(L, { m: 'day', zW: -80, n: 8 }); const zz = bettZug(L, 3, 0, 40, 0, { sleeper: bernd, pusher: paul, pexpr: 'tired' }); sweat(paul, L.T);
  cm([8, 6, zz + 2, 0, 4, zz - 7, 42], [7, 6, zz + 3, 0, 4, zz - 6, 40], L.k); sh(V(0, 0, zz), 30); badge('tag', 'HEUTE', W / 2, H * .17, clamp((L.lt - .1) / .3)); }, [[.1, 'grunt', .7], [.5, 'snore', .6]]);
// 18 «morgen wirst du geschoben.» Paul dormido y feliz en la cama; ahora empuja Bernd
shot(19.61, 'I', null, L => { valle(L, { m: 'day', zW: -80, n: 8 }); const zz = bettZug(L, 3, 0, 40, 0, { sleeper: paul, pusher: bernd, pexpr: 'tired' }); sweat(bernd, L.T);
  cm([-7, 8, zz + 6, 0, 3, zz - 2, 42], [-6, 8, zz + 7, 0, 3, zz - 1, 40], L.k); sh(V(0, 0, zz), 30); badge('tag', 'MORGEN', W / 2, H * .17, clamp((L.lt - .1) / .3)); }, [[.1, 'snore_kid', .6], [.5, 'grunt', .5]]);
// 19 «Sogar Hochzeiten feiern wir im Laufen.» la boda trotando bajo el arco de flores sobre ruedas, pétalos al aire
shot(20.62, 'F', null, L => { valle(L, { m: 'day', zW: -100, n: 8 }); const z = 50 + 7 * L.lt; show(BOGEN, 0, 0, z - 1); jog(tante, L, -2.2, 50, 0, 7, 0, 'happy'); jog(mirko, L, 2.2, 50, 0, 7, 2, 'happy'); laughF(tante, L.T); grin(mirko, L.T);
  pueblo(L, 0, 34, 14, 22, 20, { seed: 41, expr: 'happy' }); petals(L, V(0, 9, z), 40); cm([0, 6, z + 24, 0, 6, z, 46], [0, 6, z + 20, 0, 6, z, 44], L.k); sh(V(0, 0, z), 40); }, [[.05, 'wedding_bells', .8], [.4, 'crowd_cheer', .5]]);
// 20 «Als meine Tante geheiratet hat,» la tía, novia radiante, trotando con el ramo en la mano
shot(22.18, 'W', null, L => { valle(L, { m: 'day', zW: -100, n: 6 }); const z = jog(tante, L, 0, 50, 0, 7, 0, 'happy').root.position.z; laughF(tante, L.T); actuar(tante, 0, [[0, { ...runK(L.T, 0, .7), aRx: 1.4, aRe: 1.2 }]], { T: L.T }); inHand(STRAUSS, tante, 'R', [0, .1, .2], 1.2);
  onBody(tante, 12, .2, .1, 40, L.k, 10); sh(V(0, 0, z), 30); }, [[.2, 'footsteps_run', .6], [.5, 'sparkle', .5]]);
// 21 «warf sie den Brautstrauß nach hinten.» lanza el ramo por encima del hombro: vuela hacia atrás
shot(23.46, 'S', null, L => { valle(L, { m: 'day', zW: -60, n: 12 }); const z = jog(tante, L, 0, 50, 0, 7, 0, 'happy').root.position.z; const t = clamp(L.lt / .35);
  actuar(tante, 0, [[0, { ...runK(L.T, 0, .6), aRx: lerp(1.4, 3.1, easeOut(t)), aRe: .3, headX: .2 }]], { T: L.T }); grin(tante, L.T);
  const u = Math.max(0, L.lt - .3); show(STRAUSS, 0, 7 + u * 14 - u * u * 9, z - 1 - u * 22, u * 3, 1.3); STRAUSS.rotation.x = u * 9;
  cm([12, 5, z + 6, 0, 8, z - 8, 50], [12, 6, z + 4, 0, 9, z - 14, 50], L.k); sh(V(0, 0, z - 8), 40); }, [[.25, 'whoosh_soft', .8], [.3, 'crowd_ooh', .5]]);
// 22 «Gefangen hat ihn …» los invitados saltan con los brazos arriba… y el ramo les pasa por encima
shot(24.67, 'R', null, L => { valle(L, { m: 'day', zW: -40, n: 14 }); for (let i = 0; i < 5; i++) { const c = RUN[12 + i]; const j = Math.abs(Math.sin(L.T * 6 + i)); put(c, -8 + i * 4, j * 1.2, 20 + (i % 2) * 3, PI); actuar(c, 0, [[0, { aLx: 2.9, aRx: 2.9, aLz: .3, aRz: .3, lean: -.1 }]], { T: L.T }); cara(c, L.T + i, { expr: 'happy', mouth: 'open_smile' }); }
  const u = .9 + L.lt; show(STRAUSS, 0, 16 - L.lt * 6, 18 - L.lt * 16, u * 3, 1.3); STRAUSS.rotation.x = u * 9;
  cm([0, 4, 38, 0, 9, 10, 52], [0, 4, 36, 0, 8, 6, 52], L.k); sh(V(0, 0, 20), 40); }, [[.1, 'crowd_ooh', .7], [.5, 'whoosh_down', .5]]);
// 23 «die Walze.» golpe: el ramo cae sobre la Walze y se lo traga la roca; pétalos
shot(25.3, 'C', 'punch', L => { const zW = valle(L, { m: 'day', zW: -10, v: 7, n: 20 }); const y = Math.max(.5, 10 - L.lt * 18); show(STRAUSS, 0, y, zW + 2, 0, 1.4); STRAUSS.rotation.x = L.lt * 4; petals(L, V(0, 2, zW + 4), 30);
  cm([10, 3, zW + 18, 0, 6, zW, 46], [9, 3, zW + 17, 0, 6, zW, 44], L.k); sh(V(0, 0, zW + 5), 30); }, [[0, 'impact', .8], [.2, 'crunch', .7]]);
// 24 «Die Schule hat keine Wände.» niños con mochilas trotando en grupo; la maestra delante con la brocha
shot(26.13, 'Z', null, L => { valle(L, { m: 'day', zW: -120, n: 8 }); for (let i = 0; i < 8; i++) jog(KIDS[i], L, -6 + (i % 4) * 4, 40 - Math.floor(i / 4) * 5, 0, 7, i * 1.3, 'neutral'); jog(lehrerin, L, 0, 50, 0, 7, 2, 'happy');
  cm([0, 14, 86, 0, 3, 46, 50], [0, 13, 82, 0, 3, 48, 48], L.k); sh(V(0, 0, 44), 40); badge('big', 'SCHULE', W / 2, H * .17, clamp((L.lt - .2) / .3)); }, [[.1, 'kids_chatter', .7], [.4, 'school_bell', .6]]);
// 25 «Die Lehrerin schreibt den Unterricht» la maestra adelantada clava un letrero y escribe 8 × 7 = 56
shot(27.36, 'W', null, L => { valle(L, { m: 'day', zW: -200, staub: false }); show(SCHILD[0], 0, 0, 60, 0); put(lehrerin, 2.6, 0, 62.5, PI * .8); actuar(lehrerin, L.lt, [[0, { aRx: 2.2, aRe: .6, aRz: -.2 }], [.3, { aRx: 2.0, aRe: .9, aRz: .1 }], [.6, { aRx: 2.2, aRe: .6, aRz: -.2 }]], { T: L.T }); cara(lehrerin, L.T, { expr: 'determined' });
  cm([-7, 6, 74, 0, 5, 60, 44], [-6, 6, 72, 0, 5, 60, 42], L.k); sh(V(0, 0, 60), 30); }, [[.1, 'chalk', .8], [.6, 'chalk', .7]]);
// 26 «auf Schilder am Straßenrand.» fila de letreros en el borde del camino; los niños los leen al pasar
shot(28.6, 'F', null, L => { valle(L, { m: 'day', zW: -200, staub: false }); SCHILD.forEach((s, i) => show(s, 19, 0, 30 + i * 22, -.5)); for (let i = 0; i < 6; i++) { const c = jog(KIDS[i], L, 4 + (i % 3) * 3, 20 + i * 6, 0, 7, i, 'neutral'); c.head.rotation.y = .6; }
  cm([-4, 8, 20, 18, 6, 80, 46], [-4, 8, 30, 18, 6, 90, 46], L.k); sh(V(10, 0, 60), 50); }, [[.1, 'kids_chatter', .6], [.5, 'footsteps_run', .5]]);
// 27 «Wer blinzelt,» primer plano de un niño que parpadea
shot(29.73, 'C', null, L => { valle(L, { m: 'day', zW: -200, staub: false }); const c = KIDS[2]; jog(c, L, 0, 40, 0, 7, 0, 'neutral'); cara(c, L.T, { eyes: L.lt > .2 && L.lt < .5 ? 'closed' : 'normal', mouth: 'flat', noBlink: true }); onFace(c, 4.5, 0, 0, 36, L.k, 4); sh(V(0, 0, 44), 20); }, [[.25, 'blink', .9]]);
// 28 «verpasst das Achter-Einmaleins.» el letrero ya quedó atrás; el niño mira confuso: ?
shot(30.39, 'I', null, L => { valle(L, { m: 'day', zW: -200, staub: false }); const c = KIDS[2]; const z = jog(c, L, 0, 40, 0, 7, 0, 'confused').root.position.z; c.head.rotation.y = 2.2; show(SCHILD[0], 14, 0, 26, -.3);
  cm([8, 5, z + 10, 6, 5, z - 6, 46], [8, 5, z + 12, 6, 5, z - 4, 46], L.k); sh(V(6, 0, z), 30); badge('q', '?', W * .62, H * .28, clamp((L.lt - .2) / .3)); }, [[.2, 'confused', .7]]);
// 29 «Meine Oma kann nicht mehr joggen.» la Oma trota agotada, sudando, con su sombrero de paja
shot(31.61, 'S', null, L => { valle(L, { m: 'day', zW: -80, n: 8 }); const z = jog(oma, L, 0, 40, 0, 5, 0, 'tired', .5).root.position.z; sweat(oma, L.T); onBody(oma, 13, -.3, .1, 40, L.k, 11); sh(V(0, 0, z), 30); }, [[.1, 'breath_heavy', .7], [.5, 'cough', .4]]);
// 30 «Deshalb reitet sie auf einer Ziege,» la Oma sobre su cabra trotando, feliz
shot(32.86, 'Z', null, L => { valle(L, { m: 'day', zW: -100, n: 8 }); const z = 40 + 7 * L.lt; reiten(oma, ZIEGE, 0, z, 0, L, 4.5, { aLx: .6, aRx: .6, aLe: .9, aRe: .9 }); grin(oma, L.T);
  cm([12, 6, z + 14, 0, 4, z, 44], [10, 6, z + 13, 0, 4, z, 42], L.k); sh(V(0, 0, z), 30); }, [[.05, 'goat', .8], [.4, 'hooves', .6]]);
// 31 «und vor deren Nase hängt ein Apfel an einer Angel.» primer plano de la cabra persiguiendo la manzana que cuelga de la caña
shot(34.41, 'W', null, L => { valle(L, { m: 'day', zW: -100, staub: false }); const z = 40 + 7 * L.lt; reiten(oma, ZIEGE, 0, z, 0, L, 4.5); grin(oma, L.T); ZIEGE.apple.rotation.z = Math.sin(L.T * 4) * .3; ZIEGE.head.rotation.x = Math.sin(L.T * 7) * .12;
  cm([5, 6.5, z + 9, 0, 5.4, z + 4, 40], [4, 6.2, z + 10, 0, 5.4, z + 4.5, 38], L.k); sh(V(0, 0, z), 20); }, [[.1, 'goat', .6], [.4, 'chew', .6]]);
// 32 «Und niemand pflanzt Bäume.» un señor mira su arbolito en maceta… y lo deja en el camino
shot(36.36, 'R', null, L => { valle(L, { m: 'day', zW: -60, n: 10 }); const c = RUN[18]; const z = jog(c, L, 0, 30, 0, 6, 0, 'sad', .6).root.position.z; actuar(c, 0, [[0, { ...runK(L.T, 0, .5), aLx: 1.3, aRx: 1.3, aLe: 1, aRe: 1, headX: .3 }]], { T: L.T }); inHand(APFEL, c, 'R', [-.6, -.4, .4], .35);
  cm([8, 5, z + 10, 0, 4, z, 42], [7, 5, z + 9, 0, 4, z, 40], L.k); sh(V(0, 0, z), 30); }, [[.2, 'sigh', .6]]);
// 33 «Wozu auch?» se encoge de hombros
shot(37.48, 'C', null, L => { valle(L, { m: 'day', zW: -60, n: 10 }); const c = RUN[18]; const z = jog(c, L, 0, 38, 0, 6, 0, 'sad', .5).root.position.z; actuar(c, 0, [[0, { ...runK(L.T, 0, .4), ...GEST.shrug }]], { T: L.T }); onFace(c, 5, 0, 0, 38, L.k, 4.5); sh(V(0, 0, z), 20); }, [[.1, 'hmm', .6]]);
// 34 «Du siehst sie ja nie wachsen.» el arbolito queda en el camino y la Walze se lo traga
shot(38.1, 'F', null, L => { const zW = valle(L, { m: 'day', zW: 6, v: 7, n: 26, spread: 40 }); show(APFEL, 0, 0, 20, 0, .4 * (1 - clamp((zW - 18) / 3)));
  cm([16, 3, 40, 0, 4, 18, 44], [15, 3, 39, 0, 6, 16, 44], L.k); sh(V(0, 0, 20), 40); }, [[.4, 'crunch', .7], [.5, 'rocks_fall', .5]]);
// 35 «Die Reichen fahren ganz vorne,» plano aéreo muy adelante: el Porsche rojo encabeza la fila, lejísimos de la Walze
shot(39.21, 'S', null, L => { valle(L, { m: 'day', zW: -900, staub: false }); const z = porsche(L, 0, 400, 0, 2.8); pueblo(L, 0, 300, 20, 24, 120, { seed: 51, v: 7 });
  cm([30, 70, z + 70, 0, 0, z - 30, 50], [26, 60, z + 60, 0, 0, z - 20, 50], L.k); sh(V(0, 0, z), 60); badge('gold', 'DIE REICHEN', W / 2, H * .17, clamp((L.lt - .2) / .3)); }, [[.1, 'engine', .6], [.4, 'birds', .5]]);
// 36 «in einem Porsche Cabrio,» contrapicado del descapotable rojo, llantas brillando
shot(40.55, 'Z', null, L => { valle(L, { m: 'day', zW: -900, staub: false }); const z = porsche(L, 0, 400, 0, 2.8); cm([-7, 1.6, z + 11, 0, 2.4, z, 46], [-5, 1.6, z + 12, 0, 2.6, z, 44], L.k); sh(V(0, 0, z), 30); }, [[.1, 'engine_rev', .6], [.5, 'sparkle', .6]]);
// 37 «mit zehn Kilometern pro Stunde.» travelling lateral lento: 10 KM/H
shot(41.7, 'W', null, L => { valle(L, { m: 'day', zW: -900, staub: false }); const z = porsche(L, 0, 400, 0, 2.8); cm([22, 5, z - 2, 0, 3, z, 42], [22, 5, z + 2, 0, 3, z + 1, 42], L.k); sh(V(0, 0, z), 30); tacho(10, clamp((L.lt - .2) / .3)); }, [[.1, 'engine', .5], [.4, 'ding', .5]]);
// 38 «Wer will denn bitte keinen Porsche?» Herr Goldmann sonríe al volante, destello en las gafas
shot(43.2, 'C', null, L => { valle(L, { m: 'day', zW: -900, staub: false }); const z = porsche(L, 0, 400, 0, 2.8, { e1: 'happy' }); grin(reich, L.T); onFace(reich, 4.6, -.2, -.6, 38, L.k, 4.2); sh(V(0, 0, z), 20); }, [[.2, 'sparkle', .8], [.5, 'chuckle_m', .5]]);
// 39 «Sie trinken Kaffee und sagen,» Frau Goldmann toma café con el meñique levantado
shot(44.51, 'I', null, L => { valle(L, { m: 'day', zW: -900, staub: false }); const z = porsche(L, 0, 400, 0, 2.8, { p2: { aRx: 1.9 + Math.sin(L.T * 2) * .1, aRe: 2.0, headX: -.2 } }); onFace(reiche, 4.8, -.2, .6, 38, L.k, 4.3); sh(V(0, 0, z), 20); }, [[.2, 'sip', .8], [.6, 'cup_set', .5]]);
// 40 «das haben sie sich verdient.» los dos sonríen satisfechos, el pueblo sudando detrás: VERDIENT
shot(45.85, 'S', null, L => { valle(L, { m: 'day', zW: -900, staub: false }); const z = porsche(L, 0, 400, 0, 2.8, { e1: 'smug', e2: 'smug' }); pueblo(L, 0, z - 40, 12, 22, 30, { seed: 55, expr: 'tired' });
  cm([0, 7, z + 16, 0, 3, z - 4, 46], [0, 7, z + 15, 0, 3, z - 6, 44], L.k); sh(V(0, 0, z - 10), 40); badge('gold', 'VERDIENT', W / 2, H * .17, clamp((L.lt - .2) / .3)); }, [[.1, 'chuckle_m', .6], [.5, 'ding', .5]]);
