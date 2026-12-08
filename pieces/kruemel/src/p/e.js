// ---------- e: el nido entre las montañas, la verdad (63,44 – 87,39 s) ----------
const NY = .95; // altura del fondo del nido
// 53 «Das Monster trug mich»: vuelo al amanecer: el monstruo me lleva entre sus patas sobre la ciudad
shot(63.44, 'W', null, L => { gold(); use('U'); const x = -20 + L.lt * 14; monstruo(L, x, 30, 0, PI / 2, 1, { flap: 1, fly: true }); const c = put(ich, x, 27, .6, PI / 2); act(c, L, [[0, { aLx: 2.8, aRx: 2.8, aLz: .3, aRz: .3, lLx: Math.sin(L.T * 8) * .5, lRx: -Math.sin(L.T * 8) * .5 }]]); shock(c, L); c.blob.visible = false;
  cam([x - 4, 26, 26], [x, 29, 0], 54); },
  [[0, 'wind', .8], [.1, 'feathers', .7]]);
// 54 «zwischen zwei Bergen»: el monstruo vuela entre las dos montañas enormes
shot(64.38, 'S', null, L => { nest_(); const z = -150 + L.lt * 40; monstruo(L, NX, 70, z, 0, 1.4, { flap: 1, fly: true }); cam([NX + 10, 40, 60], [NX, 70, -150], 52); NB('2 BERGE', L, .1, 'num', .18, .7); },
  [[0, 'wind', .7]]);
// 55 «zu einem riesigen Nest.»: el NIDO gigante visto desde arriba (zoom lento)
shot(65.54, 'Z', 'slow', L => { nest_(); crowdAt(L, NX, 0, 10, 4, 14, 41, { mode: 'wave', full: true, y: NY, face: V(NX, 60, 30) }); const e = easeIn(L.k); cam([NX, lerp(70, 50, e), lerp(70, 50, e)], [NX, 0, 0], 50); },
  [[0, 'birds', .5]]);
// 56 «Dort saßen alle Verschwundenen.»: dentro del nido: Opa, el cartero y todos los desaparecidos me saludan, con LEVEL 100
shot(66.82, 'W', null, L => { nest_(); const a = put(opa, NX - 2.6, NY, 4, .2), b = put(post, NX + 2.6, NY, 4, -.2); for (const c of [a, b]) { act(c, L, [[0, 'wave']]); happy(c, L); level(c, 100, 1, { small: true }); }
  crowdBox(L, NX - 12, NX + 12, -4, 0, 8, 51, { mode: 'wave', y: NY }); POST.push(() => EX.filter(c => c.root.visible).forEach(c => level(c, 100, 1, { small: true }))); cam([NX, 6.4, 22], [NX, 3.4, 2], 50); },
  [[0, 'cheer', .5]]);
// 57 «Sie aßen Brotkrümel, ja,»: comen migas a puñados alrededor del pan gigante
shot(68.62, 'R', null, L => { nest_(); show(TASSE, 0, -100, 0); [[-2.5, 0], [2.5, .6], [0, 2.6]].forEach(([x, z], i) => { const c = put(EX[i + 2], NX + 3 + x, NY, -2 + z + 3, faceTo(V(x, 0, z + 3), V(0, 0, 0)) + PI); const p = Math.max(0, Math.sin(L.T * 9 + i)); act(c, L, [[0, { aRx: 1.6, aRe: 2 - p, aRz: -.3 }]]); cara(c, L.T, { eyes: 'happy', mouth: p > .5 ? 'o' : 'smile' }); });
  suelo(V(NX + 3, NY, 1), 50, 4, 11); onBody(EX[2], 14, .6, .25, 46, L.k, 12, .3); },
  [[0, 'chew', .7], [.5, 'chew', .6]]);
// 58 «aber endlich hatten sie einen Partner:»: parejas sentadas de la mano, corazones por todas partes
shot(70.24, 'I', null, L => { nest_(); [[EX[0], EX[4]], [EX[7], EX[10]], [post, EX[2]]].forEach(([a, b], i) => { const x = NX - 7 + i * 7; sit(a, x - .9, NY + .8, 2, 0, L, { aRx: .4, aRz: -.4 }); sit(b, x + .9, NY + .8, 2, 0, L, { aLx: .4, aLz: .4 }); for (const c of [a, b]) cara(c, L.T, { eyes: 'happy', mouth: 'smile' }); herz(a, L, .1 + i * .1, 1); });
  NB('PARTNER ❤', L, .3, 'gold', .17, .8); cam([NX, 5.4, lerp(22, 19, L.k)], [NX, 2.8, 2], 52); },
  [[0, 'happy_hum', .5], [.3, 'sparkle', .5]]);
// 59 «jemanden, der genauso ein Krümelsammler war wie sie.»: una pareja comparte UNA miga: los dos felices
shot(72.13, 'F', null, L => { nest_(); const a = put(EX[7], NX - 1.2, NY, 6, PI / 2), b = put(EX[10], NX + 1.2, NY, 6, -PI / 2); act(a, L, [[0, OFFER]]); act(b, L, [[0, OFFER]]); for (const c of [a, b]) { cara(c, L.T, { eyes: 'happy', mouth: 'open_smile' }); level(c, 100, 1, { small: true }); }
  const h = wpos(a.aR.hand).lerp(wpos(b.aR.hand), .5); KR.set([[h.x, h.y + .2, h.z]], 1.2); herz(a, L, .2, 2); herz(b, L, .3, 2); onBody(a, 12, PI / 2 + .3, .08, 44, L.k, 10, PI / 2 + .1); },
  [[.2, 'sparkle', .6]]);
// 60 «Als ich mit allen redete,»: me siento con ellos en círculo y hablo con las manos
shot(74.75, 'S', null, L => { nest_(); const c = put(ich, NX, NY, 6, PI); act(c, L, [[0, { aRx: .9 + Math.sin(L.T * 4) * .3, aRe: 1.2, aLx: .6 + Math.cos(L.T * 4) * .3, aLe: 1.1 }]]); talk(c, L.T, 74.75, 76, 'talk');
  crowdAt(L, NX, 6, 6, 4, 5, 61, { mode: 'nod', y: NY, face: V(NX, 0, 6), gap: .9 }); orbit(V(NX, 3, 6), lerp(15, 13, L.k), lerp(.2, -.2, L.k), .25, 48); },
  [[0, 'murmur', .5]]);
// 61 «merkte ich:»: mi cara de darme cuenta, «!» enorme
shot(76.01, 'C', 'punch', L => { nest_(); const c = put(ich, NX, NY, 6, 0); act(c, L, [[0, { aLx: .4, aRx: .4, headX: -.1 }]]); cara(c, L.T, { expr: 'shock', mouth: 'o' }); NB('!', L, .05, 'q', .22, 1.2); onFace(c, 7.5, .1, 0, 40, L.k, 6.5); },
  [[0, 'gasp', .7]]);
// 62 «Das Monster war gar nicht böse.»: el monstruo acurrucado como un gatito mientras la gente lo acaricia; corazones; pajarita
shot(76.7, 'Z', 'slow', L => { nest_(); const m = monstruo(L, NX, NY - .5, -6, 0, 1, { flap: .15, bow: true, hx: .3 + Math.sin(L.T * 2) * .05, hy: Math.sin(L.T * 1.2) * .25 }); badge3('heart', '', V(NX, 22, -4), kk(L, .1, .4), .8);
  const c = put(ich, NX - 3, NY, 0, PI - .3); act(c, L, [[0, { aRx: 2.2, aRe: .3, aRz: Math.sin(L.T * 6) * .2 }]]); happy(c, L); crowdBox(L, NX - 8, NX + 8, -1, 2, 3, 71, { mode: 'wave', y: NY, ry: PI });
  NB('NICHT BÖSE', L, .2, 'green', .16, .85); const e = easeIn(L.k); cam([NX + 3, lerp(9, 12, e), lerp(26, 18, e)], [NX, 11, -6], 50); },
  [[0, 'happy_hum', .5], [.2, 'feathers', .4]]);
// 63 «Es kaufte die Krümelsammler beim Bürgermeister,»: RECUERDO (sepia): de noche en la villa, el monstruo da un saco de oro al alcalde
shot(78.41, 'G', null, L => { villa_(true); grade.uniforms.sepia.value = .8; const m = monstruo(L, VX, 0, 15, 0, .6, { flap: .2, hy: -.4 }); const c = put(bm, VX, 0, 21.5, PI); act(c, L, [[0, HOLD2]]); cara(c, L.T, { expr: 'smug', mouth: 'grin' });
  const u = enMano(UHR, c, [0, -1.1, .5], [0, 0, 0], 1); NB('€€€', L, .2, 'gold', .17, 1); cam([VX - 18, 6.5, 18.2], [VX, 5.5, 18.2], 54); },
  [[0, 'coins', .8], [.3, 'evil_laugh', .4]]);
// 64 «weil es nie Freunde wie sie hatte.»: el monstruo solo en la cumbre nevada, triste; luego todos lo abrazan
shot(80.59, 'B', null, L => { nest_(); const m = monstruo(L, NX, NY - .5, -6, 0, 1, { flap: .1, hx: .35, bow: true }); crowdBox(L, NX - 6, NX + 6, -2, 1, 6, 81, { mode: 'cheer', y: NY, ry: PI });
  badge3('heart', '', V(NX, 20, -4), kk(L, .3, .6), 1); NB('FREUNDE', L, .3, 'gold', .17, .9); cam([NX, 8, lerp(16, 14, L.k)], [NX, 9, -4], 58); },
  [[0, 'hug', .6], [.3, 'cheer', .5]]);
// 65 «Wir kamen alle zurück in die Stadt»: el monstruo aterriza en el Markt con todos en la espalda
shot(82.01, 'W', null, L => { markt_(); const y = Math.max(0, 14 - L.lt * 14); monstruo(L, MX, y, -2, 0, 1.1, { flap: y > 0 ? 1 : .2, fly: y > 0, bow: true }); crowdAt(L, MX, 10, 8, 10, 14, 91, { mode: 'cheer', full: true });
  cam([MX + 6, 5, 34], [MX, 10, -2], 54); },
  [[0, 'feathers', .7], [.9, 'thud', .7], [1, 'cheer', .6]]);
// 66 «und erzählten die Wahrheit:»: subido en el borde de la fuente, grito y señalo; la gente escucha
shot(83.71, 'C', null, L => { markt_(); const c = put(ich, MX, 1.6, 9.4, 0); act(c, L, [[0, 'point']]); talk(c, L.T, 83.71, 85.1, 'angry'); crowdBox(L, MX - 9, MX + 2, 14, 18, 7, 101, { mode: 'shock', face: V(MX, 0, 9.4) });
  cam([MX + lerp(10, 9, L.k), 3.6, 16], [MX, 4.6, 10], 50); },
  [[0, 'shout_m', .5], [.3, 'gasp', .5]]);
// 67 «Der Bürgermeister verkaufte uns»: RECUERDO: el alcalde cuenta billetes en su despacho; cartel VERKAUFT!
shot(85.15, 'G', null, L => { villa_(); grade.uniforms.sepia.value = .6; const c = put(bm, VX, 0, 14, 0); act(c, L, [[0, { aRx: 1.3, aRe: 1.2 + Math.sin(L.T * 16) * .3, aLx: 1.3, aLe: 1.3 }]]); cara(c, L.T, { expr: 'smug', mouth: 'grin' }); funkenAt(wpos(c.aR.hand), L, 0);
  NB('VERKAUFT!', L, .1, 'red', .17, 1); onBody(c, 12, .2, .1, 44, L.k, 10); },
  [[0, 'cash_reg', .8], [.3, 'coins', .6]]);
// 68 «wie Ware.»: los vecinos con etiquetas de precio colgando: 49 €, 99 €, 199 €
shot(85.87, 'F', null, L => { markt_(); [-3.4, 0, 3.4].forEach((x, i) => { const c = put(EX[i + 5], MX + x, 0, 14, 0); act(c, L, [[0, { aLx: .2, aRx: .2 }]]); cara(c, L.T, { expr: 'angry', mouth: 'grimace' }); badge3('tag', ['49 €', '99 €', '199 €'][i], hp(c).add(V(0, 2.4, 0)), kk(L, i * .12, .3 + i * .12), .8); });
  cam([MX, 4.4, 14 + lerp(17, 15, L.k)], [MX, 3.2, 14], 46); },
  [[0, 'cash_reg', .6], [.3, 'pop', .5]]);
