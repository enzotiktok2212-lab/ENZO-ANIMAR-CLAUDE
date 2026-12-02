// ---------- d: tres días después, la pradera, mamá y yo, la cuenta de hoy (149,5 – 193,3 s) ----------
// pradera: suelo en WIESEY, centro (0, BZ) bajo el final de la cadena; los dos en (6, BZ + 10)
const BZ = () => C.P[NCH].z;
function wieseS(L, o = {}) { amb('klar', o); WIESE.g.visible = true; SETS.NEB.visible = false; sh(V(0, WIESEY, BZ()), 60); }
function zweiAt(L) { const z = BZ() + 10; lieW(mama, 4.4, z, 0, L, { aRz: -.9, aRx: .1 }); lieW(ich, 7.6, z + .6, 0, L, { aLz: -.9, aLx: .1 }); ich.root.scale.setScalar(.74); ich.root.position.y = WIESEY + .45;
  show(AKK2, -4, WIESEY + 1.2, z + 3, .6, .45); show(UHR2, 12, WIESEY + .3, z - 1, 0, .5); UHR2.rotation.x = -PI / 2;
  for (let i = 0; i < 12; i++) { const f = FOTOS[i]; f.visible = true; const r = RNG(i + 5); f.position.set(-12 + r() * 30, WIESEY + .12 + i * .005, z - 10 + r() * 24); f.rotation.set(-PI / 2, 0, r() * 6); f.scale.setScalar(1); }
  return V(6, WIESEY, z); }
// 126 «Drei Tage später»: amanecer; la cadena entre nubes; cartel
shot(149.50, 'B', null, L => { amanecer(); tramo(L, 1180, 1198); ichAt(1199, L, { expr: 'sad' }); NOWAT[1199] = null; ich.root.visible = false; lejos(nY(1180), lerp(150, 130, L.k), .3, .1, 44); NB('3 TAGE SPÄTER', L, .2, 'tag', .24); },
  [[0, 'birds', .5], [.3, 'chime', .5]]);
// 127 «verschwand der Nebel»: el mar de niebla se deshace (transparente), debajo aparece verde
shot(150.40, 'P', null, L => { amanecer(); tramo(L, 1186, 1198, { expr: 'gasp', pose: { headX: .5 } }); WIESE.g.visible = true; const a = 1 - easeInOut(L.k);
  for (const sp of NEBEL.sprites) sp.material.opacity = .9 * a; NEBEL.plano.material.opacity = a; lejos(nY(1190), lerp(80, 90, L.k), .2, .35, 46); },
  [[0, 'wind', .6], [.5, 'magic_rise', .4]]);
// 128 «Zum ersten Mal seit hundert Jahren»: caras de asombro mirando hacia abajo
shot(151.61, 'W', null, L => { amanecer(); for (const sp of NEBEL.sprites) sp.material.opacity = 0; NEBEL.plano.material.opacity = 0; WIESE.g.visible = true; tramo(L, 1186, 1198, { expr: 'gasp', pose: { headX: .55 } });
  onN(1192, lerp(16, 13, L.k), .3, .03, 42); NB('100 JAHRE', L, .4, 'gold', .25, 1); },
  [[.1, 'crowd_gasp', .6], [.4, 'pling', .4]]);
// 129 «Und alle sahen nach unten»: a lo largo de la cadena, todos con la cabeza hacia abajo
shot(153.78, 'S', null, L => { amanecer(); SETS.NEB.visible = false; WIESE.g.visible = true; tramo(L, 1170, 1198, { expr: 'gasp', pose: { headX: .6 } }); const p = C.P[1170];
  cm([p.x + 12, p.y + 8, p.z + 26, p.x, p.y - 40, p.z + 40, 48], [p.x + 10, p.y + 4, p.z + 22, p.x, p.y - 50, p.z + 46, 46], L.k); },
  [[.1, 'crowd_murmur', .5]]);
// 130 «Da war ein Boden.»: desde el final de la cadena: la pradera verde debajo; zoom lento
shot(154.97, 'Z', 'slow', L => { wieseS(L); tramo(L, 1186, 1198, { expr: 'gasp', pose: { headX: .6 } }); const p = C.P[1198]; cm([p.x + 4, p.y + 6, p.z + 8, p.x, WIESEY, p.z + 14, 50], [p.x + 3, p.y + 3, p.z + 6, p.x, WIESEY, p.z + 14, 44], L.k); },
  []);
// 131 «Grünes Gras»: primer plano de hierba y flores, con el viento
shot(156.34, 'F', null, L => { wieseS(L); const z = BZ() + 30; cm([2, WIESEY + 2.4, z + 10, 0, WIESEY + .6, z, 40], [1.4, WIESEY + 2, z + 8.5, 0, WIESEY + .6, z, 38], L.k); },
  [[0, 'wind_soft', .5], [.2, 'birds', .4]]);
// 132 «eine Wiese, so weit man sehen konnte»: plano general: la pradera hasta el horizonte, la cadena encima
shot(157.48, 'W', null, L => { wieseS(L); tramo(L, 1186, 1198, { expr: 'gasp', pose: { headX: .5 } }); const z = BZ(); cm([60, WIESEY + 30, z + 140, 0, WIESEY + 40, z, 48], [40, WIESEY + 24, z + 120, 0, WIESEY + 44, z, 46], L.k); },
  [[.1, 'birds', .5], [.5, 'wind_soft', .4]]);
// 133 «Es gab ihn schon immer.»: el final de la cadena colgando a pocos metros del suelo
shot(159.55, 'G', null, L => { wieseS(L); tramo(L, 1180, 1198, { expr: 'sad', pose: { headX: .5 } }); const p = C.P[1198]; orbit(V(p.x, (p.y + WIESEY) / 2, p.z), lerp(70, 60, L.k), .5, .05, 46); },
  [[.2, 'sad_tone', .5]]);
// 134 «Überall lag, was sie losgelassen hatten»: cosas desperdigadas en la hierba
shot(160.87, 'R', null, L => { wieseS(L); const c = zweiAt(L); mama.root.visible = ich.root.visible = false; cm([c.x - 14, WIESEY + 9, c.z + 22, c.x - 2, WIESEY, c.z, 44], [c.x - 10, WIESEY + 7, c.z + 18, c.x - 2, WIESEY, c.z, 42], L.k); },
  [[.1, 'paper', .4], [.5, 'wind_soft', .4]]);
// 135 «Eine Rolex.»
shot(162.97, 'C', null, L => { wieseS(L); const c = zweiAt(L); const u = UHR2.position; cam([u.x + 1.6, u.y + 2.8, u.z + 3.2, u.x, u.y, u.z, 36]); },
  [[0, 'sparkle', .6]]);
// 136 «Tausend Fotos.»: fotos en la hierba (la de Anna)
shot(163.51, 'F', null, L => { wieseS(L); const c = zweiAt(L); const f = FOTOS[0].position; cm([f.x + 1, f.y + 5, f.z + 4, f.x, f.y, f.z, 40], [f.x + .8, f.y + 4, f.z + 3.4, f.x, f.y, f.z, 38], L.k); NB('1.000', L, .3, 'num', .25, .9); },
  [[0, 'paper', .5], [.3, 'pling', .3]]);
// 137 «Ein Akkordeon.»
shot(165.10, 'I', null, L => { wieseS(L); const c = zweiAt(L); const a = AKK2.position; cam([a.x + 2.4, a.y + 1.6, a.z + 4.6, a.x, a.y, a.z, 38]); },
  [[.1, 'creak', .4]]);
// 138 «Und in der Mitte»: zoom lento hacia el centro de la pradera: flores
shot(165.99, 'W', 'slow', L => { wieseS(L); const c = zweiAt(L); cm([c.x, WIESEY + 22, c.z + 26, c.x, WIESEY, c.z, 46], [c.x, WIESEY + 14, c.z + 14, c.x, WIESEY, c.z, 42], L.k); },
  []);
// 139 «zwei kleine Gestalten»: desde arriba: los dos tumbados en la hierba, entre flores
shot(167.11, 'S', null, L => { wieseS(L); const c = zweiAt(L); cm([c.x + .5, WIESEY + 14, c.z + 3, c.x, WIESEY, c.z, 42], [c.x + .4, WIESEY + 12, c.z + 2.6, c.x, WIESEY, c.z, 40], L.k); },
  [[.1, 'wind_soft', .5]]);
// 140 «die sich an der Hand hielten»: primer plano de las dos manos juntas en la hierba
shot(168.23, 'C', null, L => { wieseS(L); const c = zweiAt(L); const h = hp(mama).lerp(hp(ich), .5); h.y = WIESEY + .4; h.z += 3.2; cm([h.x + 2.2, h.y + 2.2, h.z + 3.4, h.x, h.y, h.z, 36], [h.x + 1.8, h.y + 1.8, h.z + 2.8, h.x, h.y, h.z, 34], L.k); },
  [[.2, 'heartbeat', .4]]);
// 141 «Mama und ich.»: las dos caras, tranquilas, con los ojos cerrados; flores
shot(169.41, 'F', null, L => { wieseS(L); const c = zweiAt(L); const h = hp(mama).lerp(hp(ich), .5); cm([h.x, h.y + 7, h.z + 2.2, h.x, h.y, h.z, 40], [h.x, h.y + 6, h.z + 1.8, h.x, h.y, h.z, 38], L.k); },
  [[.1, 'music_box', .5]]);
// 142 «Einer nach dem anderen kletterten sie hinunter»: la escalera de cuerda; la gente baja
shot(170.59, 'W', null, L => { wieseS(L); tramo(L, 1180, 1198, { expr: 'sad' }); LEITER.visible = true; const p = C.P[1198];
  for (let i = 0; i < 4; i++) { const c = EX[29 - i]; const y = p.y - 6 - ((L.lt * 3 + i * 9) % (p.y - WIESEY - 4)); put(c, 4, y, p.z + 1.8, PI); c.root.scale.setScalar(.9); actuar(c, 0, [[0, climbP(L.T, i)]], { T: L.T, weight: false }); cara(c, L.T, { expr: 'sad' }); }
  orbit(V(4, (p.y + WIESEY) / 2, p.z), lerp(70, 62, L.k), .6, .05, 46); },
  [[.1, 'rope_creak', .5], [.5, 'pasos_madera', .4], [1.2, 'rope_creak', .4]]);
// 143 «1.198 Menschen»: la gente en la pradera, alrededor del centro
shot(172.49, 'Z', null, L => { wieseS(L); const c = zweiAt(L); crowdAt(L, c.x, c.z, 24, 9, 20, 4, { mode: 'look', expr: 'sad', mouth: 'frown', face: c, y: WIESEY, list: EX });
  cm([c.x - 20, WIESEY + 16, c.z + 34, c.x, WIESEY + 2, c.z, 46], [c.x - 16, WIESEY + 13, c.z + 30, c.x, WIESEY + 2, c.z, 44], L.k); NB('1.198', L, .2, 'num', .25, 1.1); },
  [[.1, 'crowd_murmur', .5], [.2, 'pling', .4]]);
// 144 «Der alte Mann kam als Letzter»: el viejo baja el último por la escalera
shot(175.44, 'R', null, L => { wieseS(L); LEITER.visible = true; const p = C.P[1198]; const y = WIESEY + lerp(14, 2, easeOut(L.k)); put(alte, 4, y, p.z + 1.8, PI); actuar(alte, 0, [[0, climbP(L.T, 3)]], { T: L.T, weight: false }); cara(alte, L.T, { expr: 'sad' });
  orbit(V(4, y + 2, p.z + 1.8), lerp(20, 17, L.k), PI + .5, .05, 42); },
  [[.1, 'rope_creak', .5], [.7, 'pasos', .4]]);
// 145 «Er kniete sich neben uns und weinte»: el viejo arrodillado junto a los dos, llorando
shot(177.10, 'G', null, L => { wieseS(L); const c = zweiAt(L); put(alte, c.x, WIESEY - .9, c.z - 4.2, 0); alte.blob.visible = true; actuar(alte, 0, [[0, { lLx: 1.4, lRx: .2, lLk: 1.5, lRk: 2.2, crouch: .6, lean: .35, headX: .45, aLx: .6, aRx: .6, aRe: .8, aLe: .8 }]], { T: L.T });
  cara(alte, L.T, { expr: 'cry' }); tears(alte, L.T); orbit(hp(alte).add(V(0, -.5, 2)), lerp(12, 10, L.k), .35, .2, 40); },
  [[.1, 'sob', .6]]);
// 146 «Heute gibt es keine Kette mehr»: la isla con las raíces vacías, cielo azul
shot(179.33, 'B', null, L => { amb('klar'); SETS.FAR.visible = false; orbit(V(0, 18, -4), lerp(120, 100, L.k), .4, .1, 46); },
  [[0, 'wind_soft', .5], [.3, 'birds', .4]]);
// 147 «Aber jeden Morgen zählen sie sich noch»: en la pradera, al amanecer, un gran círculo de gente de la mano
shot(180.93, 'P', null, L => { wieseS(L); setSky('rosa', 2.6); const c = V(0, WIESEY, BZ() + 40); kreis(L, c.x, c.z, 16, 28, { expr: 'smile' }); cm([0, WIESEY + 30, c.z + 30, 0, WIESEY, c.z, 46], [0, WIESEY + 26, c.z + 24, 0, WIESEY, c.z, 44], L.k); },
  [[.1, 'birds', .5], [.4, 'chime', .4]]);
// 148 «Eins.»
shot(183.04, 'C', 'punch', L => { wieseS(L); setSky('rosa', 2.6); const c = V(0, WIESEY, BZ() + 40); kreis(L, c.x, c.z, 16, 28, { expr: 'smile' }); const p = EX[0]; cara(p, L.T, { expr: 'shout', mouth: yell(L) }); onFace(p, 3.6, 0, .2, 38); NB('1', L, .05, 'gold', .26, 1.2); },
  [[.05, 'pling', .6]]);
// 149 «Zwei.»
shot(183.73, 'C', 'punch', L => { wieseS(L); setSky('rosa', 2.6); const c = V(0, WIESEY, BZ() + 40); kreis(L, c.x, c.z, 16, 28, { expr: 'smile' }); const p = EX[1]; cara(p, L.T, { expr: 'shout', mouth: yell(L) }); onFace(p, 3.6, 0, -.2, 38); NB('2', L, .05, 'gold', .26, 1.2); },
  [[.05, 'pling', .6]]);
// 150 «Drei.»
shot(184.32, 'C', 'punch', L => { wieseS(L); setSky('rosa', 2.6); const c = V(0, WIESEY, BZ() + 40); kreis(L, c.x, c.z, 16, 28, { expr: 'smile' }); const p = EX[2]; cara(p, L.T, { expr: 'shout', mouth: yell(L) }); onFace(p, 3.6, 0, .2, 38); NB('3', L, .05, 'gold', .26, 1.2); },
  [[.05, 'pling', .6]]);
// 151 «Und wenn sie bei 1.200 ankommen»: plano general del círculo; el número
shot(184.84, 'W', null, L => { wieseS(L); setSky('rosa', 2.6); const c = V(0, WIESEY, BZ() + 40); kreis(L, c.x, c.z, 16, 28, { expr: 'smile', rot: L.T * .02 }); cm([0, WIESEY + 44, c.z + 12, 0, WIESEY, c.z, 50], [0, WIESEY + 50, c.z + 6, 0, WIESEY, c.z, 50], L.k); NB('1.200', L, .4, 'gold', .25, 1.2); },
  [[.4, 'pling', .5]]);
// 152 «ruft niemand»: silencio: caras serenas, nadie grita (zoom lento)
shot(187.20, 'I', 'slow', L => { wieseS(L); setSky('rosa', 2.6); const c = V(0, WIESEY, BZ() + 40); kreis(L, c.x, c.z, 16, 28, { expr: 'relief' }); onFace(EX[4], lerp(6, 4, L.k), 0, 0, 38); },
  []);
// 153 «Stattdessen drückt jeder dreimal die Hand»: primer plano de dos manos que se aprietan
shot(188.06, 'C', null, L => { amb('rosa'); const b = manos(L, [188.6, 189.0, 189.4]); cm([b.x + 3, b.y + .8, b.z + 6.6, b.x, b.y + .3, b.z, 34], [b.x + 2.4, b.y + .5, b.z + 5.8, b.x, b.y + .3, b.z, 32], L.k); NB('3×', L, .5, 'gold', .27, 1.1); },
  [[.55, 'grab', .5], [.95, 'grab', .4], [1.35, 'grab', .4]]);
// 154 «von dem neben sich»: el círculo visto desde arriba, la cámara sube
shot(189.82, 'S', null, L => { wieseS(L); setSky('rosa', 2.6); const c = V(0, WIESEY, BZ() + 40); kreis(L, c.x, c.z, 16, 28, { expr: 'relief', sq: true }); cm([0, WIESEY + 30, c.z + 10, 0, WIESEY, c.z, 50], [0, WIESEY + 46, c.z + 6, 0, WIESEY, c.z, 52], L.k); },
  [[.1, 'birds', .4]]);
// 155 «Ich. Bin. Da.»: en el centro de la pradera, donde estaban los dos, han crecido flores; la cámara sube al cielo
shot(191.30, 'F', null, L => { wieseS(L); setSky('rosa', 2.4); const c = zweiAt(L); mama.root.visible = ich.root.visible = false; kreis(L, c.x, c.z, 14, 24, { expr: 'relief', sq: true });
  cm([c.x, WIESEY + 8, c.z + 16, c.x, WIESEY + 2, c.z, 44], [c.x, WIESEY + 26, c.z + 20, c.x, WIESEY + 22, c.z - 40, 48], easeInOut(L.k)); },
  [[0, 'heartbeat', .5], [.3, 'heartbeat', .5], [.68, 'heartbeat', .5], [.9, 'chime', .5]]);
