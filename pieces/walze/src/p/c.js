// ===== C: el grito, el fracaso, el 3-2-1 y el pueblo que se para (92,9 – 135,2 s) =====
// 81 «Ich kletterte runter und schrie:» Paul baja deslizándose por la cara lateral y aterriza en la hierba
shot(92.95, 'W', null, L => { const zW = valle(L, { m: 'day', zW: -20, v: 0, staub: false }); const h = Math.max(0, 50 * (1 - L.k * 1.5)); put(paul, h > 0 ? 751.6 : 754, h, zW - 12, -PI / 2);
  actuar(paul, 0, [[0, h > 0 ? { aLx: 2.6, aRx: 2.6, aLz: .4, aRz: .4, lLx: .6, lRx: .6, headX: .3 } : { crouch: .3, aLx: .8, aRx: .8 }]], { T: L.T }); cara(paul, L.T, { expr: 'determined' });
  ver(L, V(753, Math.max(4, h + 2), zW - 12), [30, PI / 2 + .5, .06, 50], [26, PI / 2 + .45, .06, 50]); sh(V(753, h, zW - 12), 30); }, [[.1, 'slide', .7], [.6, 'land', .8]]);
// 82 «„Bleibt stehen!» Paul grita con las manos en la boca al pueblo que pasa
shot(94.23, 'C', 'punch', L => { valle(L, { m: 'day', zW: -300, n: 10 }); const z = jog(paul, L, 0, 40, PI * .02, 6, 0, 'angry', .4).root.position.z; actuar(paul, 0, [[0, { aLx: 1.5, aRx: 1.5, aLz: -.5, aRz: -.5, aLe: 2.0, aRe: 2.0, headX: .15 }]], { T: L.T }); talk(paul, L.T, 94.2, 95.5, 'angry');
  pueblo(L, 0, 24, 14, 26, 14, { seed: 81 }); onBody(paul, 16, .15, .06, 42, L.k, 14); sh(V(0, 0, z), 30); badge('red', 'BLEIBT STEHEN!', W / 2, H * .15, clamp(L.lt / .2)); }, [[.05, 'shout_kid', .6]]);
// 83 «Es liegt an uns!“» Paul señala a la Walze detrás; los corredores lo miran al pasar
shot(94.87, 'Z', null, L => { valle(L, { m: 'day', zW: -200, n: 12 }); const z = jog(paul, L, 0, 44, 0, 6, 0, 'angry', .4).root.position.z; actuar(paul, 0, [[0, { ...GEST.point, aRz: -.3 }]], { T: L.T }); paul.root.rotation.y = .5; talk(paul, L.T, 94.8, 95.5, 'angry');
  pueblo(L, 0, 26, 12, 26, 10, { seed: 83 }); ver(L, V(0, 4, z - 4), [32, .5, .1, 48], [28, .4, .1, 48]); sh(V(0, 0, z), 40); }, [[.1, 'shout_kid', .5]]);
// 84 «Aber sie lachten nur.» el pueblo pasa trotando y se ríe de él
shot(95.7, 'F', null, L => { valle(L, { m: 'day', zW: -520, n: 10 }); const zc = 50 + 7 * L.lt; for (let i = 0; i < 8; i++) { const c = jog(RUN[i + 2], L, -8 + (i % 4) * 5, 44 + Math.floor(i / 4) * 6, 0, 7, i, 'happy'); laughF(c, L.T + i); actuar(c, 0, [[0, { ...runK(L.T, i, .6), aLx: .9, aLe: 1.6, headX: -.2 }]], { T: L.T }); }
  ver(L, V(0, 3.5, zc), [34, .2, .1, 46], [31, .15, .1, 46]); sh(V(0, 0, zc), 40); }, [[.1, 'crowd_laugh', .8]]);
// 85 «Einer rief:» Bernd se gira trotando y le apunta con el dedo
shot(96.56, 'S', null, L => { valle(L, { m: 'day', zW: -520, n: 8 }); jog(bernd, L, 0, 50, 0, 6, 0, 'smug', .6); actuar(bernd, 0, [[0, { ...runK(L.T, 0, .5), ...GEST.point }]], { T: L.T }); grin(bernd, L.T);
  onBody(bernd, 16, .2, .08, 42, L.k, 14); sh(V(0, 0, 52), 30); }, [[.1, 'hey', .6]]);
// 86 «„Bleib du doch zuerst stehen!“» Bernd se burla, con su bocadillo
shot(96.96, 'C', null, L => { valle(L, { m: 'day', zW: -520, n: 8 }); jog(bernd, L, 0, 52, 0, 6, 0, 'smug', .6); actuar(bernd, 0, [[0, { ...runK(L.T, 0, .5), aRx: 1.2, aRe: 1.4, aLx: .4 }]], { T: L.T }); talk(bernd, L.T, 96.9, 98.1, 'smug');
  onBody(bernd, 15, -.25, .08, 42, L.k, 13); sh(V(0, 0, 54), 30); badge('bubble', 'Bleib du doch zuerst stehen!', W / 2, H * .07, clamp((L.lt - .05) / .2)); }, [[.1, 'laugh_m', .6]]);
// 87 «Also blieb ich stehen.» Paul se planta en medio del camino, decidido; los demás le pasan
shot(98.12, 'Z', null, L => { valle(L, { m: 'day', zW: -300, n: 10 }); put(paul, 0, 0, 40, 0); actuar(paul, L.lt, [[0, runK(L.T, 0, .5)], [.2, { ...GEST.fists, lLx: .1, lRx: -.1, crouch: .05 }, { dur: .2 }]], { T: L.T }); cara(paul, L.T, { expr: 'determined' });
  for (let i = 0; i < 6; i++) jog(RUN[10 + i], L, (i % 2 ? 6 : -6) + (i % 3), 30 - i * 3, 0, 7, i, 'shock'); onBody(paul, 18, .3, .1, 42, L.k, 16); sh(V(0, 0, 40), 30); }, [[.2, 'step_stop', .8], [.5, 'whoosh_soft', .5]]);
// 88 «Doch die anderen rannten weiter,» Paul solo y quieto; el pueblo se aleja corriendo
shot(99.08, 'W', null, L => { valle(L, { m: 'day', zW: -200, n: 10 }); put(paul, 0, 0, 40, PI); actuar(paul, 0, [[0, { aLx: .2, aRx: .2, headX: .1 }]], { T: L.T }); cara(paul, L.T, { expr: 'sad' }); pueblo(L, 0, 80, 24, 26, 40, { seed: 85 });
  ver(L, V(0, 3, 60), [56, 2.8, .2, 48], [52, 2.85, .2, 48]); sh(V(0, 0, 60), 60); }, [[.1, 'crowd_run', .6]]);
// 89 «und die Walze kam genauso schnell.» zoom lento: la Walze enorme viene hacia Paul, que está quieto
shot(100.06, 'I', 'slow', L => { const zW = valle(L, { m: 'grau', zW: -40, v: 9, n: 34, spread: 60, steine: 12 }); put(paul, 0, 0, 40, PI * .05); actuar(paul, 0, [[0, { ...GEST.brace, ...shiver(L.T, .4) }]], { T: L.T }); cara(paul, L.T, { expr: 'scared' });
  ver(L, V(0, 6, 34), [44, .4, .05, 56], [32, .3, .05, 54], easeIn); sh(V(0, 0, 40), 50); }, [[.1, 'deep_rumble', 1]]);
// 90 «Ich sprang gerade noch zur Seite.» Paul se tira de lado a la hierba; la Walze pasa rozándole (polvo detrás)
shot(101.59, 'C', 'punch', L => { const zW = valle(L, { m: 'grau', zW: -10, v: 8, n: 16, spread: 40, steine: 8 }); const t = clamp(L.lt / .4); put(paul, lerp(2, 12, easeOut(t)), Math.sin(t * PI) * 2, 46, -PI / 2); paul.root.rotation.z = -t * 1.2;
  actuar(paul, 0, [[0, { aLx: 2.6, aRx: 2.6, lLx: .8, lRx: -.4 }]], { T: L.T }); cara(paul, L.T, { expr: 'shock' }); ver(L, V(8, 3, 46), [22, -.2, .1, 50], [20, -.25, .1, 50]); sh(V(8, 0, 46), 30); }, [[0, 'impact_big', .9], [.2, 'dive_whoosh', .7], [.5, 'land', .7]]);
// 91 «Da wurde mir klar:» Paul sentado en la hierba, lleno de polvo, pensando
shot(102.89, 'R', null, L => { valle(L, { m: 'day', zW: -520, n: 10 }); sit(paul, 11, .6, 46, -.3, L, { aLx: .6, aRx: 1.5, aRe: 2.0, headX: .15 }); cara(paul, L.T, { expr: 'sus' });
  ver(L, V(11, 2, 46), [16, -.3, .12, 44], [14, -.25, .12, 44]); sh(V(11, 0, 46), 20); }, [[.2, 'hmm', .6]]);
// 92 «Einer allein reicht nicht.» plano general: un solo Paul parado, diminuto, frente a la Walze: 1
shot(103.73, 'F', null, L => { const zW = valle(L, { m: 'grau', zW: -60, v: 7, n: 26 }); put(paul, 0, 0, 60, PI); actuar(paul, 0, [[0, { aLx: .2, aRx: .2 }]], { T: L.T }); cara(paul, L.T, { expr: 'sad' });
  ver(L, V(0, 12, 50), [80, .5, .12, 56], [74, .45, .12, 56]); sh(V(0, 0, 50), 80); badge('red', 'EINER = ZU WENIG', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'deep_rumble', .5]]);
// 93 «Wir müssen alle gleichzeitig stehen bleiben.» la idea: todo el pueblo parado a la vez en una línea (en sueño, tono claro)
shot(104.87, 'S', null, L => { valle(L, { m: 'day', zW: -300, staub: false }); GRAY = .7; for (let i = 0; i < 26; i++) { const c = (i < 20 ? RUN[i] : KIDS[i - 20]); put(c, -30 + (i % 13) * 5, 0, 50 + Math.floor(i / 13) * 5, PI); actuar(c, 0, [[0, { aLx: .1, aRx: .1 }]], { T: L.T }); cara(c, L.T + i, { expr: 'determined' }); }
  put(paul, 0, 0, 44, PI); cara(paul, L.T, { expr: 'determined' }); ver(L, V(0, 3, 50), [70, .2, .25, 46], [64, .15, .25, 46]); sh(V(0, 0, 50), 60); badge('gold', 'ALLE ZUSAMMEN', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'dream', .6], [.5, 'chime', .5]]);
// 94 «Deshalb zählte ich ab da jeden Morgen,» amanecer: Paul se pone delante del pueblo, de cara a la Walze
shot(106.67, 'Z', null, L => { const zW = valle(L, { m: 'dawn', zW: -140, n: 14 }); SUNDISK.position.set(0, 320 + 60 * L.k, -1400); put(paul, 0, 0, 40, PI * .9); actuar(paul, 0, [[0, { aLx: .3, aRx: .3 }]], { T: L.T }); cara(paul, L.T, { expr: 'determined' }); pueblo(L, 0, 80, 16, 26, 30, { seed: 87 });
  ver(L, V(0, 4, 40), [22, PI - .5, .08, 48], [20, PI - .45, .08, 48]); sh(V(0, 0, 44), 40); }, [[.1, 'birds_morning', .7], [.5, 'rooster', .5]]);
// 95 «wenn hinter der Walze die Sonne aufging,» plano general: el sol asoma por encima de la Walze; el pueblo delante, diminuto
shot(108.45, 'W', null, L => { const zW = valle(L, { m: 'dawn', zW: -140, n: 12 }); SUNDISK.position.set(60, 900 + 160 * L.k, -1500); SUNDISK.scale.set(520, 520, 1); put(paul, 0, 0, 40, PI); cara(paul, L.T, { expr: 'warm' }); pueblo(L, 0, 80, 26, 26, 50, { seed: 89 });
  cm([0, 10, 640, 0, 210, -140, 58], [0, 10, 620, 0, 220, -140, 58], L.k); sh(V(0, 0, 40), 120); }, [[.1, 'sunrise_swell', .7]]);
// 96 «ganz laut:» Paul coge aire, manos a la boca
shot(109.93, 'C', null, L => { valle(L, { m: 'dawn', zW: -300, n: 10 }); put(paul, 0, 0, 40, .1); actuar(paul, 0, [[0, { aLx: 1.5, aRx: 1.5, aLz: -.5, aRz: -.5, aLe: 2.0, aRe: 2.0, lean: -.1, headX: .15 }]], { T: L.T }); cara(paul, L.T, { expr: 'determined', mouth: 'o' });
  onBody(paul, 15, .15, .06, 42, L.k, 13); sh(V(0, 0, 40), 30); }, [[.1, 'breath_in', .8]]);
// 97 «„Drei.» 3
shot(110.33, 'F', 'punch', L => { valle(L, { m: 'dawn', zW: -300, n: 10 }); put(paul, 0, 0, 40, .1); actuar(paul, 0, [[0, { aLx: 1.5, aRx: 1.5, aLz: -.5, aRz: -.5, aLe: 2.0, aRe: 2.0, headX: .15 }]], { T: L.T }); talk(paul, L.T, 110.3, 110.7, 'angry');
  onBody(paul, 15, -.2, .06, 42, L.k, 13); sh(V(0, 0, 40), 30); badge('big', '3', W / 2, H * .17, clamp(L.lt / .12), 1, 1.6); }, [[0, 'count', .8]]);
// 98 «Zwei.» 2
shot(110.73, 'Z', 'punch', L => { valle(L, { m: 'dawn', zW: -300, n: 10 }); put(paul, 0, 0, 40, .1); actuar(paul, 0, [[0, { aLx: 1.5, aRx: 1.5, aLz: -.5, aRz: -.5, aLe: 2.0, aRe: 2.0, headX: .15 }]], { T: L.T }); talk(paul, L.T, 110.7, 111.2, 'angry');
  onBody(paul, 13, .3, .06, 42, L.k, 11.5); sh(V(0, 0, 40), 30); badge('big', '2', W / 2, H * .17, clamp(L.lt / .12), 1, 1.6); }, [[0, 'count', .8]]);
// 99 «Eins.“» 1
shot(111.23, 'C', 'punch', L => { valle(L, { m: 'dawn', zW: -300, n: 10 }); put(paul, 0, 0, 40, .1); actuar(paul, 0, [[0, { aLx: 1.5, aRx: 1.5, aLz: -.5, aRz: -.5, aLe: 2.0, aRe: 2.0, headX: .15 }]], { T: L.T }); talk(paul, L.T, 111.2, 111.7, 'angry');
  onBody(paul, 11, 0, .06, 42, L.k, 10); sh(V(0, 0, 40), 30); badge('big', '1', W / 2, H * .17, clamp(L.lt / .12), 1, 1.6); }, [[0, 'count', .9]]);
// 100 «Und blieb einen Schritt lang stehen.» Paul planta los pies; polvo bajo sus zapatillas
shot(111.66, 'S', null, L => { valle(L, { m: 'dawn', zW: -200, n: 12 }); put(paul, 0, 0, 40, PI * .05); actuar(paul, 0, [[0, { ...GEST.fists, lLx: .15, lRx: -.15 }]], { T: L.T }); cara(paul, L.T, { expr: 'determined' }); dust(V(0, 0, 40), L.t0, L.T, 6, .5);
  ver(L, V(0, 3, 40), [20, .9, .05, 44], [18, .85, .05, 44]); sh(V(0, 0, 40), 30); badge('tag', '1 SCHRITT', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'step_stop', .9]]);
// 101 «Am ersten Morgen stand ich allein.» Paul solo parado; el pueblo le esquiva trotando: TAG 1
shot(112.92, 'I', null, L => { valle(L, { m: 'dawn', zW: -200, n: 12 }); put(paul, 0, 0, 40, PI * .05); actuar(paul, 0, [[0, GEST.fists]], { T: L.T }); cara(paul, L.T, { expr: 'determined' }); for (let i = 0; i < 8; i++) jog(RUN[i], L, (i % 2 ? 7 : -7) + (i % 3) * 2, 26 - i * 3, 0, 7, i, 'neutral');
  ver(L, V(0, 3, 40), [34, .3, .2, 46], [31, .25, .2, 46]); sh(V(0, 0, 40), 40); badge('gold', 'TAG 1', W / 2, H * .15, clamp((L.lt - .1) / .25)); }, [[.1, 'footsteps_run', .6], [.3, 'ding', .5]]);
// 102 «Am zweiten blieb Lotta aus meiner Straße mit mir stehen.» Lotta se para a su lado y le da la mano: TAG 2
shot(114.26, 'W', null, L => { valle(L, { m: 'dawn', zW: -200, n: 12 }); put(paul, -1.8, 0, 40, PI * .05); put(lotta, 1.8, 0, 40, -PI * .05); actuar(paul, 0, [[0, { aLx: .3, aRx: .5, aRz: -.4 }]], { T: L.T }); actuar(lotta, 0, [[0, { aLx: .5, aLz: .4, aRx: .3 }]], { T: L.T }); grin(paul, L.T); grin(lotta, L.T);
  for (let i = 0; i < 6; i++) jog(RUN[8 + i], L, (i % 2 ? 8 : -8) + (i % 3), 26 - i * 3, 0, 7, i, 'neutral'); ver(L, V(0, 2.6, 40), [24, .3, .1, 44], [21, .25, .1, 44]); sh(V(0, 0, 40), 30); badge('gold', 'TAG 2', W / 2, H * .15, clamp((L.lt - .1) / .25)); }, [[.1, 'ding', .5], [.4, 'hand_squeeze', .5]]);
// 103 «Am dritten stieg sogar meine Oma von ihrer Ziege.» la Oma se baja de la cabra y se pone con ellos: TAG 3
shot(116.39, 'Z', null, L => { valle(L, { m: 'dawn', zW: -200, n: 10 }); const t = clamp(L.lt / .8); put(paul, -4, 0, 40, PI * .05); put(lotta, -1, 0, 40, 0); grin(paul, L.T); grin(lotta, L.T); show(ZIEGE, 6, 0, 41, -.4); trab(ZIEGE, 0, 1, 0);
  put(oma, lerp(4.5, 2.8, t), lerp(2.6, 0, easeIn(t)), 40, -.2); actuar(oma, 0, [[0, t < 1 ? { lLx: .6, lRx: .3, aLx: .8, aRx: .8 } : { aLx: .3, aRx: .3 }]], { T: L.T }); grin(oma, L.T);
  ver(L, V(1, 2.6, 40), [26, .35, .1, 44], [23, .3, .1, 44]); sh(V(0, 0, 40), 30); badge('gold', 'TAG 3', W / 2, H * .15, clamp((L.lt - .1) / .25)); }, [[.1, 'goat', .6], [.5, 'land', .5]]);
// 104 «Und genau da passierte etwas:» zoom lento de lado: los tres plantados frente a la Walze; algo cambia
shot(118.7, 'F', 'slow', L => { valle(L, { m: 'dawn', zW: -60, v: 3, n: 14 }); [paul, lotta, oma].forEach((c, i) => { put(c, -3 + i * 3, 0, 40, PI); cara(c, L.T + i, { expr: 'shock' }); });
  ver(L, V(0, 30, 10), [110, 1.2, .08, 56], [70, 1.15, .06, 54], easeIn); sh(V(0, 0, 40), 60); }, [[.1, 'riser_soft', .5]]);
// 105 «Mit jedem, der stehen blieb,» uno a uno más gente se para y se pone en fila con ellos
shot(120.2, 'S', null, L => { valle(L, { m: 'dawn', zW: -200, n: 10 }); const n = 3 + Math.floor(L.k * 7); [paul, lotta, oma].forEach((c, i) => { put(c, -3 + i * 3, 0, 40, PI * .05); grin(c, L.T + i); });
  for (let i = 0; i < 10; i++) { const c = RUN[i]; if (i < n) { put(c, (i % 2 ? 1 : -1) * (6 + Math.floor(i / 2) * 3), 0, 40 + (i % 3), PI * .05); actuar(c, 0, [[0, { aLx: .2, aRx: .2 }]], { T: L.T }); cara(c, L.T + i, { expr: 'determined' }); } else jog(c, L, (i % 2 ? 7 : -7), 24 - i * 2, 0, 7, i, 'neutral'); }
  ver(L, V(0, 3, 40), [40, .3, .15, 46], [36, .25, .15, 46]); sh(V(0, 0, 40), 40); }, [[.2, 'step_stop', .6], [.6, 'step_stop', .6]]);
// 106 «rollte die Walze ein kleines bisschen langsamer.» la Walze de lado gira más despacio, menos polvo: LANGSAMER
shot(121.35, 'W', null, L => { valle(L, { m: 'dawn', zW: -40, v: 3, n: 12, spread: 60, ss: .7 }); ver(L, V(0, 80, -40), [500, 1.2, .1, 50], [480, 1.18, .1, 50]); sh(V(0, 0, 0), 200); badge('green', '▼ LANGSAMER', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'machine_stop', .5], [.4, 'deep_rumble', .4]]);
// 107 «Alle hörten es.» corredores que se giran con la mano en la oreja, sorprendidos
shot(123.31, 'C', null, L => { valle(L, { m: 'dawn', zW: -300, n: 10 }); for (let i = 0; i < 5; i++) { const c = jog(RUN[14 + i], L, -8 + i * 4, 44 + (i % 2) * 3, 0, 4, i, 'shock', .5); actuar(c, 0, [[0, { ...runK(L.T, i, .4), ...GEST.listen }]], { T: L.T }); }
  ver(L, V(0, 3.5, 48), [28, .15, .1, 46], [26, .1, .1, 46]); sh(V(0, 0, 48), 30); }, [[.1, 'crowd_ooh', .6]]);
// 108 «Plötzlich waren wir zwölf.» doce parados en fila con Paul delante: 12
shot(124.12, 'F', 'punch', L => { valle(L, { m: 'dawn', zW: -200, n: 10 }); const g = [paul, lotta, oma, ...RUN.slice(0, 9)]; g.forEach((c, i) => { put(c, -16.5 + i * 3, 0, 40 + (i % 2) * 2, PI * .05); actuar(c, 0, [[0, { aLx: .2, aRx: .2 }]], { T: L.T }); grin(c, L.T + i); });
  ver(L, V(0, 3, 41), [44, .15, .12, 46], [40, .1, .12, 46]); sh(V(0, 0, 40), 40); badge('big', '12', W / 2, H * .15, clamp(L.lt / .15), 1, 1.4); }, [[0, 'impact', .6], [.2, 'crowd_cheer_small', .5]]);
// 109 «Dann dreihundert.» aéreo: cientos parados en el valle: 300
shot(125.27, 'Z', null, L => { valle(L, { m: 'dawn', zW: -200, n: 10, staub: false }); const all = [...RUN, ...KIDS, paul, lotta, oma]; all.forEach((c, i) => { put(c, -28 + (i % 12) * 5 + (Math.floor(i / 12) % 2) * 2, 0, 40 + Math.floor(i / 12) * 6, PI * .05); actuar(c, 0, [[0, { aLx: .2, aRx: .2 }]], { T: L.T }); cara(c, L.T + i, { expr: 'determined' }); });
  ver(L, V(0, 0, 54), [110, .2, .7, 48], [100, .15, .7, 48]); sh(V(0, 0, 54), 60); badge('big', '300', W / 2, H * .15, clamp(L.lt / .2), 1, 1.4); }, [[.1, 'crowd_murmur', .7], [.3, 'ding', .5]]);
// 110 «Ein Video davon bekam auf TikTok» un niño, de espaldas a cámara, graba con el móvil a Paul, Lotta y la Oma parados
shot(126.08, 'W', null, L => { valle(L, { m: 'dawn', zW: -200, staub: false }); const k = KIDS[5]; put(k, 0, 0, 30, PI); actuar(k, 0, [[0, { aRx: 1.7, aLx: 1.7, aRe: .6, aLe: .6, aRz: .2, aLz: .2 }]], { T: L.T }); cara(k, L.T, { expr: 'happy' }); inHand(HANDY, k, 'R', [-.4, .6, -.8], 1); HANDY.S.draw(.05, L.T); HANDY.rotation.y = PI;
  [paul, lotta, oma, ...RUN.slice(0, 6)].forEach((c, i) => { put(c, -12 + i * 3, 0, 16, 0); grin(c, L.T + i); }); ver(L, V(0, 3, 22), [28, .25, .15, 46], [26, .2, .15, 46]); sh(V(0, 0, 22), 30); badge('red', 'TIKTOK', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'camera_beep', .6]]);
// 111 «vierzig Millionen Aufrufe.» la pantalla del móvil entera: el contador sube a 40 Mio.
shot(127.32, 'C', 'punch', L => { use('ZIM'); inside(1, 40); show(HANDY, ZIMX, 6, 0, 0, 3.4); HANDY.S.draw(clamp(L.lt / .9), L.T); cm([ZIMX, 6, 12.5, ZIMX, 6, 0, 40], [ZIMX, 6, 11.5, ZIMX, 6, 0, 40], L.k); badge('gold', '40 MIO.', W / 2, H * .1, clamp((L.lt - .7) / .3)); }, [[0, 'notif', .7], [.3, 'counter_fast', .7], [.9, 'ding_good', .7]]);
// 112 «Und sogar das Fernsehen kam.» el equipo de la tele llega: cámara en trípode, reportera con micrófono
shot(128.6, 'S', null, L => { valle(L, { m: 'day', zW: -400, staub: false }); show(KAM, 3, 0, 30, -.2); put(kamera, 3.6, 0, 26.5, -.2); actuar(kamera, 0, [[0, { aLx: 1.7, aRx: 1.7, aLe: .4, aRe: .4, headX: .1 }]], { T: L.T }); cara(kamera, L.T, { expr: 'neutral' });
  put(reporterin, -2.5, 0, 34, .5); actuar(reporterin, 0, [[0, { aRx: 1.6, aRe: 1.7, aRz: -.2 }]], { T: L.T }); talk(reporterin, L.T, 128.6, 130, 'happy'); inHand(MIK, reporterin, 'R', [0, .6, .3], 1);
  ver(L, V(0, 3, 30), [26, .9, .12, 46], [24, .8, .12, 46]); sh(V(0, 0, 30), 30); badge('red', 'TV', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'van_door', .6], [.5, 'camera_click', .5]]);
// 113 «In den Nachrichten hieß es:» la tele entera, en el salón de una casa: noticias en directo
shot(130.11, 'F', null, L => { use('ZIM'); inside(1, 40); show(TV, ZIMX - 2, 8, -10, 0); TV.S.draw(1, L.T); cm([ZIMX + 2, 7, 12, ZIMX - 2, 7.5, -10, 46], [ZIMX + 1, 7, 10, ZIMX - 2, 7.5, -10, 46], L.k); }, [[.1, 'tv_news', .7]]);
// 114 «„Das Dorf, das nicht mehr rennt.“» la pantalla con el rótulo DAS DORF, DAS NICHT MEHR RENNT
shot(131.08, 'Z', null, L => { use('ZIM'); inside(1, 40); show(TV, ZIMX - 2, 8, -10, 0); TV.S.draw(1, L.T); cm([ZIMX - 2, 7.6, 2, ZIMX - 2, 7.6, -10, 46], [ZIMX - 2, 7.6, 1, ZIMX - 2, 7.6, -10, 46], L.k); }, [[.1, 'news_sting', .7]]);
// 115 «Und die Reichen hielten ihren Porsche an,» el Porsche frena; los ricos se miran
shot(132.39, 'W', null, L => { valle(L, { m: 'day', zW: -900, staub: false }); const v = lerp(2.8, 0, easeOut(clamp(L.lt / .8))); const z = porsche(L, 0, 400, 0, v, { e1: 'shock', e2: 'shock' }); PORSCHE.rotation.x = Math.sin(clamp(L.lt / .8) * PI) * -.02;
  ver(L, V(0, 3, z), [24, .5, .08, 44], [22, .45, .08, 44]); sh(V(0, 0, z), 30); }, [[.1, 'brakes_squeak', .8]]);
// 116 «um zu sehen, was los war.» se bajan las gafas de sol y se giran a mirar atrás
shot(134.08, 'C', null, L => { valle(L, { m: 'day', zW: -900, staub: false }); const z = porsche(L, 0, 400, 0, 0, { e1: 'shock', e2: 'shock', p1: { headY: 1.2, aRx: 2.4, aRe: 2.2 }, p2: { headY: -1.2, aRx: 2.4, aRe: 2.2 }, cup: false });
  ver(L, V(0, 4, z), [17, .3, .12, 44], [15, .25, .12, 44]); sh(V(0, 0, z), 20); badge('q', '?', W / 2, H * .14, clamp((L.lt - .2) / .3)); }, [[.1, 'glasses', .5], [.4, 'hmm', .5]]);
