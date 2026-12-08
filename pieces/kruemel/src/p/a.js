// ---------- a: gancho (0 – 11,33 s) ----------
// 1 «In dieser Stadt sind alle»: GANCHO. Calle barroca llena: el panadero lanza un puñado de migas desde la puerta y todos se lanzan felices a recogerlas, LEVEL sobre las cabezas
shot(0, 'Z', 'hook', L => { stadt_(); const bk = put(EX[3], 2, 0, -7.6, 0); act(bk, L, [[0, { aRx: 2.2, aRz: -.3, aRe: .2 }], [.3, { aRx: .6, aRz: .3, aRe: .2 }]]); laughF(bk, L.T); migas(L, V(0, 0, -2), 70, .05, { r: 5, h: 5 });
  [[-3, -2, 0], [3.2, -1, 1], [-1, 1.5, 2], [1.8, 2.6, 3], [-4.6, 1.2, 4], [4.8, 1.4, 5]].forEach(([x, z, i]) => { const c = put(EX[i + 4], x, 0, z, faceTo(V(x, 0, z), V(0, 0, 8)) + Math.sin(i * 3) * .5); act(c, L, [[0, PICK(L, i)]]); happy(c, L); level(c, [12, 37, 54, 23, 68, 41][i], kk(L, .15 + i * .05, .45), { small: true }); });
  const e = easeOut(L.k); cam([lerp(3, 1, e), lerp(10, 8, e), lerp(17, 14.5, e)], [0, 2.4, -3], lerp(58, 48, e)); },
  [[0, 'bell_far', .5], [.05, 'sprinkle', .9], [.3, 'crowd_run', .5], [.5, 'kids_laugh', .4]]);
// 2 «Krümelsammler»: primer plano: una vecina levanta una sola miga con las dos manos como si fuera un tesoro; corazones; LEVEL 54
shot(1.08, 'W', null, L => { stadt_(); suelo(V(0, 0, 0), 60, 3, 4); const c = put(EX[2], 0, 0, 0, 0); act(c, L, [[0, PICK(L, 0)], [.35, UP2]]); const m = enMano(TASSE, c, [0, -1, .2]); m.visible = false;
  KR.set([...Array(60)].map((_, i) => { const r = RNG(i * 9 + 1); const a = r() * 6.28, d = .8 + r() * 2.6; return [Math.cos(a) * d, .12, Math.sin(a) * d]; }).concat([[0, 0, 0]]), 1); const hnd = wpos(c.aR.hand); KR.im.count = 61; const m4 = new THREE.Matrix4(); m4.compose(hnd.add(V(0, .4, .3)), new THREE.Quaternion(), V(.5, .4, .5)); KR.im.setMatrixAt(60, m4); KR.im.instanceMatrix.needsUpdate = true;
  cara(c, L.T, { expr: 'happy', mouth: at(L, .35) ? 'open_smile' : 'o' }); herz(c, L, .4, 3); level(c, 54, 1, { sc: .9 }); onBody(c, 15, .25, .1, 42, L.k, 13, -.1); },
  [[.35, 'sparkle', .7], [.4, 'happy_hum', .5]]);
// 3 «und ich am meisten.»: YO con la sudadera de paloma, los brazos llenos de migas, sonrisa enorme, LEVEL 97 (golpe de zoom)
shot(2.28, 'C', 'punch', L => { stadt_(); const c = put(ich, 0, 0, 1, .2); act(c, L, [[0, HOLD2]]); laughF(c, L.T); herz(c, L, .2, 2);
  const h = wpos(c.aR.hand).lerp(wpos(c.aL.hand), .5); const list = []; const r = RNG(5); for (let i = 0; i < 46; i++) list.push([h.x + (r() - .5) * 1.8, h.y + .3 + r() * 1.1, h.z + .4 + (r() - .5) * .8]); for (let i = 0; i < 30; i++) list.push([(r() - .5) * 8, .12, 1 + (r() - .5) * 6]); KR.set(list, 1.1);
  crowdBox(L, -9, 9, -6, -4, 5, 3, { mode: 'point', expr: 'shock' }); level(c, 97, kk(L, .1, .4), { sc: 1.1 }); tag(c, 'ICH', kk(L, .45, .8) * 1.3, 5.4); onBody(c, 15, 0, .08, 42, L.k, 13); },
  [[0, 'pop', .7], [.15, 'laugh', .6], [.5, 'sprinkle', .5]]);
// 4 «Mit ganz wenig freue ich mich»: en el Markt alguien me da UNA migaja con dos dedos… y yo salto de alegría
shot(3.85, 'R', null, L => { markt_(); const g = put(EX[7], MX - 1.8, 0, 6, PI / 2); act(g, L, [[0, OFFER]]); cara(g, L.T, { expr: 'neutral', mouth: 'flat' });
  const k = kk(L, .5, 1.2), j = Math.sin(clamp(k) * PI) * 1.6; const c = put(ich, MX + 1.8, j, 6, -PI / 2); act(c, L, [[0, { aRx: 1.2, aRe: .3, aLx: .3 }], [.5, UP2]]); cara(c, L.T, { expr: at(L, .5) ? 'happy' : 'shock', mouth: at(L, .5) ? 'laugh' : 'o' });
  const hp_ = wpos(g.aR.hand); KR.set([[hp_.x + .4, hp_.y - .2, hp_.z]], .8); NB('1 KRÜMEL', L, .1, 'gold', .2, .8); herz(c, L, .55, 3); level(c, 97, 1, { small: true });
  const e = easeInOut(L.k); cam([MX + lerp(-2, 2, e), 4.6, 6 + lerp(17, 15, e)], [MX, 3, 6], 46); },
  [[.1, 'pop', .6], [.5, 'jump', .7], [.55, 'cheer', .5]]);
// 5 «riesig»: plano de abajo: salto enorme con los brazos arriba, confeti de migas
shot(5.25, 'F', null, L => { markt_(); const k = kk(L, 0, .6), j = Math.sin(clamp(k) * PI) * 2.6; const c = put(ich, MX, j, 6, 0); act(c, L, [[0, { ...UP2, lLk: 1.2, lRk: 1.2, lLx: -.5 }]]); laughF(c, L.T);
  migas(L, V(MX, 0, 6), 60, 0, { r: 4, h: 9 }); funkenAt(V(MX, 6, 6), L, .05); crowdAt(L, MX, 6, 4, 5, 7, 9, { mode: 'clap' }); const e = easeOut(L.k); cam([MX + 1, lerp(1.4, 1.8, e), 6 + lerp(15, 13, e)], [MX, 4 + j * .5, 6], 52); },
  [[0, 'firework', .5], [.1, 'kids_laugh', .4]]);
// 6 «und wenn man mich anlügt»: un chico me dice «Ich mag dich!» con los dedos cruzados a la espalda
shot(5.93, 'S', null, L => { stadt_(); const g = put(EX[0], -1.6, 0, 2, PI / 2 + .2); act(g, L, [[0, { aLx: -.6, aLz: .2, aLe: .5, aRx: .6, aRe: 1.2, aRz: -.3 }]]); cara(g, L.T, { expr: 'sus', mouth: 'grin' });
  const c = put(ich, 1.6, 0, 2, -PI / 2 - .2); act(c, L, [[0, { aLx: 1.2, aRx: 1.2, aLz: -.5, aRz: -.5, aLe: 1.4, aRe: 1.4 }]]); cara(c, L.T, { expr: 'happy', mouth: 'smile' }); herz(c, L, .4, 2);
  frage(L, 'Ich mag dich! 😇', .1, g, 2.2); const e = easeInOut(L.k); cam([lerp(-3, -2, e), 4.2, 2 + lerp(9, 8, e)], [0, 3, 2], 52); badge3('x', '', wpos(g.aL.hand), kk(L, .7, 1) * 1, .3); },
  [[.1, 'whisper', .6], [.7, 'creepy_ting', .5]]);
// 7 «verzeihe ich.»: lo abrazo sonriendo; bocadillo «Schon okay!»
shot(7.34, 'I', null, L => { stadt_(); const g = put(EX[0], -.9, 0, 2, PI / 2); act(g, L, [[0, { aLx: .3, aRx: .3, lean: -.05 }]]); cara(g, L.T, { expr: 'confused', mouth: 'grimace' });
  const c = put(ich, .9, 0, 2, -PI / 2); act(c, L, [[0, hug(L)]]); cara(c, L.T, { eyes: 'happy', mouth: 'open_smile' }); herz(c, L, .1, 3); frage(L, 'Schon okay! ❤', .15, ich, 2.4);
  orbit(V(0, 3.2, 2), lerp(9, 8, easeInOut(L.k)), lerp(.25, -.15, L.k), .1, 52); },
  [[0, 'hug', .7], [.2, 'happy_hum', .5]]);
// 8 «Deshalb nennen mich alle»: los vecinos me señalan riéndose en la calle
shot(8.13, 'W', null, L => { stadt_(); const c = put(ich, 0, 0, -2, 0); act(c, L, [[0, { aLx: .3, aRx: .3, headX: .1 }]]); cara(c, L.T, { expr: 'happy', mouth: 'smile' });
  crowdAt(L, 0, -2, 7, 4.2, 6, 11, { mode: i => i % 3 ? 'point' : 'cheer', face: V(0, 0, -2), gap: 1.3 }); const e = easeOut(L.k); cam([lerp(2, 0, e), lerp(6.5, 5.5, e), 9.4], [0, 2.6, -2], 56); },
  [[0, 'laugh', .6], [.3, 'kids_laugh', .4]]);
// 9 «„die Taube“»: primer plano de la capucha de paloma; palomas de verdad aterrizan en mis hombros; cartel DIE TAUBE (zoom lento)
shot(9.09, 'Z', 'slow', L => { stadt_(); const c = put(ich, 0, 0, 0, 0); act(c, L, [[0, { aLx: .2, aRx: .2, headY: Math.sin(L.T * 3) * .2, headX: Math.sin(L.T * 9) * .08 }]]); cara(c, L.T, { expr: 'happy', mouth: 'grin' });
  tag(c, 'DIE TAUBE', kk(L, .1, .4) * 1.5, 3.8); onFace(c, 9, .2, 0, 40, L.k, 7); },
  [[.1, 'feathers', .7], [.3, 'pop', .5]]);
// 10 «Ich lebe von Krümeln.»: picoteo migas de mi mano como una paloma, la cabeza adelante y atrás
shot(10.17, 'C', null, L => { stadt_(); const c = put(ich, 0, 0, 0, .3); const p = Math.max(0, Math.sin(L.T * 14)); act(c, L, [[0, { aLx: 1.3, aLe: 1.5, aLz: -.4, headX: .3 + p * .35, lean: .08 + p * .08 }]]); cara(c, L.T, { eyes: 'happy', mouth: p > .5 ? 'o' : 'smile' });
  const h = wpos(c.aL.hand); const r = RNG(2); KR.set([...Array(14)].map(() => [h.x + (r() - .5) * .6, h.y + .45, h.z + (r() - .5) * .6]).concat([...Array(20)].map(() => [(r() - .5) * 4, .12, (r() - .5) * 4])), .9);
  NB('KRÜMEL = ESSEN', L, .3, 'gold', .2, .7); onBody(c, 13, .5, .15, 42, L.k, 11, .3); },
  [[0, 'chew', .6], [.4, 'chew', .6], [.8, 'gulp', .5]]);
