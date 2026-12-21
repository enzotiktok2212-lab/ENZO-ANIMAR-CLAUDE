// ===== A: gancho y cómo vive el pueblo (0 – 46,8 s) =====
// Regla de encuadre (usuario): lo que se dice se ve ENTERO (personas de cuerpo entero, objetos completos), centrado entre el 25 y el 62 % de la altura;
// nadie debajo del subtítulo (74 %). ver(L, centro, [dist, yaw, pitch, fov], …) deja el centro al ~42 %.
// 1 «In dieser Stadt darfst du nie stehen bleiben.» golpe de zoom: la ciudad trotando por el valle (casas sobre ruedas tiradas por caballos, gente),
//   la Walze de piedra detrás, el cartel STEHEN VERBOTEN a un lado
shot(0, 'Z', null, L => { valle(L, { m: 'grau', zW: -520, n: 34, spread: 160, steine: 14, mo: { fog: .0007 } }); const zc = 70 + 7 * L.lt; zugHaus(L, 0, -9, 40); zugHaus(L, 1, 10, 62); pueblo(L, 0, 96, 34, 30, 70, { seed: 3 });
  show(SCHILD_STEH, 21, 0, 112 + 7 * L.lt, -.5); ver(L, V(0, 8, zc + 20), [86, .2, .14, 54], [70, .12, .12, 52], easeOut); sh(V(0, 0, zc + 20), 90); }, [[.02, 'deep_rumble', .9], [.1, 'crowd_run', .6], [.3, 'horse_trot', .5]]);
// 2 «bleiben.» Lotta y dos niños trotando hacia cámara, de cuerpo entero; el pueblo detrás
shot(1.2, 'W', null, L => { valle(L, { m: 'grau', zW: -520, n: 20 }); const z = 70 + 7 * L.lt; jog(lotta, L, 0, 70, 0, 7, 0, 'worried'); jog(KIDS[0], L, 4, 66, -.05, 7, 2, 'neutral'); jog(KIDS[1], L, -4, 65, .05, 7, 4, 'worried'); pueblo(L, 0, 46, 18, 24, 24, { seed: 9, from: 2 });
  ver(L, V(0, 2.6, z - 2), [24, .25, .08, 42], [21, .15, .08, 42]); sh(V(0, 0, z), 40); }, [[.05, 'footsteps_run', .8]]);
// 3 «Nie.» golpe al cartel entero STEHEN VERBOTEN; la gente pasa trotando por los lados
shot(1.93, 'C', 'punch', L => { valle(L, { m: 'grau', zW: -520, n: 16 }); show(SCHILD_STEH, 0, 0, 100, 0); pueblo(L, 0, 92, 8, 26, 10, { seed: 4 }); RUN.concat(KIDS).forEach(c => { if (c.root.visible && Math.abs(c.root.position.x) < 6) c.root.position.x += Math.sign(c.root.position.x || 1) * 7; });
  ver(L, V(0, 8, 100), [30, 0, .06, 42], [28, 0, .06, 42]); sh(V(0, 0, 100), 30); }, [[.0, 'sign_slam', .8]]);
// 4 «Denn hinter uns rollt eine Walze aus Stein,» el pueblo corre hacia cámara y detrás, enorme, rueda la Walze
shot(2.34, 'R', null, L => { const zW = valle(L, { m: 'grau', zW: -40, n: 30, spread: 80, steine: 16 }); const zc = 40 + 7 * L.lt; pueblo(L, 0, 40, 24, 22, 34, { seed: 11 });
  ver(L, V(0, 8, zc), [44, .1, .02, 62], [38, .05, .06, 62]); sh(V(0, 0, zc), 60); }, [[.05, 'deep_rumble', 1], [.4, 'rocks_fall', .6]]);
// 5 «höher als die Berge.» plano aéreo lateral: la Walze entera, más alta que las montañas
shot(3.4, 'F', null, L => { valle(L, { m: 'day', zW: -40, n: 24, spread: 400, ss: 3 }); pueblo(L, 0, 60, 30, 26, 120, { seed: 6 });
  ver(L, V(0, 150, -40), [1150, 1.25, .08, 50], [1100, 1.2, .1, 50]); sh(V(0, 0, 0), 300); badge('big', 'HÖHER ALS DIE BERGE', W / 2, H * .15, clamp((L.lt - .5) / .3)); }, [[.1, 'wind_strong', .6], [.6, 'deep_rumble', .7]]);
// 6 «Alles, was sie berührt,» la Walze llega al cobertizo y a su valla (vista lateral, todo entero)
shot(4.94, 'S', null, L => { TAL.squash.visible = true; TAL.squash.position.z = 0; valle(L, { m: 'day', zW: -24, v: 5, n: 24, spread: 60, steine: 10 });
  ver(L, V(-22, 6, -2), [70, 1.15, .12, 50], [64, 1.1, .12, 50]); sh(V(-20, 0, 0), 60); }, [[.2, 'wood_creak', .8], [.6, 'rocks_fall', .6]]);
// 7 «wird flacher als ein Blatt Papier.» el cobertizo y la valla quedan finos como papel bajo la Walze
shot(5.96, 'C', null, L => { TAL.squash.visible = true; TAL.squash.position.z = 0; const k = easeIn(clamp(L.lt / .45)); TAL.squash.scale.set(1, lerp(1, .02, k), 1); valle(L, { m: 'day', zW: -18, v: 6, n: 30, spread: 60 });
  ver(L, V(-22, 5, 2), [60, 1.0, .14, 50], [56, .95, .14, 50]); sh(V(-22, 0, 0), 60); badge('red', 'FLACH WIE PAPIER', W / 2, H * .16, clamp((L.lt - .5) / .3)); }, [[.05, 'crash_wood', 1], [.4, 'paper_slap', .9]]);
// 8 «Und sie rollt Tag und Nacht,» lapso: el cielo pasa de día a noche, el pueblo sigue corriendo (las camas encienden sus faroles)
shot(7.35, 'I', null, L => { const nk = smoothstep01(L.k); const zc = 60 + 7 * L.lt; if (nk < .5) valle(L, { m: 'day', zW: -60, n: 20 }); else valle(L, { m: 'night', zW: -60, n: 12, fill: 30 }); pueblo(L, 0, 60, 26, 24, 50, { seed: 13 });
  if (nk >= .5) BETT.slice(0, 3).forEach((b, i) => bettZug(L, i, (i - 1) * 9, 40 + i * 12, 0, { lamp: true }));
  ver(L, V(0, 14, zc), [150, .45, .2, 52], [140, .4, .2, 52]); sh(V(0, 0, zc), 120); badge('tag', nk < .5 ? 'TAG' : 'NACHT', W / 2, H * .15, 1); }, [[.1, 'clock_fast', .7], [.5, 'night_crickets', .6]]);
// 9 «genau so schnell wie jemand, der joggt.» travelling lateral: Bernd trota de cuerpo entero y la Walze detrás a su mismo ritmo (7 km/h)
shot(8.47, 'W', null, L => { valle(L, { m: 'day', zW: -40, n: 26 }); const z = jog(bernd, L, 0, 40, 0, 7, 0, 'neutral').root.position.z;
  ver(L, V(0, 3.6, z - 3), [14, 1.2, .06, 46], [13.5, 1.15, .06, 46]); sh(V(0, 0, z), 50); tacho(7, clamp((L.lt - .2) / .3)); }, [[.1, 'footsteps_run', .8], [.5, 'deep_rumble', .5]]);
// 10 «Solange du joggst, holt sie dich nicht ein.» Lotta trota tranquila; la Walze lejos detrás no se acerca: SICHER
shot(10.12, 'Z', null, L => { valle(L, { m: 'day', zW: -80, n: 22 }); jog(lotta, L, 0, 60, 0, 7, 0, 'happy'); grin(lotta, L.T); onBody(lotta, 17, .2, .08, 40, L.k, 15, .1, 2.4); sh(V(0, 0, 64), 40);
  badge('green', '✓ SICHER', W / 2, H * .16, clamp((L.lt - .3) / .3)); }, [[.2, 'ding_good', .6], [.5, 'footsteps_run', .6]]);
// 11 «Aber wenn du stehen bleibst …» zoom lento: un corredor se para a mirar el móvil; la Walze se le acerca por detrás
shot(11.8, 'F', 'slow', L => { const c = RUN[7]; valle(L, { m: 'grau', zW: -50, v: 9, n: 26, steine: 10 }); put(c, 0, 0, 30, .2); actuar(c, 0, [[0, GEST.phone_look]], { T: L.T }); cara(c, L.T, { expr: 'neutral' }); inHand(HANDY, c, 'R', [0, .3, .2], .8); HANDY.S.draw(.1, L.T);
  pueblo(L, 0, 70, 10, 24, 24, { seed: 17 }); ver(L, V(0, 5, 26), [40, .35, .1, 50], [22, .2, .06, 46], easeIn); sh(V(0, 0, 30), 50); }, [[.1, 'heartbeat', .6]]);
// 12 «dann schon.» golpe: la Walze pasa por donde estaba; una nube de polvo enorme
shot(13.04, 'C', 'punch', L => { valle(L, { m: 'grau', zW: 26, v: 4, n: 36, spread: 50, ss: 1.4, steine: 14 });
  ver(L, V(0, 22, 34), [110, .9, .12, 54], [104, .85, .12, 54]); sh(V(0, 0, 40), 60); }, [[0, 'impact_big', 1], [.1, 'rocks_fall', .8], [.3, 'dust_puff', .7]]);
// 13 «Deshalb machen wir hier alles im Laufen.» uno lee el periódico… no: uno mira el móvil, otro come, otra se peina, todos trotando
shot(13.54, 'W', null, L => { valle(L, { m: 'day', zW: -520, n: 10 }); const z = 44 + 7 * L.lt; pueblo(L, 0, 36, 12, 24, 20, { seed: 23 });
  const a = jog(RUN[20], L, -3.5, 44, 0, 7, 1, 'neutral'); actuar(a, 0, [[0, { ...runK(L.T, 1, .5), ...GEST.phone_look }]], { T: L.T }); inHand(HANDY, a, 'R', [0, .3, .2], .8); HANDY.S.draw(.3, L.T);
  const b = jog(RUN[21], L, 3.5, 44, 0, 7, 3, 'happy'); actuar(b, 0, [[0, { ...runK(L.T, 3, .5), aRx: 2.2, aRe: 1.6, headX: .1 }]], { T: L.T }); inHand(TASSE[0], b, 'R', [0, .2, .2], 1);
  ver(L, V(0, 3.4, z - 3), [26, .3, .1, 44], [24, .2, .1, 44]); sh(V(0, 0, z), 40); }, [[.1, 'footsteps_run', .7], [.5, 'crowd_murmur', .4]]);
// 14 «Sogar schlafen.» una cama con ruedas entera: el vecino la empuja, en ella ronca Bernd
shot(15.17, 'R', null, L => { valle(L, { m: 'day', zW: -520, n: 10 }); const zz = bettZug(L, 0, 0, 40, 0, { sleeper: bernd, pusher: RUN[3] }); pueblo(L, 0, 80, 10, 24, 24, { seed: 31 });
  ver(L, V(0, 3.2, zz - 3), [28, .9, .18, 46], [26, .8, .18, 46]); sh(V(0, 0, zz), 40); badge('bubble', 'Zzz', W / 2, H * .2, clamp((L.lt - .2) / .3)); }, [[.1, 'snore', .8], [.5, 'bed_creak', .5]]);
// 15 «Unsere Betten haben Räder,» la cama entera de lado, a la altura de las ruedas que giran
shot(16.08, 'S', null, L => { valle(L, { m: 'day', zW: -520, n: 6 }); const zz = bettZug(L, 1, 0, 30, 0, { sleeper: RUN[9] });
  ver(L, V(0, 3, zz), [14, 1.45, .04, 50], [13.5, 1.35, .04, 50]); sh(V(0, 0, zz), 20); badge('gold', '4 RÄDER', W / 2, H * .18, clamp((L.lt - .3) / .3)); }, [[.05, 'wheel_roll', .8], [.4, 'gravel', .5]]);
// 16 «und die Nachbarn schieben sie abwechselnd.» dos vecinos se cambian el sitio en el asa (cama entera)
shot(17.2, 'Z', null, L => { valle(L, { m: 'day', zW: -520, n: 8 }); const sw = L.k < .5; const zz = bettZug(L, 2, 0, 30, 0, { sleeper: RUN[11], pusher: sw ? RUN[4] : RUN[5], i: 1 }); const o = sw ? RUN[5] : RUN[4]; jog(o, L, 4.5, 30 - 9, 0, 7, 3, 'happy'); actuar(o, 0, [[0, { ...runK(L.T, 3), aRx: 2.4, aRz: .3 }]], { T: L.T });
  ver(L, V(0, 3.2, zz - 4), [28, -.8, .16, 46], [26, -.7, .16, 46]); sh(V(0, 0, zz), 30); badge('tag', 'SCHICHTWECHSEL', W / 2, H * .16, clamp((L.lt - .5) / .3)); }, [[.4, 'clap_solo', .6], [.5, 'bed_creak', .5]]);
// 17 «Heute schiebst du,» Paul empuja la cama de Bernd (pesadísimo), sudando — los dos enteros
shot(18.78, 'C', null, L => { valle(L, { m: 'day', zW: -520, n: 8 }); const zz = bettZug(L, 3, 0, 40, 0, { sleeper: bernd, pusher: paul, pexpr: 'tired' }); sweat(paul, L.T);
  ver(L, V(0, 3, zz - 3.5), [26, .75, .16, 46], [24, .7, .16, 46]); sh(V(0, 0, zz), 30); badge('tag', 'HEUTE', W / 2, H * .16, clamp((L.lt - .1) / .3)); }, [[.1, 'grunt', .7], [.5, 'snore', .6]]);
// 18 «morgen wirst du geschoben.» Paul dormido y feliz en la cama; ahora empuja Bernd
shot(19.61, 'I', null, L => { valle(L, { m: 'day', zW: -520, n: 8 }); const zz = bettZug(L, 3, 0, 40, 0, { sleeper: paul, pusher: bernd, pexpr: 'tired' }); sweat(bernd, L.T);
  ver(L, V(0, 3, zz - 3.5), [26, -.75, .16, 46], [24, -.7, .16, 46]); sh(V(0, 0, zz), 30); badge('tag', 'MORGEN', W / 2, H * .16, clamp((L.lt - .1) / .3)); }, [[.1, 'snore_kid', .6], [.5, 'grunt', .5]]);
// 19 «Sogar Hochzeiten feiern wir im Laufen.» la boda trotando bajo el arco de flores, invitados detrás, pétalos
shot(20.62, 'F', null, L => { valle(L, { m: 'day', zW: -520, n: 8 }); const z = 50 + 7 * L.lt; show(BOGEN, 0, 0, z - 1); jog(tante, L, -2.4, 50, 0, 7, 0, 'happy'); jog(mirko, L, 2.4, 50, 0, 7, 2, 'happy'); laughF(tante, L.T); grin(mirko, L.T);
  pueblo(L, 0, 36, 14, 22, 16, { seed: 41, expr: 'happy' }); petals(L, V(0, 9, z), 40); ver(L, V(0, 5, z - 4), [34, .12, .1, 48], [30, .08, .1, 48]); sh(V(0, 0, z), 40); }, [[.05, 'wedding_bells', .8], [.4, 'crowd_cheer', .5]]);
// 20 «Als meine Tante geheiratet hat,» la tía, novia radiante, trotando con el ramo (cuerpo entero)
shot(22.18, 'W', null, L => { valle(L, { m: 'day', zW: -520, n: 6 }); jog(tante, L, 0, 50, 0, 7, 0, 'happy'); laughF(tante, L.T); actuar(tante, 0, [[0, { ...runK(L.T, 0, .7), aRx: 1.4, aRe: 1.2 }]], { T: L.T }); inHand(STRAUSS, tante, 'R', [0, .3, .2], 1.2);
  onBody(tante, 17, .25, .08, 40, L.k, 15); sh(V(0, 0, 54), 30); }, [[.2, 'footsteps_run', .6], [.5, 'sparkle', .5]]);
// 21 «warf sie den Brautstrauß nach hinten.» de lado: lanza el ramo por encima del hombro y vuela hacia atrás
shot(23.46, 'S', null, L => { valle(L, { m: 'day', zW: -520, n: 12 }); const z = jog(tante, L, 0, 50, 0, 7, 0, 'happy').root.position.z; const t = clamp(L.lt / .35);
  actuar(tante, 0, [[0, { ...runK(L.T, 0, .6), aRx: lerp(1.4, 3.1, easeOut(t)), aRe: .3, headX: .2 }]], { T: L.T }); grin(tante, L.T);
  const u = Math.max(0, L.lt - .3); show(STRAUSS, 0, 7 + u * 12 - u * u * 9, z - 1 - u * 16, u * 3, 1.3); STRAUSS.rotation.x = u * 9;
  ver(L, V(0, 5, z - 4), [14, 1.42, .08, 60], [14, 1.38, .08, 60]); sh(V(0, 0, z - 8), 40); }, [[.25, 'whoosh_soft', .8], [.3, 'crowd_ooh', .5]]);
// 22 «Gefangen hat ihn …» los invitados saltan con los brazos arriba… y el ramo les pasa por encima
shot(24.67, 'R', null, L => { valle(L, { m: 'day', zW: -100, n: 14 }); for (let i = 0; i < 5; i++) { const c = RUN[12 + i]; const j = Math.abs(Math.sin(L.T * 6 + i)); put(c, -8 + i * 4, j * 1.2, 20 + (i % 2) * 3, PI * .05); actuar(c, 0, [[0, { aLx: 2.9, aRx: 2.9, aLz: .3, aRz: .3, lean: -.1, headX: -.3 }]], { T: L.T }); cara(c, L.T + i, { expr: 'happy', mouth: 'open_smile' }); }
  show(STRAUSS, 0, 14 - L.lt * 5, 26 - L.lt * 14, L.lt * 3, 1.3); STRAUSS.rotation.x = L.lt * 9;
  ver(L, V(0, 6.5, 20), [36, .05, .06, 50], [34, .05, .06, 50]); sh(V(0, 0, 20), 40); }, [[.1, 'crowd_ooh', .7], [.5, 'whoosh_down', .5]]);
// 23 «die Walze.» golpe: el ramo choca contra la roca de la Walze y se lo lleva rodando hacia abajo; pétalos volando
shot(25.3, 'C', 'punch', L => { const zW = valle(L, { m: 'day', zW: -20, v: 7, n: 8, ss: .6 }); const h = Math.max(1, 12 - L.lt * 16); const zs = wSurf(zW, h); show(STRAUSS, 0, h, zs + .8, 0, 1.6); STRAUSS.rotation.x = L.lt * 6; petals(L, V(0, 4, zs + 4), 30);
  ver(L, V(0, 9, zs), [40, 1.15, .1, 52], [38, 1.1, .1, 52]); sh(V(0, 0, zs), 40); }, [[0, 'impact', .8], [.2, 'crunch', .7]]);
// 24 «Die Schule hat keine Wände.» niños con mochilas trotando en grupo; la maestra delante
shot(26.13, 'Z', null, L => { valle(L, { m: 'day', zW: -520, n: 8 }); const z = 44 + 7 * L.lt; for (let i = 0; i < 8; i++) jog(KIDS[i], L, -6 + (i % 4) * 4, 40 - Math.floor(i / 4) * 5, 0, 7, i * 1.3, 'neutral'); jog(lehrerin, L, 0, 50, 0, 7, 2, 'happy');
  ver(L, V(0, 3, z), [34, .2, .22, 46], [31, .15, .22, 46]); sh(V(0, 0, z), 40); badge('big', 'SCHULE', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'kids_chatter', .7], [.4, 'school_bell', .6]]);
// 25 «Die Lehrerin schreibt den Unterricht» la maestra clava un letrero al borde del camino y escribe 8 × 7 = 56
shot(27.36, 'W', null, L => { valle(L, { m: 'day', zW: -520, staub: false }); show(SCHILD[0], 0, 0, 60, 0); put(lehrerin, 4.2, 0, 61.5, -.6); actuar(lehrerin, L.lt, [[0, { aLx: 2.2, aLe: .6, aLz: .2 }], [.3, { aLx: 2.0, aLe: .9, aLz: -.1 }], [.6, { aLx: 2.2, aLe: .6, aLz: .2 }]], { T: L.T }); cara(lehrerin, L.T, { expr: 'determined' });
  ver(L, V(1.5, 5, 60), [22, .2, .04, 44], [20, .15, .04, 44]); sh(V(0, 0, 60), 30); }, [[.1, 'chalk', .8], [.6, 'chalk', .7]]);
// 26 «auf Schilder am Straßenrand.» fila de letreros en el borde del camino; los niños los leen al pasar
shot(28.6, 'F', null, L => { valle(L, { m: 'day', zW: -520, staub: false }); SCHILD.forEach((s, i) => show(s, 19, 0, 40 + i * 16, -.6)); for (let i = 0; i < 6; i++) { const c = jog(KIDS[i], L, 6 + (i % 3) * 3, 40 + i * 5, 0, 7, i, 'neutral'); c.head.rotation.y = -.6; }
  ver(L, V(11, 5, 62), [30, .45, .12, 46], [27, .4, .12, 46]); sh(V(12, 0, 66), 50); }, [[.1, 'kids_chatter', .6], [.5, 'footsteps_run', .5]]);
// 27 «Wer blinzelt,» un niño trotando parpadea (plano medio, cara clara)
shot(29.73, 'C', null, L => { valle(L, { m: 'day', zW: -520, staub: false }); const c = KIDS[3]; jog(c, L, 0, 40, 0, 7, 0, 'neutral'); cara(c, L.T, { eyes: L.lt > .2 && L.lt < .5 ? 'closed' : 'normal', mouth: 'flat', noBlink: true });
  onBody(c, 12, .1, .06, 40, L.k, 11, .05, 2.6); sh(V(0, 0, 44), 20); badge('tag', 'BLINZELN', W / 2, H * .08, clamp((L.lt - .2) / .3)); }, [[.25, 'blink', .9]]);
// 28 «verpasst das Achter-Einmaleins.» el letrero ya quedó atrás; el niño se gira, confuso: ?
shot(30.39, 'I', null, L => { valle(L, { m: 'day', zW: -520, staub: false }); const c = KIDS[3]; const z = jog(c, L, 0, 46, 0, 7, 0, 'confused').root.position.z; c.head.rotation.y = 1.2; show(SCHILD[0], 5, 0, z - 14, .3);
  ver(L, V(2, 4, z - 6), [26, .3, .08, 46], [24, .25, .08, 46]); sh(V(4, 0, z - 4), 30); badge('q', '?', W / 2, H * .18, clamp((L.lt - .2) / .3)); }, [[.2, 'confused', .7]]);
// 29 «Meine Oma kann nicht mehr joggen.» la Oma trota agotada y sudando (cuerpo entero)
shot(31.61, 'S', null, L => { valle(L, { m: 'day', zW: -520, n: 8 }); jog(oma, L, 0, 40, 0, 4, 0, 'tired', .5); sweat(oma, L.T); onBody(oma, 17, -.3, .08, 40, L.k, 15); sh(V(0, 0, 42), 30); }, [[.1, 'breath_heavy', .7], [.5, 'cough', .4]]);
// 30 «Deshalb reitet sie auf einer Ziege,» la Oma sobre su cabra trotando, feliz (cabra y Oma enteras)
shot(32.86, 'Z', null, L => { valle(L, { m: 'day', zW: -520, n: 8 }); const z = 40 + 7 * L.lt; reiten(oma, ZIEGE, 0, z, 0, L, 4.5, { aLx: .6, aRx: .6, aLe: .9, aRe: .9 }); grin(oma, L.T);
  ver(L, V(0, 4.5, z), [22, .7, .1, 46], [20, .6, .1, 46]); sh(V(0, 0, z), 30); }, [[.05, 'goat', .8], [.4, 'hooves', .6]]);
// 31 «und vor deren Nase hängt ein Apfel an einer Angel.» de lado: la cabra persigue la manzana que cuelga de la caña; la Oma encima
shot(34.41, 'W', null, L => { valle(L, { m: 'day', zW: -520, staub: false }); const z = 40 + 7 * L.lt; reiten(oma, ZIEGE, 0, z, 0, L, 4.5); grin(oma, L.T); ZIEGE.apple.rotation.z = Math.sin(L.T * 4) * .3; ZIEGE.head.rotation.x = Math.sin(L.T * 7) * .12;
  ver(L, V(0, 5.5, z + 2.5), [19, 1.5, .06, 44], [18, 1.45, .06, 44]); sh(V(0, 0, z), 20); badge('red', 'APFEL', W / 2, H * .16, clamp((L.lt - .4) / .3)); }, [[.1, 'goat', .6], [.4, 'chew', .6]]);
// 32 «Und niemand pflanzt Bäume.» un señor trota con un arbolito en maceta y lo mira triste
shot(36.36, 'R', null, L => { valle(L, { m: 'day', zW: -520, n: 10 }); const c = RUN[18]; jog(c, L, 0, 30, 0, 6, 0, 'sad', .6); actuar(c, 0, [[0, { ...runK(L.T, 0, .5), aLx: 1.3, aRx: 1.3, aLe: 1, aRe: 1, headX: .3 }]], { T: L.T }); inHand(APFEL, c, 'R', [-.6, -.6, .4], .35);
  onBody(c, 17, .3, .08, 40, L.k, 15); sh(V(0, 0, 33), 30); }, [[.2, 'sigh', .6]]);
// 33 «Wozu auch?» se encoge de hombros y deja el arbolito en el camino
shot(37.48, 'C', null, L => { valle(L, { m: 'day', zW: -520, n: 10 }); const c = RUN[18]; jog(c, L, 0, 38, 0, 6, 0, 'sad', .5); actuar(c, 0, [[0, { ...runK(L.T, 0, .4), ...GEST.shrug }]], { T: L.T }); show(APFEL, -2, 0, 36, 0, .35);
  onBody(c, 16, -.3, .08, 40, L.k, 15); sh(V(0, 0, 40), 20); badge('q', '?', W / 2, H * .17, clamp((L.lt - .2) / .3)); }, [[.1, 'hmm', .6]]);
// 34 «Du siehst sie ja nie wachsen.» el arbolito queda solo en el camino… y la Walze se lo traga
shot(38.1, 'F', null, L => { const zW = valle(L, { m: 'day', zW: 2, v: 7, n: 26, spread: 40 }); show(APFEL, 0, 0, 14, 0, .6 * (1 - clamp((zW - 12) / 2)));
  ver(L, V(0, 10, 10), [56, 1.1, .1, 48], [52, 1.05, .1, 48]); sh(V(0, 0, 14), 40); }, [[.4, 'crunch', .7], [.5, 'rocks_fall', .5]]);
// 35 «Die Reichen fahren ganz vorne,» plano aéreo muy adelante: el Porsche rojo encabeza la fila
shot(39.21, 'S', null, L => { valle(L, { m: 'day', zW: -900, staub: false }); const z = porsche(L, 0, 400, 0, 2.8); pueblo(L, 0, 330, 20, 24, 60, { seed: 51, v: 7 });
  ver(L, V(0, 0, z - 34), [110, .25, .55, 48], [100, .2, .55, 48]); sh(V(0, 0, z), 60); badge('gold', 'DIE REICHEN', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'engine', .6], [.4, 'birds', .5]]);
// 36 «in einem Porsche Cabrio,» el descapotable rojo entero, contrapicado suave
shot(40.55, 'Z', null, L => { valle(L, { m: 'day', zW: -900, staub: false }); const z = porsche(L, 0, 400, 0, 2.8); ver(L, V(0, 3, z), [24, .5, .06, 44], [22, .4, .06, 44]); sh(V(0, 0, z), 30); }, [[.1, 'engine_rev', .6], [.5, 'sparkle', .6]]);
// 37 «mit zehn Kilometern pro Stunde.» travelling lateral lento: el coche entero, 10 KM/H
shot(41.7, 'W', null, L => { valle(L, { m: 'day', zW: -900, staub: false }); const z = porsche(L, 0, 400, 0, 2.8); ver(L, V(0, 2.5, z), [14, 1.5, .08, 50], [14, 1.45, .08, 50]); sh(V(0, 0, z), 30); tacho(10, clamp((L.lt - .2) / .3)); }, [[.1, 'engine', .5], [.4, 'ding', .5]]);
// 38 «Wer will denn bitte keinen Porsche?» Herr Goldmann sonríe al volante (coche y los dos a la vista)
shot(43.2, 'C', null, L => { valle(L, { m: 'day', zW: -900, staub: false }); const z = porsche(L, 0, 400, 0, 2.8, { e1: 'happy' }); grin(reich, L.T); ver(L, V(-.6, 3, z), [18, .25, .14, 42], [16, .2, .14, 42]); sh(V(0, 0, z), 20); }, [[.2, 'sparkle', .8], [.5, 'chuckle_m', .5]]);
// 39 «Sie trinken Kaffee und sagen,» Frau Goldmann toma café con el meñique levantado
shot(44.51, 'I', null, L => { valle(L, { m: 'day', zW: -900, staub: false }); const z = porsche(L, 0, 400, 0, 2.8, { p2: { aRx: 1.9 + Math.sin(L.T * 2) * .1, aRe: 2.0, headX: -.2 } }); ver(L, V(.6, 3, z), [17, -.3, .14, 42], [15, -.25, .14, 42]); sh(V(0, 0, z), 20); badge('tag', 'KAFFEE', W / 2, H * .16, clamp((L.lt - .2) / .3)); }, [[.2, 'sip', .8], [.6, 'cup_set', .5]]);
// 40 «das haben sie sich verdient.» los dos satisfechos en su coche; el pueblo sudando detrás: VERDIENT
shot(45.85, 'S', null, L => { valle(L, { m: 'day', zW: -900, staub: false }); const z = porsche(L, 0, 400, 0, 2.8, { e1: 'smug', e2: 'smug' }); pueblo(L, 0, z - 30, 12, 22, 20, { seed: 55, expr: 'tired', v: 2.8 });
  ver(L, V(0, 4, z - 10), [38, .12, .16, 46], [34, .1, .16, 46]); sh(V(0, 0, z - 10), 40); badge('gold', 'VERDIENT', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'chuckle_m', .6], [.5, 'ding', .5]]);
