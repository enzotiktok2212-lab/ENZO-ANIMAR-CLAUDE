// ---------- c: la regla del Level, el monstruo, los desaparecidos (24,21 – 43,11 s) ----------
const LV = [3, 12, 27, 45, 61, 78, 88, 95, 33, 50, 19, 70, 8, 56, 91, 40];
// 22 «Hier gilt:»: el Markt entero visto desde arriba, todos con su LEVEL encima (zoom lento)
shot(24.21, 'Z', 'slow', L => { markt_(); crowdBox(L, MX - 16, MX + 16, 10, 22, 14, 5, { mode: i => ['talk', 'look', 'wave'][i % 3] });
  POST.push(() => EX.filter(c => c.root.visible).forEach((c, i) => level(c, LV[i % LV.length], kk(L, i * .03, .3 + i * .03), { small: true })));
  const e = easeIn(L.k); cam([MX, lerp(24, 18, e), lerp(46, 40, e)], [MX, 3, 14], 50); },
  [[0, 'gente', .5], [.1, 'pop', .4]]);
// 23 «Je mehr Krümel du annimmst»: una vecina acepta una miga de otro y su LEVEL sube 45 → 46
shot(25.02, 'W', null, L => { markt_(); const g = put(EX[5], MX - 1.8, 0, 14, PI / 2); act(g, L, [[0, OFFER]]); cara(g, L.T, { expr: 'happy', mouth: 'smile' });
  const c = put(EX[2], MX + 1.8, 0, 14, -PI / 2); act(c, L, [[0, { aRx: .5 }], [.5, { aRx: 1.4, aRe: .3 }]]); cara(c, L.T, { expr: at(L, .55) ? 'happy' : 'neutral', mouth: at(L, .55) ? 'open_smile' : 'o' });
  const hp_ = wpos(g.aR.hand); KR.set([[hp_.x + .4, hp_.y - .2, hp_.z]], 1); levelTo(c, 45, 46, L, .6); herz(c, L, .6, 2);
  const e = easeInOut(L.k); cam([MX + lerp(-1, 1, e), 4.6, 14 + lerp(16, 14, e)], [MX, 3, 14], 46); },
  [[.5, 'pop', .6], [.6, 'coin_drop', .6]]);
// 24 «desto höher steigt dein Level.»: YO aceptando migas sin parar: 97 → 98 → 99
shot(26.6, 'C', 'punch', L => { markt_(); const c = put(ich, MX, 0, 14, 0); act(c, L, [[0, HOLD2]]); laughF(c, L.T); const n = L.lt < .35 ? 97 : L.lt < .8 ? 98 : 99;
  level(c, n, 1, { sc: 1.25, hit: Math.exp(-((L.lt < .35 ? L.lt : L.lt < .8 ? L.lt - .35 : L.lt - .8)) * 7) }); migas(L, V(MX, 4, 14.6), 30, 0, { r: .9, h: 4 });
  crowdAt(L, MX, 14, 4, 4.5, 6, 7, { mode: 'clap', gap: 1.4 }); onBody(c, 14, 0, .1, 42, L.k, 12); },
  [[0, 'coin_drop', .6], [.35, 'coin_drop', .7], [.8, 'coin_drop', .8]]);
// 25 «Und man sagt,»: dos abuelas en un banco del Markt cuchichean
shot(27.88, 'S', null, L => { markt_(); const a = sit(OLD[1], MX - 11, 1.6, -24, 0, L, { headY: -.4, lean: .1 }); const b = sit(OLD[3], MX - 9, 1.6, -24, 0, L, { headY: .4, aLx: .9, aLe: 1.5 }); cara(a, L.T, { expr: 'shock', mouth: 'o' }); cara(b, L.T, { expr: 'sus', mouth: lips(L, 27.88, 28.9) });
  frage(L, 'Psst… 🤫', .2, b, 2.2); orbit(V(MX - 10, 4, -24), lerp(13, 11.5, L.k), lerp(-.2, .15, L.k), .12, 44); },
  [[0, 'whisper', .7]]);
// 26 «wer Level 100 erreicht,»: un vecino en la plaza llega a 99 → 100, el cartel se pone rojo; todos se apartan
shot(29.01, 'F', null, L => { markt_(); const c = put(EX[9], MX, 0, 12, 0); act(c, L, [[0, HOLD2], [.5, { aLx: 2.8, aRx: 2.8, aLz: .4, aRz: .4 }]]); cara(c, L.T, { expr: at(L, .5) ? 'happy' : 'neutral', mouth: at(L, .5) ? 'laugh' : 'smile' });
  levelTo(c, 99, 100, L, .5, { sc: 1.2 }); crowdAt(L, MX, 12, 6, 6, 8, 3, { mode: i => at(L, .5) ? 'shock' : 'look' }); onBody(c, 15, 0, .1, 44, L.k, 13); },
  [[.5, 'buzzer', .7], [.55, 'gasp', .6]]);
// 27 «verschwindet.»: ¡puf! desaparece en una nube; queda solo su gorra en el suelo
shot(30.66, 'C', 'punch', L => { markt_(); const c = put(EX[9], MX, 0, 12, 0); act(c, L, [[0, UP2]]); cara(c, L.T, { expr: 'shock', mouth: 'o' }); puf(c, L, .15);
  crowdAt(L, MX, 12, 6, 6, 8, 3, { mode: 'shock' }); NB('WEG!', L, .2, 'red', .2, 1); cam([MX, 5, 27], [MX, 3, 12], 46); },
  [[.15, 'magic_hit', .9], [.25, 'gasp', .6]]);
// 28 «Dann kommt ein Monster»: el cielo se oscurece, una sombra enorme pasa; la gente mira arriba
shot(31.48, 'G', null, L => { markt_(); DARK = .25 * L.k; crowdAt(L, MX, 14, 9, 3, 8, 13, { mode: 'point', full: true, face: V(MX, 40, 14) });
  monstruo(L, MX + lerp(-60, 20, L.k), 22, 0, PI / 2, 1.1, { flap: 1, fly: true }); cam([MX, 3, 34], [MX - 5, 14, 0], 58); },
  [[0, 'wind', .7], [.1, 'feathers', .8], [.3, 'monstruo', .6]]);
// 29 «mit Taubenkopf»: la cabeza de paloma gigante, ojos naranjas, inclina la cabeza (zoom lento)
shot(32.6, 'Z', 'slow', L => { markt_(); DARK = .2; const m = monstruo(L, MX, 0, -2, 0, 1.1, { flap: .2, hy: Math.sin(L.T * 2) * .35, hx: .15 }); const e = easeIn(L.k);
  cam([MX + 2, 17, lerp(26, 16, e)], [MX, 17.2, -2], 44); },
  [[0, 'growl', .6], [.3, 'heartbeat', .6]]);
// 30 «und nimmt ihn mit.»: se lo lleva volando entre las patas hacia las montañas
shot(33.24, 'S', null, L => { markt_(); DARK = .15; const y = 4 + L.lt * 10; const m = monstruo(L, MX - 4 + L.lt * 6, y, 0, PI / 2 + .4, 1, { flap: 1, fly: true });
  const c = put(EX[11], MX - 4 + L.lt * 6, y - 3, .5, PI / 2); act(c, L, [[0, { aLx: 2.8, aRx: 2.8, aLz: .3, aRz: .3, lLx: Math.sin(L.T * 9) * .6, lRx: -Math.sin(L.T * 9) * .6 }]]); shock(c, L); c.blob.visible = false; level(c, 100, 1, { small: true });
  cam([MX, 5, 32], [MX, 10 + L.lt * 6, 0], 54); },
  [[0, 'whoosh_up', .7], [.2, 'scream_girl', .4]]);
// 31 «Zuerst mein Opa,»: Opa en el jardín delantero con LEVEL 100… y las patas del monstruo lo alzan
shot(34.32, 'F', null, L => { haus_(); const k = kk(L, .45, 1.1); const c = put(opa, 0, k * 8, -7, 0); act(c, L, [[0, OFFER], [.45, { aLx: 2.8, aRx: 2.8, aLz: .3, aRz: .3 }]]); cara(c, L.T, { expr: at(L, .45) ? 'shock' : 'happy', mouth: at(L, .45) ? 'o' : 'smile' }); c.blob.visible = !at(L, .45);
  enMano(TASSE, c, [0, -1.05, .45], [-PI / 2, 0, 0], 1.1); level(c, 100, 1, { sc: 1.1 }); if (at(L, .3)) monstruo(L, 0, 8 + k * 8, -7.6, 0, .9, { flap: 1, fly: true });
  cam([0, 5, 10], [0, 4 + k * 5, -7], 54); },
  [[.3, 'feathers', .8], [.45, 'gasp_old', .7]]);
// 32 «dann der Postbote.»: el cartero junto al buzón, LEVEL 100, alzado: las cartas caen
shot(35.44, 'W', null, L => { haus_(); const k = kk(L, .25, 1); const c = put(post, 4, k * 8, -6.5, -.3); act(c, L, [[0, { aLx: 2.8, aRx: 2.8, aLz: .3, aRz: .3, lLx: Math.sin(L.T * 9) * .5 }]]); shock(c, L); c.blob.visible = !at(L, .25);
  level(c, 100, 1, { sc: 1.1 }); monstruo(L, 4, 8 + k * 8, -7, -.3, .9, { flap: 1, fly: true }); for (let i = 0; i < 6; i++) { const b = show(BR[i + 2], 4 + Math.sin(i * 2) * 2, Math.max(.2, 6 - L.lt * 5 + i * .3), -6 + Math.cos(i) * 1.5, i, 1); b.rotation.x = L.T * 3 + i; }
  cam([4, 5, 9.5], [4, 4 + k * 5, -6.5], 54); },
  [[0, 'feathers', .7], [.2, 'paper', .7], [.3, 'shout_m', .5]]);
// 33 «Beide hatten gerade Level 100 erreicht.»: dos fotos en el tablón de la plaza: OPA y POSTBOTE, los dos con LEVEL 100
shot(36.45, 'I', null, L => { markt_(); const a = put(opa, MX - 2.4, 0, 14, .2), b = put(post, MX + 2.4, 0, 14, -.2); for (const c of [a, b]) { act(c, L, [[0, UP2]]); laughF(c, L.T); level(c, 100, kk(L, .1, .4), { sc: 1 }); }
  grade.uniforms.sepia.value = .6; NB('LEVEL 100', L, .5, 'red', .17, .9); cam([MX, 5, 14 + lerp(17, 15, L.k)], [MX, 3.2, 14], 46); },
  [[0, 'foto', .7], [.5, 'braam_short', .5]]);
// 34 «Und obwohl niemand weiß,»: tablón VERMISST con las caras; vecinos encogiéndose de hombros
shot(38.8, 'S', null, L => { markt_(); const sg = show(BR[8], MX, 6, 9.6, 0, 4); crowdBox(L, MX - 6, MX + 6, 14, 17, 4, 21, { mode: 'look', expr: 'confused' });
  POST.push(() => EX.filter(c => c.root.visible).forEach((c, i) => act(c, L, [[0, 'shrug']]))); NB('VERMISST', L, 0, 'red', .2, 1); cam([MX, 5, 30], [MX, 3.6, 12], 46); },
  [[0, 'murmur', .5]]);
// 35 «wo sie sind,»: el sillón vacío de Opa con su taza fría; Oma sola mirando la tele
shot(39.92, 'B', null, L => { stube_(.8, 16); const o = sit(oma, STX + 2.6, 3.2, 6.2, PI, L, { aLx: .8, aRx: .8, aLe: 1.4, aRe: 1.4 }); cara(o, L.T, { expr: 'neutral', mouth: 'flat' }); show(TASSE, STX - 9.2, 2.5, 3.2, 0, 1.1);
  NB('?', L, .1, 'q', .25, 1); cam([STX - lerp(12.5, 11.5, L.k), 5.6, 11], [STX - 9, 2.6, 3], 46); },
  [[0, 'clock_tick', .6]]);
// 36 «bekommt sein Schwarm immer noch Briefe»: ella abre el buzón y caen montones de cartas
shot(40.71, 'F', null, L => { haus_(); const c = put(schwarm, 1.4, 0, -6.2, .6); act(c, L, [[0, { aRx: 1.6, aRe: .2 }], [.4, { aLx: .6, aRx: .6, aLz: .6, aRz: .6, aLe: 1.6, aRe: 1.6 }]]); cara(c, L.T, { expr: 'shock', mouth: 'o' });
  for (let i = 0; i < 12; i++) { const t = Math.max(0, L.lt - .3 - i * .04); const b = show(BR[i], 2.2 + Math.sin(i * 3) * .8 * t * 3, Math.max(.15, 2.7 - 6 * t * t), -7.4 + t * 2 + Math.cos(i) * .3, i, 1); b.rotation.set(t * 5 + i, i, 0); }
  NB('BRIEFE', L, .35, 'gold', .2, .9); orbit(V(1.8, 3.6, -6.8), lerp(15, 13, L.k), .5, .15, 44); },
  [[.3, 'lid_click', .7], [.35, 'paper', .8], [.5, 'gasp_f', .5]]);
// 37 «vom Postboten.»: las cartas bajan del cielo, firmadas con un corazón; plumas cayendo
shot(41.89, 'Z', null, L => { haus_(); for (let i = 0; i < 8; i++) { const b = show(BR[i], -3 + i * .9, 12 - ((L.lt * 3 + i * .7) % 10), -7 + Math.sin(i * 2), 0, 1.4); b.rotation.set(Math.sin(L.T * 2 + i) * .6, L.T + i, Math.cos(L.T * 2 + i) * .4); }
  const c = put(schwarm, 0, 0, -8, 0); act(c, L, [[0, { headX: -.4, aLx: .3, aRx: .3 }]]); cara(c, L.T, { expr: 'confused', mouth: 'o' }); cam([0, 2.6, 6], [0, 6, -8], 54); },
  [[0, 'feathers', .5], [.1, 'whoosh_magic', .4]]);
