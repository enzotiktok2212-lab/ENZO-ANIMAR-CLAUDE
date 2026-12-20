// ===== A: gancho y mundo (0 – 35,1 s) =====
// 1 «In dieser Stadt ist der Boden aus Eis.» golpe de zoom sobre la plaza helada: gente patinando y paseando, bajo el hielo cientos de Geister con las manos arriba
shot(0, 'Z', null, L => { stSet(); iceCrowd(L, 0, 14, 12, 6, 24, 2, { mode: i => ['walk', 'walk', 'talk', 'wave'][i % 4] }); unterEis(L, 0, 4, 30, { sp: 6.5, cols: 6 });
  put(mats, 2, 0, 20, PI * .9); actuar(mats, 0, [[0, walkP(L.T, 0)]], { T: L.T }); cara(mats, L.T, { expr: 'happy' }); mats.root.position.z -= L.lt * 2.4;
  cm([0, 52, 58, 0, 0, 6, 52], [0, 30, 40, 0, -2, 8, 48], L.k, easeOut); }, [[.05, 'wind_cold', .7], [.3, 'ice_creak', .8], [.6, 'skate', .6]]);
// 2 «Und unter dem Eis» la cámara baja rasante sobre el hielo: un niño patina hacia cámara; debajo, caras azules siguiéndolo
shot(1.6, 'W', null, L => { stSet(); const c = KIDS[3]; put(c, -2 + L.lt * 3, 0, 22 - L.lt * 6, PI + .3); actuar(c, 0, [[0, { aLx: .4, aRx: -.3, aLz: .6, aRz: .6, lLx: .5, lRx: -.3, lean: .2 }]], { T: L.T }); cara(c, L.T, { expr: 'happy', mouth: 'open_smile' });
  unterEis(L, 0, 16, 9, { sp: 5, cols: 3, ry: PI }); cm([12, 5.5, 46, 0, -2, 16, 46], [8, 4.2, 40, 0, -2.6, 14, 44], L.k); }, [[.1, 'skate', .9], [.6, 'ice_creak', .6]]);
// 3 «sind Geister.» cenital pegado al hielo: una cara azul pálida mira hacia arriba con las manos apoyadas en el hielo
shot(2.86, 'C', null, L => { stSet(); unterEis(L, 0, 0, 1, { sp: 1, y: .1, var: 0, expr: 'sad', mouth: 'o' }); unterEis(L, 5, -4, 2, { sp: 7, cols: 2, from: 0, seed: 8, deep: 2 });
  const g = GEIST.find(c => c.root.visible); const h = hp(g); cm([h.x + .3, 9, h.z + 3.2, h.x, h.y, h.z, 40], [h.x + .2, 6.8, h.z + 2.4, h.x, h.y, h.z, 38], L.k); }, [[.05, 'moan', .7], [.2, 'ice_creak', .5]]);
// 4 «Tausende.» la cámara sube rápido y gira: un campo inmenso de Geister bajo toda la plaza, hasta perderse en lo oscuro
shot(3.52, 'R', 'punch', L => { stSet(); unterEis(L, 0, -4, 34, { sp: 7.5, cols: 6, var: 2.2 }); cm([-20, 26, 40, 0, -6, -8, 56], [-26, 44, 46, 0, -8, -12, 58], L.k, easeOut); badge('cyan', 'TAUSENDE', W / 2, H * .2, clamp((L.lt - .08) / .25)); }, [[0, 'impact', .7], [.1, 'moan_crowd', .8]]);
// 5 «Den ganzen Tag schauen sie zu uns hoch» desde abajo: Geister en primer plano mirando arriba; a través del techo de hielo se ven los pies de la gente andando
shot(4.08, 'S', null, L => { utSet({ fd: .004 }); for (let i = 0; i < 5; i++) geistStand(GEIST[i], -8 + i * 4, UY + 26 - (i % 2) * 2, 2 + (i % 3) * 2.5, (i - 2) * .15, L, i, { up: .35, headX: -.7 });
  iceCrowd(L, 0, 6, 8, 4, 14, 5, { mode: 'walk' }); cm([0, -19, 26, 0, -3, 0, 54], [0, -17, 24, 0, -2, 0, 52], L.k); }, [[.1, 'footsteps_ice', .7], [.5, 'moan', .5]]);
// 6 «und drücken ihre Hände gegen das Eis.» primer plano cenital: dos palmas azules aplastadas contra el hielo; arriba una niña se agacha a mirarlas
shot(5.58, 'Z', null, L => { stSet(); const g = GEIST[5]; lie(g, 1, -3.15 - Math.max(0, Math.sin(L.T * 3)) * .2, 6, PI, L, { aLx: 3.0, aRx: 3.0, aLz: .4, aRz: .4 }); g.blob.visible = false; cara(g, L.T, { expr: 'sad', mouth: 'o' });
  const k = KIDS[7]; put(k, 1, 0, 12.4, PI); actuar(k, 0, [[0, { crouch: .55, lean: .55, headX: .6, aLx: .9, aRx: .9, aLe: .6, aRe: .6, lLx: .9, lRx: .9, lLk: 1.4, lRk: 1.4 }]], { T: L.T }); cara(k, L.T, { expr: 'shock', mouth: 'o' }); breath(k, L);
  cm([4, 8, 1, 1, -1.5, 7, 44], [3.4, 7, 2, 1, -1.5, 7, 40], L.k); }, [[.2, 'hand_ice', .9], [.7, 'ice_creak', .6]]);
// 7 «Aber man gewöhnt sich daran.» la vida normal: una señora pasea al perro, un señor lee el periódico en el banco, nadie mira abajo
shot(7.3, 'W', null, L => { stSet(); walk(ELT[1], L, -6, 22, PI * .55, 2, 1, 'happy'); put(ELT[4], 18, 0, -16, 0); actuar(ELT[4], 0, [[0, sitPose({ aLx: 1.2, aRx: 1.2, aLe: 1.2, aRe: 1.2, headX: .25 })]], { T: L.T }); ELT[4].root.position.y = sitY(ELT[4], 2.4); cara(ELT[4], L.T, { expr: 'neutral' });
  show(BUCH, 18, 4.6, -14.4, 0, 1.4); iceCrowd(L, 4, 4, 6, 8, 20, 9, { mode: 'walk' }); unterEis(L, 4, 8, 12, { sp: 6, cols: 4 }); cm([-14, 8, 36, 2, 3, 10, 46], [-10, 7, 32, 2, 3, 10, 44], L.k); }, [[.1, 'footsteps_snow', .6], [.5, 'dog_bark', .4]]);
// 8 «Herr Wamsler, der Metzger,» Herr Wamsler sale de su Metzgerei con una ristra de salchichas al hombro
shot(8.44, 'I', null, L => { stSet({ c: V(50, 0, 8) }); put(wamsler, 52 - L.lt * 1.2, 0, 8, -PI / 2); actuar(wamsler, 0, [[0, walkP(L.T * .7, 0)]], { T: L.T }); bellyBounce(wamsler, L); cara(wamsler, L.T, { expr: 'happy', mouth: 'smile' });
  onBody(wamsler, 20, .35, .1, 44, L.k, 17); badge('tag', 'METZGER', W / 2, H * .17, clamp((L.lt - .3) / .25)); }, [[.1, 'door_bell', .7], [.4, 'footsteps_heavy', .8]]);
// 9 «ist der schwerste Mann der Stadt.» cada paso de Wamsler hace crujir el hielo; los Geister de debajo se apartan
shot(9.75, 'C', null, L => { stSet({ c: V(40, 0, 10) }); const x = 44 - L.lt * 3; put(wamsler, x, 0, 10, -PI / 2); actuar(wamsler, 0, [[0, walkP(L.T * .7, 0)]], { T: L.T }); bellyBounce(wamsler, L, 1.6); cara(wamsler, L.T, { expr: 'neutral' });
  unterEis(L, x - 2, 10, 4, { sp: 6, cols: 2, expr: 'shock', mouth: 'o' }); shards(V(x, .1, 10), L, .35, 8, .5); cm([x - 14, 2.4, 20, x, 3, 10, 42], [x - 12, 2.2, 18, x, 2.6, 10, 40], L.k); }, [[.0, 'footsteps_heavy', 1], [.35, 'ice_crack', .9], [.8, 'footsteps_heavy', .8]]);
// 10 «Deshalb darf er nicht springen.» cartel en la puerta de la Metzgerei: «SPRINGEN VERBOTEN» con su silueta tachada; él mira triste a los niños que saltan
shot(10.98, 'F', null, L => { stSet({ c: V(46, 0, 8) }); put(wamsler, 50, 0, 6, -PI / 2 - .5); actuar(wamsler, 0, [[0, 'slump']], { T: L.T }); cara(wamsler, L.T, { expr: 'sad' });
  for (let i = 0; i < 3; i++) { const c = KIDS[i + 8]; const j = Math.abs(Math.sin(L.T * 6 + i)); put(c, 30 - i * 3.4, j * 2.4, 20 + i * 2, PI / 2); actuar(c, 0, [[0, { aLx: 2.6, aRx: 2.6, aLz: .4, aRz: .4, lLk: j * .8, lRk: j * .8 }]], { T: L.T }); laughF(c, L.T + i); }
  onBody(wamsler, 16, .9, .08, 44, L.k, 14); badge('red', 'SPRINGEN VERBOTEN', W / 2, H * .18, clamp((L.lt - .1) / .25), 1, .8); }, [[.1, 'kids_laugh', .6], [.4, 'sigh', .7]]);
// 11 «Denn als er einmal beim Fußball gejubelt hat,» recuerdo (tono sepia): pantalla gigante en la plaza, gol; Wamsler salta con los brazos arriba y la bufanda
shot(12.0, 'W', null, L => { stSet({ c: V(10, 0, 20) }); grade.uniforms.sepia.value = .55; const up = Math.max(0, Math.sin(clamp((L.lt - .5) / .9) * PI)) * 3.2; put(wamsler, 8, up, 18, PI - .2);
  actuar(wamsler, 0, [[0, { aLx: 2.9, aRx: 2.9, aLz: .5, aRz: .5, lLk: up > .3 ? .7 : 0, lRk: up > .3 ? .7 : 0, headX: -.2 }]], { T: L.T }); laughF(wamsler, L.T); bellyBounce(wamsler, L, 2);
  iceCrowd(L, 8, 22, 10, 4, 14, 3, { mode: 'cheer' }); const b = clamp(L.lt / .6); show(BALL, lerp(-10, 6, b), 6 + Math.sin(b * PI) * 5, lerp(-10, 4, b), L.T * 8, 1.4);
  onBody(wamsler, 22, -.1, .14, 46, L.k, 19, null, 3.6); badge('gold', 'TOOOR!', W / 2, H * .17, clamp((L.lt - .45) / .2)); }, [[.1, 'crowd_cheer', .8], [.5, 'goal_horn', .6], [.9, 'jump', .8]]);
// 12 «bekam der Marktplatz einen Riss.» aterriza: el hielo se parte desde sus pies, saltan esquirlas, la gente se aparta
shot(13.74, 'C', 'punch', L => { stSet({ c: V(6, 0, 16) }); grade.uniforms.sepia.value = .35; put(wamsler, 6, 0, 16, PI - .2); actuar(wamsler, 0, [[0, 'brace']], { T: L.T }); cara(wamsler, L.T, { expr: 'shock', mouth: 'grimace' });
  RISS.scale.setScalar(.1 + .9 * easeOut(clamp(L.lt / .5))); shards(V(6, .1, 16), L, 0, 20, 1.1); iceCrowd(L, 6, 18, 8, 9, 16, 4, { mode: 'shock' }); cm([16, 9, 34, 6, 1, 16, 48], [14, 11, 32, 6, 0, 16, 50], L.k); }, [[0, 'ice_break', 1], [.15, 'crowd_gasp', .7]]);
// 13 «In Form von Herrn Wamsler.» la cámara sube en vertical: la grieta dibuja un hombre gordo con los brazos arriba; Wamsler al lado, avergonzado
shot(15.06, 'Z', 'slow', L => { stSet({ c: V(6, 0, 16) }); put(wamsler, 16, 0, 18, -PI / 2 - .4); actuar(wamsler, 0, [[0, { aRx: 2.3, aRz: -.45, aRe: 2.3, headX: .3, lean: .1 }]], { T: L.T }); cara(wamsler, L.T, { expr: 'sad', mouth: 'grimace' });
  iceCrowd(L, 6, 16, 8, 12, 18, 6, { mode: 'point', face: V(6, 0, 16) }); cm([6.5, 14, 22, 6, 0, 16, 50], [6.2, 30, 19, 6, 0, 16, 46], L.k, easeInOut); }, [[.2, 'ice_creak', .6], [.6, 'kids_laugh', .4]]);
// 14 «Die Kinder legen sich bäuchlings aufs Eis» tres niños se tiran boca abajo sobre el hielo, uno tras otro
shot(16.44, 'S', null, L => { stSet({ c: V(-10, 0, 20) }); for (let i = 0; i < 3; i++) { const c = KIDS[11 + i]; const k = clamp((L.lt - i * .25) / .35); put(c, -14 + i * 4, lerp(0, .6, k), 20, PI); c.root.rotation.order = 'YXZ'; c.root.rotation.set(lerp(0, PI / 2, easeOut(k)), PI, 0);
    actuar(c, 0, [[0, { aLx: 1.6 * k, aRx: 1.6 * k, aLe: 1.6 * k, aRe: 1.6 * k, headX: -.6 * k }]], { T: L.T }); laughF(c, L.T + i); c.blob.visible = false; }
  cm([-2, 4, 32, -10, 1, 20, 46], [-4, 3.4, 30, -10, 1, 20, 44], L.k); }, [[.1, 'body_fall', .7], [.35, 'body_fall', .6], [.6, 'kids_laugh', .6]]);
// 15 «und schneiden Grimassen nach unten.» cenital: un niño saca la lengua y bizquea contra el hielo; debajo, un Geist lo mira serio
shot(17.86, 'F', null, L => { stSet(); const c = KIDS[12]; put(c, 0, .6, 0, PI); c.root.rotation.order = 'YXZ'; c.root.rotation.set(PI / 2, PI, 0); actuar(c, 0, [[0, { aLx: 1.8, aRx: 1.8, aLe: 2.4, aRe: 2.4, aLz: -.4, aRz: -.4, headX: -.7 }]], { T: L.T }); c.blob.visible = false;
  cara(c, L.T, { eyes: Math.sin(L.T * 5) > 0 ? 'squint' : 'wide', mouth: Math.sin(L.T * 7) > 0 ? 'grimace_wide' : 'laugh', noBlink: true }); lie(GEIST[9], 2.6, -4.2, 2.4, PI, L, { aLx: 2.9, aRx: 2.9, aLz: .3, aRz: .3 }); GEIST[9].blob.visible = false; ICEUNDER.visible = true; MURK.visible = false;
  cm([.6, -7.5, -3.2, 0, .8, .4, 46], [.4, -6.6, -2.6, 0, .8, .4, 44], L.k); }, [[.1, 'raspberry', .8], [.6, 'kids_laugh', .5]]);
// 16 «Nachts hört man die Geister stöhnen.» de noche: la plaza oscura, ventanas cálidas; bajo el hielo brillan azules los Geister
shot(19.38, 'B', 'slow', L => { stSet({ night: true, fill: 0 }); unterEis(L, 0, 10, 24, { sp: 7, cols: 6, var: 2 }); ULAMP.intensity = 900; ULAMP.position.set(0, -10, 10); cm([18, 18, 52, 0, -2, 6, 50], [14, 14, 44, 0, -2, 6, 46], L.k, easeIn); }, [[.05, 'moan_crowd', .9], [.6, 'wind_cold', .6]]);
// 17 «Meine Lehrerin sagt,» la Lehrerin en clase señala la pizarra (DIE GEISTER — HUNGER?)
shot(20.79, 'W', null, L => { klSet(); put(lehrerin, KLX + 6, 0, -12, -.4); actuar(lehrerin, 0, [[0, 'point_l']], { T: L.T }); talk(lehrerin, L.T, L.t0, L.t1, 'talk'); for (let i = 0; i < 4; i++) { const s = KL.SEATS[i * 2 + 7]; sit(KIDS[i], KLX + s[0], 2.4, s[1], PI, L, { headX: -.1 }); cara(KIDS[i], L.T + i, { expr: 'neutral' }); }
  onBody(lehrerin, 18, .25, .06, 44, L.k, 16); }, [[.1, 'chalk', .8]]);
// 18 «das liegt daran, dass sie Hunger haben.» bajo el hielo un Geist se frota la barriga; arriba, alguien deja caer migas que se quedan en el hielo
shot(21.72, 'C', null, L => { stSet(); const g = GEIST[2]; lie(g, 0, -3.4, 0, PI, L, { aLx: 1.3, aRx: 1.3, aLe: 1.6, aRe: 1.6, aLz: -.5, aRz: -.5 }); g.blob.visible = false; cara(g, L.T, { expr: 'sad', mouth: Math.sin(L.T * 4) > 0 ? 'o' : 'frown' });
  badge3('q', '?', hp(g).add(V(1.6, 3.4, 0)), clamp((L.lt - .2) / .3), .7); cm([1.2, 9, 3, 0, -2, 0, 42], [1, 7.6, 2.4, 0, -2, 0, 40], L.k); }, [[.1, 'stomach_growl', 1], [.6, 'moan', .5]]);
// 19 «Oma Hilde klopft jeden Morgen» amanecer rosado: Oma Hilde sale de casa con su bastón y su bufanda roja
shot(22.92, 'S', null, L => { stSet({ dusk: true, c: V(-50, 0, 30) }); put(hilde, -54 + L.lt * 1.2, 0, 30, PI / 2); actuar(hilde, 0, [[0, walkP(L.T * .6, 0)]], { T: L.T }); hilde.root.position.y = 0; cara(hilde, L.T, { expr: 'happy', mouth: 'smile' }); breath(hilde, L);
  onBody(hilde, 15, .6, .1, 44, L.k, 13); }, [[.1, 'door_creak', .6], [.5, 'footsteps_snow', .6], [.7, 'birds_winter', .4]]);
// 20 «dreimal aufs Eis.» primer plano: el bastón golpea el hielo tres veces (3×)
shot(24.34, 'I', null, L => { stSet({ dusk: true, c: V(-48, 0, 30) }); put(hilde, -48, 0, 30, PI / 2); const kt = [.0, .25, .5]; let d = 1; for (const t of kt) { const x = L.lt - t; if (x >= 0 && x < .22) d = Math.min(d, x / .22); }
  actuar(hilde, 0, [[0, { aRx: lerp(.2, .8, d), aRe: .3, lean: .25, headX: .45 }]], { T: L.T }); cara(hilde, L.T, { expr: 'warm', mouth: 'smile' }); knockFx(V(-45.6, 0, 30.4), L, kt); unterEis(L, -45.4, 30.4, 1, { list: [guenther], var: 0, expr: 'neutral', mouth: 'flat' });
  kt.forEach((t, i) => badge('cyan', `${i + 1}×`, W * (.32 + i * .18), H * .22, clamp((L.lt - t) / .15), 1, .7)); cm([-43, 4.4, 39, -46, 1, 30.3, 42], [-43.4, 3.8, 38, -46, 1, 30.3, 40], L.k); }, [[0, 'knock_ice', 1], [.25, 'knock_ice', 1], [.5, 'knock_ice', 1]]);
// 21 «Und jeden Morgen klopft einer zurück.» desde abajo: un puño azul golpea el hielo tres veces; arriba se ve la sombra de Hilde
shot(25.1, 'Z', null, L => { utSet({ fd: .003 }); const g = guenther; put(g, -46, -8.6, 30.6, PI / 2 + .2); const kt = [.35, .6, .85]; let d = 1; for (const t of kt) { const x = L.lt - t; if (x >= 0 && x < .2) d = Math.min(d, x / .2); }
  actuar(g, 0, [[0, { aRx: lerp(3.1, 2.6, d), aRz: .2, aRe: lerp(.6, 1.2, d), aLx: .3, headX: -.8 }]], { T: L.T }); cara(g, L.T, { expr: 'warm', mouth: 'smile' }); put(hilde, -48, 0, 30, PI / 2); cara(hilde, L.T, {}); knockFx(V(-45.4, -1, 30.6), L, kt);
  cm([-40, -6.5, 36, -45.5, -1.5, 30.6, 46], [-41, -6, 35, -45.5, -1.3, 30.6, 44], L.k); }, [[.35, 'knock_ice_under', 1], [.6, 'knock_ice_under', 1], [.85, 'knock_ice_under', 1]]);
// 22 «Sie nennt ihn Günther.» Hilde agachada saluda hacia el hielo; debajo, Günther le sonríe. Bocadillo «Morgen, Günther!»
shot(26.99, 'F', null, L => { stSet({ dusk: true, c: V(-46, 0, 30) }); put(hilde, -47, 0, 29, PI / 2 + .3); actuar(hilde, 0, [[0, { crouch: .3, lean: .45, headX: .5, aLx: 2.2, aLz: .3, aLe: .4, aRx: .5 }]], { T: L.T }); grin(hilde, L.T);
  lie(guenther, -44, -3.3, 30, -PI / 2, L, { aRx: 2.8, aRz: .3, aLx: .4 }); guenther.blob.visible = false; grin(guenther, L.T); bubble(hilde, 'Morgen, Günther!', clamp((L.lt - .1) / .25), 1.4);
  cm([-41, 9, 36, -45.2, -.5, 29.6, 44], [-41.5, 8.2, 35, -45.2, -.5, 29.6, 42], L.k); }, [[.1, 'giggle_old', .6]]);
// 23 «Die Leute sagen, sie wird langsam alt.» dos vecinos detrás cuchichean y uno se toca la sien con el dedo
shot(27.83, 'W', null, L => { stSet({ dusk: true, c: V(-36, 0, 22) }); const a = ELT[2], b = ELT[5]; put(a, -34, 0, 22, PI / 2 - .5); put(b, -33, 0, 25, PI / 2 + .1);
  actuar(a, 0, [[0, { aRx: 2.4, aRz: -.3, aRe: 2.3, headZ: .2 }]], { T: L.T }); actuar(b, 0, [[0, 'listen']], { T: L.T }); talk(a, L.T, L.t0, L.t1, 'sus'); cara(b, L.T, { expr: 'sus', mouth: 'smile' }); put(hilde, -47, 0, 29, PI / 2 + .3); cara(hilde, L.T, { expr: 'happy' });
  cm([-24, 6, 30, -36, 5, 20, 44], [-25, 6, 28, -36, 5, 20, 42], L.k); }, [[.1, 'whisper', .8]]);
// 24 «Und weil sich niemand gern beim Baden beobachten lässt,» en la bañera con espuma: una señora ve una cara azul bajo el suelo de hielo y se tapa
shot(29.49, 'R', null, L => { baSet(); const w = ELT[3]; put(w, BAX - 4, .4, -2.4, .2); actuar(w, 0, [[0, { aLx: 1.6, aRx: 1.6, aLz: -.7, aRz: -.7, aLe: 2.2, aRe: 2.2, headX: .2 }]], { T: L.T }); cara(w, L.T, { expr: 'shock', mouth: 'o' });
  const g = GEIST[12]; lie(g, BAX + 3, -3.5, 2, 0, L, { aLx: 2.9, aRx: 2.9 }); g.blob.visible = false; cara(g, L.T, { expr: 'neutral', mouth: 'o' });
  cm([BAX + 9, 9, 10, BAX - 1, 3, -1, 46], [BAX + 8, 9.4, 9, BAX - 1, 3, -1, 44], L.k); badge('red', 'HUCH!', W * .32, H * .2, clamp((L.lt - .7) / .2), 1, .8); }, [[.1, 'water_splash', .7], [.75, 'gasp_woman', .9]]);
// 25 «schippt jede Familie Schnee über ihren Boden.» el padre echa paladas de nieve sobre el suelo de hielo del baño hasta taparlo
shot(31.98, 'C', null, L => { baSet(); const d = ELT[0]; const sw = Math.sin(L.T * 6); put(d, BAX + 10, 0, 3, -PI / 2 - .3); actuar(d, 0, [[0, { aLx: 1.2 + sw * .5, aRx: 1.0 + sw * .5, aLe: .6, aRe: .5, lean: .3 + sw * .1, crouch: .15 }]], { T: L.T }); cara(d, L.T, { expr: 'determined' });
  inHand(SCHAUF[0], d, 'R', [-.4, -.6, .4], 1, [-.6 - sw * .3, -PI / 2, 0]); BASCHNEE.visible = true; BASCHNEE.scale.set(1, 1, clamp(.15 + L.k)); BASCHNEE.position.z = 10 - 10 * clamp(.15 + L.k);
  cm([BAX - 4, 9, 11, BAX + 8, 3, 2, 48], [BAX - 3, 9.4, 10, BAX + 8, 3, 2, 46], L.k); }, [[.1, 'snow_shovel', .9], [.55, 'snow_shovel', .9]]);
// 26 «Jede Familie außer meiner.» la calle: montones de nieve en todas las puertas menos en una; zoom lento a esa puerta
shot(33.71, 'Z', 'slow', L => { stSet({ c: V(-56, 0, 10) }); HAUF.forEach((h, i) => { if (i < 5) show(h, -60, 0, 40 - i * 11, 0, 1.6); }); put(mats, -58, 0, -16, PI / 2); actuar(mats, 0, [[0, { aRx: 2.6, aRz: .3, aRe: .4 }]], { T: L.T }); cara(mats, L.T, { expr: 'happy', mouth: 'smile' });
  cm([-30, 8, 30, -58, 4, 10, 50], [-46, 6, -6, -58, 4.6, -16, 40], L.k, easeIn); }, [[.2, 'wind_cold', .6]]);
