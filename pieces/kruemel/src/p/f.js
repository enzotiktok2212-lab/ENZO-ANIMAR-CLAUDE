// ---------- f: la noche del pueblo, la caída del alcalde, final (87,39 – 115,2 s) ----------
// 69 «In dieser Nacht wartete niemand»: de noche, el móvil de Schwarm boca abajo en el porche; ella se va con el abrigo
shot(87.39, 'W', null, L => { haus_(true); const c = anda(schwarm, L, -.6, -8.2, PI / 2, 2.2, 0, { expr: 'determined', mouth: 'flat' }); const h = show(HANDY, 1.6, 1.3, -7.6, 0, .55); h.rotation.set(PI / 2, 0, .3);
  NB('NACHT', L, .1, 'cyan', .17, .8); orbit(V(.8, 3.2, -8), lerp(15, 13, easeInOut(L.k)), lerp(.3, .1, L.k), .14, 46); },
  [[0, 'night_crickets', .5], [.3, 'heel_steps', .5]]);
// 70 «auf Nachrichten,»: el móvil vibra en la mesa… nadie lo coge; cartel 0 NACHRICHTEN
shot(88.51, 'I', null, L => { haus_(true); const h = show(HANDY, 1.6, 1.3 + Math.abs(Math.sin(L.T * 40)) * .03, -7.6, 0, .55); h.rotation.set(-PI / 2, 0, .3 + Math.sin(L.T * 40) * .03); HANDY.userData.set(2);
  badge3('x', '', V(1.6, 2.4, -7.6), kk(L, .45, .7), .5); NB('0 NACHRICHTEN', L, .2, 'num', .2, .75); cam([1.6 + lerp(-1, 1, L.k), 4.6, -7.6 + 5], [1.6, 1.4, -7.6], 42); },
  [[0, 'phone_vibrate', .6], [.5, 'buzzer_wrong', .4]]);
// 71 «Briefe»: el buzón azul a rebosar de cartas, nadie lo abre
shot(89.93, 'R', null, L => { haus_(true); for (let i = 0; i < 6; i++) { const b = show(BR[i], 2.3 + (i - 2.5) * .12, 2.9 + i * .05, -7.3, i, .9); b.rotation.set(.3 * Math.sin(i), PI / 2, .2 * i); }
  NB('BRIEFE', L, .05, 'gold', .2, .8); cam([2.3 + lerp(5, 4, L.k), 3.6, -3.5], [2.3, 2.6, -7.3], 44); },
  [[0, 'paper', .6]]);
// 72 «oder Kaffee.»: la taza de café humeando sola en la mesita, nadie la recoge
shot(90.51, 'S', null, L => { stube_(.35, 8); show(TASSE, STX, 2.45, -1.2, 0, 1.4); NB('KAFFEE', L, .05, 'gold', .2, .8); badge3('x', '', V(STX, 4.2, -1.2), kk(L, .3, .55), .5);
  cam([STX + lerp(-2.5, -1.5, L.k), 4.4, 4.2], [STX, 2.6, -1.2], 40); },
  [[0, 'clock_tick', .5], [.3, 'cup', .3]]);
// 73 «Die ganze Stadt ging»: la calle de noche, todo el pueblo camina en marcha con cara decidida
shot(91.14, 'G', null, L => { stadt_(true); const o = put(oma, 0, 0, 4 - L.lt * 2.2, PI); act(o, L, [[0, walkP(L.T, 0)]]); cara(o, L.T, { expr: 'angry', mouth: 'grimace' });
  crowdBox(L, -6, 6, 7, 13, 14, 131, { mode: 'walk', expr: 'angry', ry: PI, speed: 2.2 }); cam([lerp(3, 1, L.k), 5.2, -9.8], [0, 3, 5], 60); },
  [[0, 'crowd_steps', .7], [.3, 'murmur', .4]]);
// 74 «direkt zum Haus»: plano cenital de la marcha cruzando el Markt hacia la villa
shot(92.06, 'Z', null, L => { markt_(true); crowdBox(L, MX - 7, MX + 7, 4, 16, 16, 141, { mode: 'walk', expr: 'angry', ry: PI, speed: 2.4 }); const o = put(oma, MX, 0, 2 - L.lt * 2.4, PI); act(o, L, [[0, walkP(L.T, 0)]]); cara(o, L.T, { expr: 'angry', mouth: 'grimace' });
  cam([MX + lerp(-6, -3, L.k), 22, 18], [MX, 0, 6], 50); },
  [[0, 'footsteps_group', .7], [.4, 'shout_crowd', .3]]);
// 75 «des Bürgermeisters,»: la multitud ante la verja dorada de la villa iluminada
shot(93.05, 'B', null, L => { villa_(true); crowdBox(L, VX - 9, VX + 9, 30, 36, 18, 151, { mode: i => i % 3 ? 'point' : 'talk', expr: 'angry', ry: PI }); NB('BÜRGERMEISTER', L, .1, 'red', .17, .75);
  cam([VX + lerp(4, 2, L.k), 6, 46], [VX, 6, 10], 50); },
  [[0, 'shout_crowd', .6], [.4, 'fence_rattle', .5]]);
// 76 «und die Erste,»: la multitud se abre y Oma avanza sola por el camino, decidida
shot(94.0, 'P', null, L => { villa_(true); const o = anda(oma, L, VX, 6 - 0, PI, 2.6, 0, { expr: 'angry', mouth: 'flat' }); crowdBox(L, VX - 10, VX - 3.5, 2, 12, 7, 161, { mode: 'look', expr: 'shock' }); crowdBox(L, VX + 3.5, VX + 10, 2, 12, 7, 162, { mode: 'look', expr: 'shock' });
  NB('1.', L, .2, 'gold', .2, 1); cam([VX + 2.5, 4.4, -5.5], [VX, 3.4, 8], 50); },
  [[0, 'heel_steps', .6], [.3, 'crowd_ohh', .4]]);
// 77 «an die Tür klopfte,»: Oma golpea la puerta enorme con el puño; la puerta tiembla
shot(94.88, 'C', 'punch', L => { villa_(true); const o = put(oma, VX - 1, 0, -10, PI); const p = Math.max(0, Math.sin(L.T * 22)); act(o, L, [[0, { aRx: 1.9 + p * .4, aRe: 1.2, aRz: -.1 }]]); cara(o, L.T, { expr: 'angry', mouth: 'grimace' });
  VI.DO.position.z = 10.2 - p * .04; cam([VX + 1, 5, -1], [VX - 1, 4, -10.6], 50); },
  [[0, 'knock', .9], [.35, 'knock', .9], [.6, 'door_heavy', .5]]);
// 78 «war meine Oma.»: primer plano de Oma, gafas brillando, cartel OMA
shot(95.66, 'Z', 'slow', L => { villa_(true); const o = put(oma, VX + .5, 0, -9.4, 0); act(o, L, [[0, { aLx: .3, aRx: .3, aLz: .4, aRz: .4, aLe: 1.4, aRe: 1.4 }]]); cara(o, L.T, { expr: 'determined', mouth: 'flat' });
  tag(o, 'OMA', kk(L, .05, .3) * 1.4, 3.2); onFace(o, 8, .1, .2, 40, L.k, 6.5); },
  [[0, 'determined_hit', .6]]);
// 79 «Sie hatte endlich»: RECUERDO: Oma en el sofá con el mando, la tele aún encendida
shot(96.53, 'G', null, L => { stube_(.9, 20); tele(true); grade.uniforms.sepia.value = .5; const o = sit(oma, STX, 3.2, 6.2, PI, L, { aRx: 1.3, aRe: .6, aLx: .6, aLe: 1.2 }); cara(o, L.T, { expr: 'neutral', mouth: 'flat' });
  cam([STX + lerp(7, 6, L.k), 5.6, 2], [STX, 4.6, 6.2], 46); },
  [[0, 'flashback', .6], [.2, 'tv_static', .2]]);
// 80 «ihre Serie ausgemacht.»: ¡clic! la pantalla se apaga; cartel AUS
shot(97.55, 'R', null, L => { stube_(.9, 20); tele(!at(L, .35)); grade.uniforms.sepia.value = .5; const o = sit(oma, STX, 3.2, 6.2, PI, L, { aRx: at(L, .3) ? 1.6 : 1.3, aRe: .3, aLx: .6, aLe: 1.2 }); cara(o, L.T, { expr: at(L, .35) ? 'happy' : 'neutral', mouth: at(L, .35) ? 'smile' : 'flat' });
  NB('AUS', L, .35, 'red', .2, 1); cam([STX + lerp(2.4, 1.6, L.k), 6.6, lerp(10.4, 9.4, L.k)], [STX, 5, -10], 48); },
  [[.35, 'power_down', .8], [.4, 'switch_click', .7]]);
// 81 «Der Bürgermeister verlor»: el alcalde abre la puerta, ve a todos y se le cae el sombrero
shot(98.72, 'F', null, L => { villa_(true); VI.DOORL.rotation.y = -1.3; VI.DOORR.rotation.y = 1.3; const c = put(bm, VX, 0, -9.6, 0); act(c, L, [[0, { aLx: .8, aRx: .8, aLz: .6, aRz: .6 }], [.4, { aLx: .3, aRx: .3, aLz: .9, aRz: .9, lean: -.1 }]]); cara(c, L.T, { expr: 'shock', mouth: 'o' });
  const h = c.props.hat; if (h) { const t = Math.max(0, L.lt - .3); h.position.y = (h.userData.y0 ??= h.position.y) + 1.4 * t - 9 * t * t; h.rotation.z = t * 4; }
  onBody(c, 14, .2, .1, 44, L.k, 12); },
  [[0, 'door_open', .6], [.3, 'gasp', .6], [.6, 'thud', .4]]);
// 82 «alles:»: cae de rodillas, golpe de zoom
shot(99.78, 'C', 'punch', L => { villa_(true); VI.DOORL.rotation.y = -1.3; VI.DOORR.rotation.y = 1.3; const c = put(bm, VX, 0, -9.2, 0); act(c, L, [[0, { crouch: .6, lLk: 2, lRk: 2, lLx: 1, lRx: 1, aLx: 2.6, aRx: 2.6, aLe: 1.6, aRe: 1.6 }]]); cara(c, L.T, { expr: 'sad', mouth: 'wavy' });
  NB('ALLES', L, .05, 'red', .2, 1); onBody(c, 12, -.1, .25, 44, L.k, 10.5, null, 2.2); },
  [[0, 'sad_hit', .6], [.1, 'thud', .5]]);
// 83 «die Villa,»: cartel VERKAUFT clavado en la verja de la villa
shot(100.54, 'S', null, L => { villa_(true); const b = show(BR[9], VX, 5.4, 26.4, 0, 3.4); b.rotation.set(0, 0, Math.sin(L.T * 3) * .04); NB('VILLA', L, .05, 'red', .2, .9); badge3('x', '', V(VX, 10, 26), kk(L, .25, .5), 1);
  cam([VX + lerp(-6, -4, L.k), 6, 44], [VX, 8, 0], 50); },
  [[0, 'hammer', .6], [.3, 'buzzer', .4]]);
// 84 «den Sportwagen»: el monstruo se lleva el deportivo rojo volando
shot(101.2, 'W', null, L => { villa_(true); const y = Math.max(0, L.lt - .15) * 14; const m = monstruo(L, VX + 4, 4 + y, 10, -.4, .9, { flap: 1, fly: true }); show(CAR, VX + 4, y, 10, -.5, 1);
  crowdBox(L, VX - 9, VX + 9, 20, 26, 10, 171, { mode: 'point', expr: 'shock', ry: PI }); NB('SPORTWAGEN', L, .1, 'red', .17, .8); cam([VX + 17, 7, 21], [VX + 4, 9, 10], 56); },
  [[0, 'wings_flap', .7], [.2, 'car_horn', .5], [.5, 'crowd_ohh', .4]]);
// 85 «und die goldene Uhr.»: el monstruo le quita el reloj de oro con el pico; brilla
shot(101.94, 'I', null, L => { villa_(true); VI.DOORL.rotation.y = -1.3; VI.DOORR.rotation.y = 1.3; const c = put(bm, VX - 2.2, 0, -4, .5); act(c, L, [[0, { aRx: 1.6, aRe: .3, aRz: -.2 }], [.5, { aLx: 2.6, aRx: 2.6, aLz: .5, aRz: .5 }]]); cara(c, L.T, { expr: at(L, .5) ? 'sad' : 'shock', mouth: 'o' });
  const m = monstruo(L, VX + 6, 0, -6, -.8, .7, { flap: .3, peck: at(L, .3) ? 1 : 0 }); const u = at(L, .45) ? show(UHR, VX + 4, 9, -4, L.T * 2, 2.4) : enMano(UHR, c, [0, -1.1, .5], [0, 0, 0], 2.4); funkenAt(wpos(u), L, .45);
  NB('GOLDENE UHR', L, .1, 'gold', .17, .8); cam([VX - 10, 6, 5], [VX + 2, 5.5, -5], 52); },
  [[.3, 'knock_peck', .7], [.45, 'sparkle', .6], [.6, 'watch_click', .4]]);
// 86 «Seitdem nimmt niemand mehr»: en el Markt alguien ofrece migas; todos dicen «Nein danke!» con la mano
shot(103.35, 'B', null, L => { markt_(); const g = put(EX[7], MX, 0, 24, PI); act(g, L, [[0, OFFER]]); cara(g, L.T, { expr: 'sus', mouth: 'grin' }); const hp_ = wpos(g.aR.hand); KR.set([[hp_.x, hp_.y + .3, hp_.z], [hp_.x + .3, hp_.y + .3, hp_.z + .1]], .9);
  [[-3, 0, 4], [0, .2, 3], [3, 0, 5]].forEach(([x, dz, i]) => { const c = put(EX[i], MX + x, 0, 19.5 + dz, faceTo(V(MX + x, 0, 19.5), V(MX, 0, 24))); act(c, L, [[0, { aRx: 1.5, aRe: .2, aRz: -.3 + Math.sin(L.T * 12 + i) * .25 }]]); cara(c, L.T, { expr: 'determined', mouth: 'flat' }); });
  frage(L, 'Nein danke! ✋', .25, EX[0], 2.4); cam([MX + lerp(3.5, 2.5, L.k), 9, 37], [MX, 3.6, 21], 46); },
  [[0, 'market_amb', .4], [.3, 'tsk', .6]]);
// 87 «Krümel an.»: las migas en el suelo, un pie las pisa al pasar; 0 KRÜMEL
shot(104.57, 'P', null, L => { markt_(); suelo(V(MX, 0, 22), 40, 2.5, 9, 1); const c = anda(EX[4], L, MX - 3, 22, PI / 2, 3, 0, { expr: 'happy', mouth: 'smile' });
  badge('nein', '0 KRÜMEL', W / 2, H * .3, kk(L, .1, .4), .9); cam([MX + 1, 2.4, 29], [MX, 1.4, 22], 44); },
  [[0, 'gravel_steps', .6], [.2, 'pop', .5]]);
// 88 «Sein Schwarm hat dem Postboten»: ella, sonriendo, escribe una carta en el porche
shot(105.26, 'F', null, L => { haus_(); const c = sit(schwarm, 0, 1.6, -8.4, 0, L, { aRx: 1.1, aRe: 1.3, aRz: -.3, aLx: .9, aLe: 1.2, aLz: .3, headX: .3 }); cara(c, L.T, { eyes: 'happy', mouth: 'smile' });
  enMano(BR[0], c, [.2, -1.1, .4], [-1.2, 0, 0], 1, true); herz(c, L, .2, 3); tag(c, 'SEIN SCHWARM', kk(L, .05, .3) * 1.3, 3.2); onBody(c, 14, .2, .12, 42, L.k, 12, -.1, 2.6); },
  [[0, 'pen_write', .7], [.5, 'hearts', .4]]);
// 89 «zurückgeschrieben,»: el cartero abre su buzón, encuentra la carta con corazón y salta
shot(106.46, 'Z', 'punch', L => { haus_(); const j = Math.sin(clamp(kk(L, .35, .8)) * PI) * 1.4; const c = put(post, -3, j, -4, .3); act(c, L, [[0, { aRx: 1.4, aRe: .6 }], [.35, UP2]]); cara(c, L.T, { expr: at(L, .35) ? 'happy' : 'shock', mouth: at(L, .35) ? 'laugh' : 'o' });
  enMano(BR[1], c, [0, -1.1, .4], [-1.2, 0, 0], 1.1); herz(c, L, .35, 4); NB('ANTWORT!', L, .35, 'gold', .17, .9); onBody(c, 15, .2, .1, 44, L.k, 13); },
  [[0, 'paper', .6], [.35, 'jump', .6], [.4, 'cheer_small', .5]]);
// 90 «und jetzt bringt meine Oma»: de día en la Stube, la tele APAGADA; Oma camina con la taza humeante
shot(107.38, 'S', null, L => { stube_(1.1, 36); tele(false); const o = anda(oma, L, STX + 2, 1, -PI / 2 - .3, 1.8, 0, { expr: 'happy', mouth: 'open_smile' }); act(o, L, [[0, { ...walkP(L.T, 0), aRx: 1.3, aRe: 1.3, aRz: -.1 }]]); enMano(TASSE, o, [0, -1.05, .45], [-PI / 2, 0, 0], 1.1);
  tag(o, 'OMA', kk(L, .05, .35) * 1.3, 3.2); cam([STX + lerp(3, 1, L.k), 5, -8.5], [STX - 1, 3.4, 1], 48); },
  [[0, 'birds_morning', .4], [.2, 'footsteps_wood', .5], [.5, 'cup_rattle', .4]]);
// 91 «meinem Opa den Kaffee.»: Opa en su sillón recibe la taza; se miran, corazones
shot(108.61, 'W', null, L => { stube_(1.1, 36); tele(false); const a = sit(opa, STX - 9.6, 2.5, 3.2, -.6, L, { aRx: 1.3, aRe: .6 }); cara(a, L.T, { expr: 'happy', mouth: 'open_smile' });
  const o = put(oma, STX - 7.2, 0, 5.8, -PI + .7); act(o, L, [[0, OFFER]]); cara(o, L.T, { eyes: 'happy', mouth: 'smile' }); enMano(TASSE, at(L, .45) ? a : o, [0, -1.05, .45], [-PI / 2, 0, 0], 1.1);
  herz(a, L, .45, 3); herz(o, L, .5, 2); tag(a, 'OPA', kk(L, .05, .3) * 1.3, 3.2); cam([STX - lerp(12.5, 11.5, L.k), 5.4, 11], [STX - 8.4, 3.2, 4], 48); },
  [[.4, 'cup_clink', .6], [.5, 'aww', .4]]);
// 92 «Dann kam der Bürgermeister»: el exalcalde sin sombrero ni levita, con camiseta rota, camina hacia mí por la calle
shot(109.66, 'R', null, L => { stadt_(); const c = anda(bm, L, -6, 0, PI / 2, 2.2, 0, { expr: 'sad', mouth: 'wavy' }); if (c.props.hat) c.props.hat.visible = false; const i = put(ich, 1.2, 0, 0, -PI / 2); act(i, L, [[0, CROSS]]); cara(i, L.T, { expr: 'smug', mouth: 'grin' });
  cam([lerp(-1.4, -2.2, L.k), 4.6, 10.2], [-2, 3.4, 0], 64); },
  [[0, 'steps_slow', .6], [.4, 'sad_tone', .4]]);
// 93 «zu mir und sagte:»: cara a cara, él tiembla de rabia
shot(110.92, 'I', null, L => { stadt_(); const c = put(bm, -1.7, 0, 0, PI / 2); if (c.props.hat) c.props.hat.visible = false; act(c, L, [[0, { aLx: .4, aRx: .4, aLz: .3 + Math.sin(L.T * 40) * .03, aRz: .3 }]]); cara(c, L.T, { expr: 'angry', mouth: lips(L, 110.92, 111.9, 'grimace') });
  const i = put(ich, 1.7, 0, 0, -PI / 2); act(i, L, [[0, CROSS]]); cara(i, L.T, { expr: 'smug', mouth: 'grin' }); cam([lerp(5.5, 4.8, L.k), 5.4, 4.2], [-1.7, 4.8, 0], 42); },
  [[0, 'growl_low', .4]]);
// 94 «„Seit du mich erwischt hast,»: me señala furioso; bocadillo
shot(112.06, 'C', 'punch', L => { stadt_(); const c = put(bm, -1.8, 0, 0, PI / 2); if (c.props.hat) c.props.hat.visible = false; act(c, L, [[0, 'point']]); talk(c, L.T, 112.06, 112.98, 'angry');
  const i = put(ich, 1.8, 0, 0, -PI / 2); act(i, L, [[0, CROSS]]); cara(i, L.T, { expr: 'smug', mouth: 'grin' }); frage(L, 'Wegen dir! 😡', .2, bm, 2.4); cam([lerp(1.2, .6, L.k), 4.8, 10], [-.6, 3.8, 0], 50); },
  [[0, 'shout_angry', .5], [.3, 'table_bang', .4]]);
// 95 «ist keiner mehr»: se lleva las manos a la cabeza mientras el pueblo feliz pasa detrás
shot(113.4, 'G', null, L => { stadt_(); const c = put(bm, 0, 0, 0, .2); if (c.props.hat) c.props.hat.visible = false; act(c, L, [[0, { aLx: 2.6, aRx: 2.6, aLe: 1.9, aRe: 1.9, aLz: .3, aRz: .3, headX: .2 }]]); cara(c, L.T, { expr: 'sad', mouth: 'wavy' });
  crowdBox(L, -7, 7, -9, -6, 8, 181, { mode: i => i % 2 ? 'dance' : 'cheer', avoid: [V(0, 0, 0)] }); cam([lerp(2, 1, L.k), 4.6, 10], [0, 3.6, -2], 52); },
  [[0, 'sad_trombone', .5], [.3, 'crowd_happy', .4]]);
// 96 «ein Krümelsammler.“»: FINAL: yo sonrío con la capucha de paloma, el monstruo con lazo detrás y todo el pueblo celebrando
shot(114.26, 'Z', 'slow', L => { stadt_(); const i = put(ich, 0, 0, 2, 0); act(i, L, [[0, { aRx: 2.6, aRz: .3, aLx: .3 }]]); cara(i, L.T, { expr: 'happy', mouth: 'grin', eyes: 'happy' });
  monstruo(L, 0, 0, -10, 0, .75, { flap: .3, bow: true }); crowdBox(L, -8, 8, -5, -1, 10, 191, { mode: 'cheer', avoid: [V(0, 0, 2)] }); migas(L, V(0, 0, 0), 40, .05, { r: 6, h: 10 });
  NB('0 KRÜMELSAMMLER', L, .2, 'gold', .17, .8); cam([lerp(3, 0, L.k), lerp(5, 4.6, L.k), 10.2], [0, 4.6, -3], lerp(64, 56, L.k)); },
  [[0, 'cheer', .5], [.1, 'confetti_pop', .5], [.4, 'pigeon', .5]]);
