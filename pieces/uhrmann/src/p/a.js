// ---------- a: gancho, la regla, los niños, los adultos, la barbacoa, el Porsche (0 – 39,87 s) ----------
// 1 «In dieser Stadt»: GANCHO. Calle barroca de día, mucha gente con su contador NEIN sobre la cabeza; una niña pide un helado y su madre grita NEIN: 10 → 9.
shot(0, 'Z', 'hook', L => { strasse_(); const m = put(EX[2], 1.4, 0, -1, -.5), k = put(KIDS[0], -1.2, 0, -.6, .7);
  act(m, L, [[0, { aRx: .3 }], [.35, { aRx: 1.2, aRz: -.2, aRe: .6, headY: .5, lean: -.08 }, { anti: 1 }]]); cara(m, L.T, { expr: 'angry', mouth: at(L, .35) ? yell(L) : 'flat' }); neinTo(m, 10, 9, L, .45);
  act(k, L, [[0, { aRx: 1.6, aRe: .3, headX: -.25 }]]); cara(k, L.T, { expr: at(L, .45) ? 'sad' : 'happy', mouth: at(L, .45) ? 'frown' : 'open_smile' }); nein(k, 4, 1, { small: true }); if (at(L, .1)) bubble(k, 'EIS?', (L.lt - .1) * 3, 1.6);
  crowdBox(L, -22, 22, -7.5, -3, 9, 3, { mode: i => ['walk', 'talk', 'look', 'walk'][i % 4], nein: i => [10, 7, 3, 5, 9, 2, 6, 8, 4][i], avoid: [[1.4, -1], [-1.2, -.6]] });
  const e = easeOut(L.k); cam([lerp(5, 1.5, e), lerp(9, 5.6, e), lerp(10.5, 8.6, e)], [0, 3.6, -1], 52); },
  [[0, 'gente', .5], [.4, 'shout_m', .5], [.48, 'pop', .8]]);
// 2 «darfst du nur zehnmal»: un señor sonriente levanta el dedo índice; su contador 10 y un 10× enorme dorado
shot(.96, 'W', null, L => { strasse_(); const c = put(EX[1], 4.5, 0, -2, 0); act(c, L, [[0, { aRx: .4 }], [.2, { aRx: 2.4, aRz: -.3, aRe: .2, headX: -.1 }, { anti: 1 }]]); cara(c, L.T, { expr: 'happy', mouth: 'open_smile' }); nein(c, 10, 1);
  crowdBox(L, -10, 18, -8, -6, 5, 5, { mode: 'walk', nein: i => [6, 9, 2, 8, 5][i] });
  onFace(c, 6.2, .6, .9, 42, L.k, 5.4); NB('10×', L, .25, 'gold', .58, 1.1); },
  [[.25, 'pling', .8], [.3, 'sparkle', .5]]);
// 3 «im Jahr Nein sagen»: la madre sacude la cabeza: «NEIN!» y el contador baja con un golpe
shot(2.15, 'F', 'punch', L => { strasse_(); const m = put(EX[2], 4.5, 0, -2, .1); act(m, L, [[0, { headY: Math.sin(L.T * 14) * .45, aRx: 1.0, aRz: .2, aRe: 1.4, lean: .05 }]]); cara(m, L.T, { expr: 'angry', mouth: yell(L) }); neinTo(m, 9, 8, L, .32);
  if (at(L, .25)) badge3('red', 'NEIN!', hp(m).add(V(0, -2.2, 1)), (L.lt - .25) * 3, .8); onFace(m, 5.8, .4, .8, 40, L.k, 5.2); },
  [[.3, 'pop', .9], [.32, 'impact', .4]]);
// 4 «Danach rutscht dir bei jeder»: un señor con el contador a 0 (gris); el heladero le ofrece otra bola
shot(3.35, 'S', null, L => { strasse_(); const s = put(EX[3], 3.1, 0, -4, .6), v = put(EX[8], 6.0, 0, -4.2, -.6); nein(s, 0, 1); cara(s, L.T, { expr: 'worried' }); act(s, L, [[0, { aLx: .6, aLe: 1.4, headY: .5 }]]); sweat(s, L.T);
  act(v, L, [[0, { aRx: 1.5, aRe: .4, headY: -.3 }]]); cara(v, L.T, { expr: 'happy', mouth: lips(L, 3.35, 4.45, 'smile') }); if (at(L, .2)) bubble(v, 'NOCH EIS?', (L.lt - .2) * 3, 1.5);
  cm([4.6, 4.8, 10, 4.6, 3.6, -4, 46], [4.6, 4.8, 9.2, 4.6, 3.6, -4, 44], L.k); },
  [[.2, 'bubble', .6], [.5, 'ding_soft', .5]]);
// 5 «Frage nur noch ein Ja raus»: se tapa la boca, pero se le escapa un JA verde
shot(4.45, 'R', null, L => { strasse_(); const s = put(EX[3], 4.5, 0, -3, .2); nein(s, 0, 1); act(s, L, [[0, { aRx: 2.1, aRz: -.15, aRe: 2.2, aLx: 2.1, aLz: -.15, aLe: 2.2 }], [.75, { aRx: .6, aLx: .6, aRz: .6, aLz: .6, aRe: 1, aLe: 1, lean: -.15 }, { anti: 1 }]]);
  cara(s, L.T, { expr: at(L, .75) ? 'shock' : 'worried', mouth: at(L, .75) ? 'talk_wide' : 'wavy' }); if (at(L, .95)) badge3('green', 'JA!', hp(s).add(V(1.6, .6, 0)), (L.lt - .95) * 3);
  onFace(s, 6, .4, -.8, 42, L.k, 5.2); },
  [[.95, 'pop', .9], [.98, 'boing_metal', .4]]);
// 6 «Denn jedes Jahr am ersten Sommertag»: el sol sale sobre los tejados; pancarta del Sommeranfang
shot(6.17, 'Z', null, L => { day(); use('MK'); setClock(MK.CL, 6, 0); crowdBox(L, MX - 20, MX + 20, 4, 18, 10, 8, { mode: i => i % 3 ? 'look' : 'cheer' });
  const e = easeInOut(L.k); cam([MX + 2, lerp(4, 9, e), 40], [MX, lerp(10, 18, e), -30], 50); NB('1. SOMMERTAG', L, .3, 'gold', .2, .95); },
  [[0, 'birds', .5], [.3, 'bells', .6]]);
// 7 «bekommt jeder zehn»: la plaza llena; a todos les salta su 10 (en cadena)
shot(7.97, 'P', null, L => { day(); use('MK'); crowdBox(L, MX - 16, MX + 16, 2, 16, 12, 9, { mode: 'cheer', nein: 10, neinK: 1, ry: 0 });
  POST.push(() => { BAD_.forEach((b, i) => { if (b.kind === 'nein') { const k = (L.lt - .1 - i * .06) * 3; b.on = k > 0; b.s = spring(clamp(k) * 1.6) * .62; } }); });
  orb(L.k, V(MX, 3, 9), V(MX, 3, 9), [30, .2, .14, 46], [26, -.1, .12, 44]); },
  [[.1, 'pop', .6], [.3, 'pop', .6], [.5, 'pop', .6], [.4, 'cheer', .6]]);
// 8 «neue Neins»: primer plano de una chica: su contador de 0 a 10 con chispas
shot(9.03, 'I', null, L => { day(); use('MK'); const c = put(EX[4], MX, 0, 8, 0); act(c, L, [[0, { aLx: 2.6, aRx: 2.6, aLz: .4, aRz: .4, aLe: .4, aRe: .4, headX: -.3 }]]); laughF(c, L.T); neinTo(c, 0, 10, L, .25);
  if (at(L, .25)) burstAt(scene, 'sparkle', L.lt - .25, hp(c).add(V(0, 2.5, 0)).toArray(), { size: 1.4 }); onFace(c, 4.6, .3, .5, 40, L.k); },
  [[.25, 'magic_hit', .7], [.3, 'sparkle', .5]]);
// 9 «Fragt dich jemand etwas»: la vecina pregunta; bocadillo con «?»
shot(10.10, 'W', null, L => { strasse_(); const a = put(EX[5], 3.1, 0, -4, .6), b = put(EX[6], 6.0, 0, -4, -.6); nein(a, 6, 1, { small: true }); nein(b, 4, 1, { small: true });
  act(a, L, [[0, { aRx: 1.2, aRe: .8, aRz: .2, headY: .3 }]]); talk(a, L.T, 10.1, 11.38, 'happy'); act(b, L, [[0, { headY: -.3, aLx: .3 }]]); cara(b, L.T, { expr: 'worried' });
  if (at(L, .2)) badge3('q', '?', hp(a).add(V(1.2, 2.2, 0)), (L.lt - .2) * 3, .8); cm([4.5, 4.8, 10, 4.5, 3.6, -4, 46], [4.8, 4.6, 9.2, 4.5, 3.6, -4, 44], L.k); },
  [[.2, 'bubble', .6], [.3, 'steps', .3]]);
// 10 «musst du antworten»: el otro abre la boca sin querer, sudando
shot(11.38, 'C', null, L => { strasse_(); const b = put(EX[6], 4.5, 0, -3, -.3); nein(b, 4, 1); act(b, L, [[0, { aLx: .5, aRx: .5, aLe: 1.6, aRe: 1.6, headX: .1 }], [.4, { aLx: 1.0, aRx: 1.0, aLe: 1.9, aRe: 1.9, lean: -.1 }]]);
  cara(b, L.T, { expr: 'shock', mouth: Math.sin(L.T * 18) > 0 ? 'o' : 'talk' }); sweat(b, L.T); onFace(b, 5.6, .4, .5, 40, L.k, 5); },
  [[.1, 'gulp', .7]]);
// 11 «Und was du mit Ja beantwortest»: dice JA (bocadillo verde) y asiente
shot(12.42, 'S', null, L => { strasse_(); const a = put(EX[5], 3.1, 0, -4, .6), b = put(EX[6], 6.0, 0, -4, -.6); nein(b, 4, 1, { small: true });
  act(b, L, [[0, { headX: .2 + Math.sin(L.T * 10) * .2 }]]); cara(b, L.T, { expr: 'smile', mouth: lips(L, 12.42, 13.6, 'smile') }); if (at(L, .55)) badge3('green', 'JA', hp(b).add(V(0, 2.6, 0)), (L.lt - .55) * 3, .8);
  act(a, L, [[0, { aRx: 1.6, aRz: -.2, aRe: .2, headY: .2 }]]); cara(a, L.T, { expr: 'joy' }); cm([5.6, 4.6, 9.6, 4.6, 3.6, -4, 46], [5, 4.6, 10, 4.6, 3.6, -4, 44], L.k); },
  [[.55, 'pop', .8], [.6, 'ding_soft', .5]]);
// 12 «musst du auch machen»: carga la mudanza entera de la vecina, cajas tambaleándose
shot(13.6, 'R', null, L => { strasse_(); const x = lerp(-1, 5, L.k); const b = put(EX[6], x, 0, -3, PI / 2 - .5); b.root.position.y = Math.abs(Math.sin(L.T * 9)) * .1;
  act(b, L, [[0, { ...walkP(L.T, 0), aLx: 2.3, aRx: 2.3, aLe: .4, aRe: .4, aLz: -.1, aRz: -.1, headX: .1 }]]); cara(b, L.T, { expr: 'tired', mouth: 'grimace' }); sweat(b, L.T); nein(b, 4, 1);
  attach(CRATES, b.root, [0, 4.6, 1.6], [Math.sin(L.T * 5) * .06, 0, Math.sin(L.T * 4) * .08], .62); cam([x + 2.4, 6.4, 9.6], [x + .6, 4.8, -3], 50); },
  [[0, 'steps', .5], [.4, 'wood_creak', .6], [1.0, 'sigh', .5]]);
// 13 «Deshalb sind die Neins von uns Kindern»: los niños corren por la calle hacia la cámara con sus contadores
shot(15.12, 'W', null, L => { strasse_(); KIDS.slice(0, 5).forEach((c, i) => { put(c, -3.2 + i * 1.8, 0, -6 + L.lt * 3.2 + (i % 2) * 1.4, 0); c.root.position.y = Math.abs(Math.sin(L.T * 13 + i)) * .3; act(c, L, [[0, runP(L.T, i)]]); laughF(c, L.T + i); nein(c, 10 - i % 3, 1, { small: true }); });
  cm([0, 3.6, 8.6, 0, 2.2, -2, 50], [0, 3.4, 9.6, 0, 2.2, 0, 48], L.k); },
  [[0, 'kids_laugh', .6], [.1, 'run_cobble', .5]]);
// 14 «schon nach einer Woche»: el contador de una niña baja solo de 10 a 0; «1 WOCHE»
shot(16.34, 'I', null, L => { strasse_(); const c = put(KIDS[1], 4.5, 0, -1, 0); act(c, L, [[0, { aLx: 1.2, aRx: 1.2, aLe: 1.5, aRe: 1.5, headX: -.2 }]]); cara(c, L.T, { expr: at(L, .9) ? 'shock' : 'happy', mouth: 'o' });
  const n = Math.max(0, 10 - Math.floor(L.lt / .1)); nein(c, n, 1, { hit: (L.lt % .1) < .04 ? .6 : 0 }); onFace(c, 5.6, .6, .4, 42, L.k, 4.8); NB('1 WOCHE', L, .2, 'tag', .6); },
  [[.1, 'tick', .5], [.4, 'tick', .5], [.7, 'tick', .5], [1.0, 'ding_soft', .6]]);
// 15 «weg. Kein Zähneputzen»: en el baño, ich aparta el cepillo: NEIN, 3 → 2
shot(17.54, 'S', null, L => { inside(1, 36); use('BA'); const c = put(ich, BAX - 1, 0, -5.4, .15); act(c, L, [[0, { aRx: 1.2, aRe: .4 }], [.5, { aRx: 1.3, aRz: .9, aRe: .2, headY: -.5, lean: -.08 }, { anti: 1 }]]);
  cara(c, L.T, { expr: 'angry', mouth: at(L, .5) ? yell(L) : 'flat' }); neinTo(c, 3, 2, L, .6); attach(BUERSTE, c.aR.hand, [0, -.9, .3], [1.2, 0, 0], 1.2);
  if (at(L, .55)) badge('x', '', W / 2 + 200, H * .5, (L.lt - .55) * 3, 1, .45); cm([BAX + .4, 5.6, 4.4, BAX - .8, 3.6, -5.4, 44], [BAX + .2, 5.4, 3.4, BAX - .8, 3.6, -5.4, 42], L.k); },
  [[.5, 'whoosh', .5], [.6, 'pop', .8], [.2, 'water_bloop', .4]]);
// 16 «Keine Hausaufgaben»: en su escritorio, ich tira el cuaderno al aire: 2 → 1
shot(19.22, 'G', null, L => { inside(1, 36); use('KZ'); const c = put(ich, KZX + 6, 0, -4, 0); act(c, L, [[0, { aRx: .6, aLx: .6 }], [.3, { aRx: 2.8, aLx: 2.8, aRz: .5, aLz: .5, headX: -.3 }, { anti: 1 }]]); cara(c, L.T, { expr: 'joy' }); neinTo(c, 2, 1, L, .35);
  const t = Math.max(0, L.lt - .3); show(HEFT, KZX + 6 + t * 1.2, 7.6 + t * 6 - 9 * t * t, -3.2, t * 3); HEFT.rotation.x = t * 5; onFace(c, 3.9, .4, -.6, 44, L.k); },
  [[.3, 'paper', .7], [.35, 'pop', .8]]);
// 17 «Kein Duschen»: brazos cruzados delante de la ducha: 1 → 0 (gris)
shot(20.36, 'C', null, L => { inside(1, 36); use('BA'); show(DUSCHE, BAX + 4, 0, -8, 0); const c = put(ich, BAX + 1.5, 0, -4.5, -.1); act(c, L, [[0, 'cross']]); cara(c, L.T, { expr: 'angry', mouth: at(L, .3) && L.lt < .8 ? yell(L) : 'frown' }); neinTo(c, 1, 0, L, .35);
  cm([BAX + 2.2, 5.0, 5.6, BAX + 2, 3.8, -5, 46], [BAX + 2.2, 5.0, 4.4, BAX + 2, 3.8, -5, 44], L.k); },
  [[.1, 'water_rush', .4], [.35, 'pop', .8]]);
// 18 «Und ab Juli sagen wir»: julio: los niños con el contador gris, en fila, asienten a todo
shot(21.64, 'B', null, L => { strasse_(); KIDS.slice(0, 5).forEach((c, i) => { put(c, 1 + i * 1.9, 0, -2 - (i % 2) * .9, (2 - i) * .08); act(c, L, [[0, { headX: .25 + Math.sin(L.T * 9 + i) * .25 }]]); cara(c, L.T + i, { expr: 'smile', mouth: Math.sin(L.T * 9 + i) > 0 ? 'talk' : 'smile' }); nein(c, 0, 1, { small: true }); });
  cm([4.8, 3.6, 9.2, 4.8, 2.2, -2, 46], [4.8, 3.4, 7.8, 4.8, 2.2, -2, 44], L.k); NB('JULI', L, .1, 'tag', .16); },
  [[0, 'kids_laugh', .4], [.2, 'pages', .5]]);
// 19 «zu allem Ja»: la vecina pide que le ayuden; todos los niños, de frente, gritan JA a la vez
shot(23.0, 'Z', null, L => { strasse_(); const t = put(EX[7], 9.5, 0, -1, -1.2); act(t, L, [[0, { aRx: 1.4, aRe: .6 }]]); cara(t, L.T, { expr: 'happy', mouth: 'talk' });
  KIDS.slice(0, 4).forEach((c, i) => { put(c, 1.5 + i * 1.9, 0, -2.4 + (i % 2) * .6, .25); act(c, L, [[0, { aLx: 2.8, aRx: 2.8, aLz: .4, aRz: .4 }]]); c.root.position.y = Math.abs(Math.sin(L.T * 8 + i)) * .3; laughF(c, L.T + i); nein(c, 0, 1, { small: true }); });
  if (at(L, .35)) badge('green', 'JA! JA! JA!', W / 2, H * .24, (L.lt - .35) * 3); cm([4.6, 4.2, 9.6, 5.4, 2.6, -2, 46], [4.8, 4, 8.4, 5.4, 2.6, -2, 44], L.k); },
  [[.35, 'cheer', .5], [.4, 'pop', .7]]);
// 20 «Sogar zu Spinat»: en la cocina: ich, con cara de asco, dice JA y se come las espinacas
shot(24.18, 'F', null, L => { inside(1, 36); use('KU'); const c = sit(ich, KUX - 2, 3.9, 4.2, PI, L, { aRx: 1.3 + Math.sin(L.T * 6) * .3, aRe: 1.4, headX: .15 }); cara(c, L.T, { expr: 'sus', mouth: Math.sin(L.T * 8) > 0 ? 'grimace' : 'wavy' }); nein(c, 0, 1);
  show(SPINAT, KUX - .6, 4.78, 3.2); if (at(L, .3)) badge3('green', 'JA…', hp(c).add(V(1.6, .8, 0)), (L.lt - .3) * 3, .7); cm([KUX - 3.8, 6.2, -4.2, KUX - 1.6, 5.4, 4.0, 42], [KUX - 3.4, 6.0, -3.2, KUX - 1.6, 5.4, 4.0, 40], L.k); },
  [[.2, 'spoon', .6], [.6, 'chew', .6], [.9, 'gulp', .5]]);
// 21 «Die Erwachsenen dagegen hüten»: los adultos con el contador dorado, abrazándolo, mirando de reojo
shot(25.44, 'W', null, L => { strasse_(); [EX[9], EX[10], EX[11]].forEach((c, i) => { put(c, 1 + i * 3.6, 0, -2.6 - (i % 2), (1 - i) * .3); act(c, L, [[0, 'hug_self']]); cara(c, L.T + i, { expr: 'sus' }); nein(c, [10, 9, 10][i], 1, { gold: true, small: i !== 1 }); });
  crowdBox(L, -14, 20, -8, -6.5, 4, 21, { mode: 'walk', nein: 8 }); cm([4.6, 4.8, 10, 4.6, 3.4, -3, 48], [4.6, 4.8, 8.8, 4.6, 3.4, -3, 46], L.k); },
  [[0, 'gente', .4], [.3, 'cloth', .5]]);
// 22 «jedes Nein wie einen Goldbarren»: en un banco, un señor abraza un lingote de oro con NEIN grabado; a su lado, el montón de lingotes
shot(26.76, 'I', 'slow', L => { strasse_(); const c = sit(EX[9], -27.6, 1.6, -8.4, 0, L, { aLx: 1.3, aRx: 1.3, aLz: -.5, aRz: -.5, aLe: 1.7, aRe: 1.7, headX: .1 }); cara(c, L.T, { expr: 'smug', mouth: 'smirk' }); nein(c, 10, 1, { gold: true });
  attach(BARREN[0], c.root, [0, 2.9, 1.0], [0, 0, 0], 1.0); BARREN.slice(1).forEach((b, i) => show(b, -25.6 + (i % 3) * .2, 1.6 + i * .62, -8.5, .15 * i, .9));
  if (L.lt > .2) burstAt(scene, 'sparkle', (L.lt - .2) % .9, [-25.6, 3, -8.2], { size: 1.2 });
  cm([-26.6, 5.0, 6.2, -26.6, 3.4, -8.4, 44], [-26.6, 4.6, 3.6, -26.6, 3.4, -8.4, 40], L.k); },
  [[.1, 'sparkle', .6], [.6, 'coin_flip', .5]]);
// 23 «Beim Grillen fragt keiner»: barbacoa en el jardín: Papa, detrás de la parrilla, da vuelta a las salchichas; los invitados comen
shot(28.46, 'Z', null, L => { day('residential_garden'); use('GA'); const g = GA.GR; const p = put(papa, GX + 5.2, 0, -.6, .25); act(p, L, [[0, { aRx: 1.4, aRe: .7, aLx: .5, headX: .3 }]]); cara(p, L.T, { expr: 'happy' }); nein(p, 10, 1, { gold: true, small: true });
  g.userData.W.forEach((w, i) => w.rotation.z = Math.sin(L.T * 2 + i) * .3); loopFx(scene, 'smoke', L.T, [GX + 8, 4.2, 2], { size: .8, n: 6 });
  [EX[12], EX[13]].forEach((c, i) => { sit(c, GX - 8 + i * 4, 1.95, -.9, .2, L, { aRx: 1.1, aRe: 1.5 }); cara(c, L.T + i, { expr: 'happy', mouth: Math.sin(L.T * 7 + i) > 0 ? 'talk' : 'smile' }); nein(c, [9, 8][i], 1, { gold: true, small: true }); });
  cm([GX + 5.6, 7.4, 14, GX + 6.2, 3.6, -.5, 46], [GX + 6, 7.0, 12, GX + 6.2, 3.6, -.5, 44], L.k); },
  [[0, 'pan_sizzle', .7], [.2, 'birds', .4], [.5, 'laugh_deep', .3]]);
// 24 «„Noch eine Bratwurst?"»: Papa con la salchicha en las pinzas se tapa la boca antes de preguntar; bocadillo tachado
shot(29.93, 'S', null, L => { day('residential_garden'); use('GA'); const p = put(papa, GX + 6, 0, -1, .2); act(p, L, [[0, { aRx: 1.5, aRe: .4 }], [.6, { aLx: 2.1, aLz: -.15, aLe: 2.25, aRx: 1.3, aRe: .5, headX: .1 }, { anti: 1 }]]); cara(p, L.T, { expr: at(L, .6) ? 'shock' : 'happy', mouth: at(L, .6) ? 'flat' : 'talk' });
  nein(p, 10, 1, { gold: true }); if (at(L, .1)) bubble(p, 'NOCH EINE BRATWURST?', (L.lt - .1) * 3, 1.0); if (at(L, .7)) badge3('x', '', hp(p).add(V(1.5, .3, 0)), (L.lt - .7) * 3, .6);
  onFace(p, 6, .6, 1.4, 44, L.k, 5.2); },
  [[.1, 'bubble', .5], [.7, 'impact_soft', .6], [0, 'pan_sizzle', .4]]);
// 25 «Denn die Antwort wäre Ja»: el invitado con el plato rebosante: «JA» y otra, y otra
shot(31.29, 'R', null, L => { day('residential_garden'); use('GA'); const c = sit(EX[12], GX - 6, 1.95, -.9, 0, L, { aRx: 1.3, aLx: 1.3, aRe: 1.2, aLe: 1.2 }); cara(c, L.T, { expr: 'tired', mouth: 'o' }); sweat(c, L.T); nein(c, 9, 1, { gold: true });
  show(WURST, GX - 6, 3.25, 1.0, .3, 1.2); if (at(L, .2)) badge3('green', 'JA', hp(c).add(V(-1.8, 1.6, 0)), (L.lt - .2) * 3, .7); if (at(L, .7)) badge3('green', 'JA', hp(c).add(V(1.8, 2.0, 0)), (L.lt - .7) * 3, .7);
  cm([GX - 6, 5.8, 10, GX - 6, 4.2, -.9, 44], [GX - 6, 5.6, 8.6, GX - 6, 4.2, -.9, 42], L.k); },
  [[.2, 'pop', .7], [.7, 'pop', .7], [.4, 'plate_slide', .6]]);
// 26 «Mein Onkel musste sogar einen Porsche»: el Autohaus: el tío junto al Porsche plateado
shot(32.75, 'W', null, L => { inside(1.0, 34, 'dresden_square'); use('AH'); AH.P.rotation.y = .5 + L.lt * .05; const o = put(onkel, AX + 3.4, 0, 3, -.5); act(o, L, [[0, { aRx: 1.4, aRe: .3, aRz: .1, headY: -.4 }]]); cara(o, L.T, { expr: 'happy', mouth: 'open_smile' }); nein(o, 1, 1, { gold: true, small: true });
  cm([AX + 1.2, 6, 22, AX + 1.2, 3, 0, 46], [AX + 1.8, 5.6, 19, AX + 1.2, 3, 0, 44], L.k); NB('PORSCHE', L, .5, 'gold', .2, .9); },
  [[0, 'r_showroom', .4], [.3, 'sparkle', .5], [.5, 'pling', .6]]);
// 27 «kaufen»: caja registradora + lluvia de billetes; el tío paga, contador 1 → 0
shot(34.35, 'F', 'punch', L => { inside(1.0, 34, 'dresden_square'); use('AH'); const o = put(onkel, AX + 2, 0, 6, 0); act(o, L, [[0, { aRx: 1.5, aRe: .4, headX: .1, headY: -.3 }]]); cara(o, L.T, { expr: 'shock', mouth: 'o' }); neinTo(o, 1, 0, L, .3, { gold: true });
  show(KASSE, AX - 1.4, 2.4, 6.6, .5, .9); notesRain(V(AX + 1, 0, 7), L.t0 + .1, L.T, 30, { h: 11, spread: 5 }); cm([AX + 1, 5.6, 18, AX + 1, 3.6, 6, 44], [AX + 1, 5.4, 16, AX + 1, 3.6, 6, 42], L.k); NB('KASSE!', L, .1, 'green', .2, .8); },
  [[0, 'cash_reg', 1], [.1, 'money_rain', .8], [.3, 'pop', .6]]);
// 28 «nur weil ihn der Verkäufer gefragt hat»: el vendedor sonriente: «WOLLEN SIE IHN?»; el tío: «JA!»
shot(35.45, 'C', null, L => { inside(1.0, 34, 'dresden_square'); use('AH'); const v = put(verk, AX - 1.5, 0, 8, .5), o = put(onkel, AX + 1.5, 0, 8, -.5); act(v, L, [[0, { aRx: 1.3, aRz: -.3, aRe: .5, headY: .2 }]]); grin(v, L.T); act(o, L, [[0, { headX: .25 + Math.sin(L.T * 10) * .2 }]]); cara(o, L.T, { expr: 'happy', mouth: at(L, .7) ? 'talk_wide' : 'smile' });
  nein(o, 0, 1, { small: true }); if (at(L, .1)) bubble(v, 'WOLLEN SIE IHN?', (L.lt - .1) * 3, 1.6); if (at(L, .7)) badge3('green', 'JA!', hp(o).add(V(0, 2.8, 0)), (L.lt - .7) * 3, .8);
  cm([AX - .6, 5, 21, AX - .4, 3.8, 8, 44], [AX - .2, 5, 20, AX - .4, 3.8, 8, 42], L.k); },
  [[.1, 'bubble', .5], [.7, 'pop', .8]]);
// 29 «Bereut hat er es nie»: el tío conduce el Porsche descapotable por la calle barroca, saludando feliz
shot(36.66, 'S', null, L => { strasse_(); const x = lerp(-8, 8, L.k); show(PORSCHE_ST, x, 0, 1.6, PI / 2, .8); const o = sit(onkel, x - .5, 1.45, .84, PI / 2, L, { aRx: 2.7, aRz: .4, aRe: .5, aLx: 1.2, aLe: .6 }); laughF(o, L.T);
  crowdBox(L, -10, 18, -8, -6, 4, 31, { mode: 'wave', nein: 7 }); cam([x + 19, 6.4, 3.0], [x, 3.0, 1.6], 34); },
  [[0, 'car', .8], [.4, 'horn', .4], [.6, 'laugh_deep', .5]]);
// 30 «Wer sagt schon Nein zu einem Porsche?»: el tío, sentado en el descapotable aparcado, pulgar arriba; destellos en la carrocería
shot(37.97, 'Z', null, L => { strasse_(); show(PORSCHE_ST, 1, 0, -4.6, PI / 2, .7); const o = sit(onkel, .4, 1.25, -4.2, .35, L, { aRx: 1.6, aRz: -.4, aRe: 1.6, aLx: .6, aLe: .4, headY: .7 }); grin(o, L.T); nein(o, 0, 1, { small: true });
  if (L.lt > .3) burstAt(scene, 'sparkle', (L.lt - .3) % .8, [3, 1.6, -3], { size: 1.3 });
  cm([-.8, 5.4, 10, 1, 2.4, -4.6, 50], [2.6, 5.0, 10, 1, 2.4, -4.6, 48], L.k); },
  [[.2, 'sparkle', .6], [.8, 'r_car_door', .4]]);
