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
// 9 «Sein letztes Wort war»: Bernd-Hase sentado sobre su lápida, de brazos cruzados; zoom lento
shot(9.29, 'F', 'slow', L => { day('residential_garden'); use('FH'); const g = FH.GR[5]; const c = hase(bernd, L, g.x, 0, g.z - 1.6, 0, { ears: 'grumpy' }); act(c, L, [[0, sitPose({ aLx: 1.3, aRx: 1.3, aLz: -.55, aRz: -.55, aLe: 1.6, aRe: 1.6 })]]); c.root.position.y = g.top - 1.5;
  cara(c, L.T, { expr: 'angry', mouth: 'frown' }); NB('SEIN LETZTES WORT', L, .1, 'big', .17, .8); const e = easeInOut(L.k); cam([g.x + lerp(3, 1, e), lerp(5.8, 5.2, e), g.z + lerp(9, 6.5, e)], [g.x, g.top + .4, g.z - 1.6], 44); },
  [[0, 'birds', .4]]);
// 10 PATRICK! (cementerio): se pone de pie en la lápida y grita
shot(10.40, 'C', 'punch', L => { day('residential_garden'); use('FH'); const g = FH.GR[5]; const c = hase(bernd, L, g.x, g.top - .1, g.z - 1.6, 0); grita(c, L); crowdBox(L, g.x - 12, g.x + 12, g.z - 10, g.z - 8, 0, 1);
  [[1, -6], [2, 6]].forEach(([i, dx]) => { const h = hase(H_(i), L, g.x + dx, 0, g.z - .5, -Math.sign(dx) * .6, { ears: 'back' }); act(h, L, [[0, 'cower']]); cara(h, L.T, { expr: 'scared', mouth: 'grimace' }); });
  caraHase(c, 5.2, .3, 0, 44, L.k, 4.4); }, [[0, 'whoosh_up', .5]]);
// 11 «Derselbe Schnurrbart»: primerísimo plano del bigote, que se mueve de lado a lado
shot(11.20, 'I', null, L => { day('residential_garden'); use('FH'); const g = FH.GR[5]; const c = hase(bernd, L, g.x, 0, g.z + 2, 0, { ears: 'idle' }); act(c, L, [[0, { headZ: Math.sin(L.T * 5) * .12, headY: Math.sin(L.T * 2.5) * .15 }]]); cara(c, L.T, { expr: 'angry', mouth: Math.sin(L.T * 10) > 0 ? 'frown' : 'flat' });
  const hh = hp(c); cam([hh.x + lerp(.6, -.4, L.k), hh.y + .55, hh.z + lerp(3.4, 2.8, L.k)], [hh.x, hh.y + .35, hh.z], 40); NB('DERSELBE SCHNURRBART', L, .05, 'big', .18, .75); }, [[.1, 'boing', .4]]);
// 12 comparación: foto enmarcada de Bernd en vida junto al conejo (los dos con el mismo bigote)
shot(12.05, 'W', null, L => { inside(1, 34); use('EZ'); const c = hase(bernd, L, EZX - 2.2, 0, -6, .25, { ears: 'grumpy' }); act(c, L, [[0, { aLx: 1.4, aLe: 1.8, aLz: -.3, aRx: .2 }]]); cara(c, L.T, { expr: 'angry', mouth: 'frown' });
  const m = put(berndM, EZX + 2.6, 0, -6.6, -.25); act(m, L, [[0, { aLx: 1.3, aLe: 1.8, aLz: -.3, aRx: .2 }]]); cara(m, L.T, { expr: 'angry', mouth: 'frown' }); m.root.scale.setScalar(.85);
  if (at(L, .1)) badge3('tag', 'FRÜHER', hp(m).add(V(0, 2.8, 0)), (L.lt - .1) * 3, .8); if (at(L, .25)) badge3('tag', 'JETZT', hp(c).add(V(0, 2.6, 0)), (L.lt - .25) * 3, .8);
  const e = easeInOut(L.k); cam([EZX + lerp(-1, .6, e), 4.6, lerp(4, 3, e)], [EZX + .2, 3.6, -6.2], 46); }, [[.1, 'pop', .6], [.25, 'pop', .6]]);
// 13 «Derselbe grimmige Blick»: cara gruñona en primer plano, una oreja doblada, ceño que baja
shot(12.80, 'R', null, L => { day('residential_garden'); use('FH'); const g = FH.GR[5]; const c = hase(bernd, L, g.x, 0, g.z + 2, -.15, { ears: 'grumpy' }); act(c, L, [[0, { headX: .08, aLx: 1.3, aRx: 1.3, aLz: -.55, aRz: -.55, aLe: 1.6, aRe: 1.6 }], [.5, { headX: .18, headY: -.15, aLx: 1.3, aRx: 1.3, aLz: -.55, aRz: -.55, aLe: 1.6, aRe: 1.6 }]]);
  cara(c, L.T, { eyes: at(L, .5) ? 'squint' : 'angry', mouth: 'frown', noBlink: true }); NB('DERSELBE BLICK', L, .15, 'red', .19, .85); caraHase(c, 3.6, .1, -.4, 40, L.k, 3.0); }, [[.5, 'grumble', .6]]);
// 14 «Omas letztes Wort war»: Bingosaal: Oma-Hase blanca con gafas bajo el letrero BINGO de bombillas
shot(14.30, 'Z', null, L => { inside(1, 30); use('BI'); BI.BUL.forEach((b, i) => b.material.emissiveIntensity = 1.2 + (Math.sin(L.T * 8 + i) > 0 ? 1.4 : 0)); const c = hase(oma, L, BX, 0, -6, 0, { ears: 'idle' });
  act(c, L, [[0, { aRx: .6, aRe: 1.2, headY: Math.sin(L.T) * .2 }]]); cara(c, L.T, { expr: 'warm', mouth: 'smile' }); NB('OMAS LETZTES WORT', L, .1, 'big', .17, .8);
  const e = easeOut(L.k); cam([BX + lerp(2, .5, e), lerp(7.5, 5.5, e), lerp(9, 4, e)], [BX, lerp(7, 3.6, e), -8], 48); }, [[0, 'crowd_murmur', .4]]);
// 15 «Bingo»: Oma levanta su rotulador de bingo y el cartón; bocadillo BINGO!
shot(15.30, 'P', 'punch', L => { inside(1, 30); use('BI'); BI.BUL.forEach((b, i) => b.material.emissiveIntensity = 1 + (Math.sin(L.T * 14 + i) > 0 ? 2 : 0)); const c = hase(oma, L, BX, 0, -6, 0, { ears: 'flap' });
  attach(DAUBER, c.aR.hand, [0, -.6, .3], [PI, 0, 0], .9); act(c, L, [[0, { aRx: .5, aLx: .5 }], [.2, { aRx: 2.8, aRz: -.2, aLx: 1.6, aLe: .6, headX: -.15 }, { anti: 1 }]]); cara(c, L.T, { eyes: 'happy', mouth: 'open_smile' });
  if (at(L, .25)) bubble(c, 'BINGO!', (L.lt - .25) * 3, 1.6); caraHase(c, 4.8, .3, .5, 42, L.k, 4.2); }, [[.25, 'ding', .8], [.3, 'bubble', .5]]);
// 16 «Jetzt ist sie ein Hase»: Oma salta entre las mesas, los abuelos sonríen y le hacen sitio
shot(16.30, 'S', null, L => { inside(1, 30); use('BI'); const c = hase(oma, L, BX - 4 + L.lt * 3.4, 0, 1.8, PI / 2, { ears: 'flap' }); hop(c, L, 0, .8, 2.6); cara(c, L.T, { expr: 'joy', mouth: 'open_smile' });
  [[0, -11, -.2], [1, -7, -.2], [2, 7, -.2], [3, 11, -.2]].forEach(([i, x]) => { const o = sit(OLD[i], BX + x, 2.4, -.6, 0, L, { aLx: .9, aRx: .9, aLe: 1.2, aRe: 1.2 }); cara(o, L.T, { expr: 'happy', mouth: 'open_smile' }); });
  const e = easeInOut(L.k); cam([BX + lerp(-3, 1, e), 4.6, 10], [BX - 2 + L.lt * 3.4, 2.6, 1.8], 46); }, [[.1, 'boing', .4], [.5, 'boing', .4]]);
// 17 «im Bingosaal»: plano general de la sala llena, bombo girando, bombillas
shot(17.30, 'G', null, L => { inside(1, 30); use('BI'); BI.cage.rotation.y = L.T * 3; BI.cage.rotation.x = L.T * 1.3; BI.BALLS.forEach((b, i) => b.position.set(Math.sin(L.T * 4 + i * 2) * 1, 3.6 + Math.cos(L.T * 5 + i) * 1, Math.cos(L.T * 3 + i * 1.7) * 1)); BI.BUL.forEach((b, i) => b.material.emissiveIntensity = 1 + (Math.sin(L.T * 10 + i * .7) > 0 ? 1.8 : 0));
  OLD.forEach((o, i) => { if (i > 6) return; sit(o, BX + [-14, -10, -6, 6, 10, 14, -12][i], 2.4, [-.6, -.6, -.6, -.6, -.6, -.6, 7.4][i], [0, 0, 0, 0, 0, 0, PI][i], L, { aLx: .9, aRx: 1 + Math.sin(L.T * 3 + i) * .2, aLe: 1.2, aRe: 1.2 }); cara(o, L.T, { expr: 'happy' }); });
  const c = hase(oma, L, BX - 1, 0, -2.8, 0); act(c, L, [[0, { aRx: 1.3, aRe: 1 }]]); cara(c, L.T, { expr: 'happy' }); NB('BINGOSAAL', L, .15, 'gold', .16, .9);
  const e = easeInOut(L.k); cam([BX + lerp(-6, 6, e), 9, 15], [BX, 4, -6], 52); }, [[0, 'crowd_murmur', .5], [.2, 'bingo_balls', .6]]);
// 18 «und gewinnt trotzdem»: Oma de pie sobre la mesa con el cartón lleno; las bombillas se vuelven locas
shot(18.15, 'F', null, L => { inside(1, 30); use('BI'); BI.BUL.forEach((b, i) => b.material.emissiveIntensity = (Math.sin(L.T * 20 + i) > 0 ? 3 : .4)); const c = hase(oma, L, BX + 11, 3.4, 6, 0, { ears: 'up' }); hop(c, L, 3.4, .35, 3);
  attach(KARTE, c.aL.hand, [0, -.7, .5], [0, 0, 0], .9); act(c, L, [[0, { aLx: 2.6, aLe: .2, aRx: 2.6, aRz: -.4 }]]); cara(c, L.T, { eyes: 'happy', mouth: 'laugh' });
  [[0, 7.5], [1, 14.5]].forEach(([i, x]) => { const o = sit(OLD[i + 2], BX + x, 2.4, 7.6, PI, L, { aLx: 1.3, aRx: 1.3, aLz: -.2, aRz: -.2, aLe: 1.3, aRe: 1.3 }); o.root.rotation.y = 0; o.root.position.z = 4.2; cara(o, L.T, { expr: 'shock', mouth: 'o' }); });
  funk(L, V(BX + 11, 7, 6), .15); NB('GEWINNT!', L, .2, 'green', .17, 1); const e = easeOut(L.k); cam([BX + 11 + lerp(-2, 0, e), lerp(5, 6.5, e), 6 + lerp(11, 9, e)], [BX + 11, 5.4, 6], 46); }, [[.15, 'win', .8], [.2, 'cheer', .5]]);
// 19 «jeden Sonntag»: lluvia de confeti, todos aplauden; calendario con los domingos marcados
shot(19.05, 'I', null, L => { inside(1, 30); use('BI'); BI.BUL.forEach((b, i) => b.material.emissiveIntensity = (Math.sin(L.T * 16 + i) > 0 ? 2.6 : .6)); const c = hase(oma, L, BX, 3.4, -2, 0, { ears: 'flap' }); act(c, L, [[0, { aLx: 2.8, aRx: 2.8, aLz: .5, aRz: .5 }]]); hop(c, L, 3.4, .5, 3.2); cara(c, L.T, { eyes: 'happy', mouth: 'laugh' });
  [-8, -4, 4, 8].forEach((x, i) => { const o = put(OLD[i], BX + x, 0, 1.5, -Math.sign(x) * .4); const j = Math.sin(L.T * 14 + i); act(o, L, [[0, { aLx: 1.3, aRx: 1.3, aLz: -.2 - j * .25, aRz: -.2 - j * .25, aLe: 1.3, aRe: 1.3 }]]); cara(o, L.T, { expr: 'joy' }); });
  funk(L, V(BX - 3, 8, -2), 0); funk(L, V(BX + 3, 8, -2), .15); NB('JEDEN SONNTAG', L, .1, 'gold', .17, .9); const e = easeInOut(L.k); cam([BX, lerp(6, 6.6, e), lerp(13, 11, e)], [BX, 4.6, -2], 48); }, [[0, 'clap', .6], [.1, 'confetti', .6]]);
