// ---------- b: los buscadores y mi plan (22,9 – 40,7 s) ----------
const ME0 = V(0, 0, -112);
// 20 «Deshalb reisen jeden Morgen»: por la mañana llega el autobús a la parada y bajan buscadores con pala
shot(wt('Deshalb'), 'R', null, L => { stadt(L, { morning: true }); show(BUS, 9, 0, 74, 0, 1); crowdAt(L, 0, 66, 7, 2, 4.5, 11, { mode: i => i % 3 ? 'walk' : 'wave', ry: PI - .5, jit: .2, full: true, speed: 2.4 }); shovels();
  cm([-12, 7, 46, 3, 4.5, 68, 46], [-10, 6.5, 49, 3, 4.5, 68, 46], L.k); sh(V(12, 0, 68), 40); }, [[0, 'bus_door', .45], [.3, 'steps', .4]]);
// 21 «Hunderte Schatzsucher an,»: la calle llena de buscadores con palas camino del Berg
shot(wt('Hunderte'), 'W', null, L => { stadt(L, { morning: true, glint: .5 }); crowdAt(L, 0, -40, 22, 2, 17, 7, { mode: 'walk', ry: PI, jit: .15, full: true, speed: 3 }); shovels();
  badge('gold', 'HUNDERTE', W * .5, H * .17, clamp(L.lt / .25));
  cm([24, 26, 10, 0, 8, -70, 48], [20, 22, -2, 0, 10, -80, 48], L.k); sh(V(0, 0, -40), 60); }, [[0, 'crowd_run', .35], [.2, 'shovel', .3]]);
// 22 «alle mit demselben Traum:»: tres buscadores miran al Berg soñando; burbuja con la dorada
shot(wt('alle', 1, 25), 'I', null, L => { stadt(L, { morning: true }); [EX[0], EX[1], EX[2]].forEach((c, i) => { put(c, (i - 1) * 3.6, 0, -150 - Math.abs(i - 1) * 1.2, (i - 1) * -.25); actuar(c, L.lt, [[0, { aLx: 1.3, aRx: 1.3, aLz: -.2, aRz: -.2, aLe: 1.9, aRe: 1.9, headX: -.25, headZ: (i - 1) * .15 }]], { T: L.T + i }); cara(c, L.T + i, { eyes: 'happy', mouth: 'smile' }); }); shovels();
  denkBlase(V(0, 9, -150), (L.lt - .15) / .3, L.T);
  orbit(V(0, 4.4, -150), lerp(18, 16, L.k), 0, .1, 44); sh(V(0, 0, -150), 30); }, [[0, 'dream', .45], [.2, 'sigh_happy', .4]]);
// 23 «die goldene.»: la dorada gira sobre sí misma, brillando
shot(wt('die', 1, 26), 'F', 'punch', L => { gipf(L); gold(L, GIX, 0, 0, L.lt * 9, 1.6, { rays: 1.2, mode: 'cheer' }); orbit(V(GIX, 5.2, 0), 19, 0, .18, 44); sh(V(GIX, 0, 0), 40); }, [[0, 'sparkle', .6], [.1, 'spin', .4]]);
// 24 «Ein alter Mann sucht sie»: Opa Kuno revuelve entre las patatas, sudando
shot(wt('Ein', 1, 26.8), 'S', null, L => { hang(L); put(alt, LAX, 0, 2, .15); const d = Math.sin(L.T * 6); actuar(alt, L.lt, [[0, { aRx: 1.0 + d * .4, aLx: 1.0 - d * .4, aRe: .6, aLe: .6, lean: .45, crouch: .3, lLx: .4, lRx: -.1, lLk: .5, lRk: .3, headX: .3 }]], { T: L.T }); cara(alt, L.T, { expr: 'tired', mouth: 'grimace' }); sweat(alt, L.T, 2);
  onBody(alt, 17, .1, .2, 44, L.k, 14.5); sh(V(LAX, 0, 2), 30); }, [[0, 'rummage', .45], [.5, 'breath_heavy', .35]]);
// 25 «schon seit 31 Jahren.»: su cara cansada y la barba larguísima; 31 años
shot(wt('schon', 1, 27.5), 'C', null, L => { hang(L, { dusk: true }); put(alt, LAX - 1, 0, 2, .1); actuar(alt, L.lt, [[0, { aRx: .4, aLx: .4, lean: .15, headX: .12 }]], { T: L.T }); cara(alt, L.T, { expr: 'tired', mouth: 'frown' });
  badge('tag', '31 JAHRE', W * .5, H * .1, clamp(L.lt / .2), 1, 1.3);
  onFace(alt, 6.2, .2, 0, 40, L.k, 5.4); sh(V(LAX, 0, 2), 20); }, [[0, 'clock_rewind', .45], [.3, 'sigh', .4]]);
// 26 «Gefunden hat sie bis heute keiner.»: la buscadora se rasca la cabeza; los demás también se rinden
shot(wt('Gefunden'), 'W', null, L => { hang(L); put(jale, LAX, 0, 0, 0); actuar(jale, L.lt, [[0, 'shrug'], [.7, 'think', { dur: .35 }]], { T: L.T }); cara(jale, L.T, { expr: 'confused', mouth: 'frown' });
  [EX[3], EX[4]].forEach((c, i) => { put(c, LAX + (i ? 6 : -6), 0, -5, i ? -.5 : .5); actuar(c, L.lt, [[0, i ? 'facepalm' : 'shrug']], { T: L.T + i }); cara(c, L.T + i, { expr: 'sad', mouth: 'frown' }); });
  onBody(jale, 21, 0, .14, 44, L.k, 18); sh(V(LAX, 0, -2), 30); }, [[0, 'hmm', .45], [.8, 'sigh', .35]]);
// 27 «Und genau da dachte ich mir:»: yo en la calle, con el Berg detrás, pensando
shot(wt('Und', 1, 30.9), 'R', null, L => { stadt(L, { glint: .7 }); put(ich, ME0.x, 0, ME0.z, 0); actuar(ich, L.lt, [[0, 'think']], { T: L.T }); cara(ich, L.T, { expr: 'sus', mouth: 'flat' });
  orbit(V(ME0.x, 4.2, ME0.z), lerp(15, 12.5, L.k), .25, -.05, 46); sh(V(0, 0, ME0.z), 30); }, [[0, 'hmm', .45]]);
// 28 «Warum eigentlich nicht ich?»: me señalo a mí mismo
shot(wt('Warum'), 'Z', null, L => { stadt(L); put(ich, ME0.x, 0, ME0.z, 0); actuar(ich, L.lt, [[0, 'think'], [.35, { aRx: 1.25, aRz: -.55, aRe: 2.1, aLx: .3, lean: -.05, headX: -.05 }, { anti: 1 }]], { T: L.T }); cara(ich, L.T, { expr: 'smug', mouth: 'smile' });
  badge('q', '?', W * .5, H * .2, clamp((L.lt - .2) / .2), 1, 1.2);
  onFace(ich, 7, .3, -1.5, 40, L.k, 6); sh(V(0, 0, ME0.z), 20); }, [[0, 'question', .45]]);
// 29 «Ich werde Milliardär.»: salto de alegría, lluvia de billetes
shot(wt('Ich', 1, 33.6), 'C', 'punch', L => { stadt(L); const j = Math.abs(Math.sin(L.lt * 7)); put(ich, ME0.x, j * 1.2, ME0.z, 0); actuar(ich, L.lt, [[0, 'cheer']], { T: L.T }); laughF(ich, L.T); moneyRain(V(0, 0, ME0.z - 4), L.T, 130, 22, 8, 22);
  badge('gold', 'MILLIARDÄR', W * .5, H * .18, clamp(L.lt / .2), 1, 1.05);
  onBody(ich, 19, .1, .12, 44, L.k, 17); sh(V(0, 0, ME0.z), 30); }, [[0, 'cash_reg', .5], [.1, 'money_rain', .45], [.15, 'cheer_small', .35]]);
// 30 «Also habe ich mir einen Sack Salz gekauft,»: en «Salz & Gewürze» Herr Pökel me da un saco enorme
shot(wt('Also', 1, 34.5), 'W', null, L => { stadt(L); put(poekel, 18.5, 0, -42, -1.1); put(ich, 11.5, 0, -37, 1.0); const k = easeInOut(clamp((L.lt - .1) / .7));
  actuar(poekel, L.lt, [[0, 'push']], { T: L.T }); talk(poekel, L.T, L.t0, L.t1, 'happy'); actuar(ich, L.lt, [[0, 'reach'], [.7, 'hold', { dur: .3 }]], { T: L.T }); cara(ich, L.T, { expr: 'happy', mouth: 'open_smile' });
  show(SACK, lerp(16.5, 13.2, k), 0, lerp(-41, -41.5, k), -.5, 1.5);
  cm([3, 6, -20, 15, 4, -40, 44], [4.5, 5.5, -23, 15, 4, -40, 44], L.k); sh(V(15, 0, -40), 30); }, [[0, 'cash_reg', .5], [.4, 'cloth', .4], [.7, 'thud', .35]]);
// 31 «so groß wie ich selbst,»: el saco a mi lado, igual de alto que yo; me mido con la mano
shot(wt('so', 1, 36.3), 'S', null, L => { stadt(L); put(ich, 10.5, 0, -34, .3); actuar(ich, L.lt, [[0, { aLx: 2.9, aLz: -.9, aLe: 1.3, aRx: .4, aRz: .3, headY: .5 }]], { T: L.T }); cara(ich, L.T, { expr: 'shock', mouth: 'grimace' });
  show(SACK, 15, 0, -35.5, -.3, 1.62); RUCK.visible = false;
  orbit(V(12.7, 4, -34.8), lerp(19, 17, L.k), .05, .05, 46); sh(V(12, 0, -35), 30); }, [[0, 'boing', .35], [.4, 'cloth', .3]]);
// 32 «denn jeder weiß:»: Herr Pökel levanta el dedo, muy sabio
shot(wt('denn', 1, 37.4), 'I', null, L => { stadt(L); put(poekel, 17, 0, -40, -1.2); actuar(poekel, L.lt, [[0, { aRx: 2.7, aRz: .15, aRe: .2, aLx: .3, aLz: -.4, aLe: 1.6, headZ: .12 }]], { T: L.T }); talk(poekel, L.T, L.t0, L.t1, 'smug');
  onFace(poekel, 6.8, .2, .8, 42, L.k, 5.8); sh(V(17, 0, -40), 20); }, [[0, 'ahem', .45]]);
// 33 «Papa Fritas lieben Salz.»: cae sal sobre la calle y las patatas saltan de alegría
shot(wt('Papa', 1, 38), 'F', null, L => { stadt(L); kartsAt(L, grid(7, -9, -44, 3, 3.2, 4, 0, .8, 9), 'cheer', { s: .9 }); saltFall(V(-4.5, 4, -42), L.T, 50, 12, 6, 8);
  for (let i = 0; i < 3; i++) badge('heart', '', W * (.3 + i * .2), H * (.3 - (i % 2) * .05) - ((L.lt * 1.6 + i * .3) % 1) * 100, clamp((L.lt - i * .15) / .2), 1, .8);
  orbit(V(-4.5, 3.4, -41), lerp(19, 16, L.k), -.1, .2, 46); sh(V(-4.5, 0, -41), 30); }, [[0, 'sprinkle', .5], [.2, 'kids_cheer', .35]]);
// 34 «Dann ging's los.»: con el saco a la espalda cruzo el arco del Berg
shot(wt('Dann', 1, 39.6), 'Z', 'punch', L => { stadt(L, { glint: .6 }); const z = lerp(-168, -180, L.k); put(ich, 0, 0, z, PI - .3); actuar(ich, 0, [[0, walkP(L.T, 0)]], { T: L.T }); ich.root.position.y = Math.abs(Math.sin(L.T * 9)) * .12; cara(ich, L.T, { expr: 'determined' });
  RUCK.visible = false; attach(SACK, ich.spine, [0, .3, -1.9], [.12, 0, 0], .95);
  onBody(ich, 17, 1.0, .12, 46, L.k, 15); sh(V(0, 0, z), 30); }, [[0, 'steps', .45], [.3, 'cloth', .3]]);
