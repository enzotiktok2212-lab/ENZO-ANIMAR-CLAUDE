// ---------- a: gancho y la regla de colores (0 – 23,8 s) ----------
// 1 «In dieser Stadt»: GANCHO. Mondtal de noche: la gente camina y deja huellas AZULES que brillan; un perro deja patas VERDES;
// en el centro yo caminando hacia cámara; golpe de zoom + zoom lento.
shot(0, 'Z', 'hook', L => { mondS(L); const X = MX;
  walker(ich, L, X + .5, -14, 0, 'blau', { sp: 2.6, len: 22, i: 0, expr: 'happy', mouth: 'smile' });
  walker(EX[0], L, X - 7, -26, .08, 'blau', { sp: 2.2, i: 1 }); walker(EX[3], L, X + 8, -2, PI - .05, 'blau', { sp: 2.3, i: 2, len: 20 });
  walker(NB[1], L, X - 9, 4, PI + .1, 'blau', { sp: 2, i: 3 }); walker(EX[5], L, X + 6, -40, .1, 'blau', { sp: 2.4, i: 4 });
  dog(DOGS[0], L, X + 4, -12, -.05, 2.6, { len: 16 });
  glowAt(0, X, 2, -12, 'blau', 40, 26); glowAt(1, X + 4, 1.5, -12, 'gruen', 18, 14);
  const p = ich.root.position; cm([X + 1.5, 15, p.z + 30, X, 3, p.z - 6, 52], [X + 1, 7, p.z + 16, X, 3.4, p.z - 2, 46], L.k); sh(V(X, 0, p.z - 6), 40); },
  [[0, 'whoosh_up', .5], [.1, 'night_amb', .5], [.3, 'footsteps', .5], [.6, 'sparkle', .4]]);
// 2 «leuchten nachts»: a ras de suelo: un pie pisa y la huella se enciende azul debajo; la cámara se desliza junto al rastro
shot(0.94, 'W', null, L => { mondS(L); const X = MX + 4; const c = walk(NB[2], L, X, -30, 0, 2.2, 0); trailBehind(c, L, 'blau', { len: 12 });
  const p = c.root.position; glowAt(0, p.x, .6, p.z, 'blau', 30, 12);
  cm([p.x + 5.5, 1.6, p.z + 9, p.x, 1.2, p.z - 3, 40], [p.x + 4.2, 1.4, p.z + 7.5, p.x, 1.1, p.z - 2.4, 38], L.k); sh(V(p.x, 0, p.z), 14); },
  [[.05, 'step_glow', .6], [.5, 'step_glow', .5], [.6, 'sparkle', .4]]);
// 3 «die Fußspuren von allen»: cenital sobre la plaza (Stadt): muchos rastros azules que se cruzan, gente caminando, un gato
shot(1.90, 'F', null, L => { strasse(L, 'night'); const X0 = 40;
  const ws = [[EX[1], -10, -6, PI / 2], [EX[2], 8, 4, -PI / 2], [EX[4], -2, 9, PI], [NB[0], 4, -9, 0], [EX[6], -14, 6, PI / 2 + .4], [NB[3], 14, -4, -PI / 2 - .3], [EX[7], 0, -2, .7]];
  ws.forEach(([c, x, z, ry], i) => walker(c, L, X0 + x, z, ry, 'blau', { i, len: 18, sp: 2.2 }));
  katze(CATS[0], L, X0 - 6, 10, PI - .6, 2.4, {});
  glowAt(0, X0, 3, 0, 'blau', 50, 30);
  cm([X0, 38, 8, X0, 0, 0, 46], [X0 + 2, 32, 5, X0, 0, -1, 44], L.k); sh(V(X0, 0, 0), 30); },
  [[0, 'crowd_steps', .5], [.4, 'sparkle', .4]]);
// 4 «allen. Aber ihre Farbe»: una madre y su hija caminan (azul, azul) y un gato cruza delante (verde)
shot(2.90, 'R', null, L => { mondS(L); const X = MX - 5; const m = walker(EX[9], L, X, -60, .3, 'blau', { i: 0, len: 12 }); const k = walk(EX[12], L, X + 2.2, -61, .3, 2.4, 2); k.root.scale.setScalar(.6); trailBehind(k, L, 'blau', { len: 12, stride: .8 });
  katze(CATS[1], L, X + 8, -54, -PI / 2 - .1, 2.6, { len: 10 });
  const p = m.root.position; glowAt(0, p.x + 2, 1, p.z, 'blau', 26, 14); glowAt(1, X + 6, 1, -54, 'gruen', 22, 12);
  cm([p.x + 9, 3.6, p.z + 16, p.x + 2.5, 1.8, p.z + 2, 44], [p.x + 8, 3.2, p.z + 14, p.x + 3, 1.8, p.z + 2, 42], L.k); sh(V(p.x, 0, p.z), 18); },
  [[0, 'footsteps', .5], [.5, 'meow', .5]]);
// 5 «verrät, was sie wirklich sind.»: me miro los pies: mis huellas azules; aparecen los cuatro colores
shot(4.31, 'I', null, L => { mondS(L); const X = MX; const c = pose(ich, X, 0, -90, PI * .9, L, { headX: .5, aLx: .2, aRx: .2 }, 'happy', { mouth: 'smile' });
  SP.trail([[X + 1, -104], [X, -90.6]], { col: 'blau', t: L.T, seed: 4, side: .5 * .88, s: .88, fade: true }); glowAt(0, X, 1, -93, 'blau', 12, 10);
  const h = hp(c); cm([h.x + 3, h.y + .6, h.z - 13, h.x, h.y - 2.2, h.z + 1, 44], [h.x + 2.4, h.y + .4, h.z - 11, h.x, h.y - 2, h.z + 1, 42], L.k); sh(V(X, 0, -90), 16);
  [['cyan', 'BLAU'], ['green', 'GRÜN'], ['big', 'WEISS'], ['red', 'ROT']].forEach(([k, t], i) => { if (L.lt > .15 + i * .22) badge(k, t, W * (.2 + i * .2), H * .15, (L.lt - .15 - i * .22) / .3, 1, .55); }); },
  [[.15, 'pop', .5], [.37, 'pop', .5], [.59, 'pop', .5], [.81, 'pop', .5]]);
// 6 «Menschen hinterlassen blaue Spuren,»: un señor cruza la calle; su rastro azul; MENSCH = BLAU
shot(6.11, 'S', null, L => { mondS(L); const X = MX; const c = walker(EX[1], L, X - 3, -136, .5, 'blau', { i: 3, len: 14, sp: 2.4, expr: 'happy', mouth: 'smile' });
  const p = c.root.position; glowAt(0, p.x - 2, 1.2, p.z - 3, 'blau', 34, 16);
  cm([p.x + 6, 3.8, p.z + 11, p.x - .6, 2.6, p.z - 1, 42], [p.x + 5, 3.4, p.z + 9.5, p.x - .6, 2.6, p.z - 1, 40], L.k); sh(V(p.x, 0, p.z), 18);
  badge('cyan', 'MENSCH = BLAU', W / 2, H * .18, (L.lt - .3) / .3, 1, .8); },
  [[.1, 'footsteps', .5], [.3, 'pop', .5]]);
// 7 «egal wohin sie gehen.»: vista alta: rastros azules por todas partes; un coche pasa
shot(7.29, 'W', null, L => { mondS(L); const X = MX; const z0 = -150;
  walker(EX[10], L, X - 4, z0 + 6, -PI / 2 - .2, 'blau', { i: 0, len: 10 }); walker(EX[11], L, X + 6, z0 - 6, PI + .2, 'blau', { i: 1, len: 14 }); walker(NB[5], L, X - 8, z0 - 12, .4, 'blau', { i: 2, len: 12 });
  walker(EX[13], L, X + 2, z0 + 2, PI / 2, 'blau', { i: 3, len: 10 }); SP.trail([[X - 2, z0 - 20], [X - 6, z0 - 22], [X - 14, z0 - 20]], { col: 'blau', t: L.T, seed: 22 });
  SP.trail([[X + 10, z0 + 8], [X + 6, z0], [X + 12, z0 - 10], [X + 15, z0 - 12]], { col: 'blau', t: L.T, seed: 23 });
  show(CAR, X + 7, 0, z0 + 30 - L.lt * 22, PI); glowAt(0, X, 4, z0, 'blau', 40, 30);
  cm([X + 10, 26, z0 + 22, X, 0, z0 - 4, 46], [X + 6, 22, z0 + 18, X, 0, z0 - 6, 44], L.k); sh(V(X, 0, z0), 30); },
  [[0, 'footsteps', .4], [.2, 'car_pass', .5]]);
// 8 «Tiere, wie Hunde»: un salchicha tira de la correa y deja patitas VERDES; TIER = GRÜN
shot(9.13, 'Z', null, L => { mondS(L); const X = MX + 3; const d = dog(DOGS[1], L, X, -200, .1, 2.8, { len: 14 }); walker(EX[14], L, X - 1.8, -205, .1, 'blau', { i: 1, sp: 2.8, len: 14 });
  const p = d.position; glowAt(0, p.x, 1, p.z - 1, 'gruen', 34, 12);
  cm([p.x - 3, 4.2, p.z + 13, p.x - .8, 1.8, p.z - 1, 42], [p.x - 2.2, 3.6, p.z + 11, p.x - .8, 1.8, p.z - 1, 40], L.k); sh(V(p.x, 0, p.z), 16);
  badge('green', 'TIER = GRÜN', W / 2, H * .18, (L.lt - .2) / .3, 1, .8); },
  [[.1, 'dog_bark', .5], [.2, 'pop', .5]]);
// 9 «und Katzen, hinterlassen grüne.»: un gato salta de un muro y camina: patitas verdes que se encienden
shot(10.17, 'R', null, L => { mondS(L); const X = MX - 12; const c = CATS[0]; const j = clamp(L.lt / .35);
  katze(c, L, X, -228, PI / 2 + .3, 0, { y: j < 1 ? lerp(2.6, 0, easeIn(j)) + Math.sin(j * PI) * 1.2 : 0, trail: false }); if (j >= 1) { c.position.x += Math.sin(PI / 2 + .3) * 2.2 * (L.lt - .35); c.position.z += Math.cos(PI / 2 + .3) * 2.2 * (L.lt - .35); SP.trail([[X - .5, -228.4], [c.position.x - .9, c.position.z - .3]], { col: 'gruen', kind: 'paw', t: L.T, stride: .75, side: .28, s: .8, seed: 5 }); }
  glowAt(0, X + 1, 1, -228, 'gruen', 30, 12);
  cm([X + 3, 2.4, -220, X + 1, 1.2, -228, 42], [X + 4, 2, -221.5, X + 1.6, 1, -228, 40], L.k); sh(V(X, 0, -228), 14); },
  [[0, 'meow', .5], [.35, 'land_soft', .5], [.5, 'sparkle', .4]]);
// 10 «Und manchmal tauchen sogar»: el cementerio en la niebla; un rastro blanco avanza solo por el camino
shot(11.69, 'F', null, L => { friedhofS(L); const X = FHX;
  SP.trail([[X + 1, 30], [X + .5, 18 - L.k * 8]], { col: 'weiss', t: L.T, seed: 31, reveal: L.k, fade: true, hk: 1.4 });
  glowAt(0, X, 2, 18, 'weiss', 30, 20);
  cm([X - 3, 9, 52, X, 3, 6, 46], [X - 2, 6.5, 44, X, 2.6, 6, 44], L.k); sh(V(X, 0, 10), 40); },
  [[0, 'wind_soft', .5], [.3, 'owl', .5]]);
// 11 «weiße Spuren aus dem Nichts auf.»: entre las tumbas, huellas BLANCAS aparecen una a una… sin nadie que las pise
shot(12.93, 'I', null, L => { friedhofS(L, { fog: .005 }); const X = FHX;
  SP.trail([[X - 12, -6], [X - 3, -14], [X + .5, -18]], { col: 'weiss', t: L.T, seed: 32, reveal: .15 + L.k * .85, hk: 1.4 });
  glowAt(0, X - 5, 1.5, -12, 'weiss', 30, 16);
  cm([X - 2, 4.5, 4, X - 6, 1, -12, 42], [X - 3, 3.6, 0, X - 6, .8, -12, 40], L.k); sh(V(X - 5, 0, -12), 20); },
  [[.1, 'ghost_whoosh', .5], [.3, 'step_glow', .4], [.6, 'step_glow', .4], [.9, 'step_glow', .4]]);
// 12 «Die gehören Menschen, die schon vor Jahren»: una lápida antigua con fechas; el rastro blanco sale de la tumba
shot(14.84, 'W', null, L => { friedhofS(L); const p = hW(FH.GR[9]);
  SP.trail([[p.x, p.z + 3], [p.x + 3, p.z + 12], [p.x + 2, p.z + 18]], { col: 'weiss', t: L.T, seed: 33, reveal: L.k * 1.3, hk: 1.3 });
  glowAt(0, p.x + 1, 1.2, p.z + 6, 'weiss', 30, 14);
  pop3('tag', '1931 – 1987', p.clone().add(V(0, 5.6, 0)), L, .2, .9);
  cm([p.x + 5, 3.4, p.z + 12, p.x, 2.2, p.z, 40], [p.x + 3.6, 3, p.z + 9.5, p.x, 2.2, p.z, 38], L.k); sh(p, 18); },
  [[0, 'wind_soft', .4], [.2, 'creepy_ting', .5]]);
// 13 «Jahren gestorben sind.»: las velas parpadean; el rastro blanco sube hacia la capilla; TOT = WEISS
shot(16.22, 'S', null, L => { friedhofS(L); const X = FHX;
  SP.trail([[X, 10], [X - .5, -30], [X, -58]], { col: 'weiss', t: L.T, seed: 34, fade: true });
  glowAt(0, X, 2, -10, 'weiss', 34, 26);
  cm([X + 6, 5, 22, X, 6, -50, 46], [X + 2, 9, 16, X, 8, -50, 44], L.k); sh(V(X, 0, -20), 40);
  badge('big', 'TOT = WEISS', W / 2, H * .18, (L.lt - .2) / .3, 1, .8); },
  [[0, 'bell_far', .5], [.2, 'pop', .5]]);
// 14 «Aber es gibt eine Farbe,»: la plaza de noche, la gente camina tranquila… y de golpe todos se paran
shot(17.51, 'R', null, L => { strasse(L, 'night'); const X0 = 120; const stop = L.lt > .8;
  clearNear(X0, 22, -14, 20); const ws = [[EX[15], -2.5, -1, .5], [EX[16], 2.8, -4, -.6], [NB[6], 0, 3, 0], [EX[17], 3.2, -10, -.3], [EX[18], -3.4, -9, .4]];
  ws.forEach(([c, x, z, ry], i) => { if (!stop) walker(c, L, X0 + x, z, ry, 'blau', { i, len: 10 }); else { pose(c, X0 + x + Math.sin(ry) * 1.9, 0, z + Math.cos(ry) * 1.9, ry + .6, L, { headY: -.5, aLx: .3, aRx: .3 }, 'worried'); trailBehind(c, L, 'blau', { len: 10 }); } });
  glowAt(0, X0, 2, 4, 'blau', 34, 20);
  cm([X0 + 5, 8, 17, X0 + 1, 2.6, -2, 48], [X0 + 5.5, 7, 15, X0 + 1, 2.6, -2, 46], L.k); sh(V(X0, 0, -2), 24); },
  [[0, 'city_night', .4], [.8, 'record_scratch', .5]]);
// 15 «vor der jeder in dieser Stadt Angst hat.»: la gente retrocede asustada de la boca de un callejón (zoom lento)
shot(18.89, 'C', 'slow', L => { strasse(L, 'night'); const X0 = 200; DARK = .1;
  clearNear(X0, 30, -14, 20); const L_ = [EX[19], EX[20], NB[7], EX[21], NB[8]]; L_.forEach((c, i) => { const z = -6 + i * 3, x = X0 + (i % 2) * 2.4; pose(c, x + L.k * 2, 0, z, -PI / 2 + (i - 2) * .15, L, { aLx: .9, aRx: .9, aLz: .5, aRz: .5, aLe: 1.9, aRe: 1.9, lean: -.12 }, 'shock', { mouth: i % 2 ? 'o' : 'grimace' }); });
  sweat(L_[2], L.T, 2); glowAt(0, X0 - 16, 1, 0, 'rot', 26, 22);
  cm([X0 + 16, 4.4, 1, X0, 3.4, 0, 46], [X0 + 12, 4.2, 1, X0, 3.4, 0, 44], L.k); sh(V(X0, 0, 0), 22); },
  [[0, 'gasp', .5], [.3, 'murmur', .4]]);
// 16 «Rot.»: el callejón: una línea de huellas ROJAS que se pierde en la oscuridad; golpe de zoom
shot(20.94, 'F', 'punch', L => { strasse(L, 'night'); const X0 = 260; DARK = .18; TINT = 'rgba(80,0,0,.12)';
  clearNear(X0, 60, -20, 20); SP.trail([[X0 + 6, 0], [X0 - 10, .5], [X0 - 40, -.4]], { col: 'rot', t: L.T, seed: 41, hk: 1.4, stride: 1.4 });
  glowAt(0, X0, 1, 0, 'rot', 50, 26); glowAt(1, X0 - 24, 1, 0, 'rot', 30, 20);
  cm([X0 + 14, 2.4, 1, X0 - 12, .6, 0, 42], [X0 + 11, 2.2, 1, X0 - 14, .6, 0, 40], L.k); sh(V(X0, 0, 0), 22); },
  [[0, 'hit_deep', .7], [.1, 'heartbeat', .5]]);
// 17 «Niemand weiß genau,»: dos vecinos en la esquina se encogen de hombros y se miran
shot(21.57, 'W', null, L => { mondS(L); const X = MX + 8; pose(NB[9], X - 1.6, 0, -250, .8, L, [[0, 'idle'], [.1, 'shrug', { dur: .5 }]], 'confused', { mouth: 'flat' }); pose(EX[22], X + 1.6, 0, -250, -.8, L, [[0, 'idle'], [.25, 'shrug', { dur: .5 }]], 'worried', { mouth: 'o' });
  badge('q', '?', W * .35, H * .22, (L.lt - .2) / .3, 1, .7); badge('q', '?', W * .65, H * .24, (L.lt - .35) / .3, 1, .6);
  cm([X, 4.6, -236, X, 3.2, -250, 42], [X + 1, 4.2, -239, X, 3.2, -250, 40], L.k); sh(V(X, 0, -250), 16); },
  [[.1, 'hmm', .5], [.3, 'pop', .4]]);
// 18 «wer rote Spuren hinterlässt.»: el rastro rojo sube por el callejón hasta dos ojos rojos al fondo… que se apagan (zoom lento)
shot(22.49, 'I', 'slow', L => { strasse(L, 'night'); const X0 = 260; DARK = .22; TINT = 'rgba(60,0,0,.14)';
  clearNear(X0, 60, -20, 20); SP.trail([[X0 + 4, -.5], [X0 - 14, .4], [X0 - 34, 0]], { col: 'rot', t: L.T, seed: 42, hk: 1.3, s: u => 1 + u * .6, stride: 1.6 });
  if (L.k < .75) show(AUGEN, X0 - 37, 8, 0, PI / 2, 1.4);
  glowAt(0, X0 - 10, 1, 0, 'rot', 40, 24);
  cm([X0 + 14, 3, 1, X0 - 30, 3.4, 0, 40], [X0 + 8, 3.2, .6, X0 - 30, 4.2, 0, 36], L.k); sh(V(X0 - 10, 0, 0), 30); },
  [[0, 'drone_low', .5], [.7, 'whoosh_dark', .5]]);
