// ---------- a: gancho, la regla, Onkel Bernd, el bigote, Oma y el bingo (0 – 20,10 s) ----------
// 1 «In dieser Stadt»: GANCHO. Cementerio de día: conejos sentados sobre las tumbas; de una tumba sale un conejo nuevo con un estallido de tierra
shot(0, 'Z', 'hook', L => { day('residential_garden'); use('FH'); const gr = FH.GR;
  [[gr[5 + 11], 0], [gr[4 + 11], 1], [gr[6 + 11], 2], [gr[3 + 22], 3], [gr[7 + 22], 5], [gr[5 + 22], 6]].forEach(([g, i]) => { const c = hase(H_(i), L, g.x, g.top - .2, g.z - 1.6, Math.sin(i) * .3, { ears: i % 2 ? 'flap' : 'idle' }); act(c, L, [[0, sitPose({ aLx: .8, aRx: .8 })]]); c.root.position.y = g.top - .2 - 2.05 * .75 + .1; cara(c, L.T, { expr: 'happy', mouth: i % 2 ? 'smile' : 'o' }); });
  const g0 = gr[5]; const up = easeOut(kk(L, .15, .5)); const c = hase(H_(7), L, g0.x, lerp(-2.6, 0, up), g0.z, 0, { ears: at(L, .45) ? 'flap' : 'up' }); act(c, L, [[0, { aLx: 2.6, aRx: 2.6, aLz: .5, aRz: .5 }]]); cara(c, L.T, { expr: 'shock', mouth: 'o' });
  dust(V(g0.x, 0, g0.z), .15, L.lt + .15, 14, 1.2); if (at(L, .2)) burstAt(scene, 'poof', L.lt - .2, [g0.x, .4, g0.z + 1.2], { size: 1.3 });
  NB('TOT = HASE', L, .25, 'gold', .16, .9); const e = easeOut(L.k); cam([FX + lerp(4, 1.5, e), lerp(9, 5.2, e), g0.z + lerp(17, 11, e)], [g0.x, 2.6, g0.z - 2], 50); },
  [[0, 'birds', .5], [.2, 'dirt', .9], [.25, 'pop', .8]]);
// 2 «kommst du nach deinem Tod»: primer plano de la tumba: la tierra se abre y asoma un conejo gris claro (orejas primero)
shot(.90, 'W', null, L => { day('residential_garden'); use('FH'); const g0 = FH.GR[4]; const up = easeOut(kk(L, .05, .7)); const c = hase(H_(6), L, g0.x, lerp(-3.2, -.2, up), g0.z + .2, 0, { ears: up < .9 ? 'up' : 'flap' });
  act(c, L, [[0, { aLx: 2.8, aRx: 2.8, aLz: .3, aRz: .3 }], [.7, { aLx: .4, aRx: 1.4, aRz: -.2, aRe: 1.4 }]]); cara(c, L.T, { expr: at(L, .7) ? 'happy' : 'shock', mouth: at(L, .7) ? 'open_smile' : 'o' });
  dust(V(g0.x, 0, g0.z + .5), .05, L.lt + .05, 18, 1); const e = easeInOut(L.k); cam([g0.x + lerp(-2, 1, e), lerp(2.2, 3.4, e), g0.z + lerp(8.5, 7.5, e)], [g0.x, 2.2, g0.z], 44); },
  [[.05, 'dirt', .8], [.7, 'boing', .5]]);
// 3 «als Hase zurück»: en la calle, un abuelo con bastón se convierte en conejo con una nube mágica
shot(1.97, 'F', 'punch', L => { strasse_(); const p = V(-8, 0, 2); const t = .32; if (!at(L, t)) { const o = put(OLD[0], p.x, 0, p.z, .3); act(o, L, [[0, walkP(L.T, 0)]]); cara(o, L.T, { expr: 'happy' }); }
  else { const c = hase(H_(3), L, p.x, 0, p.z, .3, { ears: 'flap' }); hop(c, L, 0, .5, 2.4); cara(c, L.T, { expr: 'joy', mouth: 'open_smile' }); }
  if (L.lt > t - .1 && L.lt < t + .9) burstAt(scene, 'poof', L.lt - t, [p.x, 2.2, p.z + .6], { size: 1.5 }); funk(L, V(p.x, 3, p.z), t);
  crowdBox(L, -22, 14, -7.5, -5.5, 6, 3, { mode: i => ['walk', 'look', 'shock', 'walk', 'point', 'look'][i], avoid: [[p.x, p.z]] });
  NB('ALS HASE ZURÜCK', L, .35, 'big', .17, .85); const e = easeOut(L.k); cam([p.x + lerp(5, 3, e), lerp(5, 4.4, e), p.z + lerp(12, 10, e)], [p.x, 2.4, p.z], 46); },
  [[.32, 'magic_hit', .9], [.34, 'poof', .7]]);
// 4 «Und sagen kannst du nur noch»: un conejo marrón abre la boca para hablar… y solo sale un bocadillo vacío
shot(3.11, 'S', null, L => { strasse_(); const c = hase(H_(0), L, 3, 0, 1, -.3, { ears: 'idle' }); act(c, L, [[0, { aRx: 1.2, aRe: 1.2, aRz: .2, headY: .2 }], [.6, { aRx: 1.8, aRe: .6, aLx: .9, aLe: 1.2, headX: -.1 }]]);
  cara(c, L.T, { expr: 'confused', mouth: Math.sin(L.T * 14) > 0 ? 'o' : 'flat' }); if (at(L, .45)) bubble(c, '…?', (L.lt - .45) * 3, 1.4);
  crowdBox(L, -12, 18, -8, -6, 4, 7, { mode: 'walk' }); const e = easeInOut(L.k); cam([3 + lerp(-2.5, -1, e), 3.2, 1 + lerp(8, 6.6, e)], [3, 2.0, 1], 44); },
  [[.45, 'bubble', .7]]);
// 5 «ein einziges Wort»: primer plano: levanta UN dedo; «1» gigante
shot(4.43, 'R', null, L => { strasse_(); const c = hase(H_(0), L, 3, 0, 1, -.1, { ears: 'up' }); act(c, L, [[0, { aRx: .4 }], [.12, { aRx: 2.6, aRz: -.15, aRe: .1, headX: -.12 }, { anti: 1 }]]); cara(c, L.T, { expr: 'determined', mouth: 'flat' });
  NB('NUR 1 WORT', L, .15, 'gold', .2, 1); caraHase(c, 4.4, .2, .4, 40, L.k, 3.8); },
  [[.15, 'pling', .8]]);
// 6 «dein allerletztes»: sobre su cabeza aparece el cartel «DEIN LETZTES WORT» (sube y se clava)
shot(5.71, 'I', 'slow', L => { strasse_(); const c = hase(H_(4), L, -2, 0, 1, .2, { ears: 'idle' }); act(c, L, [[0, { aLx: .3, aRx: .3, headX: -.15 }]]); cara(c, L.T, { expr: 'worried', mouth: 'wavy' });
  if (at(L, .1)) badge3('tag', 'DEIN LETZTES WORT', hp(c).add(V(0, 3.2, 0)), (L.lt - .1) * 2.4, 1.05); crowdBox(L, -16, 12, -8, -6, 4, 9, { mode: 'walk' });
  const e = easeInOut(L.k); cam([-2 + lerp(1.5, .5, e), lerp(3.4, 3.8, e), 1 + lerp(10, 8.4, e)], [-2, 3.2, 1], 46); },
  [[.1, 'drum_hit', .7]]);
// 7 «Mein Onkel Bernd ist»: nuestra calle de ladrillo; Bernd (gorra amarilla, bigote) sale al porche y saluda; cartel ONKEL BERND
shot(7.05, 'W', null, L => { strasse_(); const b = put(berndM, 0, .4, -8.2, 0); act(b, L, [[0, 'wave']]); cara(b, L.T, { expr: 'happy', mouth: 'open_smile' }); openDoor(ST.HS.unser.userData.door, 1);
  crowdBox(L, -20, 20, 3, 5.5, 4, 2, { mode: 'walk', ry: i => i % 2 ? PI / 2 : -PI / 2 }); NB('ONKEL BERND', L, .2, 'big', .2, .9);
  const e = easeOut(L.k); cam([lerp(6, 3, e), lerp(5.5, 4.6, e), lerp(9, 6.5, e)], [0, 3.6, -8.5], 48); },
  [[0, 'door_open', .6], [.2, 'pop', .6]]);
// 8 «letzten Freitag gestorben»: Bernd en la escalera Hailo limpiando el canalón… y se cae (física: cae con giro y rebote)
shot(7.91, 'Z', null, L => { strasse_(); const lad = show(LEITER, 5, 0, -9.4, 0); lad.rotation.x = -.24; const t0 = .35, ft = clamp(L.lt - t0, 0, .62);
  const b = put(berndM, 5, 0, -10); if (!at(L, t0)) { b.root.position.set(5, 6.0 + Math.sin(L.T * 6) * .1, -9.0); b.root.rotation.y = PI; act(b, L, [[0, { aRx: 2.6, aLx: 2.2, aRe: .3, aLe: .5, lLx: .4, lLk: .6, headX: -.3 }]]); cara(b, L.T, { expr: 'neutral' }); }
  else { const y = Math.max(0, 6.0 - 9.8 * ft * ft * 1.7), land = y === 0; b.root.position.set(5 + ft * 2.2, land ? .5 : y, -9.0 + ft * 3.4); b.root.rotation.set(land ? -PI / 2 : -ft * 2.4, PI, ft * 1.4); act(b, L, [[0, { aLx: 2.8, aRx: 2.8, aLz: .8, aRz: .8, lLx: .8 }]]); cara(b, L.T, { expr: 'shock', mouth: 'o' }); if (land) dust(V(b.root.position.x, 0, b.root.position.z), t0 + .58, L.lt, 10, .8); }
  NB('FREITAG', L, .1, 'red', .17, .95); const e = easeInOut(L.k); cam([lerp(15, 13, e), lerp(5.5, 4.5, e), lerp(5, 4, e)], [6, lerp(5.5, 2.5, e), -8.4], 50); },
  [[.35, 'whoosh_down', .8], [.85, 'thud', .9]]);
