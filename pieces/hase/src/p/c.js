// ---------- c: la paloma Heinz, el viernes, la escalera Hailo (46,55 – 66,90 s) ----------
// la paloma: anda (cabeceo), mira, hincha el pecho
function heinz(L, x, y, z, ry = 0, o = {}) { const t = show(HEINZ, x, y, z, ry, o.s ?? .9); const u = t.userData; const bob = Math.sin(L.T * (o.walk ? 9 : 2.2)); u.H.position.z = .8 + bob * (o.walk ? .25 : .06); u.H.rotation.x = (o.look ?? 0) + bob * .05;
  u.LG.forEach((l, i) => l.rotation.x = o.walk ? Math.sin(L.T * 9 + i * PI) * .5 : 0); if (o.walk) t.position.y = y + Math.abs(bob) * .08; if (o.puff) u.b.scale.set(.9 + o.puff * .2, .85 + o.puff * .15, 1.3); else u.b.scale.set(.9, .85, 1.3); return t; }
// 43 «Die Taube Heinz wollte helfen»: la paloma Heinz sobre la valla, hincha el pecho, decidida
shot(46.55, 'P', null, L => { strasse_(); const t = heinz(L, 2.6, 1.55, -7.4, -.4, { puff: kk(L, .2, .6), s: .8 }); NB('TAUBE HEINZ', L, .15, 'cyan', .17, .9); if (at(L, .6)) badge3('heart', '', wpos(t).add(V(0, 3.5, 0)), (L.lt - .6) * 3, .45);
  const p = wpos(t); const e = easeInOut(L.k); cam([p.x + lerp(-1.5, .6, e), p.y + 2.6, p.z + lerp(7, 5.4, e)], [p.x, p.y + 1.8, p.z], 42); }, [[0, 'pigeon', .7], [.6, 'pop', .4]]);
// 44 «Er hat an jeder Tür»: Heinz anda por la acera hasta una puerta roja
shot(48.10, 'W', null, L => { strasse_(); const x = 14 + L.lt * 2.2; const t = heinz(L, x, .2, -6.6, PI / 2, { walk: 1, s: .8 }); crowdBox(L, 2, 30, 3, 5, 2, 8, { mode: 'walk' });
  const e = easeInOut(L.k); cam([x + 2, 2.6, -1.6], [x + .5, 1.6, -6.8], 46); }, [[0, 'pigeon_steps', .6]]);
// 45 «der Stadt geklopft»: montaje: Heinz delante de tres puertas distintas (cortes rápidos dentro del plano)
shot(49.10, 'F', null, L => { strasse_(); const k = Math.min(2, Math.floor(L.lt / .35)); const xs = [18, 36, -36]; const x = xs[k]; const t = heinz(L, x, .5, -8.6, PI * .75, { s: .8, look: -.4 }); t.userData.H.rotation.x = -.5 + Math.abs(Math.sin(L.T * 20)) * .4;
  if (k === 2) { openDoor(ST.HS.unser.userData.door, 0); } cam([x + 3, 2.4, -5.4 + L.lt * .6], [x - .2, 1.9, -8.8], 44); NB('ALLE TÜREN', L, .05, 'gold', .17, .85); }, [[0, 'knock_peck', .7], [.35, 'knock_peck', .7], [.7, 'knock_peck', .7]]);
// 46 «Heinz kann nicht klopfen»: primer plano: aletea contra la puerta… sin manos, no suena nada
shot(50.15, 'R', null, L => { strasse_(); const t = heinz(L, .2, .5, -8.8, PI * 1.25, { s: .9 }); t.userData.LG.forEach(l => l.rotation.x = 0); t.rotation.z = Math.sin(L.T * 18) * .08; HEINZ.children.forEach(o => { if (o.isMesh && o.geometry.parameters && o.geometry.parameters.depth === 1.8) o.rotation.x = .2 + Math.sin(L.T * 30) * .6; });
  NB('KEINE HÄNDE', L, .2, 'red', .18, .9); const p = wpos(t); cam([p.x - 4.2 + L.k * .6, p.y + 2, p.z + 2], [p.x, p.y + 1.3, p.z - .2], 44); }, [[0, 'wings_flap', .7]]);
// 47 «Er steht einfach nur da»: Heinz quieto ante la puerta; el sol pasa (sombra larga)
shot(51.45, 'S', null, L => { gold(); use('ST'); const t = heinz(L, .2, .5, -8.8, PI * 1.25, { s: .9, look: -.3 }); const e = easeInOut(L.k); cam([lerp(-5.4, -4.2, e), 3, lerp(-4.8, -5.6, e)], [0, 1.7, -8.9], 46); }, [[0, 'clock_tick', .6]]);
// 48 «und wartet»: reloj en pantalla gira rápido: WARTET…
shot(52.40, 'I', null, L => { gold(); use('ST'); const t = heinz(L, .2, .5, -8.8, PI * 1.25, { s: .9 }); t.userData.H.rotation.y = Math.sin(L.T * 3) * .5; NB('WARTET…', L, .1, 'big', .17, .9);
  const p = wpos(t); cam([p.x - 3.8, p.y + 1.6, p.z + lerp(3.2, 2.4, L.k)], [p.x, p.y + 1.3, p.z], 44); }, [[0, 'clock_tick', .6], [.4, 'cricket', .5]]);
// 49 «Niemand hat aufgemacht»: ya es de noche; la puerta sigue cerrada, Heinz dormido delante; GEÖFFNET: 0
shot(53.30, 'B', null, L => { strasse_(true); const t = heinz(L, .2, .5, -8.8, PI * 1.25, { s: .9, look: .5 }); NB('GEÖFFNET: 0', L, .2, 'red', .17, .9); const e = easeInOut(L.k); cam([lerp(-5, -3.8, e), 3.4, lerp(-4.2, -5.2, e)], [0, 1.8, -8.9], 46); }, [[0, 'cricket', .6], [.2, 'buzzer_wrong', .5]]);
// 50 «Dann habe ich am letzten Freitag gedacht»: yo, en mi cuarto de día, pensando (mano en la barbilla); bocadillo con la escalera
shot(54.65, 'Z', null, L => { inside(1, 30); use('SZ'); const k = put(ich, SX + 7.4, 0, 3, -.3); act(k, L, [[0, { aRx: 1.9, aRe: 2.2, aRz: -.3, headX: -.1, headY: Math.sin(L.T * 2) * .2 }]]); cara(k, L.T, { expr: 'confused', mouth: lips(L, 54.65, 56.6, 'flat') });
  if (at(L, .3)) bubble(k, 'FREITAG…', (L.lt - .3) * 3, 1.6); const e = easeInOut(L.k); caraHase(k, 6, .4, .6, 42, L.k, 5); }, [[.3, 'bubble', .5]]);
// 51 «gedacht» (2): flash de recuerdo: la escalera apoyada en la casa, en sepia
shot(55.50, 'F', null, L => { strasse_(); BW = .8; show(LEITER, 5, 0, -9.4, 0).rotation.x = -.24; const e = easeInOut(L.k); cam([lerp(10, 8, e), 5, lerp(2, 0, e)], [5, 5, -10], 46); NB('LETZTER FREITAG', L, .05, 'big', .17, .8); }, [[0, 'flashback', .7]]);
// 52 «Bernd ist von der Leiter gefallen»: (sepia) se cae otra vez, en cámara lenta
shot(56.60, 'G', null, L => { strasse_(); BW = .8; const lad = show(LEITER, 5, 0, -9.4, 0); lad.rotation.x = -.24; const ft = clamp(L.lt * .55, 0, .62); const b = put(berndM, 5, 0, -9); const y = Math.max(.5, 6 - 9.8 * ft * ft * 1.7);
  b.root.position.set(5 + ft * 2.2, y, -9 + ft * 3.4); b.root.rotation.set(-ft * 2.4, PI, ft * 1.4); act(b, L, [[0, { aLx: 2.8, aRx: 2.8, aLz: .8, aRz: .8, lLx: .8 }]]); cara(b, L.T, { expr: 'shock', mouth: 'o' });
  cam([12.5, 4.8, 5], [6, lerp(5, 3, L.k), -8.4], 50); }, [[0, 'whoosh_down', .7]]);
// 53 «Die Leiter war top – nagelneu»: la escalera Hailo brilla, destellos
shot(57.95, 'I', null, L => { day(); use('ST'); const lad = show(LEITER, 5, 0, -9.4, 0); lad.rotation.x = -.24; lad.rotation.y = Math.sin(L.T) * .05; funk(L, wpos(lad).add(V(0, 6, 1)), .1); NB('NAGELNEU', L, .2, 'cyan', .17, 1);
  const e = easeInOut(L.k); cam([5 + lerp(4, 2, e), lerp(3, 7, e), -2], [5, lerp(3, 6, e), -10], 48); }, [[.1, 'sparkle', .8]]);
// 54 «nagelneu» (2): Papa la sacude con fuerza: ni se mueve; pulgar arriba
shot(59.00, 'W', null, L => { day(); use('ST'); const lad = show(LEITER, 5, 0, -9.4, 0); lad.rotation.x = -.24; const p = put(papa, 7.2, 0, -7.6, -.6); act(p, L, [[0, { aLx: 1.8, aRx: 1.6, aLe: .4, aRe: .4, lean: Math.sin(L.T * 18) * .08 }], [.6, { aRx: 1.6, aRe: 1.6, aRz: -.3, aLx: .3 }]]);
  cara(p, L.T, { expr: at(L, .6) ? 'happy' : 'determined', mouth: at(L, .6) ? 'grin' : 'grimace' }); if (at(L, .6)) badge3('tag', 'STABIL ✓', hp(p).add(V(-1, 2.4, 0)), (L.lt - .6) * 3, .8);
  const e = easeInOut(L.k); cam([6.4 + lerp(3, 1, e), 4.8, -1], [6, 4, -8.6], 48); }, [[.1, 'metal_rattle', .6], [.6, 'ding', .6]]);
// 55 «von Hailo, die halten ewig»: primer plano de la etiqueta HAILO; ∞
shot(60.10, 'Z', 'punch', L => { day(); use('ST'); const lad = show(LEITER, 5, 0, -9.4, 0); lad.rotation.x = -.24; const lp_ = wpos(lad).add(V(-1, 3.35, .9)); NB('HAILO = ∞', L, .3, 'gold', .2, 1);
  cam([lp_.x + lerp(1.2, .4, L.k), lp_.y + .6, lp_.z + lerp(4.2, 3.2, L.k)], [lp_.x, lp_.y, lp_.z], 40); }, [[.3, 'sparkle', .6]]);
// 56 «Das Wetter war auch gut»: cielo azul, sol, pájaros sobre los tejados
shot(61.85, 'P', null, L => { day(); use('ST'); const e = easeInOut(L.k); cam([0, lerp(4, 6, e), 2], [0, lerp(14, 22, e), -40], 54); NB('WETTER: GUT ☀', L, .2, 'green', .26, .9); }, [[0, 'birds', .7]]);
// 57 «Und alle sagten»: vecinos en la acera hablando y asintiendo
shot(63.10, 'S', null, L => { strasse_(); [[EX[0], -3, -6], [EX[2], 0, -5.5], [OLD[2], 3, -6], [EX[5], 6, -5.4]].forEach(([c, x, z], i) => { put(c, x, 0, z, -.1 * x); act(c, L, [[0, { headX: .2 + Math.sin(L.T * 7 + i) * .15, aRx: .8 + Math.sin(L.T * 3 + i) * .3, aRe: 1.2 }]]); cara(c, L.T, { expr: 'neutral', mouth: Math.sin(L.T * 8 + i) > 0 ? 'talk' : 'flat' }); });
  const e = easeInOut(L.k); cam([lerp(-4, 4, e), 4.6, 5], [1, 3.4, -5.8], 50); }, [[0, 'crowd_murmur', .6]]);
// 58 «er war allein zu Hause»: la casa de Bernd, ventana iluminada, cartel ALLEIN?
shot(64.10, 'Z', null, L => { strasse_(); const e = easeInOut(L.k); cam([lerp(-3, -1, e), 4, lerp(5, 2, e)], [0, 5, -12], 48); NB('ALLEIN ZU HAUSE?', L, .1, 'big', .17, .8); }, [[.1, 'hmm', .5]]);
// 59 «Und dann ist mir was aufgefallen»: yo, ojos como platos, zoom lento
shot(65.30, 'R', 'slow', L => { strasse_(); const k = put(ich, -2, 0, -6.4, .2); act(k, L, [[0, { aLx: .4, aRx: .4 }], [.5, { aLx: 1.4, aRx: 1.4, aLe: 1.6, aRe: 1.6, lean: -.1 }]]); cara(k, L.T, { expr: 'shock', mouth: at(L, .5) ? 'o' : 'flat' }); caraHase(k, 5, .3, .3, 42, L.k, 3.4); }, []);
