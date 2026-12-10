// ---------- b: Lena y los tres «Ding» (24,8 – 44,9 s) ----------
// 21 «Als Lena dann im Februar»: Lena y yo de la mano por la plaza nevada de febrero, ella con su abrigo granate; LENA y FEBRUAR
shot(24.80, 'R', null, L => { markt(L, { morning: true }); const x = -6 + L.lt * 1.6; put(tim, x - 1.4, 0, 22, .35); put(lena, x + 1.4, 0, 22, -.35);
  for (const [c, s] of [[tim, 1], [lena, -1]]) { actuar(c, 0, [[0, { lLx: .5 * Math.sin(L.T * 7 + s), lRx: -.5 * Math.sin(L.T * 7 + s), aLx: s > 0 ? .2 : .6, aRx: s > 0 ? .6 : .2, aRz: s > 0 ? -.35 : .1, aLz: s > 0 ? -.1 : .35, headY: s * .25 }]], { T: L.T }); cara(c, L.T + s, { expr: 'joy', mouth: 'smile' }); }
  nameTag(lena, 'LENA', clamp((L.lt - .3) / .2)); badge('tag', 'FEBRUAR', W / 2, H * .17, clamp((L.lt - .8) / .2), 1, .9);
  orb(L.k, V(x, 3.4, 22), null, [16, -.1, .08, 42], [13.5, .1, .08, 42]); sh(V(x, 0, 22), 18); ringFolk(L, 6, 14, 22, 21); }, [[0, 'footsteps_snow', .35], [.3, 'birds', .3], [.85, 'pop', .3]]);
// 22 «mit mir Schluss gemacht hat,»: en su puerta, Lena me devuelve el corazón, se gira y cierra; el corazón se rompe en dos
shot(26.05, 'S', 'punch', L => { haustuerS(L); const lx = HTX, lz = 3.4; put(lena, lx - 1.6, 0, lz, .35); put(tim, lx + 2.2, 0, lz + 2.6, -.75);
  actuar(lena, L.lt, [[0, { aRx: 1.4, aRe: .3, aRz: -.2 }], [.55, { aRx: .3, aRe: .2, headY: -.3 }, { dur: .25 }]], { T: L.T }); cara(lena, L.T, { expr: 'sad', mouth: L.lt < .5 ? 'talk' : 'flat' });
  actuar(tim, L.lt, [[0, { aLx: 1.2, aRx: 1.2, aLe: .9, aRe: .9 }], [.5, 'shock', { dur: .2 }]], { T: L.T }); cara(tim, L.T, { expr: L.lt < .5 ? 'worried' : 'shock', mouth: 'o' });
  const hx = lerp(lx - .4, lx + 1.2, clamp(L.lt / .45)); const br = clamp((L.lt - .55) / .3); show(HERZ, hx - br * .5, 4.4 - br * 1.6, lz + 1.4, br * .6, .8);
  bubble(lena, 'ES IST AUS.', clamp((L.lt - .15) / .2), 2.6); orb(L.k, V(lx + .4, 3.6, lz + 1.2), null, [16, .1, .1, 44], [13.5, -.1, .1, 44]); sh(V(lx, 0, lz), 16); }, [[0, 'door_knock', .3], [.2, 'sigh', .4], [.6, 'glass_break', .35], [.75, 'door_slam', .4]]);
// 23 «habe ich mir geschworen:»: en mi cuarto de noche, mano en alto, cara seria: lo juro
shot(27.05, 'F', null, L => { zimmerT(L, { dark: true }); put(tim, ZTX + 1, 0, -1, -.15); actuar(tim, L.lt, [[0, { aLx: .2 }], [.15, { aRx: 2.9, aRz: .15, aRe: .1, aLx: 1.2, aLz: .2, aLe: 1.6, lean: -.05, headX: -.08 }, { dur: .25 }]], { T: L.T });
  cara(tim, L.T, { expr: 'determined', mouth: 'flat' }); onBody(tim, 13, .15, .14, 42, L.k, 10.5, -.05); sh(V(ZTX, 0, -2), 16); }, [[0, 'whoosh_soft', .35], [.2, 'cloth', .35], [.5, 'tension_hit', .35]]);
// 24 «Ihren Namen»: primer plano: me cierro la boca como una cremallera
shot(27.91, 'I', null, L => { zimmerT(L, { dark: true }); put(tim, ZTX + 1, 0, -1, -.15); const z = clamp((L.lt - .2) / .4); actuar(tim, 0, [[0, { aRx: 1.9, aRz: -.35 + z * .7, aRe: 1.9, headX: -.05 }]], { T: L.T });
  cara(tim, L.T, { expr: 'determined', mouth: z > .6 ? 'tight' : 'flat' }); onFace(tim, 4.4, 0, .4, 38, L.k, 3.8); }, [[.2, 'zipper', .5]]);
// 25 «sage ich nie wieder.»: tiro la foto de Lena a la papelera; NIE WIEDER tachado en rojo
shot(28.81, 'W', null, L => { zimmerT(L, { dark: true }); put(tim, ZTX - 2, 0, 0, .4); actuar(tim, L.lt, [[0, { aRx: 1.6, aRe: .6 }], [.3, { aRx: .3, aRz: .3, aRe: .2, lean: .06 }, { dur: .2 }]], { T: L.T }); cara(tim, L.T, { expr: 'angry', mouth: 'grimace' });
  const k = clamp((L.lt - .3) / .4); POST.push(() => { if (k <= 0) { tim.root.updateMatrixWorld(true); attach(FOTO, tim.aR.hand, [0, -.8, .3], [-.3, PI, 0], 1); } else { if (FOTO.parent !== scene) { FOTO.parent.remove(FOTO); scene.add(FOTO); } FOTO.visible = true; FOTO.scale.setScalar(1); FOTO.position.copy(arc(V(ZTX - .6, 4.6, 1.6), V(ZTX + 3, 1.4, 1.4), 1.6, k)); FOTO.rotation.set(k * 4, k * 3, 0); } });
  badge('red', 'NIE WIEDER!', W / 2, H * .18, clamp((L.lt - .2) / .2), 1, 1); orb(L.k, V(ZTX - .5, 3.4, .5), null, [13, .5, .12, 42], [11, .3, .1, 42]); sh(V(ZTX, 0, 0), 14); }, [[.3, 'paper_crumple', .45], [.6, 'trash_can', .4]]);
// 26 «Das hat ungefähr vier Minuten gehalten.»: en la plaza, me muerdo los labios mientras un reloj gigante corre: 4 MINUTEN
shot(29.58, 'C', 'slow', L => { markt(L); put(tim, 26, 0, 14, -.9); actuar(tim, 0, [[0, { aLx: .9, aLe: 1.5, aRx: .9, aRe: 1.5, lean: .04, crouch: .03 * Math.sin(L.T * 9) }]], { T: L.T }); cara(tim, L.T, { expr: 'worried', mouth: 'tight' }); sweat(tim, L.T);
  const s = Math.min(240, Math.floor(L.lt / (L.d * .85) * 240)); badge('num', `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`, W / 2, H * .13, clamp(L.lt / .15), 1, 1.1); badge('tag', '4 MINUTEN', W / 2, H * .2, clamp((L.lt - .5) / .2), 1, .8);
  onBody(tim, 16, -.2, .1, 42, L.k, 13.5, -.1, 4.6); sh(V(26, 0, 14), 16); ringFolk(L, 6, 14, 24, 26); }, [[0, 'clock_tick', .5], [.5, 'clock_tick', .5], [1.0, 'clock_tick', .5]]);
// 27 «Dem Friseur habe ich erzählt,»: en la peluquería SALON SCHNITT: yo en el sillón rojo, Enzo corta con las tijeras; yo hablo sin parar
shot(31.09, 'Z', null, L => { friseurS(L); const c = sit(tim, FRX - 7, 3.15, -3, 0, L, { aLx: .2, aRx: .2 }); talk(c, L.T, 31.0, 32.6, 'talk'); put(enzo, FRX - 4.4, 0, -2.4, .2);
  actuar(enzo, 0, [[0, { aRx: 1.4, aRz: .3, aRe: 1.1 + Math.sin(L.T * 14) * .15, aLx: 1.5, aLz: .3, aLe: 1.2, headX: .2, headY: .3 }]], { T: L.T }); cara(enzo, L.T, { expr: 'happy', mouth: 'smile' });
  POST.push(() => { enzo.root.updateMatrixWorld(true); attach(SCHERE, enzo.aR.hand, [0, -.8, .3], [PI / 2, 0, Math.sin(L.T * 20) * .2], 1); });
  orb(L.k, V(FRX - 5.8, 4.4, -2.6), null, [14, .3, .12, 44], [12, .15, .1, 44]); sh(V(FRX - 6, 0, -3), 14); }, [[0, 'scissors', .5], [.5, 'scissors', .4], [.2, 'hairdryer', .2]]);
// 28 «dass Lena meine Haare kurz am liebsten mochte.»: primer plano soñador: bocadillo LENA MAG SIE KURZ ♥ y un corazón que flota
shot(32.59, 'B', null, L => { friseurS(L); const c = sit(tim, FRX - 7, 3.15, -3, 0, L, { aLx: .2, aRx: .3 }); talk(c, L.T, 32.5, 34.1, 'warm', { eyes: 'happy' }); put(enzo, FRX - 4.4, 0, -2.4, -.9);
  actuar(enzo, L.lt, [[0, { aRx: 1.9, aRz: -.4, aRe: 1.1, aLx: 1.5, aLe: 1.2 }], [.8, { aRx: .4, aLx: .4, headX: .1 }, { dur: .3 }]], { T: L.T }); cara(enzo, L.T, { expr: L.lt > .8 ? 'sus' : 'happy', mouth: L.lt > .8 ? 'o' : 'smile' });
  POST.push(() => { enzo.root.updateMatrixWorld(true); attach(SCHERE, enzo.aR.hand, [0, -.8, .3], [PI / 2, 0, 0], 1); });
  show(HERZ, FRX - 7 + Math.sin(L.T * 3) * .4, 8.4 + L.lt * 1.2, -2.6, Math.sin(L.T * 2) * .4, .6); bubble(c, 'LENA MAG SIE KURZ!', clamp((L.lt - .1) / .2), 2.4);
  orb(L.k, V(FRX - 6.2, 5.2, -3), null, [11, .2, .08, 40], [9.5, .3, .06, 40]); sh(V(FRX - 6, 0, -3), 14); }, [[.1, 'sigh_happy', .4], [.5, 'scissors', .35], [.9, 'record_scratch', .3]]);
// 29 «Ding!»: el tarro de la plaza suena solo; +1 €
shot(34.45, 'Z', 'punch', L => { markt(L); const d = ding(L.T, 34.45, .8); dingFX(d * 1.2, W / 2, H * .24, .9); orb(L.k, V(0, 15, 0), null, [30, .9, .2, 48], [26, .85, .18, 48]); sh(V(0, 0, 0), 30);
  badge('gold', '+1 €', W / 2, H * .62, clamp(L.lt / .12), 1, 1); ringFolk(L, 8, 13, 22, 29, { mode: 'point' }); }, [[0, 'ding_reveal', 1], [.05, 'cash_reg', .5]]);
// 30 «Dem Dönermann habe ich erzählt,»: el ISTANBUL GRILL: Murat corta el asador con el cuchillo largo; yo al otro lado del mostrador hablando
shot(34.87, 'S', null, L => { doenerS(L); put(murat, DOX + 2.6, 0, -5.2, -.6); put(tim, DOX - 3.4, 0, 1.6, .75); talk(tim, L.T, 34.8, 36.4, 'talk'); actuar(tim, 0, [[0, { aRx: 1.1, aRe: 1.2, aRz: -.2 + Math.sin(L.T * 6) * .1, aLx: .3 }]], { T: L.T });
  actuar(murat, 0, [[0, { aRx: 1.5, aRz: .2, aRe: .9 + Math.sin(L.T * 10) * .25, aLx: 1.1, aLe: 1.3, headY: .4 }]], { T: L.T }); cara(murat, L.T, { expr: 'happy', mouth: 'smile' });
  POST.push(() => { murat.root.updateMatrixWorld(true); attach(MESSER, murat.aR.hand, [0, -.8, .4], [PI / 2, 0, 0], 1); });
  orb(L.k, V(DOX - 2.4, 3.8, -.6), V(DOX - 2, 3.8, -.8), [12.5, -.05, .1, 46], [11, .1, .1, 46]); sh(V(DOX, 0, -2), 16); }, [[0, 'sizzle', .4], [.3, 'knife_chop', .4], [.8, 'knife_chop', .35]]);
// 31 «dass sie immer extra»: yo con el dedo en alto; bocadillo SIE WOLLTE IMMER…; Murat se para
shot(36.41, 'W', null, L => { doenerS(L); put(murat, DOX + 2.6, 0, -5.2, -.6); put(tim, DOX - 3.4, 0, 1.6, .75); talk(tim, L.T, 36.4, 37.8, 'warm'); actuar(tim, 0, [[0, { aRx: 2.6, aRz: -.1, aRe: .4, aLx: .3, headX: -.1 }]], { T: L.T });
  actuar(murat, 0, [[0, { aRx: .8, aRe: .5, aLx: .8, aLe: .5 }]], { T: L.T }); cara(murat, L.T, { expr: 'sus', mouth: 'flat' }); bubble(tim, 'SIE WOLLTE IMMER…', clamp((L.lt - .1) / .2), 2.4);
  onBody(tim, 10, -.35, .1, 42, L.k, 8.5, -.15); sh(V(DOX - 2, 0, 0), 14); }, [[0, 'pop', .3], [.2, 'sizzle', .3]]);
// 32 «Knoblauchsoße wollte.»: primer plano: la botella de salsa de ajo chorrea sobre el döner; EXTRA KNOBLAUCH
shot(37.10, 'R', 'punch', L => { doenerS(L); put(murat, DOX + 1.6, 0, -4.6, -.25); actuar(murat, 0, [[0, { aRx: 1.6, aRe: .6, aRz: .1, aLx: 1.3, aLe: .7, headX: .3 }]], { T: L.T }); cara(murat, L.T, { expr: 'happy', mouth: 'grin' });
  show(DTASCHE, DOX + .6, 3.1, -1.8, .3, 1.4); show(SOSSE, DOX + .7, 5 + Math.sin(L.T * 12) * .1, -1.9, 0, .8); SOSSE.rotation.z = PI * .85;
  badge('green', 'EXTRA KNOBLAUCH', W / 2, H * .2, clamp((L.lt - .1) / .2), 1, .9); orb(L.k, V(DOX + .8, 3.9, -2.2), null, [10, .1, .3, 40], [8.6, .2, .26, 40]); sh(V(DOX, 0, -2), 12); }, [[0, 'squeeze', .5], [.3, 'squirt', .4]]);
// 33 «Ding!»: el tarro desde abajo, la campana se balancea; +1 €
shot(38.24, 'F', null, L => { markt(L); const d = ding(L.T, 38.24, .8); const b = MP.GL.localToWorld(V(0, GL.top + 2.4, -1.4)); orb(L.k, b, null, [12, -.6, -.05, 44], [10, -.75, -.03, 44]); dingFX(d * 1.1, W / 2, H * .3, .8);
  badge('gold', '+1 €', W / 2, H * .62, clamp(L.lt / .12), 1, 1); sh(b, 14); }, [[0, 'ding', .9], [.05, 'coin_drop', .5]]);
// 34 «Und meiner Oma habe ich gesagt,»: la cocina de la Oma: ella me sirve la tarta de manzana recién hecha; yo sentado hablando
shot(38.57, 'C', null, L => { omaS(L); const c = sit(tim, OKX - 6.6, 1.75, -1, PI / 2 - .7, L, { aRx: 1, aRe: 1.2 }); talk(c, L.T, 38.5, 39.8, 'talk'); put(oma, OKX - 3.2, 0, -4.2, -.35);
  const k = clamp(L.lt / .6); actuar(oma, 0, [[0, { aLx: 1.5 - k * .2, aRx: 1.5 - k * .2, aLe: .5, aRe: .5, lean: k * .12 }]], { T: L.T }); cara(oma, L.T, { expr: 'warm', mouth: 'smile' });
  POST.push(() => { oma.root.updateMatrixWorld(true); const a = wpos(oma.aL.hand), b = wpos(oma.aR.hand); show(KUCHEN, (a.x + b.x) / 2, Math.max(2.8, (a.y + b.y) / 2 - .4), (a.z + b.z) / 2 + .4, 0, 1); });
  orb(L.k, V(OKX - 5, 3, -2.5), null, [14, .35, .14, 46], [12.5, .45, .12, 46]); sh(V(OKX, 0, -2), 16); }, [[0, 'plate_set', .45], [.3, 'clock_cuckoo', .3], [.6, 'cutlery', .35]]);
// 35 «dass Lena ihren»: yo con la cuchara en alto: bocadillo LENA…; la Oma escucha
shot(39.85, 'Z', null, L => { omaS(L); const c = sit(tim, OKX - 6.6, 1.75, -1, PI / 2 - .7, L, { aRx: 1.9, aRe: .5, aLx: .9, aLe: 1.4 }); talk(c, L.T, 39.8, 40.5, 'warm'); show(KUCHEN, OKX - 3, 2.65, -1.4, 0, 1);
  bubble(c, 'LENA…', clamp((L.lt - .05) / .2), 2.4); orb(L.k, hp(c).add(V(0, .3, 0)), null, [9.5, 1.0, .06, 42], [8.2, 1.15, .05, 42]); sh(V(OKX - 5, 0, -1), 12); }, [[0, 'pop', .3], [.2, 'cutlery', .3]]);
// 36 «Apfelkuchen geliebt hätte.»: la Oma se emociona con la mano en el pecho; la tarta humea y salen corazones
shot(40.45, 'S', 'punch', L => { omaS(L); put(oma, OKX - 3.2, 0, -4.2, 0); actuar(oma, 0, [[0, { aLx: 1.3, aLz: -.3, aLe: 2.0, aRx: 1.3, aRz: -.3, aRe: 2.0, lean: .05, headZ: .1 }]], { T: L.T }); cara(oma, L.T, { expr: 'touched', mouth: 'smile' }); tears(oma, L.T);
  show(KUCHEN, OKX - 3, 2.65, -1.4, L.T * .3, 1); for (let i = 0; i < 3; i++) badge3('heart', '♥', V(OKX - 3 + (i - 1) * 1.4, 5 + ((L.lt * 1.6 + i * .3) % 1) * 3, -1.2), clamp((L.lt - i * .15) / .2), .6);
  orb(L.k, V(OKX - 3.1, 3.4, -3), null, [10, -.1, .2, 42], [8.5, -.2, .18, 42]); sh(V(OKX, 0, -3), 14); }, [[0, 'aww', .35], [.4, 'steam', .3]]);
// 37 «Ding! Ding! Ding!»: tres campanazos seguidos, el tarro vibra, +1 € +1 € +1 € apilados
shot(41.81, 'Z', 'punch', L => { markt(L); let d = 0; for (const t of [41.81, 42.19, 42.49]) d = Math.max(d, ding(L.T, t, .9)); if (L.T >= 42.49) ding(L.T, 42.49, .9); else if (L.T >= 42.19) ding(L.T, 42.19, .9);
  dingFX(d * 1.2, W / 2, H * .22, .9); [41.81, 42.19, 42.49].forEach((t, i) => badge('gold', '+1 €', W / 2 + (i - 1) * 230, H * .6, clamp((L.T - t) / .1), 1, .9));
  const sk = d * .25; orb(L.k, V(Math.sin(L.T * 40) * sk, 12, 0), null, [34, -.3, .15, 48], [30, -.2, .15, 48]); sh(V(0, 0, 0), 30); ringFolk(L, 10, 13, 24, 37, { mode: 'shock' }); }, [[0, 'ding', .9], [.38, 'ding', .9], [.68, 'ding_reveal', .9]]);
// 38 «Weil ich ihren Namen»: en la plaza me tapo la boca; los vecinos me miran
shot(42.77, 'W', null, L => { markt(L); put(tim, -12, 0, 18, .3); actuar(tim, L.lt, [[0, {}], [.1, 'hands_face', { dur: .2 }]], { T: L.T }); cara(tim, L.T, { expr: 'shock', mouth: 'o' }); ringFolk(L, 10, 6, 14, 38, { mode: 'point' });
  onBody(tim, 12, 0, .12, 42, L.k, 9.5, .2); sh(V(-12, 0, 18), 16); }, [[0, 'gasp', .45], [.3, 'murmur', .3]]);
// 39 «dreimal gesagt habe.»: facepalm; tres bocadillos LENA salen alrededor de mi cabeza; 3×
shot(43.48, 'B', 'slow', L => { markt(L); put(tim, -12, 0, 18, .3); actuar(tim, 0, [[0, 'facepalm']], { T: L.T }); cara(tim, L.T, { expr: 'sad', mouth: 'frown' });
  const h = hp(tim); [[-2.6, 1.6], [0, 3.2], [2.6, 1.6]].forEach(([x, y], i) => badge3('q', 'LENA', h.clone().add(V(x, y, 0)), clamp((L.lt - i * .15) / .15), .75)); badge('red', '3×', W / 2, H * .62, clamp((L.lt - .55) / .15), 1, 1.2);
  onBody(tim, 13, .1, .1, 42, L.k, 10, -.1); sh(V(-12, 0, 18), 16); }, [[0, 'pop', .35], [.15, 'pop', .35], [.3, 'pop', .35], [.6, 'sad_trombone', .35]]);
