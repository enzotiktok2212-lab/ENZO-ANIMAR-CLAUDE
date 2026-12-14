// ---------- c: mi entrenamiento, 8 s contra 7 h, la mañana siguiente, las camas, el alcalde, «Tischtennis?», el candado (31,34 – 63,74 s) ----------
// 25 «Eines Nachts wollte ich»: de noche en mi cuarto (despertador 23:00): me ajusto la cinta y estiro los brazos
shot(31.34, 'S', null, L => { kinderS(L, { clock: '23:00' }); const s = Math.sin(L.T * 4); pose(ich, KZX + 1, 0, -1, -.15, L, { aLx: 2.8, aRx: 2.8, aLz: .2 + s * .2, aRz: .2 - s * .2, aLe: .4, aRe: .4, lean: -.05 + s * .05 }, 'determined', { mouth: 'flat' });
  onBody(ich, 13, -.15, .1, 44, L.k, 11.5, null, 2.9); }, [[0, 'stretch', .7], [.5, 'clock_tick', .5]]);
// 26 «so lange hussen wie sie.»: me pongo en posición, puños arriba, el despertador en primer término marca 23:00
shot(32.86, 'C', null, L => { kinderS(L, { clock: '23:00' }); pose(ich, KZX - 2, 0, -3, -PI / 2 + .35, L, { ...GEST.fists, crouch: .12 + Math.sin(L.T * 8) * .04 }, 'determined', { mouth: 'grimace' });
  cm([KZX - 8.5, 4.6, -3.5, KZX - 3, 3.4, -3, 40], [KZX - 8, 4.4, -2.6, KZX - 3, 3.4, -3, 38], L.k); }, [[0, 'inhale_deep', .7]]);
// 27 «HUSS! HUSS! HUSS!»: salto y grito HUSS con el balón botando
shot(33.80, 'F', 'punch', L => { kinderS(L, { clock: '23:00' }); const j = Math.abs(Math.sin(L.T * 8)); pose(ich, KZX + 1, j * 1.2, -1, -.1, L, { ...SHOUT, aLx: 2.6, aRx: 2.6, crouch: .1 * (1 - j) }, 'angry', { mouth: 'open' });
  show(BALL, KZX + 3.6, .62 + Math.abs(Math.sin(L.T * 7)) * 3, 1.5); onBody(ich, 12, -.1, .08, 44, L.k, 10.5, null, 2.8); hussWave(hp(ich), L.T, .9); }, [[0, 'kid_shout', .6], [.1, 'ball_bounce', .6], [.5, 'ball_bounce', .6], [.9, 'ball_bounce', .5]]);
// 28 «Ich habe acht Sekunden geschafft.»: caigo de espaldas en la cama, agotado; cronómetro 8 SEKUNDEN
shot(34.99, 'W', null, L => { kinderS(L, { clock: '23:00' }); enCama(ich, 1, (1 - easeOut(clamp(L.lt / .35))) * 1.2);
  actuar(ich, 0, [[0, { aLz: .9, aRz: .9, aLx: .2, aRx: .2, lLx: .2, lRx: -.1 }]], { T: L.T, weight: false }); cara(ich, L.T, { expr: 'tired', mouth: Math.sin(L.T * 10) > 0 ? 'o' : 'open', eyes: 'half' }); sweat(ich, L.T, 2); FACES.push(ich);
  cm([KZX - 3, 12, -2.5, KZX - 7, 3, -7.4, 44], [KZX - 3.5, 11, -3.4, KZX - 7, 3, -7.4, 42], L.k); top('8 SEKUNDEN', (L.lt - .3) * 4, 'gold', .14, 1); }, [[0, 'bed_creak', .8], [.2, 'breath_heavy', .7], [.4, 'stopwatch', .6]]);
// 29 «Sie sieben Stunden.»: la casa rosa de noche, zoom lento; el reloj gira de 23:00 a 06:00; 7 STUNDEN
shot(36.80, 'Z', 'slow', L => { strasseS(L, 'night', { huss: .7 + .3 * Math.sin(L.T * 14) }); parked(0, L.T); quake(L, .3); cm([8, 6, 24, -23, 8.5, 24, 46], [2, 7, 24, -23, 9, 24, 42], L.k);
  const h = Math.floor(lerp(23, 30, easeInOut(L.k))) % 24; top((h < 10 ? '0' : '') + h + ':00', 1, 'num', .1, 1); top('7 STUNDEN', (L.lt - .25) * 4, 'red', .2, 1.05); hussWave(NH, L.T, .6); }, [[0, 'clock_fast', .8]]);
// 30 «Am nächsten Morgen kam sie strahlend raus.»: mañana: ella sale dando saltitos, radiante, con destellos
shot(38.39, 'I', null, L => { strasseS(L, 'day'); parked(0, L.T); const j = Math.abs(Math.sin(L.T * 7)); pose(sie, -21.5 + L.lt * 1.2, j * .6, 24.5, PI / 2, L, { aLx: 2.6, aRx: 2.6, aLz: .5, aRz: .5, aLe: .3, aRe: .3 }, 'happy', { mouth: 'open_smile', eyes: 'happy' });
  orb(L.k, V(-20.5, 3.6, 24.5), null, [13, PI / 2 + .2, .1, 44], [11, PI / 2 + .1, .08, 42]); hearts(hp(sie).add(V(0, .8, 0)), L.T, 6, .8); top('STRAHLEND', (L.lt - .9) * 4, 'gold', .13, .9); }, [[0, 'door_open', .6], [.2, 'sparkle', .7], [.5, 'birds_morning', .5]]);
// 31 «Er kam raus und lief langsamer»: él sale encorvado, arrastrando los pies, con ojeras
shot(40.56, 'S', null, L => { strasseS(L, 'day'); parked(0, L.T); walk(er, L, -21, 23.5, PI / 2 + .25, .45, 0, { expr: 'tired', mouth: 'flat', pose: { lean: .38, headX: .45, aLx: .1, aRx: .1, crouch: .18 } }); sweat(er, L.T, 2);
  onBody(er, 13, -.35, .08, 44, L.k, 11, null, 2.6); }, [[0, 'door_open', .5], [.2, 'groan', .6], [.4, 'footsteps_slow', .6]]);
// 32 «als Oma.»: en la acera, Oma con su bastón le adelanta tan tranquila
shot(41.68, 'R', null, L => { strasseS(L, 'day'); parked(0, L.T); walk(er, L, -13.5, 20, 0, .45, 0, { expr: 'tired', mouth: 'flat', pose: { lean: .38, headX: .45, crouch: .18 } });
  walk(oma, L, -11.2, 17, 0, 3.2, 1, { expr: 'happy', mouth: 'smile', pose: { aRx: .6 } }); cm([2, 4.2, 20.2, -12.3, 3.2, 20.2, 44], [1, 4.2, 20.8, -12.3, 3.2, 20.8, 42], L.k); }, [[0, 'cane_tap', .6], [.35, 'cane_tap', .6], [.7, 'cane_tap', .6], [.5, 'chuckle', .4]]);
// 33 «Dieses Jahr haben sie schon fünf neue Betten»: delante de la casa rosa, cinco camas rotas apiladas (partidas por la mitad)
shot(42.95, 'C', null, L => { strasseS(L, 'day'); parked(0, L.T); BEDS.forEach((b, i) => { const k = clamp((L.lt - i * .14) * 5); show(b, -12 + (i % 2) * .6, (1 - easeOut(k)) * 8 + i * 1.4, 26 + (i % 2) * .4, .2 + i * .25); b.rotation.z = (i % 2 ? .1 : -.08); b.visible = k > 0; });
  cm([4, 7, 18, -12, 4, 26, 44], [2, 7.5, 20, -12, 4.5, 26, 42], L.k); top(String(Math.min(5, Math.floor(L.lt / .14) + 1)), 1, 'num', .13, 1.4); }, [[0, 'crash_wood', .7], [.14, 'thud', .5], [.28, 'thud', .5], [.42, 'thud', .5], [.56, 'crash_wood', .6]]);
// 34 «Betten gekauft.»: llega otra cama nueva en su caja a la puerta: FÜNF NEUE BETTEN
shot(44.35, 'Z', null, L => { strasseS(L, 'day'); parked(0, L.T); BEDS.forEach((b, i) => { show(b, -12 + (i % 2) * .6, i * 1.4, 26 + (i % 2) * .4, .2 + i * .25); b.rotation.z = (i % 2 ? .1 : -.08); });
  orb(L.k, V(-12, 4, 26), null, [17, PI / 2 + .6, .14, 44], [14, PI / 2 + .3, .1, 42]); top('5 NEUE BETTEN', (L.lt - .05) * 4, 'gold', .14, .95); }, [[0, 'cash_reg', .6], [.3, 'ding', .5]]);
// 35 «Der Bürgermeister klopfte an ihre Tür,»: el alcalde (cadena de oro) sube el camino del jardín rosa con paso firme
shot(45.62, 'W', null, L => { strasseS(L, 'day'); parked(0, L.T); walk(mayor, L, -13, 24, -PI / 2, 4.2, 0, { expr: 'angry', mouth: 'grimace' }); FACES.push(mayor);
  cm([-2, 5, 20, -16, 4, 24, 44], [-4, 5, 21, -18, 4, 24, 42], L.k); }, [[0, 'footsteps', .7], [.4, 'grumble', .5]]);
// 36 «an ihre Tür,»: golpea la puerta blanca con corazones
shot(46.70, 'C', 'punch', L => { strasseS(L, 'day'); const kn = Math.sin(L.T * 18) > 0; pose(mayor, -20.6, 0, 23.4, -PI / 2, L, { ...GEST.knock, aRe: kn ? 1.9 : 1.3 }, 'angry', { mouth: 'grimace' });
  cm([-17.6, 5, 15.5, -20.8, 4, 23.4, 42], [-17.8, 4.9, 16.4, -20.8, 4, 23.4, 40], L.k); }, [[0, 'knock', .9], [.18, 'knock', .9], [.36, 'knock', .9]]);
// 37 «um sich zu beschweren.»: el alcalde, de frente, con el dedo levantado y un papel: BESCHWERDE
shot(47.32, 'R', null, L => { strasseS(L, 'day'); pose(mayor, -20.4, 0, 23.4, PI / 2 - .2, L, { aRx: 2.2, aRz: -.1, aRe: .6 + Math.sin(L.T * 12) * .3, aLx: 1.2, aLe: 1.3, headY: Math.sin(L.T * 6) * .15 }, 'angry', { mouth: Math.sin(L.T * 14) > 0 ? 'open' : 'grimace' });
  onFace(mayor, 6.5, -.2, .6, 42, L.k, 5.6); top('BESCHWERDE!', (L.lt - .1) * 4, 'red', .13, .95); }, [[0, 'shout_angry', .5], [.3, 'paper', .6]]);
// 38 «Er kam zurück,»: vuelve por el camino, con la cara roja como un tomate, mirando al suelo
shot(48.34, 'S', null, L => { strasseS(L, 'day'); parked(0, L.T); walk(mayor, L, -19.5, 24, PI / 2, 3, 0, { expr: 'shock', mouth: 'o', pose: { headX: .3, aLx: .1, aRx: .1 } }); redden(mayor, easeOut(clamp(L.lt / .8))); sweat(mayor, L.T, 2); FACES.push(mayor);
  onBody(mayor, 13, .1, .1, 44, L.k, 11, null, 3); }, [[0, 'door_close', .6], [.3, 'gulp_nervous', .7]]);
// 39 «rot wie ein Feuerwehrauto.»: primer plano de su cara roja; detrás pasa un camión de bomberos rojo
shot(49.30, 'F', 'punch', L => { strasseS(L, 'day'); pose(mayor, -13, 0, 24, PI / 2 - .25, L, { headX: .15, aLx: .2, aRx: .2 }, 'shock', { mouth: 'grimace' }); redden(mayor, 1); sweat(mayor, L.T, 2);
  show(TRUCK, -3.5, 0, lerp(-50, 60, L.k), 0, 1.1); onFace(mayor, 6, -.2, 0, 42, L.k, 5.4); top('ROT WIE EIN FEUERWEHRAUTO', (L.lt - .45) * 4, 'red', .13, .8); }, [[0, 'siren', .5], [.3, 'truck', .5], [.5, 'honk', .4]]);
// 40 «Also fragte ich den Nachbarn,»: por la tarde, me acerco a la valla; él riega las flores del jardín rosa
shot(50.87, 'I', null, L => { strasseS(L, 'dusk'); pose(er, -20, 0, 28, PI / 2 + .5, L, { aRx: 1.2, aRe: .3, lean: .1, headX: .2 }, 'tired', { mouth: 'flat' }); walk(ich, L, -14, 23.4, -PI / 2 + .55, .9, 0, { expr: 'happy', mouth: 'smile' }); FACES.push(ich, er);
  cm([-4, 5, 20, -17, 3.6, 25.5, 44], [-5, 4.8, 20.6, -17, 3.6, 25.5, 42], L.k); }, [[0, 'birds_evening', .5], [.3, 'water_pour', .5], [.6, 'footsteps', .5]]);
// 41 «ob sie Hilfe brauchen.»: yo, de cerca, le ofrezco mi balón: «Hilfe?»
shot(52.31, 'R', null, L => { strasseS(L, 'dusk'); pose(ich, -15.6, 0, 26, -PI / 2 + .35, L, { aRx: 1.5, aRe: .3, aLx: 1.5, aLe: .3, aLz: -.2, aRz: -.2 }, 'happy', { mouth: 'open_smile' }); show(BALL, 0, 0, 0); attach(BALL, ich.aR.hand, [0, -.6, .5], [0, 0, 0], 1);
  cm([-20, 4.6, 24, -15.6, 3.9, 26, 42], [-19.6, 4.5, 24.2, -15.6, 3.9, 26, 40], L.k); bubble(ich, 'HILFE?', (L.lt - .1) * 4); }, [[0, 'pop', .6]]);
// 42 «Er wurde rot und sagte:»: él se pone rojo y suda
shot(53.11, 'W', null, L => { strasseS(L, 'dusk'); pose(er, -19.4, 0, 27.4, PI / 2 + .25, L, { aLx: .5, aRx: .5, aLz: -.2, aRz: -.2, aLe: 1.6, aRe: 1.6, headX: .1 }, 'shock', { mouth: 'grimace' }); redden(er, easeOut(clamp(L.lt / .6))); sweat(er, L.T, 2);
  onFace(er, 6.5, -.2, -.4, 42, L.k, 5.6); }, [[0, 'gulp_nervous', .7], [.4, 'sweat_drop', .5]]);
// 43 «„Nein danke, Kleiner.»: agita las manos: no, no
shot(54.65, 'C', null, L => { strasseS(L, 'dusk'); const s = Math.sin(L.T * 16); pose(er, -19.4, 0, 27.4, PI / 2 + .25, L, { aLx: 1.5, aRx: 1.5, aLz: .1 + s * .35, aRz: .1 - s * .35, aLe: 1.5, aRe: 1.5, lean: -.08 }, 'worried', { mouth: 'open' }); redden(er, 1); sweat(er, L.T, 2);
  talk(er, L.T, 54.6, 55.5, 'worried'); onFace(er, 6, -.2, 0, 42, L.k, 5.4); bubble(er, 'NEIN DANKE!', (L.lt - .05) * 4); }, [[0, 'whoosh_soft', .5], [.2, 'nervous_laugh', .5]]);
// 44 «Wir trainieren nur.“»: pulgar arriba nervioso, sonrisa forzada
shot(55.75, 'Z', null, L => { strasseS(L, 'dusk'); pose(er, -19.4, 0, 27.4, PI / 2 + .25, L, { aRx: 1.4, aRz: -.2, aRe: 1.6, aLx: .2 }, 'happy', { mouth: 'grimace', eyes: 'happy' }); redden(er, 1); sweat(er, L.T, 2);
  onFace(er, 5.6, -.2, .3, 42, L.k, 5); bubble(er, 'WIR TRAINIEREN NUR', (L.lt - .05) * 5); }, [[0, 'gulp', .6]]);
// 45 «Trainieren wofür?»: me rasco la cabeza, confundido
shot(56.39, 'S', null, L => { strasseS(L, 'dusk'); pose(ich, -15.6, 0, 26, -PI / 2 + .35, L, { ...GEST.think, headZ: Math.sin(L.T * 3) * .15 }, 'confused', { mouth: 'flat' });
  cm([-20, 4.6, 24, -15.6, 3.9, 26, 42], [-19.7, 4.5, 24.6, -15.6, 3.9, 26, 40], L.k); badge3('q', '?', hp(ich).add(V(0, 2.6, 0)), (L.lt - .3) * 4); }, [[0, 'question', .6]]);
// 46 «Für Tischtennis?»: con una pala de ping-pong y el balón: TISCHTENNIS?
shot(57.69, 'F', 'punch', L => { strasseS(L, 'dusk'); pose(ich, -14.6, 0, 26, PI / 2 - .3, L, { aRx: 1.9, aRz: .2 + Math.sin(L.T * 10) * .4, aRe: .6, aLx: 1.4, aLe: .5 }, 'happy', { mouth: 'open_smile' });
  attach(PADDLE, ich.aR.hand, [0, -.9, .3], [0, 0, 0], 1); show(BALL, 0, 0, 0); attach(BALL, ich.aL.hand, [0, -.6, .5], [0, 0, 0], .7);
  onBody(ich, 11, .1, .08, 44, L.k, 9.5, null, 2.8); top('TISCHTENNIS?', (L.lt - .05) * 4, 'gold', .14, 1.05); }, [[0, 'paddle', .7], [.3, 'ball_bounce', .5]]);
// 47 «Die gehen nicht mal aus dem Haus.»: la casa rosa con las cortinas echadas; montaña de cartas y paquetes delante de la puerta
shot(58.57, 'W', null, L => { strasseS(L, 'day', { huss: .2 }); parked(0, L.T); cm([-6, 5, 16, -22, 4, 24, 44], [-8, 4.8, 18, -22, 4, 24, 42], L.k);
  show(MAIL, -21.2, 0, 24, PI / 2); badge('gold', 'NIE DRAUSSEN', W / 2, H * .14, (L.lt - .4) * 4, 1, .9); }, [[0, 'wind_soft', .5], [.4, 'paper', .5]]);
// 48 «Mama sagt,»: Mama en nuestros escalones con los brazos cruzados y sonrisa pícara
shot(59.95, 'I', null, L => { strasseS(L, 'day'); pose(mama, -20, 2.4, 1.6, PI / 2 + .3, L, { aLz: .9, aRz: .9, aLe: 1.7, aRe: 1.7, aLx: .25, aRx: .25, headZ: .12 }, 'sus', { mouth: 'smirk' }); talk(mama, L.T, 59.9, 61.3, 'smug');
  onBody(mama, 12, 0, .08, 44, L.k, 10, null, 3); }, [[0, 'hmm', .5]]);
// 49 «die haben sich da drin richtig eingeschlossen.»: la puerta rosa con cadenas y un gran candado; zoom lento
shot(61.38, 'R', 'slow', L => { strasseS(L, 'day'); show(CHAIN, -22.5, 4, 24, PI / 2); cm([-12, 5, 24, -22.6, 3.6, 24, 44], [-15, 4.6, 24, -22.6, 3.4, 24, 40], L.k); }, [[0, 'chain_rattle', .8], [.8, 'lock', .7]]);
// 50 «Wortwörtlich.»: primer plano del candado; WORTWÖRTLICH
shot(63.11, 'C', 'punch', L => { strasseS(L, 'day'); show(CHAIN, -22.5, 4, 24, PI / 2); cm([-17.5, 3.2, 24, -22.5, 3, 24, 40], [-18.2, 3.1, 24, -22.5, 3, 24, 38], L.k); top('WORTWÖRTLICH', (L.lt - .02) * 5, 'red', .14, 1); }, [[0, 'lock', .9]]);
