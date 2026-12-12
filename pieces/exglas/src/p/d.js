// ---------- d: la lista, Lena y el final (70,0 – 113 s) ----------
const spotOn = (x, y, z, I = 900) => { FLASHL.intensity = I * .09; FLASHL.position.set(x + 2, y + 26, z + 8); FLASHL.target.position.set(x, y, z); FLASHL.target.updateMatrixWorld(); };
const LX = -28, LZ = 31.5; // Lena delante de la fuente
const lenaFuente = (L, o = {}) => { put(lena, LX, 0, LZ, o.ry ?? .25); };
const euroZahl = (a, b, k) => Math.round(lerp(a, b, easeOut(clamp(k)))).toLocaleString('de-DE');
// 58 «Aber dann hat der Bürgermeister»: el alcalde se ajusta las gafas ante el micro, con la montaña de oro detrás
shot(69.98, 'F', null, L => { markt(L, { night: true, stage: true }); put(kruger, -3.6, 2.6, -50.6, .25); actuar(kruger, 0, [[0, { aRx: 2.2, aRz: -.1, aRe: 2.2, headX: -.05 }]], { T: L.T }); talk(kruger, L.T, 70.4, 71.2, 'talk'); show(GOLDM, 9, 2.6, -53, 0, .42);
  scrDraw('liste0', (c, w, h) => { txt(c, 'DIE LISTE', w / 2, h / 2 + 20, 120, '#ffd23f'); }); onBody(kruger, 14, .2, .1, 42, L.k, 11.5, .05); sh(V(-3, 0, -50), 18); ringFolk(L, 8, 4, 14, 58, { mode: 'talk' }); }, [[0, 'mic_tap', .4], [.4, 'crowd_murmur', .3]]);
// 59 «die Liste vorgelesen,»: desenrolla un pergamino larguísimo que cae hasta el suelo del escenario
shot(71.14, 'S', null, L => { markt(L, { night: true, stage: true }); put(kruger, -3.6, 2.6, -50.6, .25); actuar(kruger, 0, [[0, { aRx: 1.6, aRe: .5, aLx: 1.6, aLe: .5 }]], { T: L.T }); cara(kruger, L.T, { expr: 'determined', mouth: 'flat' });
  POST.push(() => { kruger.root.updateMatrixWorld(true); const a = wpos(kruger.aR.hand), b = wpos(kruger.aL.hand); show(LISTE, (a.x + b.x) / 2, (a.y + b.y) / 2 - 2.4 - easeOut(clamp(L.lt / .5)) * .6, (a.z + b.z) / 2 + .6, .25, 1.1); });
  orb(L.k, V(-3.2, 7.6, -49.4), null, [9.5, .2, .05, 40], [8, .3, .04, 40]); sh(V(-3, 0, -50), 14); }, [[0, 'paper_unroll', .5], [.3, 'drumroll', .4]]);
// 60 «wer am meisten bezahlt hat.»: la pantalla gigante: TOP-ZAHLER con un podio; la plaza murmura
shot(72.10, 'Z', null, L => { markt(L, { night: true, stage: true }); put(kruger, -3.6, 2.6, -50.6, .25); actuar(kruger, 0, [[0, { aRx: 1.6, aRe: .5, aLx: 1.6, aLe: .5 }]], { T: L.T }); talk(kruger, L.T, 72.1, 73.2, 'talk');
  scrDraw('top', (c, w, h) => { txt(c, 'TOP-ZAHLER', w / 2, 90, 80, '#ffd23f'); [[w / 2 - 200, 140, '2'], [w / 2, 100, '1'], [w / 2 + 200, 180, '3']].forEach(([x, hh, n]) => { c.fillStyle = '#ffd23f'; c.fillRect(x - 80, h - hh - 20, 160, hh); txt(c, n, x, h - hh - 60, 70, '#ffffff'); txt(c, '?', x, h - hh / 2 - 10, 70, '#5a2a00'); }); });
  ringFolk(L, 16, 8, 26, 60, { mode: 'talk' }); orb(L.k, V(0, 12, -50), null, [36, .05, .05, 46], [30, -.05, .08, 46]); sh(V(0, 0, -44), 30); }, [[0, 'crowd_murmur', .45], [.5, 'drumroll', .45]]);
// 61 «Platz zwei: ich,»: un foco me cae encima en medio de la multitud: PLATZ 2
shot(73.21, 'I', 'punch', L => { markt(L, { night: true, stage: true }); put(tim, 2, 0, -24, PI - .15); spotOn(2, 0, -24); actuar(tim, L.lt, [[0, {}], [.1, 'shock', { dur: .2 }]], { T: L.T }); cara(tim, L.T, { expr: 'shock', mouth: 'o' });
  const ppl = [[EX[18], -1.4, -22], [EX[19], 5.4, -21.6], [EX[20], -2, -27], [EX[21], 6.4, -26.4]]; ppl.forEach(([c, x, z], i) => { put(c, x, 0, z, faceTo(V(x, 0, z), V(2, 0, -24))); cara(c, L.T + i, { expr: 'shock', mouth: 'o' }); });
  badge('big', 'PLATZ 2', W / 2, H * .17, clamp((L.lt - .1) / .15), 1, 1); orb(L.k, V(2, 3.8, -24), null, [14, PI - .1, .2, 44], [11.5, PI + .05, .16, 44]); sh(V(2, 0, -24), 16); }, [[0, 'spotlight', .55], [.1, 'gasp_crowd', .4]]);
// 62 «mit 3.650»: en la pantalla un contador sube hasta 3.650 € con mi cara de sorpresa
shot(74.41, 'C', null, L => { markt(L, { night: true, stage: true }); put(kruger, -3.6, 2.6, -50.6, .25); actuar(kruger, 0, [[0, 'point']], { T: L.T }); grin(kruger, L.T); const n = euroZahl(0, 3650, L.lt / .8);
  scrDraw('z' + n, (c, w, h) => { txt(c, 'PLATZ 2: TIM', w / 2, 110, 70, '#c8d8e8'); txt(c, n + ' €', w / 2, h / 2 + 70, 150, '#ffd23f'); }); badge('gold', n + ' €', W / 2, H * .17, clamp(L.lt / .15), 1, 1.1);
  orb(L.k, V(0, 13, -52), null, [24, -.1, .02, 46], [20, .05, .02, 46]); sh(V(0, 0, -50), 20); }, [[0, 'counter_tick', .45], [.8, 'cash_reg', .55]]);
// 63 «Euro.»: me llueven billetes encima, cara de horror; 3.650 €
shot(75.30, 'W', null, L => { markt(L, { night: true, stage: true }); put(tim, 2, 0, -24, PI - .15); spotOn(2, 0, -24); actuar(tim, 0, [[0, 'hands_head']], { T: L.T }); cara(tim, L.T, { expr: 'shock', mouth: 'wail' }); sweat(tim, L.T);
  billRain(V(2, 0, -24), L.T, 40, 8, 6, 12); badge('gold', '3.650 €', W / 2, H * .17, 1, 1, 1.1); onBody(tim, 13, -.1, .1, 42, L.k, 10.5, .1); sh(V(2, 0, -24), 14); }, [[0, 'money_rain', .5], [.2, 'gasp', .4]]);
// 64 «Platz eins: Lena,»: redoble; el foco cruza la plaza y cae sobre Lena junto a la fuente; corona: PLATZ 1
shot(76.55, 'R', 'slow', L => { markt(L, { night: true }); lenaFuente(L); spotOn(LX, 0, LZ, 1100); actuar(lena, L.lt, [[0, {}], [.4, { aLx: .8, aLz: .2, aLe: 1.6, aRx: .5 }, { dur: .3 }]], { T: L.T }); cara(lena, L.T, { expr: 'shy', mouth: 'tight', blush: .7 });
  const h = hp(lena); badge3('gold', '👑', h.clone().add(V(0, 2.4, 0)), clamp((L.lt - .5) / .2), .9); badge('big', 'PLATZ 1', W / 2, H * .17, clamp((L.lt - .3) / .15), 1, 1.05);
  orb(L.k, V(LX, 3.6, LZ), null, [22, .1, .2, 46], [13, .2, .12, 44]); sh(V(LX, 0, LZ), 18); ringFolk(L, 6, 9, 16, 64, { mode: 'shock' }); }, [[0, 'drumroll', .55], [.6, 'spotlight', .5], [.9, 'cymbal', .45]]);
// 65 «mit 3.651»: el contador pasa de 3.650 a 3.651 €… uno más que yo
shot(77.98, 'Z', 'punch', L => { markt(L, { night: true, stage: true }); const n = L.lt < .5 ? '3.650' : '3.651';
  scrDraw('l' + n, (c, w, h) => { txt(c, 'PLATZ 1: LENA', w / 2, 110, 70, '#ffd23f'); txt(c, n + ' €', w / 2, h / 2 + 70, 150, n === '3.651' ? '#ff5a7a' : '#ffd23f'); }); badge('gold', n + ' €', W / 2, H * .17, 1, 1, 1.1 + (L.lt > .5 ? .15 * Math.exp(-(L.lt - .5) * 6) : 0));
  badge('red', '+1 €', W / 2 + 230, H * .25, clamp((L.lt - .5) / .12), 1, .9); orb(L.k, V(0, 14, -52), null, [20, .1, .02, 44], [17, -.05, .02, 44]); sh(V(0, 0, -50), 20); }, [[0, 'counter_tick', .45], [.5, 'ding_reveal', .7], [.55, 'cash_reg', .5]]);
// 66 «Euro.»: la plaza entera se gira boquiabierta hacia Lena
shot(79.00, 'W', null, L => { markt(L, { night: true }); lenaFuente(L); spotOn(LX, 0, LZ, 1100); cara(lena, L.T, { expr: 'shy', mouth: 'tight', blush: .8 }); crowdAt(L, LX, LZ, 14, 7, 18, 66, { mode: 'shock' });
  badge('gold', '3.651 €', W / 2, H * .17, 1, 1, 1); orb(L.k, V(LX, 4, LZ), null, [30, -.5, .35, 46], [26, -.35, .3, 46]); sh(V(LX, 0, LZ), 26); }, [[0, 'gasp_crowd', .55], [.4, 'crowd_murmur', .3]]);
// 67 «Der ganze Platz war plötzlich still.»: silencio total: todos congelados, solo cae la nieve; grillos
shot(80.09, 'F', 'slow', L => { markt(L, { night: true }); crowdAt(L, 0, 4, 30, 9, 30, 67, { mode: 'idle' }); orb(L.k, V(0, 8, 0), null, [52, .3, .3, 48], [46, .2, .26, 48]); sh(V(0, 0, 0), 50); confRain(V(0, 0, 10), L.T * .25, 40, 50, 40, 30);
  badge('tag', 'STILLE…', W / 2, H * .17, clamp((L.lt - .4) / .2), 1, .9); }, [[0, 'crickets', .5], [.6, 'wind_soft', .3]]);
// 68 «Lena stand am Brunnen,»: Lena sola junto a la fuente iluminada, la nieve cae
shot(81.72, 'B', null, L => { markt(L, { night: true }); lenaFuente(L); actuar(lena, 0, [[0, { aLx: .6, aLe: 1.4, aRx: .9, aRe: 1.2 }]], { T: L.T }); cara(lena, L.T, { expr: 'shy', mouth: 'tight', blush: .6 }); spotOn(LX, 0, LZ, 600);
  orb(L.k, V(LX - 1, 4, LZ - 2), null, [18, .5, .14, 44], [15, .3, .12, 44]); sh(V(LX, 0, LZ - 3), 18); }, [[0, 'water_fountain', .45], [.4, 'wind_soft', .3]]);
// 69 «hatte noch einen Euro in der Hand,»: primer plano de su mano: una moneda dorada que brilla
shot(82.83, 'Z', null, L => { markt(L, { night: true }); lenaFuente(L); actuar(lena, 0, [[0, { aRx: 1.7, aRe: 1.3, aRz: -.35 }]], { T: L.T }); cara(lena, L.T, { expr: 'shy', mouth: 'tight', blush: .7 });
  POST.push(() => { lena.root.updateMatrixWorld(true); const p = wpos(lena.aR.hand).add(V(0, .45, .2)); show(BIGCOIN, p.x, p.y, p.z, .25 + Math.sin(L.T * 2) * .2, 1); }); const hp_ = hp(lena);
  badge3('gold', '✦', hp_.clone().add(V(.6, -1.6, 1.2)), clamp((L.lt - .2) / .2), .55); badge('gold', '1 €', W / 2, H * .17, clamp((L.lt - .3) / .15), 1, 1);
  orb(L.k, hp_.clone().add(V(0, -.4, 0)), null, [11, .25, .02, 40], [9.6, .15, .02, 40]); sh(V(LX, 0, LZ), 12); }, [[0, 'coin_flip', .45], [.3, 'sparkle', .45]]);
// 70 «und ihr Gesicht war knallrot.»: su cara se pone roja como un tomate, vapor por las orejas
shot(83.99, 'I', 'punch', L => { markt(L, { night: true }); lenaFuente(L); actuar(lena, 0, [[0, { aLx: 2.2, aLz: .4, aLe: 2.1, aRx: 2.2, aRz: .4, aRe: 2.1, headX: .12 }]], { T: L.T }); cara(lena, L.T, { expr: 'shy', mouth: 'tight', blush: 1.6 });
  const h = hp(lena); for (const s of [-1, 1]) badge3('q', '♨', h.clone().add(V(s * 1.5, .6 + (L.lt % .5) * 2, 0)), clamp(L.lt / .2), .5); badge('red', 'KNALLROT', W / 2, H * .17, clamp((L.lt - .3) / .15), 1, 1);
  onFace(lena, 4.8, 0, 0, 38, L.k, 4.0); TINT = 'rgba(255,40,60,.10)'; }, [[0, 'boing', .4], [.2, 'steam', .45]]);
// 71 «Sie hat gesagt,»: Lena habla con la mirada baja, retorciendo la bufanda
shot(85.30, 'C', null, L => { markt(L, { night: true }); lenaFuente(L, { ry: .5 }); actuar(lena, 0, [[0, { aLx: 1.1, aLe: 1.6, aRx: 1.1, aRe: 1.6, aRz: .2 + Math.sin(L.T * 4) * .1, headX: .18 }]], { T: L.T }); talk(lena, L.T, 85.3, 87.3, 'shy');
  bubble(lena, 'ICH HAB…', clamp((L.lt - .1) / .2), 2.4); onBody(lena, 11, -.2, .1, 42, L.k, 9.6, .1, 4.4); sh(V(LX, 0, LZ), 12); }, [[0, 'cloth', .35], [.3, 'water_fountain', .25]]);
// 72 «jeden einzelnen Tag von mir geredet.»: hojas de calendario que vuelan a su alrededor; JEDEN TAG
shot(86.02, 'S', null, L => { markt(L, { night: true }); lenaFuente(L, { ry: .5 }); actuar(lena, 0, [[0, { aLx: 1.1, aLe: 1.6, aRx: 1.6, aRe: .6, aRz: -.3 }]], { T: L.T }); talk(lena, L.T, 86, 87.3, 'shy'); const h = hp(lena);
  for (let i = 0; i < 6; i++) { const a = L.T * 1.6 + i * 1.05, y = ((L.lt * .9 + i * .17) % 1) * 4; badge3('tag', String(((Math.floor(L.lt * 12) + i * 47) % 31) + 1) + '.', h.clone().add(V(Math.cos(a) * 3.8, y - 3.2, Math.sin(a) * 1.4)), 1, .5); }
  badge('big', 'JEDEN TAG', W / 2, H * .17, clamp((L.lt - .3) / .15), 1, 1); onBody(lena, 14, .1, .12, 44, L.k, 12, -.1, 4.2); sh(V(LX, 0, LZ), 14); }, [[0, 'paper_flutter', .5], [.6, 'pop', .3]]);
// 73 «Mit ihrer Mama,»: en su cuarto rosa, Lena le habla a su mamá, que pone los ojos en blanco con una taza de té
shot(87.83, 'W', null, L => { zimmerL(L); put(lena, ZLX - 1.9, 0, -1, .5); put(mama, ZLX + 1.9, 0, -1.4, -.5); talk(lena, L.T, 87.8, 88.7, 'happy'); actuar(lena, 0, [[0, { aRx: 1.3, aRe: 1, aRz: -.2 + Math.sin(L.T * 6) * .15 }]], { T: L.T });
  actuar(mama, 0, [[0, { aLx: 1.2, aLe: 1.4, aRx: .5, headX: -.15 }]], { T: L.T }); cara(mama, L.T, { expr: 'tired', mouth: 'flat', eyes: 'up' }); nameTag(mama, 'MAMA', clamp((L.lt - .1) / .2));
  orb(L.k, V(ZLX, 3.6, -1.2), null, [11.5, .05, .1, 46], [10.5, -.1, .1, 46]); sh(V(ZLX, 0, -1), 14); }, [[0, 'chatter', .4], [.4, 'sigh', .4]]);
// 74 «mit ihrem Hamster»: de rodillas ante la jaula, el hámster corre en su rueda mientras ella le habla
shot(88.72, 'Z', null, L => { zimmerL(L); show(HAMK, ZLX + 6, 4.4, -8.6, -.3, 1); HAMK.userData.wheel && (HAMK.userData.wheel.rotation.z = -L.T * 12); put(lena, ZLX + 4, -.9, -4.4, -.5 + PI * .1); actuar(lena, 0, [[0, { lLx: -1.4, lRx: .2, kL: 1.6, aRx: 1.1, aRe: .8, headX: .1 }]], { T: L.T }); talk(lena, L.T, 88.7, 89.4, 'happy');
  orb(L.k, V(ZLX + 5, 3.6, -6.4), null, [11, .1, .12, 44], [9.6, -.05, .1, 44]); sh(V(ZLX + 5, 0, -6), 12); }, [[0, 'hamster_wheel', .5], [.2, 'squeak', .45]]);
// 75 «und sogar mit dem Postboten.»: en su puerta le cuenta al cartero, que sujeta una carta y bosteza
shot(89.36, 'R', null, L => { haustuerS(L); put(lena, HTX - 1.6, 0, 3.4, .45); put(post, HTX + 2.4, 0, 5.2, -.7); talk(lena, L.T, 89.3, 90.4, 'happy'); actuar(lena, 0, [[0, { aRx: 1.4, aRe: .9, aRz: -.3 + Math.sin(L.T * 7) * .15 }]], { T: L.T });
  actuar(post, 0, [[0, { aLx: 1.2, aLe: 1.1, aRx: 2.5, aRe: 2.0, aRz: .4 }]], { T: L.T }); cara(post, L.T, { expr: 'tired', mouth: 'o' }); nameTag(post, 'POSTBOTE', clamp((L.lt - .1) / .2));
  orb(L.k, V(HTX + .4, 3.6, 4.2), null, [16, .1, .1, 44], [13.5, -.05, .1, 44]); sh(V(HTX, 0, 4), 16); }, [[0, 'yawn', .45], [.3, 'letter', .35]]);
// 76 «Ich bin zu ihr rüber und habe gefragt,»: atravieso la multitud, que se aparta, hacia Lena en la fuente
shot(90.48, 'S', null, L => { markt(L, { night: true }); lenaFuente(L, { ry: .9 }); cara(lena, L.T, { expr: 'shy', mouth: 'tight', blush: .7 }); const r = caminar(tim, L.lt, { x: lerp(-16, -23.8, easeInOut(clamp(L.lt / 1.3))), z: LZ + .6, ry: -PI / 2 + .3, speed: 1.4, T: L.T }); cara(tim, L.T, { expr: 'determined', mouth: 'flat' });
  crowdAt(L, -20, 26, 10, 6, 13, 76, { mode: 'idle' }); spotOn(-22, 0, LZ, 800); const tx = lerp(-16, -23.8, easeInOut(clamp(L.lt / 1.3))); orb(L.k, V(tx - 1.6, 3.8, LZ), V(tx - 1.6, 3.8, LZ), [18, .15, .14, 46], [16, .05, .12, 46]); sh(V(-22, 0, LZ), 18); }, [[0, 'footsteps_snow', .45], [.5, 'crowd_murmur', .3]]);
// 77 «wofür der eine Euro extra ist.»: frente a frente: yo señalo su moneda: WOFÜR +1 €?
shot(92.02, 'C', null, L => { markt(L, { night: true }); lenaFuente(L, { ry: .75 }); put(tim, LX + 4, 0, LZ + .8, -1.15); cara(lena, L.T, { expr: 'shy', mouth: 'tight', blush: .7 }); actuar(lena, 0, [[0, { aRx: 1.3, aRe: 1.1 }]], { T: L.T });
  actuar(tim, 0, [[0, { aRx: 1.3, aRe: .3, aRz: .1 }]], { T: L.T }); talk(tim, L.T, 92, 93.1, 'talk'); bubble(tim, 'WOFÜR DER +1 €?', clamp((L.lt - .1) / .2), 2.4);
  POST.push(() => { lena.root.updateMatrixWorld(true); const p = wpos(lena.aR.hand).add(V(0, .45, .2)); show(BIGCOIN, p.x, p.y, p.z, .7, 1); }); spotOn(LX + 2, 0, LZ, 800);
  orb(L.k, V(LX + 2, 3.8, LZ + .4), null, [14, -.05, .1, 44], [12, .1, .1, 44]); sh(V(LX + 2, 0, LZ), 14); }, [[0, 'whoosh_soft', .3], [.3, 'coin_flip', .35]]);
// 78 «Sie hat gesagt: Für das hier.»: ella sonríe tímida y me mira a los ojos: FÜR DAS HIER.
shot(93.44, 'I', 'slow', L => { markt(L, { night: true }); lenaFuente(L, { ry: .75 }); put(tim, LX + 4, 0, LZ + .8, -1.15); talk(lena, L.T, 93.4, 94.7, 'shy', { blush: .9 }); actuar(lena, 0, [[0, { aRx: 1.3, aRe: 1.1, headX: -.05 }]], { T: L.T });
  bubble(lena, 'FÜR DAS HIER.', clamp((L.lt - .7) / .2), 2.4); onFace(lena, 6.6, -.4, 1.6, 40, L.k, 5.6); spotOn(LX + 2, 0, LZ, 700); }, [[0, 'heartbeat', .5], [.7, 'pop', .3]]);
// 79 «Und dann hat sie vor allen laut»: se gira hacia la plaza y se pone las manos alrededor de la boca
shot(95.00, 'W', null, L => { markt(L, { night: true }); lenaFuente(L, { ry: .1 }); put(tim, LX + 4, 0, LZ + .8, -1.15); actuar(lena, L.lt, [[0, {}], [.3, { aLx: 2.3, aLz: -.3, aLe: 1.9, aRx: 2.3, aRz: -.3, aRe: 1.9, lean: -.06, headX: -.1 }, { dur: .25 }]], { T: L.T }); cara(lena, L.T, { expr: 'determined', mouth: 'o' });
  cara(tim, L.T, { expr: 'shock', mouth: 'o' }); crowdAt(L, LX + 2, LZ - 4, 12, 9, 18, 79, { mode: 'idle' }); orb(L.k, V(LX + 2, 4, LZ), null, [20, .2, .12, 46], [17, .05, .1, 46]); sh(V(LX + 2, 0, LZ), 18); }, [[0, 'breath_in', .5], [.5, 'crowd_murmur', .3]]);
// 80 «meinen Namen gesagt.»: ¡grita mi nombre! bocadillo enorme TIM!, la gente da un salto
shot(96.15, 'Z', 'punch', L => { markt(L, { night: true }); lenaFuente(L, { ry: .1 }); actuar(lena, 0, [[0, { aLx: 2.3, aLz: -.3, aLe: 1.9, aRx: 2.3, aRz: -.3, aRe: 1.9, lean: -.1, headX: -.2 }]], { T: L.T }); cara(lena, L.T, { expr: 'joy', mouth: 'wail', blush: .8 });
  badge('big', 'TIM!', W / 2, H * .13, clamp(L.lt / .1), 1, 1.4); onBody(lena, 12, 0, .12, 44, L.k, 10, .15, 4.4); sh(V(LX, 0, LZ), 14); crowdAt(L, LX, LZ, 6, 9, 15, 80, { mode: 'shock' }); }, [[0, 'shout_name', .5], [.05, 'whoosh_up', .4]]);
// 81 «Ding!»: ¡DING! el tarro suena con todas sus fuerzas; onda dorada
shot(97.36, 'Z', 'punch', L => { markt(L, { night: true }); const d = ding(L.T, 97.36, 1.0); dingFX(d * 1.5, W / 2, H * .26, 1.2); orb(L.k, V(0, 16, 0), null, [30, .1, .25, 48], [36, .15, .3, 48], easeOut); sh(V(0, 0, 0), 30);
  badge('gold', '+1 €', W / 2, H * .62, clamp(L.lt / .1), 1, 1.1); }, [[0, 'ding_reveal', 1], [.03, 'bell_big', .8]]);
// 82 «Die ganze Stadt hat gejubelt,»: la plaza estalla: todos saltan; en el centro Lena y yo abrazados
shot(97.79, 'F', null, L => { markt(L, { night: true }); put(lena, LX + 1, 0, LZ, .35); put(tim, LX + 3, 0, LZ, -.35); for (const [c, s] of [[lena, 1], [tim, -1]]) { actuar(c, 0, [[0, { ...GEST.cheer, aLz: s > 0 ? .5 : -.1, aRz: s > 0 ? -.1 : .5, headY: s * .15, crouch: .04 + Math.sin(L.T * 12 + s) * .04 }]], { T: L.T }); cara(c, L.T, { expr: 'joy', mouth: 'open_smile', blush: .6 }); }
  crowdAt(L, LX + 2, LZ, 16, 5, 16, 82, { mode: 'cheer' }); confRain(V(LX + 2, 0, LZ), L.T, 60, 24, 20, 20); orb(L.k, V(LX + 2, 3.6, LZ), null, [14, 0, .15, 46], [17, .15, .2, 46]); sh(V(LX + 2, 0, LZ), 18); }, [[0, 'crowd_cheer', .65], [.2, 'confetti_pop', .45]]);
// 83 «und über dem Marktplatz»: grúa: de nosotros hacia el cielo nocturno sobre la plaza
shot(99.05, 'R', null, L => { markt(L, { night: true }); put(lena, LX + 1, 0, LZ, .35); put(tim, LX + 3, 0, LZ, -.35); for (const c of [lena, tim]) { actuar(c, 0, [[0, 'cheer']], { T: L.T }); cara(c, L.T, { expr: 'joy', mouth: 'open_smile' }); }
  crowdAt(L, LX + 2, LZ, 16, 5, 18, 83, { mode: 'cheer' }); fireworks(L, [[-20, 60, -40], [10, 70, -60]], 99.4); orb(L.k, V(LX + 2, 4, LZ), V(-10, 30, -10), [18, .1, .2, 46], [70, .1, .05, 50]); sh(V(LX, 0, LZ), 30); }, [[0, 'whoosh_up', .4], [.4, 'firework', .5]]);
// 84 «ging das Feuerwerk los.»: fuegos artificiales sobre el Rathaus y el tarro gigante
shot(100.01, 'Z', 'punch', L => { markt(L, { night: true }); crowdAt(L, 0, 0, 24, 10, 34, 84, { mode: 'cheer' }); fireworks(L, [[-30, 60, -90], [20, 70, -100], [0, 85, -120], [40, 55, -80]], 99.9, .3);
  orb(L.k, V(0, 30, -60), null, [110, .05, .08, 50], [96, -.05, .1, 50]); sh(V(0, 0, -30), 60); }, [[0, 'fireworks', .65], [.3, 'firework', .5], [.8, 'crowd_cheer', .4]]);
// 85 «Der Bürgermeister hat gesagt,»: el alcalde baila en el escenario con su cadena al viento
shot(101.28, 'S', null, L => { markt(L, { night: true, stage: true }); put(kruger, -4.4, 2.6, -50, .2); actuar(kruger, 0, [[0, { aLx: 2.4 + Math.sin(L.T * 8) * .4, aLz: .5, aRx: 2.4 - Math.sin(L.T * 8) * .4, aRz: .5, lean: Math.sin(L.T * 8) * .06, crouch: .05 + Math.sin(L.T * 16) * .05 }]], { T: L.T }); talk(kruger, L.T, 101.3, 102.5, 'happy');
  scrDraw('party', (c, w, h) => { txt(c, 'PARTY!', w / 2, h / 2 + 30, 170, '#ff5aa8'); }); fireworks(L, [[0, 50, -80]], 101.2); onBody(kruger, 14, .1, .1, 44, L.k, 12, -.1); sh(V(0, 0, -50), 18); }, [[0, 'party_music', .4], [.4, 'crowd_cheer', .35]]);
// 86 «von dem Geld gab es die»: el dinero del tarro se convierte en fiesta: lluvia de billetes sobre la gente que baila
shot(102.58, 'W', null, L => { markt(L, { night: true }); crowdAt(L, 0, 14, 18, 4, 16, 86, { mode: 'cheer' }); billRain(V(0, 0, 14), L.T, 60, 24, 14, 20); orb(L.k, V(0, 5, 14), null, [26, .2, .2, 46], [22, -.1, .16, 46]); sh(V(0, 0, 14), 24); }, [[0, 'money_rain', .5], [.2, 'cash_reg', .45], [.5, 'party_music', .35]]);
// 87 «beste Party,»: el señor Brandt baila con su bastón y las gemelas Kowalski saltan a su lado
shot(103.46, 'C', 'punch', L => { markt(L, { night: true }); put(brandt, 10, 0, 18, -.2); actuar(brandt, 0, [[0, { aRx: 2.6 + Math.sin(L.T * 7) * .3, aRz: .3, aLx: 1 + Math.sin(L.T * 7) * .4, lean: Math.sin(L.T * 7) * .08, crouch: .06 + Math.sin(L.T * 14) * .05 }]], { T: L.T }); grin(brandt, L.T);
  for (const [c, x] of [[tw1, 6.4], [tw2, 13.6]]) { put(c, x, 0, 19, (x - 10) * -.08); saltar(c, (L.lt + x * .1) % .5, 0, { h: 1.2, dur: .45, base: [x, 0, 19] }); actuar(c, 0, [[0, 'cheer']], { T: L.T }); grin(c, L.T); }
  confRain(V(10, 0, 18), L.T, 50, 16, 10, 16); orb(L.k, V(10, 3.4, 18.6), null, [15, .1, .12, 44], [13, -.1, .1, 44]); sh(V(10, 0, 18), 16); }, [[0, 'party_music', .4], [.3, 'laugh_kid', .4], [.6, 'cane_tap', .4]]);
// 88 «die diese Stadt je hatte.»: plano general: la plaza entera de fiesta bajo los fuegos: BESTE PARTY
shot(104.48, 'Z', null, L => { markt(L, { night: true }); crowdAt(L, 0, 0, 34, 10, 36, 88, { mode: 'cheer' }); fireworks(L, [[-30, 60, -60], [30, 70, -70], [0, 80, -90]], 104.3, .35); confRain(V(0, 0, 0), L.T, 70, 50, 50, 30);
  badge('big', 'BESTE PARTY', W / 2, H * .17, clamp(L.lt / .15), 1, 1); orb(L.k, V(0, 8, 0), null, [56, -.3, .32, 50], [62, -.15, .36, 50]); sh(V(0, 0, 0), 60); }, [[0, 'fireworks', .6], [.3, 'crowd_cheer', .5]]);
// 89 «Und jetzt haben Lena und ich zu Hause»: nuestro salón, de noche: Lena y yo acurrucados en el sofá con una manta
shot(105.39, 'B', null, L => { wohnS(L); const a = sit(lena, WOX - 5.2, 2.8, -3.4, .15, L, { aRx: .8, aRe: 1.2, aRz: .3, headZ: -.15 }), b = sit(tim, WOX - 2.6, 2.8, -3.4, -.15, L, { aLx: .15, aLz: -.1, aLe: .2, headZ: .1 });
  cara(lena, L.T, { expr: 'joy', mouth: 'smile', blush: .5 }); cara(tim, L.T, { expr: 'joy', mouth: 'smile' }); orb(L.k, V(WOX - 3.9, 6.6, -3), null, [14, .1, .02, 44], [12, -.05, .02, 44]); sh(V(WOX - 4, 0, -3), 14); }, [[0, 'fireplace', .4], [.4, 'cloth', .3]]);
// 90 «unser eigenes kleines Glas.»: en la estantería, nuestro tarrito con el lazo: UNSER GLAS
shot(106.77, 'I', 'slow', L => { wohnS(L); show(KGLAS, WOX + 10, 7.6, -11.2, 0, 1.3); KGLAS.userData.setFill(.25); orb(L.k, V(WOX + 10, 9.2, -11.2), null, [9, -.1, .06, 40], [6.6, .05, .04, 40]); sh(V(WOX + 10, 0, -11), 10);
  badge('tag', 'UNSER GLAS', W / 2, H * .17, clamp((L.lt - .3) / .2), 1, .95); }, [[0, 'sparkle', .4], [.6, 'riser', .35]]);
// 91 «Jedes Mal, wenn einer»: Lena me susurra algo bonito; me pongo rojo
shot(108.31, 'W', null, L => { wohnS(L); sit(lena, WOX - 5.2, 2.8, -3.4, .45, L, { aRx: 1.8, aRe: 2, aRz: -.4, headY: .2 }); sit(tim, WOX - 2.6, 2.8, -3.4, -.2, L, {}); talk(lena, L.T, 108.3, 109.4, 'happy'); cara(tim, L.T, { expr: 'shy', mouth: 'smile', blush: 1.2 });
  bubble(lena, 'DU BIST SÜSS.', clamp((L.lt - .2) / .2), 2.2); orb(L.k, V(WOX - 3.9, 6.6, -3.2), null, [14, .15, .02, 44], [12.5, .25, .02, 44]); sh(V(WOX - 4, 0, -3), 12); }, [[0, 'whisper', .45], [.5, 'aww', .35]]);
// 92 «was Liebes über den anderen sagt,»: le contesto yo con un corazón; ella se ríe
shot(109.44, 'S', null, L => { wohnS(L); sit(lena, WOX - 5.2, 2.8, -3.4, .2, L, {}); sit(tim, WOX - 2.6, 2.8, -3.4, -.45, L, { aRx: 1.2, aRe: .6 }); talk(tim, L.T, 109.4, 110.5, 'happy'); cara(lena, L.T, { expr: 'joy', mouth: 'open_smile', blush: .8 });
  bubble(tim, 'DU AUCH. ♥', clamp((L.lt - .2) / .2), 2.2); badge3('heart', '♥', hp(lena).add(V(-1, 1.6 + (L.lt % 1) * 1.5, 0)), clamp(L.lt / .2), .6); orb(L.k, V(WOX - 3.9, 6.6, -3.2), null, [14, -.2, .02, 44], [12.5, -.3, .02, 44]); sh(V(WOX - 4, 0, -3), 12); }, [[0, 'laugh_girl', .4], [.4, 'pop', .3]]);
// 93 «kommt ein Euro rein.»: una moneda cae dentro del tarrito, tintín; +1 €
shot(111.02, 'Z', 'punch', L => { wohnS(L); show(KGLAS, WOX + 10, 7.6, -11.2, 0, 1.3); KGLAS.userData.setFill(.25 + clamp((L.lt - .4) / .4) * .5); const top = V(WOX + 10, 7.6 + 3.9, -11.2); coinArc(BIGCOIN, top.clone().add(V(-2.2, 2.4, 2)), top, 1.4, clamp(L.lt / .45)); BIGCOIN.scale.setScalar(.6);
  badge('gold', '+1 €', W / 2, H * .17, clamp((L.lt - .45) / .12), 1, 1); orb(L.k, V(WOX + 10, 9.4, -11.2), null, [8, .15, .06, 40], [7, .05, .05, 40]); sh(V(WOX + 10, 0, -11), 10); }, [[.4, 'coin_drop', .6], [.45, 'ding', .5]]);
// 94 «Und es ist schon voll.»: el tarrito rebosa de monedas, nosotros dos detrás riéndonos; un último DING
shot(111.94, 'F', null, L => { wohnS(L); show(KGLAS, WOX - 3.9, 1.2, .6, 0, 1.0); KGLAS.userData.setFill(1); sit(lena, WOX - 5.2, 2.8, -3.4, .25, L, { aRx: 1.4, aRz: -.5, aRe: .4 }); sit(tim, WOX - 2.6, 2.8, -3.4, -.25, L, { aLx: 1.4, aLz: -.5, aLe: .4 });
  for (const c of [lena, tim]) cara(c, L.T, { expr: 'joy', mouth: 'open_smile', blush: .6 }); badge('gold', 'VOLL!', W / 2, H * .13, clamp((L.lt - .3) / .15), 1, 1.1);
  orb(L.k, V(WOX - 3.9, 5.6, -2), null, [12.6, 0, .04, 46], [11.4, 0, .04, 46]); sh(V(WOX - 4, 0, -3), 12); }, [[0, 'coins', .5], [.3, 'laugh_kid', .35], [.5, 'ding', .5]]);
