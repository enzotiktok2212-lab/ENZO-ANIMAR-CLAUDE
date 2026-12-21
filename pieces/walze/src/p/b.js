// ===== B: Paul, la pregunta, la noche, la subida y la revelación (46,8 – 92,9 s) =====
// 41 «Und ich?» barrido hacia atrás: al final de todo el pueblo, pegado al polvo, Paul
shot(46.85, 'W', null, L => { valle(L, { m: 'grau', zW: -10, n: 30, spread: 60, steine: 8 }); const z = jog(paul, L, 0, 46, 0, 6.6, 0, 'tired').root.position.z; pueblo(L, 0, 80, 16, 24, 30, { seed: 61 });
  ver(L, V(0, 3, z), [24, .35, .08, 46], [21, .25, .08, 46]); sh(V(0, 0, z), 40); }, [[.05, 'whoosh_soft', .6], [.3, 'breath_run', .6]]);
// 42 «Ich bin Paul,» Paul de cuerpo entero trotando: PAUL
shot(47.32, 'Z', null, L => { valle(L, { m: 'grau', zW: -30, n: 20 }); jog(paul, L, 0, 46, 0, 6.6, 0, 'happy'); grin(paul, L.T); onBody(paul, 16, .2, .08, 40, L.k, 14, .1, 2.6); sh(V(0, 0, 48), 30);
  badge('big', 'PAUL', W / 2, H * .08, clamp((L.lt - .1) / .25)); }, [[.1, 'pop', .7]]);
// 43 «der Langsamste im ganzen Dorf.» de lado: todos le adelantan a Paul (hasta una señora con bastón)
shot(48.1, 'S', null, L => { valle(L, { m: 'grau', zW: -40, n: 16 }); const z = jog(paul, L, 0, 46, 0, 5, 0, 'tired').root.position.z; sweat(paul, L.T);
  for (let i = 0; i < 6; i++) jog(RUN[22 + i], L, (i % 2 ? 4 : -4) + (i % 3), 30 - i * 4, 0, 10, i * 1.3, 'happy');
  ver(L, V(0, 3, z + 4), [24, .6, .1, 46], [22, .55, .1, 46]); sh(V(0, 0, z), 40); badge('red', 'DER LANGSAMSTE', W / 2, H * .15, clamp((L.lt - .3) / .3)); }, [[.1, 'whoosh_soft', .5], [.5, 'laugh_kid', .4]]);
// 44 «Deshalb laufe ich immer ganz hinten,» aéreo sobre el pueblo: Paul el último de todos, con una etiqueta encima
shot(49.62, 'F', null, L => { valle(L, { m: 'grau', zW: -40, n: 26 }); const z = jog(paul, L, 0, 44, 0, 7, 0, 'tired').root.position.z; pueblo(L, 0, 100, 36, 26, 90, { seed: 63 });
  ver(L, V(0, 0, z + 30), [96, .25, .6, 48], [88, .2, .6, 48]); sh(V(0, 0, z + 30), 80); badge3('tag', 'PAUL', hp(paul).add(V(0, 4, 0)), clamp((L.lt - .2) / .3)); }, [[.1, 'crowd_run', .6]]);
// 45 «direkt an der Walze.» Paul trota con la Walze justo detrás (cuerpo entero, la roca llenando el fondo)
shot(51.05, 'I', null, L => { const zW = valle(L, { m: 'grau', zW: 0, n: 30, spread: 40, steine: 10 }); const z = jog(paul, L, 0, 48, 0, 7, 0, 'worried').root.position.z;
  ver(L, V(0, 5, z - 2), [20, .45, .08, 54], [18, .4, .08, 54]); sh(V(0, 0, z), 50); }, [[.05, 'deep_rumble', .9], [.4, 'rocks_fall', .5]]);
// 46 «Mir klebt der Staub im Nacken.» Paul tose, el polvo le cae en la nuca (plano entero, nubecitas a su alrededor)
shot(51.88, 'C', null, L => { valle(L, { m: 'grau', zW: 0, n: 12, spread: 30, steine: 6 }); const z = jog(paul, L, 0, 46, 0, 7, 0, 'tired').root.position.z; actuar(paul, 0, [[0, { ...runK(L.T, 0, .6), headX: .35 + Math.sin(L.T * 14) * .1, aRx: 1.4, aRe: 1.8 }]], { T: L.T });
  dust(V(0, 4.5, z - 1), L.t0, L.T, 10, .5); onBody(paul, 15, .7, .08, 40, L.k, 13, .6, 2.6); sh(V(0, 0, z), 30); }, [[.1, 'cough', .9], [.4, 'dust_puff', .6]]);
// 47 «Aber gerade weil ich so nah dran war,» Paul mira atrás, a la Walze, curioso (de lado: Paul y la roca)
shot(53.16, 'W', null, L => { valle(L, { m: 'grau', zW: 0, n: 20 }); const z = jog(paul, L, 0, 48, 0, 7, 0, 'curious').root.position.z; paul.head.rotation.y = 1.3; cara(paul, L.T, { expr: 'sus' });
  ver(L, V(0, 4, z - 3), [22, .9, .1, 50], [20, .85, .1, 50]); sh(V(0, 0, z), 40); }, [[.2, 'hmm', .5]]);
// 48 «hatte ich eine Frage,» Paul con un gran ? encima
shot(54.7, 'R', null, L => { valle(L, { m: 'grau', zW: -10, n: 14 }); jog(paul, L, 0, 48, 0, 6, 0, 'sus', .7); actuar(paul, 0, [[0, { ...runK(L.T, 0, .5), ...GEST.think }]], { T: L.T });
  onBody(paul, 16, -.2, .08, 40, L.k, 14, -.1, 2.6); sh(V(0, 0, 50), 30); badge('q', '?', W / 2, H * .08, clamp((L.lt - .1) / .25)); }, [[.1, 'question', .7]]);
// 49 «die sich sonst keiner stellte:» el pueblo trota mirando al frente, aburrido; solo Paul mira atrás
shot(55.38, 'S', null, L => { valle(L, { m: 'grau', zW: -60, n: 14 }); const zc = 60 + 7 * L.lt; pueblo(L, 0, 64, 18, 22, 24, { seed: 65, expr: 'tired' }); const z = jog(paul, L, 2, 48, 0, 7, 0, 'sus').root.position.z; paul.head.rotation.y = 2;
  ver(L, V(0, 4, zc - 4), [40, .15, .14, 46], [36, .1, .14, 46]); sh(V(0, 0, zc), 40); }, [[.1, 'crowd_murmur', .4]]);
// 50 «Wer schiebt die Walze eigentlich?» zoom lento: la Walze entera de lado, enorme, y nadie detrás de ella: WER SCHIEBT?
shot(56.67, 'Z', 'slow', L => { valle(L, { m: 'grau', zW: -40, n: 26, spread: 300, ss: 2.5 }); pueblo(L, 0, 60, 30, 26, 80, { seed: 77 });
  ver(L, V(0, 150, -120), [900, 1.15, .06, 50], [700, 1.1, .06, 50], easeIn); sh(V(0, 0, 0), 300); badge('big', 'WER SCHIEBT?', W / 2, H * .15, clamp((L.lt - .3) / .3)); badge('q', '?', W / 2, H * .3, clamp((L.lt - .6) / .3)); }, [[.1, 'mystery', .6]]);
// 51 «Niemand hatte je nachgesehen.» el pueblo entero de espaldas a la Walze, nadie mira atrás (plano general)
shot(58.21, 'F', null, L => { valle(L, { m: 'grau', zW: -40, n: 26 }); const zc = 70 + 7 * L.lt; pueblo(L, 0, zc, 36, 28, 80, { seed: 67, expr: 'neutral' });
  ver(L, V(0, 6, zc), [110, .55, .22, 50], [100, .5, .22, 50]); sh(V(0, 0, zc), 80); badge('red', 'NIEMAND', W / 2, H * .15, clamp((L.lt - .3) / .3)); }, [[.1, 'crowd_run', .6]]);
// 52 «Denn rückwärts gehen ist das Einzige,» el cartel RÜCKWÄRTS VERBOTEN entero al borde del camino
shot(59.5, 'C', null, L => { valle(L, { m: 'grau', zW: -520, n: 12 }); show(SCHILD_RUECK, 0, 0, 100, 0); pueblo(L, 0, 92, 8, 30, 10, { seed: 69 }); RUN.concat(KIDS).forEach(c => { if (c.root.visible && Math.abs(c.root.position.x) < 6) c.root.position.x += Math.sign(c.root.position.x || 1) * 7; });
  ver(L, V(0, 8, 100), [30, 0, .06, 42], [27, 0, .06, 42]); sh(V(0, 0, 100), 30); }, [[.05, 'sign_slam', .8]]);
// 53 «was in diesem Dorf verboten ist.» un niño trota de espaldas para ver la Walze y la maestra le riñe con el dedo: VERBOTEN
shot(60.92, 'W', null, L => { valle(L, { m: 'grau', zW: -520, n: 10 }); const z = 50 + 7 * L.lt; const k = KIDS[4]; put(k, 3, Math.abs(Math.sin(L.T * 11)) * .2, z, PI); actuar(k, 0, [[0, runK(L.T, 1)]], { T: L.T }); cara(k, L.T, { expr: 'shock' });
  jog(lehrerin, L, -3, 50, 0, 7, 2, 'angry'); actuar(lehrerin, 0, [[0, { ...runK(L.T, 2, .5), aRx: 2.4, aRe: .2, aRz: -.2 + Math.sin(L.T * 14) * .15 }]], { T: L.T });
  ver(L, V(0, 3.4, z), [22, .3, .1, 44], [20, .25, .1, 44]); sh(V(0, 0, z), 30); badge('red', 'VERBOTEN', W / 2, H * .15, clamp((L.lt - .1) / .25)); }, [[.1, 'whistle', .7], [.4, 'tsk', .5]]);
// 54 «Also drehte ich mich» noche: Paul se incorpora en su cama con ruedas, despierto (cama y Paul enteros, farolito)
shot(62.44, 'I', null, L => { valle(L, { m: 'night', zW: -520, n: 8, fill: 34 }); const zz = bettZug(L, 4, 0, 40, 0, { pusher: RUN[6], lamp: true }); sit(paul, 0, 3.7, zz + 1.2, 0, L, { aLx: .4, aRx: .4, lLx: 1.4, lRx: 1.4, lLk: .1, lRk: .1, headY: .4 }); cara(paul, L.T, { expr: 'sus' });
  ver(L, V(0, 3.6, zz - 2), [24, .8, .18, 46], [22, .7, .18, 46]); sh(V(0, 0, zz), 30); }, [[.1, 'night_crickets', .7], [.5, 'blanket', .6]]);
// 55 «eines Nachts um,» Paul se baja de la cama y se da la vuelta hacia la Walze, de noche (cuerpo entero)
shot(63.3, 'Z', null, L => { valle(L, { m: 'night', zW: -100, n: 8, fill: 40 }); const zz = bettZug(L, 4, 3, 40, 0, { pusher: RUN[6], lamp: true }); const t = easeInOut(clamp(L.lt / .6));
  put(paul, -8, 0, 40 + 2 * L.lt, lerp(0, PI * .8, t)); actuar(paul, 0, [[0, { aLx: .3, aRx: .3, headY: .3 }]], { T: L.T }); cara(paul, L.T, { expr: 'determined' });
  ver(L, V(-6, 3, 40), [22, PI - .6, .1, 46], [20, PI - .55, .1, 46]); sh(V(0, 0, 40), 30); }, [[.2, 'footsteps_grass', .6], [.6, 'breath_in', .6]]);
// 56 «während alle in ihren Betten geschoben wurden.» noche: la fila de camas con farolillos, todos dormidos, los vecinos empujando
shot(64.14, 'S', null, L => { valle(L, { m: 'night', zW: -520, n: 8, fill: 30 }); for (let i = 0; i < 6; i++) bettZug(L, i, (i % 2 ? 6 : -6), 30 + i * 14, 0, { sleeper: RUN[30 + i], pusher: RUN[24 + i], i, lamp: true });
  ver(L, V(0, 3, 62), [46, .7, .3, 46], [42, .65, .3, 46]); sh(V(0, 0, 66), 60); }, [[.1, 'snore', .6], [.4, 'wheel_roll', .5], [.6, 'night_crickets', .5]]);
// 57 «Ich rannte auf die Walze zu,» de noche Paul corre hacia el extremo de la Walze (la cara lateral con la espiral detrás)
shot(65.82, 'W', null, L => { const zW = valle(L, { m: 'night', zW: -20, v: 0, staub: false, fill: 40 }); const z = zW + 60 - 12 * L.lt; put(paul, 768, Math.abs(Math.sin(L.T * 13)) * .3, z, PI - .3); actuar(paul, 0, [[0, runK(L.T, 0, 1.2)]], { T: L.T }); cara(paul, L.T, { expr: 'determined' });
  ver(L, V(764, 5, z - 6), [30, PI - .9, .08, 54], [28, PI - .85, .08, 54]); sh(V(764, 0, z), 40); }, [[.05, 'footsteps_run', .8], [.4, 'deep_rumble', .5]]);
// 58 «sprang auf einen Stein,» salta a una piedra que sobresale de la cara lateral (Paul y la piedra enteros)
shot(67.08, 'C', null, L => { const zW = -20; valle(L, { m: 'night', zW, v: 0, staub: false, fill: 46 }); const zs = zW - 25; show(SPRUNG, 753, 3, zs, 0); const j = clamp(L.lt / .5);
  put(paul, lerp(764, 754, j), lerp(0, 7, Math.sin(j * PI / 2)) + Math.sin(j * PI) * 2, zs, -PI / 2); actuar(paul, 0, [[0, { aLx: 2.6, aRx: 2.6, aLz: .3, aRz: .3, lLx: 1.2, lLk: 1.4, lRx: -.4, lRk: .6, lean: .3 }]], { T: L.T }); cara(paul, L.T, { expr: 'determined' });
  ver(L, V(758, 6, zs), [26, PI / 2 + .7, .1, 50], [24, PI / 2 + .65, .1, 50]); sh(V(756, 0, zs), 30); }, [[.2, 'jump', .8], [.5, 'land', .8]]);
// 59 «der herausragte,» la piedra le sube con el giro de la Walze; él agarrado, mirando arriba
shot(68.02, 'R', null, L => { const zW = -20; valle(L, { m: 'night', zW, v: 0, staub: false, fill: 46 }); const h = 3 + 8 * L.k, zs = zW - 25 - 4 * L.k; show(SPRUNG, 753, h, zs, 0); put(paul, 754, h + 4, zs, -PI / 2); actuar(paul, 0, [[0, { aLx: 2.8, aRx: 2.8, aLz: .2, aRz: .2, headX: .4 }]], { T: L.T }); cara(paul, L.T, { expr: 'scared' });
  ver(L, V(756, h + 5, zs), [26, PI / 2 + .5, .05, 50], [26, PI / 2 + .45, .05, 50]); sh(V(756, h, zs), 30); }, [[.1, 'stone_grind', .7]]);
// 60 «und kletterte hoch.» grúa: Paul trepa por la cara lateral hacia la cima
shot(68.82, 'F', null, L => { const zW = -20; valle(L, { m: 'night', zW, v: 0, staub: false, fill: 50 }); const h = lerp(60, 160, L.k); put(paul, 751.6, h, zW - 12, -PI / 2);
  actuar(paul, 0, [[0, { aLx: 2.8 + Math.sin(L.T * 9) * .3, aRx: 2.8 - Math.sin(L.T * 9) * .3, lLx: .8 + Math.sin(L.T * 9) * .4, lRx: .8 - Math.sin(L.T * 9) * .4, lLk: 1, lRk: 1, headX: .3 }]], { T: L.T }); cara(paul, L.T, { expr: 'determined' });
  ver(L, V(752, h + 2, zW - 12), [26, PI / 2 + .45, .05, 50], [26, PI / 2 + .45, .05, 50]); sh(V(752, h, zW - 12), 30); }, [[.1, 'ladder_climb', .7], [.5, 'pebble_drop', .5]]);
// 61 «Und von oben sah ich es endlich.» amanecer rosa: Paul de pie en la cima de la Walze, el valle entero abajo
shot(69.86, 'Z', null, L => { const zW = valle(L, { m: 'dusk', zW: -20, v: 0, staub: false }); SUNDISK.position.set(-900, 260, -1400); put(paul, 740, 2 * WALZE.R, zW, PI * .1 + .5); actuar(paul, 0, [[0, { aLx: .2, aRx: .2, headX: .15 }]], { T: L.T }); cara(paul, L.T, { expr: 'shock' });
  ver(L, V(740, 2 * WALZE.R + 3, zW), [24, 1.1, .12, 46], [20, 1.0, .12, 46]); sh(V(740, 2 * WALZE.R, zW), 30); }, [[.1, 'wind_strong', .7], [.5, 'ding_reveal', .6]]);
// 62 «Die Walze war gar nicht aus Stein.» Paul se agacha y quita el polvo: debajo hay hierba con flores
shot(71.38, 'W', null, L => { const zW = valle(L, { m: 'dusk', zW: -20, v: 0, staub: false }); const top = 2 * WALZE.R; put(paul, 740, top + .1, zW - 2.6, 0); actuar(paul, 0, [[0, { crouch: .4, lean: .5, aRx: 1.6 + Math.sin(L.T * 10) * .3, aRe: .4, aLx: 1.2, headX: .5 }]], { T: L.T }); cara(paul, L.T, { expr: 'shock' });
  show(GRASP, 740, top - .05, zW + .6, 0, clamp(L.lt / .5)); dust(V(740, top, zW + .6), L.t0, L.T, 6, .4); ver(L, V(740, top + 2, zW - .5), [16, .7, .3, 44], [14, .6, .3, 44]); sh(V(740, top, zW), 20); }, [[.1, 'brush', .8], [.5, 'ding_reveal', .5]]);
// 63 «Sie war der Boden.» golpe: la cara lateral de la Walze entera: la espiral de capas de suelo
shot(72.59, 'C', 'punch', L => { const zW = valle(L, { m: 'dusk', zW: -20, v: 0, staub: false }); SUNDISK.position.set(-900, 260, -1400); cm([1250, 170, zW + 140, 750, 150, zW, 50], [1200, 165, zW + 130, 750, 150, zW, 50], L.k); sh(V(750, 150, zW), 200); badge('big', 'BODEN', W / 2, H * .15, clamp((L.lt - .2) / .25)); }, [[0, 'impact', .9], [.2, 'deep_rumble', .5]]);
// 64 «Der ganze Boden,» más cerca de la espiral: tierra, hierba y casitas atrapadas
shot(73.46, 'S', null, L => { const zW = valle(L, { m: 'dusk', zW: -20, v: 0, staub: false }); cm([1000, 150, zW + 40, 750, 150, zW, 50], [960, 150, zW + 30, 750, 150, zW, 50], L.k); sh(V(750, 150, zW), 200); }, [[.2, 'earth_rumble', .6]]);
// 65 «den wir hinter uns gelassen hatten,» aéreo detrás de la Walze: solo roca desnuda hasta el horizonte (allí ya no hay suelo)
shot(74.24, 'R', null, L => { const zW = valle(L, { m: 'dusk', zW: -20, v: 0, staub: false }); put(paul, 740, 2 * WALZE.R, zW, PI - .6); cara(paul, L.T, { expr: 'sad' });
  ver(L, V(740, 2 * WALZE.R + 2, zW - 4), [26, PI - 1.1, .25, 54], [24, PI - 1.0, .3, 54]); sh(V(740, 2 * WALZE.R, zW), 30); }, [[.1, 'wind_strong', .5]]);
// 66 «aufgerollt wie ein Teppich.» plano general: la Walze entera con Paul diminuto encima, espiral a la vista: TEPPICH
shot(75.6, 'I', null, L => { const zW = valle(L, { m: 'dusk', zW: -20, v: 0, staub: false }); SUNDISK.position.set(-900, 260, -1400); put(paul, 600, 2 * WALZE.R, zW, 1.4); cm([1500, 260, zW + 600, 400, 150, zW, 46], [1450, 250, zW + 560, 400, 150, zW, 46], L.k); sh(V(600, 300, zW), 40);
  badge('gold', 'WIE EIN TEPPICH', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'paper_unroll', .7]]);
// 67 «Und zwischen den Schichten steckten Häuser,» el corte de capas: en un hueco, casas enteras atrapadas
shot(76.63, 'Z', null, L => { use('SCH'); dusk(); FILL.intensity = 70; FILL.color.setRGB(1, .82, .6); hemi.intensity = 1.3; cm([SCHX - 20, 11, 34, SCHX - 20, 11, -14, 48], [SCHX - 6, 11, 32, SCHX - 6, 11, -14, 48], L.k); sh(V(SCHX - 10, 11, -14), 40); }, [[.1, 'earth_rumble', .6], [.4, 'ding_soft', .5]]);
// 68 «Gärten,» otra capa: jardines con valla blanca y flores
shot(78.21, 'W', null, L => { use('SCH'); dusk(); FILL.intensity = 70; FILL.color.setRGB(1, .82, .6); hemi.intensity = 1.3; cm([SCHX + 40, 27, 26, SCHX + 40, 27, -14, 46], [SCHX + 50, 27, 25, SCHX + 50, 27, -14, 46], L.k); sh(V(SCHX + 45, 27, -14), 40); }, [[.1, 'birds', .4]]);
// 69 «riesige Bäume und Gartenbänke.» capa con árboles y bancos
shot(78.9, 'F', null, L => { use('SCH'); dusk(); FILL.intensity = 70; FILL.color.setRGB(1, .82, .6); hemi.intensity = 1.3; cm([SCHX - 80, 44, 30, SCHX - 80, 44, -14, 48], [SCHX - 66, 44, 29, SCHX - 66, 44, -14, 48], L.k); sh(V(SCHX - 72, 44, -14), 40); }, [[.1, 'leaves', .6], [.5, 'bench_creak', .4]]);
// 70 «Ganze Dörfer,» se aleja: capa sobre capa, todas llenas de pueblos
shot(80.5, 'S', null, L => { use('SCH'); dusk(); FILL.intensity = 50; cm([SCHX, 50, 70, SCHX, 50, -14, 54], [SCHX, 50, 110, SCHX, 50, -14, 54], L.k); sh(V(SCHX, 50, -14), 80); badge('gold', 'GANZE DÖRFER', W / 2, H * .15, clamp((L.lt - .1) / .25)); }, [[.1, 'whoosh_soft', .6]]);
// 71 «von früher,» en sepia: una casa antigua en su hueco con su farol
shot(81.04, 'C', null, L => { use('SCH'); dusk(); FILL.intensity = 60; GRAY = .35; grade.uniforms.sepia.value = .6; cm([SCHX + 120, 61, 24, SCHX + 120, 60, -14, 46], [SCHX + 126, 61, 23, SCHX + 126, 60, -14, 46], L.k); sh(V(SCHX + 122, 60, -14), 40); }, [[.1, 'music_box', .6]]);
// 72 «bevor sie anfing zu rollen.» en sepia: sillas fuera de una casa, como si alguien acabara de levantarse
shot(81.74, 'R', null, L => { use('SCH'); dusk(); FILL.intensity = 60; GRAY = .35; grade.uniforms.sepia.value = .6; cm([SCHX - 150, 78, 24, SCHX - 150, 78, -14, 46], [SCHX - 142, 78, 23, SCHX - 142, 78, -14, 46], L.k); sh(V(SCHX - 146, 78, -14), 40); }, [[.1, 'clock_tick', .6]]);
// 73 «Und dann verstand ich es.» zoom lento a la cara de Paul en lo alto de la Walze
shot(83.01, 'I', 'slow', L => { const zW = valle(L, { m: 'dusk', zW: -20, v: 0, staub: false }); const top = 2 * WALZE.R; put(paul, 740, top, zW + 2, .2); cara(paul, L.T, { expr: 'shock' }); actuar(paul, 0, [[0, { aLx: .2, aRx: .2, headX: -.05 }]], { T: L.T });
  onBody(paul, 16, .1, .06, 42, L.k, 10, .05, 3.2); sh(V(740, top, zW), 20); }, [[.1, 'riser_soft', .5]]);
// 74 «Unten rannte das Dorf weiter,» plano aéreo por delante: Paul diminuto en la cima de la Walze y, abajo, el pueblo que sigue trotando
shot(84.09, 'W', null, L => { const zW = valle(L, { m: 'dusk', zW: -20, v: 0, n: 30 }); const top = 2 * WALZE.R; put(paul, 0, top, zW + 2, .2); cara(paul, L.T, { expr: 'worried' }); pueblo(L, 0, 200, 40, 30, 120, { seed: 71 });
  ver(L, V(0, 150, zW + 160), [520, .55, .12, 56], [500, .5, .12, 56]); sh(V(0, 0, 200), 160); badge3('tag', 'PAUL', V(0, top + 8, zW), 1); }, [[.1, 'crowd_run', .6]]);
// 75 «und mit jedem Schritt schob es den Boden nach hinten,» a ras del suelo: los pies empujan el camino hacia atrás (el suelo se desliza): ← BODEN
shot(85.49, 'Z', null, L => { valle(L, { m: 'day', zW: -100, n: 10 }); bodenZieht(L, 3); const zc = 40; for (let i = 0; i < 6; i++) { const c = RUN[i]; put(c, -7 + (i % 3) * 7, Math.abs(Math.sin(L.T * 11 + i)) * .25, zc + Math.floor(i / 3) * 6, 0); actuar(c, 0, [[0, runK(L.T, i * 1.7)]], { T: L.T }); cara(c, L.T + i, { expr: 'neutral' }); }
  ver(L, V(0, 2.5, zc + 3), [30, .55, .1, 46], [28, .5, .1, 46]); sh(V(0, 0, zc), 30); badge('red', '← BODEN', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'footsteps_run', .8], [.4, 'gravel', .6]]);
// 76 «direkt in die Walze.» de lado: el camino entra en la Walze y se enrolla en el contacto
shot(87.45, 'S', null, L => { const zW = valle(L, { m: 'day', zW: -20, v: 0, n: 20, spread: 40 }); bodenZieht(L, 3); WALZE.set(zW, L.T * .05);
  ver(L, V(0, 30, zW + 20), [110, 1.45, .1, 50], [104, 1.4, .1, 50]); sh(V(0, 0, zW), 80); }, [[.1, 'earth_rumble', .8]]);
// 77 «Niemand schob die Walze.» Paul arriba niega con la cabeza
shot(88.41, 'C', null, L => { const zW = valle(L, { m: 'dusk', zW: -20, v: 0, staub: false }); const top = 2 * WALZE.R; put(paul, 740, top, zW, .3); actuar(paul, 0, [[0, { headY: Math.sin(L.T * 10) * .4, aLx: .2, aRx: .2 }]], { T: L.T }); cara(paul, L.T, { expr: 'shock' });
  onBody(paul, 16, .3, .1, 40, L.k, 14, .2, 2.6); sh(V(740, top, zW), 20); badge('red', 'NIEMAND', W / 2, H * .15, clamp((L.lt - .1) / .25)); }, [[.2, 'hmm', .5]]);
// 78 «Wir zogen sie selbst.» aéreo: el pueblo corriendo y la Walze detrás, unidos: WIR
shot(89.65, 'F', null, L => { const zW = valle(L, { m: 'grau', zW: -40, n: 30, spread: 100 }); const zc = 100 + 7 * L.lt; pueblo(L, 0, zc, 36, 28, 100, { seed: 73 });
  ver(L, V(0, 20, zc - 40), [170, .7, .3, 50], [160, .65, .3, 50]); sh(V(0, 0, zc), 140); badge('big', 'WIR ZIEHEN SIE', W / 2, H * .15, clamp((L.lt - .2) / .3)); }, [[.1, 'deep_rumble', .7]]);
// 79 «Je schneller wir rannten,» el pueblo acelera (sprint, todos con la cara apurada)
shot(90.66, 'W', null, L => { valle(L, { m: 'grau', zW: -60, v: 12, n: 30 }); const zc = 50 + 12 * L.lt; pueblo(L, 0, 50, 22, 24, 30, { seed: 75, v: 12, expr: 'scared', k: 1.3 });
  ver(L, V(0, 4, zc), [40, .3, .1, 46], [36, .25, .1, 46]); sh(V(0, 0, zc), 40); }, [[.1, 'crowd_run', .8], [.3, 'breath_run', .6]]);
// 80 «desto schneller holte sie uns ein.» golpe: la Walze acelera y se les echa encima, polvo y piedras
shot(91.71, 'C', 'punch', L => { valle(L, { m: 'grau', zW: -36, v: 16, n: 40, spread: 80, ss: 1.4, steine: 20 }); const zc = 50 + 12 * L.lt; pueblo(L, 0, 50, 22, 24, 30, { seed: 75, v: 12, expr: 'scared', k: 1.3 });
  ver(L, V(0, 8, zc - 6), [46, .4, .08, 58], [40, .35, .08, 58]); sh(V(0, 0, zc), 60); }, [[0, 'impact_big', .9], [.2, 'rocks_fall', .8], [.4, 'crowd_panic', .5]]);
