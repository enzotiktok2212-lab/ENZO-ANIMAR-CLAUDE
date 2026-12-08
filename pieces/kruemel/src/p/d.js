// ---------- d: Level 99, la pista del alcalde, la noche del «Gute Nacht» (43,11 – 63,44 s) ----------
// 38 «Ich war auf Level 99,»: YO en la calle, LEVEL 99 enorme y parpadeando, sudando (golpe de zoom)
shot(43.11, 'C', 'punch', L => { stadt_(); const c = put(ich, 0, 0, 0, .15); act(c, L, [[0, { aLx: .4, aRx: .4, aLz: .3, aRz: .3, headX: -.1 }]]); cara(c, L.T, { expr: 'worried', mouth: 'wavy' }); sweat(c, L.T);
  level(c, 99, 1, { sc: 1.45, hit: Math.abs(Math.sin(L.T * 8)) * .3 }); onBody(c, 14, .1, .1, 42, L.k, 12); },
  [[0, 'heartbeat', .7]]);
// 39 «deshalb wollte ich wissen,»: con lupa y gorra de detective, decidido, mirando al cielo
shot(44.79, 'W', null, L => { stadt_(); const c = put(ich, 0, 0, -2, -.3); act(c, L, [[0, { aRx: 2.0, aRe: 1.6, aRz: -.4, headX: -.35 }]]); cara(c, L.T, { expr: 'determined', mouth: 'flat' }); level(c, 99, 1, { small: true });
  orbit(V(0, 3.6, -2), lerp(13, 11.5, L.k), lerp(-.6, -.3, L.k), -.05, 46); },
  [[0, 'swipe', .3]]);
// 40 «wohin es sie bringt.»: señalo las montañas al fondo; una silueta de alas a lo lejos
shot(45.73, 'S', null, L => { markt_(); const c = put(ich, MX, 0, 20, PI); act(c, L, [[0, 'point']]); cara(c, L.T, { expr: 'shock', mouth: 'o' }); monstruo(L, MX - 30 + L.lt * 8, 60, -160, PI / 2, 1.2, { flap: 1, fly: true });
  cam([MX + 3, 4.6, 31], [MX - 6, 14, -40], 50); },
  [[0, 'wind', .5], [.3, 'feathers', .3]]);
// 41 «Aber vorher fiel mir»: escondido tras un seto, espío (cara de sospecha)
shot(46.68, 'R', null, L => { markt_(); const c = put(ich, MX - 14, -.8, 20, PI / 2 + .3); act(c, L, [[0, { aLx: 1.2, aRx: 1.2, aLe: 1.3, aRe: 1.3, lean: .2 }]]); cara(c, L.T, { expr: 'sus', mouth: 'flat' });
  NB('?', L, .2, 'q', .24, .9); onFace(c, 8, .2, -1.4, 40, L.k, 6.5); },
  [[0, 'leaves', .6]]);
// 42 «etwas Seltsames auf:»: lo que veo: el alcalde, de espaldas a la gente, se frota las manos sonriendo (zoom lento)
shot(47.9, 'Z', 'slow', L => { markt_(); const c = put(bm, MX + 4, 0, -20, -.3); act(c, L, [[0, { aLx: 1.2, aRx: 1.2, aLz: -.5, aRz: -.5, aLe: 1.5, aRe: 1.5, aLy: Math.sin(L.T * 12) * .2 }]]); cara(c, L.T, { expr: 'smug', mouth: 'grin' });
  const e = easeIn(L.k); cam([MX + 2, 5, lerp(4, -6, e)], [MX + 4, 4.2, -20], 44); },
  [[.1, 'evil_laugh', .4]]);
// 43 «Jedes Mal, wenn jemand verschwand,»: ¡puf! otro vecino desaparece en la plaza
shot(49.01, 'F', null, L => { markt_(); const c = put(EX[13], MX, 0, 12, .2); act(c, L, [[0, UP2]]); happy(c, L); level(c, 100, 1, { small: true }); puf(c, L, .5); crowdAt(L, MX, 12, 5, 6, 8, 31, { mode: at(L, .5) ? 'shock' : 'look' });
  cam([MX + 2, 5, 28], [MX, 3, 12], 46); },
  [[.5, 'magic_hit', .8]]);
// 44 «hatte der Bürgermeister etwas Neues.»: el ALCALDE presentado: chistera, banda, bigote retorcido; cartel BÜRGERMEISTER
shot(50.81, 'I', null, L => { markt_(); const c = put(bm, MX, 0, -14, 0); act(c, L, [[0, CROSS]]); cara(c, L.T, { expr: 'smug', mouth: 'grin' }); tag(c, 'BÜRGERMEISTER', kk(L, .1, .4) * 1.3, 3.6);
  onBody(c, 15, -.2, .14, 44, L.k, 12.5, .1); },
  [[0, 'gong', .4], [.1, 'pop', .5]]);
// 45 «Eine Villa,»: el alcalde ante su villa nueva, brazos abiertos; cartel NEU!
shot(52.59, 'W', null, L => { villa_(); const c = put(bm, VX, 0, 14, 0); act(c, L, [[0, { aLx: 1.8, aRx: 1.8, aLz: .9, aRz: .9 }]]); cara(c, L.T, { expr: 'happy', mouth: 'open_smile' }); NB('NEU!', L, .15, 'gold', .17, .9);
  cam([VX + lerp(-6, 6, easeInOut(L.k)), 7, 40], [VX, 7, -4], 52); },
  [[0, 'cash_reg', .6], [.2, 'cheer', .3]]);
// 46 «einen Sportwagen,»: un deportivo rojo con un lazo dorado; el alcalde le da palmaditas
shot(53.45, 'S', null, L => { villa_(); show(CAR, VX + 4, 0, 16, -.5, 1); const c = put(bm, VX - 1.6, 0, 18, .9); act(c, L, [[0, { aRx: 1.4, aRe: .4, aRz: -.2 + Math.sin(L.T * 10) * .1 }]]); cara(c, L.T, { expr: 'smug', mouth: 'grin' });
  NB('NEU!', L, .1, 'gold', .17, .8); orbit(V(VX + 2, 3, 16.5), lerp(15, 13, L.k), lerp(1.45, 1.15, L.k), .14, 46); },
  [[0, 'car', .6], [.4, 'honk', .4]]);
// 47 «eine goldene Uhr.»: primer plano de la mano con un reloj de bolsillo de oro que brilla
shot(54.51, 'F', null, L => { villa_(); const c = put(bm, VX, 0, 16, 0); act(c, L, [[0, { aRx: 1.6, aRe: 1.5, aRz: -.3, headX: .2 }]]); cara(c, L.T, { expr: 'happy', mouth: 'grin', eyes: 'happy' });
  const u = enMano(UHR, c, [0, -1.1, .5], [-.4, 0, 0], 1.4); funkenAt(wpos(u), L, .1); onFace(c, 10, -.4, .6, 42, L.k, 8.5); },
  [[0, 'watch_click', .7], [.2, 'sparkle', .6]]);
// 48 «In dieser Nacht schrieb mir meine Freundin»: de noche en mi cuarto, el móvil vibra en la mesilla y me ilumina la cara
shot(55.35, 'B', null, L => { schlaf_(); const c = sit(ich, SX, 3.2, -2, 0, L, { aRx: 1.3, aRe: 1.4, aRz: -.2, headX: .25 }); cara(c, L.T, { expr: 'shock', mouth: 'o' }); const hd = enMano(HANDY, c, [0, -1, .4], [-1.2, 0, 0], .55); HANDY.userData.set(1);
  lp(0, wpos(hd).x, wpos(hd).y + .6, wpos(hd).z + 1, 26, 0xbfe0ff, 10); onBody(c, 13, .3, .1, 44, L.k, 11.5, .1, 3.8); },
  [[0, 'phone_vibrate', .8], [.4, 'notif', .6]]);
// 49 «„Gute Nacht“»: la pantalla del móvil: «Gute Nacht ❤» de Lea
shot(57.35, 'Z', null, L => { schlaf_(); const c = sit(ich, SX, 3.2, -2, 0, L, { aRx: 1.3, aRe: 1.4, aRz: -.2, headX: .25 }); cara(c, L.T, { expr: 'happy', mouth: 'o' }); const hd = enMano(HANDY, c, [0, -1, .4], [-1.2, 0, 0], .55); HANDY.userData.set(1);
  const p = wpos(hd), q = HANDY.getWorldDirection(V(0, 0, 0)); cam([p.x + q.x * 3.2, p.y + q.y * 3.2 + .1, p.z + q.z * 3.2], [p.x, p.y, p.z], lerp(40, 34, L.k)); },
  [[0, 'notif', .7]]);
// 50 «nach neun Tagen ohne ein Wort.»: «zuletzt online vor 9 Tagen»: cartel 9 TAGE y un calendario que pasa
shot(58.23, 'S', null, L => { schlaf_(); const c = sit(ich, SX, 3.2, -2, 0, L, { aRx: 1.3, aRe: 1.4, aRz: -.2, headX: .25 }); cara(c, L.T, { expr: 'sad', mouth: 'wavy' }); enMano(HANDY, c, [0, -1, .4], [-1.2, 0, 0], .55); HANDY.userData.set(1);
  const n = Math.min(9, 1 + Math.floor(L.lt * 6)); NB(`${n} ${n === 1 ? 'TAG' : 'TAGE'}`, L, 0, 'red', .2, 1); NB('OHNE EIN WORT', L, .6, 'num', .27, .6); onBody(c, 13.5, -.4, .1, 44, L.k, 12, -.2, 3.8); },
  [[0, 'tick', .5], [.3, 'tick', .5], [.6, 'tick', .5], [.9, 'sad_tone', .4]]);
// 51 «Und ich antwortete sofort.»: me siento de golpe y tecleo a toda velocidad, corazones; el chat «GUTE NACHT!!! ❤❤❤»
shot(60.15, 'C', 'punch', L => { schlaf_(); const c = sit(ich, SX, 3.2, -2, 0, L, { aRx: 1.4, aRe: 1.5, aRz: -.25, aLx: 1.4, aLe: 1.5, aLz: .25, aRy: Math.sin(L.T * 30) * .15, aLy: Math.cos(L.T * 30) * .15 }); laughF(c, L.T); const hd = enMano(HANDY, c, [0, -1, .4], [-1.2, 0, 0], .55); HANDY.userData.set(at(L, .5) ? 2 : 1);
  herz(c, L, .3, 4); NB('SOFORT!', L, .1, 'gold', .2, .9); onBody(c, 12, .2, .14, 44, L.k, 10.5, 0, 3.8); },
  [[0, 'typing', .9], [.6, 'notif', .5]]);
// 52 «Level 100.»: el cartel salta de 99 a 100 en rojo; luz roja, mi cara de pánico; ¡la sombra en la ventana! (zoom lento)
shot(62.02, 'Z', 'slow', L => { schlaf_(); TINT = `rgba(255,0,30,${(.12 * kk(L, .1, .5)).toFixed(3)})`; const c = sit(ich, SX, 3.2, -2, 0, L, { aLx: .6, aRx: .6, aLz: .6, aRz: .6, aLe: 1.6, aRe: 1.6 }); cara(c, L.T, { expr: 'shock', mouth: 'o' }); enMano(HANDY, c, [0, -1, .4], [-1.2, 0, 0], .55);
  levelTo(ich, 99, 100, L, .15, { sc: 1.5 }); onFace(c, 8, .1, 0, 40, L.k, 5.5); },
  [[.15, 'buzzer', .8], [.3, 'heartbeat', .7]]);
