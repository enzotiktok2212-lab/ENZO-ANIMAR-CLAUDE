// ---------- c: las huellas rojas, la persecución, la transformación (58,4 – 95,8 s) ----------
// rastro doble rojo desde la puerta de casa: baja por el camino y sigue por la calle hacia -z
function rojoCasa(L, o = {}) { const p = doorP(); const a = [[p.x + 1, p.z - 2.6], [p.x + 8, p.z - 5], [MX - 1, p.z - 14], [MX - .5, p.z - 60], [MX, p.z - 140]], b = a.map(([x, z]) => [x + 1.6, z + 1.2]);
  SP.trail(a, { col: 'rot', t: L.T, seed: 61, hk: 1.3, reveal: o.reveal ?? 1 }); SP.trail(b, { col: 'rot', t: L.T + 1, seed: 62, hk: 1.3, reveal: o.reveal ?? 1, s: 1.1 }); return p; }
// 48 «Zwei Spuren aus leuchtend»: desde la calle, alto: dos rastros ROJOS salen de nuestra puerta y bajan a la calle
shot(58.38, 'W', null, L => { mondS(L, { dark: true }); const p = rojoCasa(L); MD.pv.rotation.y = -1.55; DARK = .06;
  pose(ich, p.x + .8, .5, p.z - 1.8, PI / 2, L, { ...HANDP, aRx: 1.1 }, 'shock', { mouth: 'o' }); handy(ich, 1);
  glowAt(0, p.x + 6, 1, p.z - 6, 'rot', 50, 24); glowAt(1, MX, 1, p.z - 30, 'rot', 30, 30);
  cm([MX + 12, 18, p.z - 30, p.x + 4, 1, p.z - 8, 48], [MX + 10, 15, p.z - 26, p.x + 4, 1.4, p.z - 8, 46], L.k); sh(V(p.x + 6, 0, p.z - 10), 30); },
  [[0, 'heartbeat', .5], [.2, 'red_hum', .5]]);
// 49 «roten Fußabdrücken»: a ras de suelo: las huellas rojas en el escalón, mis zapatillas en el umbral, la luz del móvil
shot(59.84, 'R', null, L => { mondS(L, { dark: true }); const p = rojoCasa(L); MD.pv.rotation.y = -1.55; DARK = .06;
  pose(ich, p.x + .8, .5, p.z - 1.8, PI / 2, L, { ...HANDP, aRx: .8, headX: .4 }, 'shock', { mouth: 'o' }); handy(ich, 1); glowAt(0, p.x + 3, .6, p.z - 3, 'rot', 22, 10);
  cm([p.x + 8, 1.4, p.z - 5.5, p.x + 2, 1, p.z - 2.6, 40], [p.x + 7, 1.2, p.z - 4.8, p.x + 2, 1, p.z - 2.6, 38], L.k); sh(V(p.x, 0, p.z), 14); },
  [[0, 'red_hum', .5], [.3, 'gulp', .5]]);
// 50 «führten von unserem Haus weg.»: la cámara sigue los dos rastros calle abajo hacia la oscuridad
shot(60.82, 'S', null, L => { mondS(L, { dark: true }); const p = rojoCasa(L); DARK = .1; const z = p.z - 14 - L.k * 40;
  glowAt(0, MX, 1, z - 10, 'rot', 50, 30);
  cm([MX + 1, 3.4, z + 8, MX, 1, z - 20, 46], [MX + 1, 3, z, MX, 1, z - 28, 44], L.k, x => x); sh(V(MX, 0, z - 12), 30); },
  [[0, 'whoosh_dark', .5], [.4, 'wind_soft', .4]]);
// 51 «Ich dachte an die Regel meiner Eltern.»: recuerdo: el dibujo de la regla y papá con el dedo (sepia)
shot(62.32, 'G', null, L => { const X = cena(L, { papaP: { aRx: 2.1, aRe: .4, aRz: -.15, lean: .1 } }); talk(papa, L.T, 62.3, 63.9, 'determined'); recuerdo(.85);
  show(ZETTEL, X + 1.2, 4.7 + 1.8, -1.6, -.2, 1);
  cm([X + 5, 8.2, 6.5, X + 2, 6.6, -4, 44], [X + 4.4, 7.9, 5, X + 2, 6.6, -4, 42], L.k); sh(V(X, 0, -4), 16); },
  [[0, 'flashback', .5], [.3, 'tap_table', .4]]);
// 52 «Aber ich musste die Wahrheit wissen.»: aprieto el puño, decidido, y salgo de casa pisando junto al rastro rojo
shot(63.98, 'C', 'punch', L => { mondS(L, { dark: true }); const p = rojoCasa(L); MD.pv.rotation.y = -1.55; DARK = .06;
  const st = clamp((L.lt - .5) / .8); pose(ich, p.x + .8 + st * 3, .5 - st * .5, p.z - 1.8, PI / 2, L, st > 0 ? { ...walkP(L.T, 0), ...HANDP } : { ...HANDP, aLx: 1.2, aLe: 1.8, aLz: .2 }, 'determined', { mouth: 'flat' }); handy(ich, 1);
  if (st > 0) SP.trail([[p.x + 1.2, p.z - 1.6], [p.x + .8 + st * 3, p.z - 1.6]], { col: 'blau', t: L.T, seed: 3, s: .88, side: .44 });
  { const h = hp(ich); cm([h.x + 8, h.y + .2, h.z - 2.4, h.x, h.y - .8, h.z, 42], [h.x + 7, h.y, h.z - 2, h.x, h.y - .8, h.z, 40], L.k); } sh(V(p.x, 0, p.z), 14); },
  [[0, 'determined_hit', .5], [.5, 'footsteps', .5]]);
// 53 «Also folgte ich den Spuren»: camino por la calle siguiendo el rastro rojo; mis huellas azules al lado
shot(65.75, 'W', null, L => { mondS(L, { dark: true }); const p = rojoCasa(L); DARK = .1; walker(ich, L, MX + 2.6, p.z - 50, PI, 'blau', { sp: 2.6, len: 14, i: 0, pose: HANDP, expr: 'worried' }); handy(ich, 1);
  const q = ich.root.position; glowAt(0, MX, 1, q.z - 4, 'rot', 40, 20);
  cm([q.x + 2, 3.8, q.z - 10, q.x, 3, q.z, 44], [q.x + 1.6, 3.6, q.z - 8.6, q.x, 3, q.z, 42], L.k); sh(q, 20); },
  [[0, 'footsteps', .5], [.4, 'wind_soft', .4]]);
// 54 «durch die leeren Gassen,»: la calle comercial vacía de noche; yo pequeño en el centro siguiendo las huellas rojas
shot(67.01, 'I', null, L => { strasse(L, 'night'); const X0 = 340; DARK = .14; clearNear(X0, 60, -20, 20);
  walk(ich, L, X0 + 6, -1.2, -PI / 2, 2.4, 0, { pose: HANDP, expr: 'worried' }); handy(ich, 1); trailBehind(ich, L, 'blau', { len: 10 });
  SP.trail([[X0 + 20, 1], [X0 - 30, .6]], { col: 'rot', t: L.T, seed: 63, hk: 1.2 }); SP.trail([[X0 + 20, 2.4], [X0 - 30, 2.2]], { col: 'rot', t: L.T + 1, seed: 64, hk: 1.2, s: 1.1 });
  glowAt(0, X0, 1, 1, 'rot', 40, 26);
  cm([X0 + 22, 10, 6, X0 + 2, 2, 0, 46], [X0 + 18, 8, 5, X0 + 1, 2, 0, 44], L.k); sh(V(X0, 0, 0), 30); },
  [[0, 'footsteps_echo', .5], [.3, 'dog_far', .3]]);
// 55 «an der alten Tankstelle vorbei,»: la gasolinera abandonada, el tubo parpadea; paso por delante
shot(68.29, 'S', null, L => { randS(L); const X = RDX; walk(ich, L, X + 2, 14, PI, 2.4, 0, { pose: HANDP, expr: 'worried' }); handy(ich, 1); trailBehind(ich, L, 'blau', { len: 10 });
  SP.trail([[X + 1, 40], [X - .4, -30]], { col: 'rot', t: L.T, seed: 65, hk: 1.2 }); SP.trail([[X + 2.4, 40], [X + 1.2, -30]], { col: 'rot', t: L.T + 1, seed: 66, hk: 1.2, s: 1.1 });
  const q = ich.root.position; glowAt(0, X, 1, q.z - 4, 'rot', 30, 20);
  cm([X + 14, 5, q.z - 6, X - 6, 4, q.z + 2, 46], [X + 12, 4.6, q.z - 7, X - 6, 4, q.z + 1, 44], L.k); sh(V(X - 8, 0, q.z - 4), 34); },
  [[0, 'neon_buzz', .6], [.4, 'footsteps', .4]]);
// 56 «über die Bahngleise,»: paso por encima de las vías; la señal roja parpadea
shot(69.79, 'R', null, L => { randS(L); const X = RDX; const z = -56 - L.lt * 2.6; put(ich, X + 1.6, Math.abs(Math.sin(L.T * 9)) * .3 + .3, z, PI); actuar(ich, 0, [[0, { ...walkP(L.T, 0), ...HANDP, lLk: .9, lRk: .5 }]], { T: L.T }); cara(ich, L.T, { expr: 'worried' }); handy(ich, 1);
  SP.trail([[X + .4, -40], [X - .6, -90]], { col: 'rot', t: L.T, seed: 67, hk: 1.2, y: .6 }); glowAt(0, X + 9, 4.4, -54, 'rot', RD.RED.visible ? 40 : 0, 20);
  cm([X + 14, 3.6, -58, X + 1.6, 2.6, -58, 44], [X + 12.5, 3.4, -59, X + 1.6, 2.6, -58.5, 42], L.k); sh(V(X, 0, -60), 20); },
  [[0, 'rail_bell', .5], [.4, 'gravel_step', .5]]);
// 57 «bis in den Kiefernwald.»: la entrada al pinar: el rastro rojo se mete entre los troncos; yo diminuto
shot(70.88, 'F', null, L => { waldS(L); const X = KWX; walk(ich, L, X + 1.6, 46, PI, 2.4, 0, { pose: HANDP, expr: 'worried' }); handy(ich, 1);
  SP.trail([[X + .3, 70], [X - .3, 0]], { col: 'rot', t: L.T, seed: 68, hk: 1.3 }); SP.trail([[X + 1.8, 70], [X + 1.4, 0]], { col: 'rot', t: L.T + 1, seed: 69, hk: 1.3, s: 1.15 });
  glowAt(0, X, 1, 36, 'rot', 40, 30);
  cm([X + 4, 22, 84, X, 4, 30, 46], [X + 3, 16, 74, X, 4, 30, 44], L.k); sh(V(X, 0, 40), 40); },
  [[0, 'forest_night', .5], [.3, 'owl', .4]]);
// 58 «Aber irgendetwas stimmte nicht.»: me paro en el bosque y miro a mi alrededor; un búho
shot(72.14, 'Z', null, L => { waldS(L); const X = KWX; pose(ich, X + 1.6, 0, 30, PI * .9, L, { ...HANDP, headY: Math.sin(L.T * 2.6) * .7 }, 'worried'); handy(ich, 1);
  SP.trail([[X + .3, 50], [X - .3, 0]], { col: 'rot', t: L.T, seed: 68, hk: 1.3, s: u => 1 + (1 - u) * .2 });
  const h = hp(ich); cm([h.x + 3, h.y + 1, h.z - 8, h.x, h.y - .6, h.z, 42], [h.x + 2.4, h.y + .8, h.z - 7, h.x, h.y - .6, h.z, 40], L.k); sh(V(X, 0, 30), 20); },
  [[0, 'owl', .6], [.4, 'twig_snap_far', .4]]);
// 59 «Denn je tiefer ich in den Wald ging,»: camino más hondo; la cámara me sigue desde delante entre los troncos
shot(74.04, 'W', null, L => { waldS(L); const X = KWX; walk(ich, L, X + 1.4, 18, PI, 2.2, 0, { pose: HANDP, expr: 'worried' }); handy(ich, 1); trailBehind(ich, L, 'blau', { len: 10 });
  SP.trail([[X + .3, 30], [X - .3, -12]], { col: 'rot', t: L.T, seed: 70, hk: 1.3, s: u => 1.1 + u * .8 });
  const q = ich.root.position; cm([q.x - 1.5, 5, q.z - 12, q.x, 3, q.z, 44], [q.x - 1.2, 4.6, q.z - 10.5, q.x, 3, q.z, 42], L.k); sh(q, 20); },
  [[0, 'footsteps_leaves', .5]]);
// 60 «desto größer wurden die Fußabdrücke.»: mi zapatilla junto a una huella roja ENORME (zoom lento)
shot(75.64, 'C', 'slow', L => { waldS(L); const X = KWX; pose(ich, X + 2.4, 0, 2, PI, L, { headX: .55, ...HANDP, aRx: .7 }, 'shock', { mouth: 'o' }); handy(ich, 1);
  SP.one(X + .2, 0, -.5, PI, 'rot', 4.2, 1, 'shoe', 1.2); SP.one(X - 1.6, 0, -8, PI, 'rot', 4.6, 1, 'shoe', 1.2); SP.trail([[X + 2.2, 6], [X + 2.4, 2.6]], { col: 'blau', t: L.T, seed: 3, s: .88, side: .44 });
  glowAt(0, X, 1.4, -2, 'rot', 50, 16);
  cm([X + 4, 10, 9, X + .4, 0, -3.5, 46], [X + 3.4, 9, 7.6, X + .4, 0, -3.5, 44], L.k); sh(V(X, 0, 0), 16); },
  [[0, 'drone_low', .5]]);
// 61 «Plötzlich hörte ich bekannte Stimmen.»: me quedo helado y giro la cabeza; ondas de sonido desde el claro
shot(77.45, 'G', null, L => { waldS(L); const X = KWX; pose(ich, X + 1.4, 0, -4, PI, L, [[0, { ...HANDP }], [.15, { ...HANDP, headY: .6, aLx: .9, aLe: 2.2, aLz: .3 }]], 'shock', { mouth: 'o' }); handy(ich, 1);
  rings(V(X - 2, 6, -40), L.T, 3, 1.4, 0xffd0a0);
  const h = hp(ich); cm([h.x + 4.4, h.y + .8, h.z - 6, h.x, h.y - .4, h.z, 42], [h.x + 3.8, h.y + .6, h.z - 5.2, h.x, h.y - .4, h.z, 40], L.k); sh(h, 16); },
  [[0, 'voices_far', .6], [.1, 'gasp', .4]]);
// 62 «Es waren meine Eltern!»: el claro: mis padres de pie sobre un círculo de huellas rojas enormes; golpe de zoom
shot(79.07, 'F', 'punch', L => { waldS(L); const X = KWX; pose(mama, X - 2.4, 0, -40, .2, L, { aLx: .3, aRx: .3 }, 'neutral'); pose(papa, X + 2.6, 0, -41, -.2, L, { aLx: .3, aRx: .3 }, 'neutral');
  for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; SP.one(X + Math.cos(a) * 9, 0, -40 + Math.sin(a) * 9, a, 'rot', 3 + (i % 3) * .5, 1, 'shoe', 1.2); }
  glowAt(0, X, 2, -38, 'rot', 60, 30);
  cm([X, 6, -18, X, 4, -40, 44], [X, 5.6, -21, X, 4, -40, 42], L.k); sh(V(X, 0, -40), 24); },
  [[0, 'hit_deep', .6], [.1, 'red_hum', .5]]);
// 63 «Ich duckte mich hinter einen umgestürzten Baumstamm»: me agacho detrás del tronco caído y apago… casi
shot(80.42, 'S', null, L => { waldS(L); const X = KWX; const c = clamp(L.lt / .5); pose(ich, X - 2, 0, -10.6, PI, L, { crouch: lerp(0, 1.1, c), lean: lerp(0, .5, c), lLx: lerp(0, 1.4, c), rLx: 1.4, lRx: lerp(0, 1.4, c), lLk: lerp(0, 2, c), lRk: lerp(0, 2, c), ...HANDP, aRx: .9 }, 'worried'); handy(ich, .3);
  cm([X + 2, 3.6, -21, X - 2, 2.6, -10.6, 44], [X + 1.6, 3.4, -19.5, X - 2, 2.6, -10.6, 42], L.k); sh(V(X, 0, -12), 16); },
  [[0, 'crouch_leaves', .6]]);
// 64 «und beobachtete sie.»: por encima del tronco, mi cabeza asoma; al fondo, mis padres en el claro
shot(82.55, 'R', null, L => { waldS(L); const X = KWX; pose(ich, X - 2, 0, -10.6, PI, L, { crouch: 1.0, lean: .4, lLx: 1.4, lRx: 1.4, lLk: 2, lRk: 2, headY: Math.sin(L.T) * .15 }, 'worried');
  pose(mama, X - 2.4, 0, -40, .2, L, {}, 'neutral'); pose(papa, X + 2.6, 0, -41, -.2, L, {}, 'neutral'); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; SP.one(X + Math.cos(a) * 9, 0, -40 + Math.sin(a) * 9, a, 'rot', 3 + (i % 3) * .5, 1, 'shoe', 1.2); }
  glowAt(0, X, 2, -38, 'rot', 50, 30);
  cm([X - .5, 5.6, -4, X, 3.6, -40, 40], [X - .8, 5.4, -5.5, X, 3.8, -40, 38], L.k); sh(V(X, 0, -30), 30); },
  [[0, 'breath', .5]]);
// 65 «Meine Mutter sah meinen Vater an und sagte:»: mamá se gira hacia papá
shot(83.64, 'I', null, L => { waldS(L); const X = KWX; const t = clamp(L.lt / .6); pose(mama, X - 2.4, 0, -40, lerp(.2, PI / 2 - .3, t), L, { aLx: .3, aRx: .3 }, 'sus'); pose(papa, X + 2.6, 0, -41, lerp(-.2, -PI / 2 + .5, t), L, {}, 'neutral');
  for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; SP.one(X + Math.cos(a) * 9, 0, -40 + Math.sin(a) * 9, a, 'rot', 3 + (i % 3) * .5, 1, 'shoe', 1.2); } glowAt(0, X, 2, -38, 'rot', 50, 30);
  cm([X - 6, 6, -26, X, 4.4, -40.5, 42], [X - 5, 5.8, -28, X, 4.4, -40.5, 40], L.k); sh(V(X, 0, -40), 20); },
  [[0, 'cloth', .4]]);
// 66 «Wir haben nicht mehr viel Zeit.»: mamá de cerca, susurrando con urgencia, el rojo le ilumina la cara
shot(85.62, 'W', null, L => { waldS(L); const X = KWX; pose(mama, X - 2.4, 0, -40, PI / 2 - .5, L, { aRx: .7, aRe: 1.2, headY: -.1 }, 'worried'); talk(mama, L.T, 85.6, 86.9, 'worried'); pose(papa, X + 2.6, 0, -41, -PI / 2 + .5, L, {}, 'neutral');
  glowAt(0, X - 1, 1, -36, 'rot', 50, 14);
  onFace(mama, 3.6, .1, -.6, 40, L.k, 3.1); sh(V(X, 0, -40), 14); },
  [[0, 'whisper', .6]]);
// 67 «Es geht los.»: papá asiente, mira el reloj; las huellas del círculo se encienden más fuerte; golpe
shot(86.92, 'C', 'punch', L => { waldS(L); const X = KWX; pose(papa, X + 2.6, 0, -41, -PI / 2 + .6, L, { aLx: 1.4, aLe: 1.6, aLz: .1, headX: .3 + Math.sin(L.T * 8) * .1 }, 'determined', { mouth: 'flat' });
  for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; SP.one(X + Math.cos(a) * 9, 0, -40 + Math.sin(a) * 9, a, 'rot', 3 + (i % 3) * .5, 1, 'shoe', 2); } glowAt(0, X, 2, -38, 'rot', 45, 30);
  onFace(papa, 4, .2, .8, 40, L.k, 3.4); sh(V(X, 0, -40), 14); },
  [[0, 'impact', .5], [.05, 'red_surge', .6]]);
// 68 «Dann begannen sich ihre Körper zu verändern.»: los dos se retuercen, tiemblan, los ojos se ponen rojos (zoom lento)
shot(87.70, 'Z', 'slow', L => { waldS(L); const X = KWX; const k = .12 * clamp(L.lt / 1.6); const j = Math.sin(L.T * 40) * .06;
  bestia(mama, L, X - 2.4, -40, .3, k, { eyes: clamp(L.lt / 1.2), headY: j, pose: { headZ: j * 2 } }); bestia(papa, L, X + 2.6, -41, -.3, k, { eyes: clamp(L.lt / 1.2), headY: -j, pose: { headZ: -j * 2 } });
  SHAKE = .25; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; SP.one(X + Math.cos(a) * 9, 0, -40 + Math.sin(a) * 9, a, 'rot', 3 + (i % 3) * .5, 1, 'shoe', 1.4); } glowAt(0, X, 2, -38, 'rot', 60, 30);
  cm([X, 6, -22, X, 4.6, -40, 44], [X, 5.8, -25, X, 4.8, -40, 42], L.k); sh(V(X, 0, -40), 24); },
  [[0, 'bones_crack', .6], [.6, 'bones_crack', .5], [1.2, 'growl_low', .5]]);
// 69 «Ihre Arme wurden länger und länger,»: los brazos se estiran hacia el suelo
shot(89.71, 'S', null, L => { waldS(L); const X = KWX; const ka = lerp(.15, .8, easeInOut(L.k));
  bestia(mama, L, X - 2.4, -40, .3, .2, { ka, kl: .1, eyes: 1 }); bestia(papa, L, X + 2.6, -41, -.3, .2, { ka, kl: .1, eyes: 1 });
  glowAt(0, X, 2, -38, 'rot', 50, 30);
  cm([X + 10, 5, -26, X, 5, -40, 46], [X + 9, 4.6, -28, X, 4.6, -40, 44], L.k); sh(V(X, 0, -40), 24); },
  [[0, 'stretch_creak', .6], [.7, 'stretch_creak', .5]]);
// 70 «bis sie den Boden berührten.»: las manos tocan el suelo: polvo y golpe sordo
shot(91.55, 'F', null, L => { waldS(L); const X = KWX; bestia(mama, L, X - 2.4, -40, .3, .25, { ka: 1, kl: .12, eyes: 1 }); bestia(papa, L, X + 2.6, -41, -.3, .25, { ka: 1, kl: .12, eyes: 1 });
  const hnd = wpos(mama.aR.hand); dust(V(hnd.x, 0, hnd.z), L.T0 ?? L.t0 + .1, L.T, 10, 1); glowAt(0, X, 2, -38, 'rot', 50, 30);
  cm([X + 9, 3.4, -27, X - 1, 2, -39, 44], [X + 8, 3.2, -28.5, X - 1, 2, -39, 42], L.k); sh(V(X, 0, -40), 20); },
  [[.1, 'thud_heavy', .6], [.2, 'dust', .4]]);
// 71 «Ihre Beine streckten sich,»: las piernas se estiran; la cámara sube con ellos
shot(92.86, 'R', null, L => { waldS(L); const X = KWX; const kl = lerp(.12, 1, easeInOut(L.k));
  bestia(mama, L, X - 2.4, -40, .3, .25 + kl * .75, { ka: 1, kl, eyes: 1 }); bestia(papa, L, X + 2.6, -41, -.3, .25 + kl * .75, { ka: 1, kl, eyes: 1 });
  glowAt(0, X, 2, -38, 'rot', 50, 30);
  cm([X + 4, 3, -18, X, 4, -40, 48], [X + 4, 4, -16, X, 15, -40, 52], L.k); sh(V(X, 0, -40), 30); },
  [[0, 'stretch_creak', .6], [.4, 'bones_crack', .5]]);
// 72 «und ihre Körper wurden riesig!»: contrapicado: dos criaturas gigantes con ojos rojos; golpe de zoom
shot(94.06, 'C', 'punch', L => { waldS(L); const X = KWX; bestia(mama, L, X - 3, -40, .3, 1, { eyes: 1, headY: Math.sin(L.T * 2) * .2 }); bestia(papa, L, X + 3.4, -42, -.3, 1, { eyes: 1, headY: -Math.sin(L.T * 2) * .2 });
  glowAt(0, X, 3, -36, 'rot', 50, 34);
  cm([X + 2, 2, -14, X, 15, -40, 54], [X + 2, 2.2, -16, X, 16, -40, 52], L.k); sh(V(X, 0, -40), 34); },
  [[0, 'monster_roar', .5], [.05, 'impact', .5]]);
