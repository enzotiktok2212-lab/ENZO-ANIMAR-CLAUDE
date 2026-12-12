// ---------- b: la regla de mis padres, el misterio, la noche (23,8 – 58,4 s) ----------
// cena familiar (KU): yo de niño (5) en la silla del centro-delante, mamá y papá enfrente. Recuerdo cálido.
function cena(L, o = {}) { kuecheS(L); KU.W.p.material.map = KU.W.night; const X = KUX;
  sit(kid, X - 3.4, 2.9 + .9, 5.6, PI, L, o.kidP || { aLx: .9, aRx: .9, aLe: .6, aRe: .6 }); cara(kid, L.T, { expr: o.kidE || 'happy', mouth: o.kidM });
  sit(mama, X - 3.4, 2.8, -5.6, 0, L, o.mamaP || { aLx: .9, aRx: .9, aLe: .6, aRe: .6 }); sit(papa, X + 3.4, 2.8, -5.6, 0, L, o.papaP || { aLx: .9, aRx: .9, aLe: .6, aRe: .6 });
  PLATES.forEach((p, i) => show(p, X + [-3.4, -3.4, 3.4, 3.4][i], 4.78, [3.2, -3.2, -3.2, 3.2][i], 0, 1)); return X; }
// 19 «Schon beim Abendessen,»: la cocina cálida, la familia cenando (recuerdo); la cámara baja hacia la mesa
shot(23.81, 'I', null, L => { const X = cena(L, { mamaP: { aRx: 1.1, aRe: 1.2, aLx: .8, aLe: .6 }, papaP: { aRx: 1.3, aRe: 1.4 } }); talk(mama, L.T, 23.8, 25, 'happy'); grin(papa, L.T); recuerdo(.55);
  cm([X + 10, 14, 22, X, 4.6, 0, 46], [X + 7, 11, 18, X, 4.6, 0, 44], L.k); sh(V(X, 0, 0), 20); },
  [[0, 'cutlery', .5], [.3, 'kitchen_amb', .4]]);
// 20 «als ich fünf war,»: primer plano de mí con 5 años, con la cuchara; «5» salta encima
shot(24.93, 'S', null, L => { const X = cena(L, { kidP: { aRx: 1.2, aRe: 1.6, aLx: .8, aLe: .6, headY: Math.sin(L.T * 3) * .15 } }); laughF(kid, L.T); recuerdo(.55);
  const h = hp(kid); pop3('num', '5', h.clone().add(V(0, 2.6, 0)), L, .1, 1.3);
  cm([h.x + 1.5, h.y + 1.2, h.z - 7, h.x, h.y - .2, h.z, 40], [h.x + 1, h.y + 1, h.z - 5.6, h.x, h.y - .2, h.z, 38], L.k); sh(h, 14); },
  [[.1, 'pop', .6], [.3, 'giggle', .4]]);
// 21 «haben mir meine Eltern eine wichtige Regel»: papá se pone serio y levanta el dedo; mamá sostiene el dibujo de la regla
shot(25.95, 'R', null, L => { const X = cena(L, { papaP: [[0, { aRx: .9, aRe: .6 }], [.2, { aRx: 2.2, aRe: .3, aRz: -.15, lean: .1 }]], mamaP: { aLx: 1.4, aRx: 1.4, aLe: .9, aRe: .9 }, kidE: 'worried' });
  talk(papa, L.T, 25.9, 27.2, 'determined'); cara(mama, L.T, { expr: 'worried', mouth: 'flat' }); recuerdo(.55);
  show(ZETTEL, X - 1.2, 4.7 + 1.8, -2, .2, 1);
  const c = V(X + 1.5, 7, -5.6); cm([X + 4.6, 8.6, 6.5, X + 1.6, 6.8, -5.6, 44], [X + 4, 8.2, 4.4, X + 1.8, 6.9, -5.6, 42], L.k); sh(c, 16); },
  [[0, 'chair_creak', .4], [.2, 'tap_table', .5]]);
// 22 «Regel beigebracht.»: el dibujo de la regla de cerca: huellas rojas = LAUF! NIEMALS FOLGEN!
shot(27.15, 'C', 'punch', L => { const X = cena(L, { mamaP: { aLx: 1.4, aRx: 1.4, aLe: .9, aRe: .9 } }); recuerdo(.4);
  show(ZETTEL, X, 4.7 + 1.8, -.5, 0, 1); ZETTEL.rotation.x = -.15; const z = wpos(ZETTEL);
  cm([z.x + .3, z.y - .3, z.z + 7.4, z.x, z.y - 1, z.z, 40], [z.x + .1, z.y - .4, z.z + 6.2, z.x, z.y - 1.1, z.z, 38], L.k); sh(z, 10); },
  [[0, 'paper', .5]]);
// 23 «Wenn du jemals rote Spuren siehst,»: (imaginado) yo de niño en la calle de noche: delante, huellas rojas que brillan
shot(28.27, 'F', null, L => { mondS(L); const X = MX + 2; DARK = .1; pose(kid, X, 0, -60, PI - .6, L, { headX: .35, aLx: .5, aRx: .5, aLe: 1, aRe: 1, lean: -.05 }, 'shock', { mouth: 'o' });
  SP.trail([[X + 6, -76], [X + 1, -66], [X - 4, -58]], { col: 'rot', t: L.T, seed: 51, hk: 1.3 }); glowAt(0, X, 1, -64, 'rot', 50, 18);
  const h = hp(kid); cm([X - 7, 3.4, -70, X, 2, -61, 44], [X - 6, 3, -69, X, 2, -61, 42], L.k); sh(V(X, 0, -62), 18); },
  [[0, 'heartbeat', .5], [.3, 'drone_low', .4]]);
// 24 «renn.»: ¡corro hacia cámara! golpe de zoom
shot(30.29, 'W', 'punch', L => { mondS(L); const X = MX + 2; DARK = .1; run(kid, L, X, -66, 0, 7, 0, { expr: 'shock' }); trailBehind(kid, L, 'blau', { len: 6, stride: .9 });
  SP.trail([[X + 6, -84], [X + 1, -74], [X - 4, -66]], { col: 'rot', t: L.T, seed: 51, hk: 1.3 }); glowAt(0, X, 1, -70, 'rot', 40, 18);
  const p = kid.root.position; cm([X + 1, 2.6, p.z + 8, p.x, 1.6, p.z, 42], [X + 1, 2.4, p.z + 6.5, p.x, 1.6, p.z, 40], L.k); sh(p, 14);
  badge('red', 'RENN!', W / 2, H * .2, L.lt / .2, 1, 1.1); },
  [[0, 'run_steps', .6], [.02, 'whoosh', .5]]);
// 25 «Und egal was passiert,»: papá muy serio de cerca, con el dedo
shot(30.70, 'Z', null, L => { const X = cena(L, { papaP: { aRx: 2.1, aRe: .4, aRz: -.15, lean: .1, headY: Math.sin(L.T * 5) * .12 } }); talk(papa, L.T, 30.7, 32.1, 'determined'); recuerdo(.45);
  onFace(papa, 3.6, .2, .6, 40, L.k, 3); sh(hp(papa), 12); },
  [[0, 'tap_table', .4]]);
// 26 «folge ihnen niemals.»: las huellas rojas con una X gigante: NIEMALS!
shot(32.08, 'G', null, L => { mondS(L); const X = MX; DARK = .15;
  SP.trail([[X, -100], [X + .5, -118], [X - .5, -136]], { col: 'rot', t: L.T, seed: 52, hk: 1.3 }); glowAt(0, X, 1, -112, 'rot', 50, 24);
  cm([X + 1, 6, -92, X, 0, -114, 44], [X + .6, 5, -95, X, 0, -116, 42], L.k); sh(V(X, 0, -112), 20);
  badge('red', 'NIEMALS FOLGEN!', W / 2, H * .3, L.lt / .25, 1, .9); badge('red', '✕', W / 2, H * .5, (L.lt - .2) / .25, .9, 2.6); },
  [[0, 'buzzer', .5], [.2, 'impact_soft', .5]]);
// 27 «Fünfzehn Jahre lang»: yo con 20 caminando por la calle, mis huellas azules; «15 JAHRE»
shot(33.16, 'S', null, L => { mondS(L); const X = MX - 3; walker(ich, L, X, -150, .2, 'blau', { i: 0, len: 16, expr: 'neutral' });
  walker(EX[23], L, X + 8, -140, PI, 'blau', { i: 2, len: 12 }); const p = ich.root.position; glowAt(0, p.x, 1, p.z - 2, 'blau', 22, 12);
  cm([p.x + 3, 4, p.z + 12, p.x, 3.4, p.z, 44], [p.x + 2, 3.6, p.z + 10, p.x + .3, 3.4, p.z + 1, 42], L.k); sh(p, 18);
  badge('num', '15 JAHRE', W / 2, H * .18, (L.lt - .25) / .3, 1, 1); },
  [[0, 'footsteps', .5], [.25, 'pop', .6]]);
// 28 «habe ich mich an diese Regel gehalten.»: en una esquina veo huellas rojas… y me doy la vuelta y me voy
shot(34.37, 'R', null, L => { mondS(L); const X = MX + 5; const turn = clamp((L.lt - .3) / .4); DARK = .08;
  pose(ich, X, 0, -200, lerp(PI * .9, 0, easeInOut(turn)), L, turn < 1 ? { headX: .3, aLx: .2, aRx: .2 } : { ...walkP(L.T, 1) }, turn < .5 ? 'shock' : 'determined', { mouth: turn < .5 ? 'o' : 'flat' }); if (turn >= 1) ich.root.position.z += (L.lt - .7) * 2.4;
  SP.trail([[X - 8, -214], [X - 2, -206], [X + 1, -203]], { col: 'rot', t: L.T, seed: 53, hk: 1.2 }); glowAt(0, X - 2, 1, -206, 'rot', 30, 14);
  const p = ich.root.position; cm([X + 9, 4.4, -188, X - 1, 2.6, -202, 44], [X + 8, 4, -190, X - 1, 2.6, -202, 42], L.k); sh(V(X, 0, -202), 18); },
  [[.1, 'gasp', .4], [.4, 'footsteps', .5]]);
// 29 «Aber mit meinen Eltern»: en el pasillo, mis padres cuchichean al fondo; yo los espío desde la esquina
shot(35.95, 'I', null, L => { flurS(L, { door: 0, h: .45, fill: 16 }); FL.sign.visible = false; const X = FLX; pose(mama, X - 1.5, 0, -24, .9, L, { aRx: .8, aRe: 1.4, headY: .3 }, 'worried'); talk(mama, L.T, 35.9, 37.7, 'worried'); pose(papa, X + 1.6, 0, -24, -.8, L, { headY: -.3, aLx: .3, aRx: .3, lean: .1 }, 'sus');
  pose(ich, X + 3.6, 0, -8, PI + .25, L, { headY: .2, lean: .12, aLx: .6, aLe: 1.2 }, 'sus');
  cm([X + 5, 6.4, -1, X + .4, 4.2, -24, 44], [X + 4.6, 6, -3, X + .4, 4.2, -24, 42], L.k); sh(V(X, 0, -18), 20); },
  [[0, 'whisper', .5], [.4, 'clock_tick', .4]]);
// 30 «stimmte etwas nicht.»: los dos se callan de golpe y me miran (zoom lento)
shot(36.99, 'C', 'slow', L => { kuecheS(L); KU.W.p.material.map = KU.W.night; const X = KUX; pose(mama, X - 6, 0, -8, .9, L, { headY: .2 }, 'shock', { mouth: 'flat' }); pose(papa, X - 2.6, 0, -7, .7, L, { headY: .2, aLx: .2, aRx: .2 }, 'shock', { mouth: 'flat' });
  cm([X - 1, 8.6, 4, X - 4.3, 5.6, -7.5, 44], [X - 2, 8, 1.6, X - 4.3, 5.6, -7.5, 42], L.k); sh(V(X - 4, 0, -7), 16); },
  [[0, 'silence_hit', .5]]);
// 31 «Jede Nacht,»: nuestra casa de noche, la luna; la cámara baja hacia la puerta
shot(38.33, 'W', null, L => { mondS(L); const p = doorP();
  cm([p.x + 34, 40, p.z + 30, p.x - 4, 10, p.z, 50], [p.x + 26, 18, p.z + 16, p.x - 4, 8, p.z, 46], L.k, easeOut); sh(V(p.x, 0, p.z), 40); },
  [[0, 'owl', .5], [.2, 'crickets', .5]]);
// 32 «Punkt ein Uhr,»: el reloj de la pared: la una en punto; «1:00»
shot(39.15, 'F', 'punch', L => { flurS(L, { door: 0, h: .4, fill: 14 }); FL.sign.visible = false; const X = FLX; show(CLOCK, X, 9, -29.6, 0, 1); CLOCK.userData.set(1, 0);
  cm([X + .4, 9.2, -21, X, 9, -29.6, 40], [X + .2, 9.1, -23, X, 9, -29.6, 38], L.k); sh(V(X, 0, -28), 12);
  badge('num', '1:00', W / 2, H * .2, L.lt / .25, 1, 1.1); },
  [[0, 'clock_tick', .6], [.25, 'clock_chime', .5]]);
// 33 «verließen sie das Haus.»: mis padres salen de puntillas por la puerta y la cierran
shot(40.11, 'Z', null, L => { mondS(L); const p = doorP(); const ry = PI / 2; MD.pv.rotation.y = lerp(-1.5, 0, clamp((L.lt - .5) / .5));
  pose(mama, p.x + 3 + L.lt * 2, 0, p.z - 4, ry + .3, L, tipP(L.T, 0), 'sus'); pose(papa, p.x + 1.2 + L.lt * 1.6, 0, p.z - 1, ry + .2, L, tipP(L.T, 2), 'sus');
  cm([p.x + 18, 6, p.z + 6, p.x + 2, 4.6, p.z - .5, 44], [p.x + 15, 5.6, p.z + 5, p.x + 2.4, 4.6, p.z - .5, 42], L.k); sh(V(p.x, 0, p.z), 20); },
  [[0, 'door_creak', .5], [.4, 'tiptoe', .5], [.9, 'door_close_soft', .5]]);
// 34 «Sie sagten immer,»: en el pasillo, papá con la chaqueta se despide con la mano y sonríe
shot(41.14, 'S', null, L => { flurS(L, { door: 0, h: .45, fill: 16 }); FL.sign.visible = false; const X = FLX; pose(papa, X, 0, -20, 0, L, [[0, 'idle'], [.1, 'wave']], 'happy'); talk(papa, L.T, 41.1, 43.4, 'happy'); pose(mama, X - 2.4, 0, -22, .2, L, { aLx: .3, aRx: .3 }, 'happy', { mouth: 'smile' });
  onFace(papa, 5, .4, -.8, 40, L.k, 4.4); sh(V(X, 0, -20), 14); },
  [[0, 'jacket_zip', .4]]);
// 35 «Nachtschicht in der Fabrik.»: la fábrica de noche con sus chimeneas; «NACHTSCHICHT»
shot(42.16, 'R', null, L => { randS(L); const F = hW(RD.F);
  cm([F.x - 30, 14, F.z + 70, F.x, 18, F.z, 46], [F.x - 22, 12, F.z + 58, F.x, 18, F.z, 44], L.k); sh(V(F.x, 0, F.z), 50);
  badge('tag', 'NACHTSCHICHT?', W / 2, H * .2, (L.lt - .3) / .3, 1, 1.1); },
  [[0, 'factory_hum', .5], [.3, 'pop', .5]]);
// 36 «Doch sobald ich fragte,»: en la cena (ahora): yo pregunto y levanto la mano
shot(43.49, 'I', null, L => { kuecheS(L); KU.W.p.material.map = KU.W.night; const X = KUX; sit(ich, X - 3.4, 2.8, 5.6, PI, L, { aRx: 1.5, aRe: .9, aLx: .8, aLe: .6 }); talk(ich, L.T, 43.4, 45.6, 'confused');
  sit(mama, X - 3.4, 2.8, -5.6, 0, L, { aLx: .9, aRx: .9, aLe: .6, aRe: .6 }); sit(papa, X + 3.4, 2.8, -5.6, 0, L, { aLx: .9, aRx: .9, aLe: .6, aRe: .6 }); cara(mama, L.T, { expr: 'neutral' }); cara(papa, L.T, { expr: 'neutral' });
  PLATES.forEach((p, i) => show(p, X + [-3.4, -3.4, 3.4, 3.4][i], 4.78, [3.2, -3.2, -3.2, 3.2][i], 0, 1));
  const h = hp(ich); cm([h.x + 4, h.y + 2, h.z - 9, h.x, h.y - .6, h.z, 42], [h.x + 3, h.y + 1.6, h.z - 7.6, h.x, h.y - .6, h.z, 40], L.k); sh(h, 16); },
  [[0, 'cutlery', .4]]);
// 37 «in welcher Fabrik,»: bocadillo «WELCHE FABRIK?»
shot(44.57, 'W', null, L => { kuecheS(L); KU.W.p.material.map = KU.W.night; const X = KUX; sit(ich, X - 3.4, 2.8, 5.6, PI, L, { aRx: 1.2, aRe: 1.4, aLx: 1.2, aLe: 1.4, aRz: .3, aLz: .3 }); talk(ich, L.T, 44.5, 45.6, 'confused');
  sit(mama, X - 3.4, 2.8, -5.6, 0, L, { aLx: .9, aRx: .9 }); sit(papa, X + 3.4, 2.8, -5.6, 0, L, { aLx: .9, aRx: .9 }); cara(mama, L.T, { expr: 'shock', mouth: 'flat' }); cara(papa, L.T, { expr: 'shock', mouth: 'flat' });
  bubble(ich, 'WELCHE FABRIK?', L.lt / .3, 1.2);
  const h = hp(ich); cm([h.x - 4, h.y + 1.4, h.z - 8, h.x, h.y - .4, h.z, 42], [h.x - 3.2, h.y + 1.2, h.z - 7, h.x, h.y - .4, h.z, 40], L.k); sh(h, 16); },
  [[0, 'pop', .5]]);
// 38 «wechselten sie das Thema.»: mamá ofrece más patatas con una sonrisa forzada; papá se esconde tras el periódico
shot(45.61, 'C', null, L => { kuecheS(L); KU.W.p.material.map = KU.W.night; const X = KUX; sit(mama, X - 3.4, 2.8, -5.6, 0, L, { aRx: 1.6, aRe: .4, aLx: .9, aLe: .6, lean: .1 }); grin(mama, L.T);
  sit(papa, X + 3.4, 2.8, -5.6, 0, L, { aLx: 1.6, aRx: 1.6, aLe: 1.5, aRe: 1.5, headX: .2 }); show(PHONE, 0, 0, 0); attach(PHONE, papa.aR.hand, [0, -.5, .5], [-.3, 0, 0], 1.4);
  bubble(mama, 'NOCH KARTOFFELN?', L.lt / .3, 1.4); show(PLATES[0], X - 3.4 + .2, 7.4 + Math.sin(L.T * 4) * .1, -2.4, 0, 1);
  cm([X - 1.5, 8.6, 7, X - 2.2, 6.4, -5.6, 46], [X - 1.5, 8.2, 5, X - 2.2, 6.4, -5.6, 44], L.k); sh(V(X, 0, -5.6), 16); },
  [[0, 'plate', .5], [.3, 'awkward', .4]]);
// 39 «Letzte Nacht»: la luna sobre los tejados; la cámara baja hasta mi ventana
shot(46.77, 'F', null, L => { mondS(L); const p = hW(MH);
  cm([p.x + 40, 46, p.z - 20, p.x, 14, p.z, 48], [p.x + 26, 22, p.z - 6, p.x, 12, p.z, 44], L.k, easeOut); sh(V(p.x, 0, p.z), 40); },
  [[0, 'wind_soft', .5], [.2, 'owl', .4]]);
// 40 «habe ich endlich herausgefunden, warum.»: yo en la cama, despierto en la oscuridad, mirando el techo (zoom lento)
shot(47.75, 'S', 'slow', L => { kzS(L, { lamp: 4 }); lie(ich, KZX - 9, -7.4, 4.15, L); KZ.quilt.position.y = 4.6; cara(ich, L.T, { expr: 'sus', eyes: L.lt > .6 ? 'side_l' : 'half', mouth: 'flat' }); DARK = .2;
  const h = hp(ich); cm([h.x + 1.6, h.y + 6, h.z + 1.6, h.x, h.y, h.z - .2, 42], [h.x + 1.2, h.y + 4.6, h.z + 1.2, h.x, h.y, h.z - .2, 40], L.k); sh(V(KZX - 9, 0, -4), 18); },
  [[0, 'clock_tick', .4]]);
// 41 «Ich wachte auf,»: me incorporo de golpe en la cama
shot(49.41, 'W', 'punch', L => { kzS(L, { lamp: 4 }); sitUp(ich, KZX - 9, -7.4, L.lt / .25, L, { aLx: .4, aRx: .4 }); KZ.quilt.position.y = 4.6; cara(ich, L.T, { expr: 'shock', eyes: 'wide', mouth: 'o' }); DARK = .15;
  const p = ich.root.position; cm([p.x + 7, 7.4, p.z + 10, p.x, 5, p.z, 44], [p.x + 6, 7, p.z + 8.4, p.x, 5.2, p.z, 42], L.k); sh(V(KZX - 9, 0, -4), 18); },
  [[0, 'gasp', .6], [.05, 'bed_creak', .5]]);
// 42 «weil unsere Haustür leise ins Schloss fiel.»: fuera: la puerta de casa se cierra despacio… clic
shot(50.21, 'R', null, L => { mondS(L); const p = doorP(); MD.pv.rotation.y = lerp(-1.2, 0, easeInOut(clamp(L.lt / 1.4)));
  cm([p.x + 17, 5, p.z - 1.8, p.x, 3.2, p.z - 1.8, 40], [p.x + 15, 4.8, p.z - 1.8, p.x, 3.2, p.z - 1.8, 38], L.k); sh(V(p.x, 0, p.z), 14);
  if (L.lt > 1.4) badge('tag', '*KLICK*', W / 2, H * .25, (L.lt - 1.4) / .2, 1, .9); },
  [[0, 'door_creak', .5], [1.4, 'door_click', .7]]);
// 43 «Ich nahm mein Handy,»: cojo el móvil de la mesilla
shot(52.09, 'I', null, L => { kzS(L, { lamp: 4 }); sitUp(ich, KZX - 9, -7.4, 1, L, { aRx: lerp(.4, 1.3, clamp(L.lt / .5)), aRe: .6, aRz: -.5 }); KZ.quilt.position.y = 4.6; cara(ich, L.T, { expr: 'worried' }); DARK = .15;
  handy(ich, 0); HANDY.userData.led.visible = false;
  const h = wpos(ich.aR.hand); cm([h.x + 4.4, h.y + 2.4, h.z + 5, h.x, h.y, h.z, 40], [h.x + 3.6, h.y + 2, h.z + 4.2, h.x, h.y, h.z, 38], L.k); sh(h, 12); },
  [[0, 'grab', .5], [.3, 'phone_unlock', .5]]);
// 44 «machte die Taschenlampe an»: ¡clic! se enciende la linterna del móvil: un haz de luz en la habitación oscura
shot(53.26, 'F', null, L => { kzS(L, { lamp: 2 }); DARK = .1; pose(ich, KZX - 2, 0, -2, PI / 2 + .3, L, HANDP, 'determined'); handy(ich, L.lt > .25 ? 1 : 0);
  cm([KZX + 9, 6, 4, KZX - 1, 4.4, -1.4, 44], [KZX + 8, 5.6, 3, KZX - 1, 4.4, -1.4, 42], L.k); sh(V(KZX - 2, 0, -2), 16); },
  [[.25, 'click', .7], [.3, 'light_on', .5]]);
// 45 «und ging nach unten.»: bajo la escalera de puntillas con la linterna
shot(54.30, 'S', null, L => { treppeS(L); DARK = .12; const X = TRX; const k = L.k; const kk = lerp(8, 11, k), st = Math.floor(kk), fr = kk - st;
  put(ich, X, lerp(26 - st * 1.9 + .3, 26 - (st + 1) * 1.9 + .3, fr), lerp(-st * 2.4, -(st + 1) * 2.4, fr), PI); actuar(ich, 0, [[0, { ...tipP(L.T, 0), ...HANDP }]], { T: L.T }); cara(ich, L.T, { expr: 'worried' }); handy(ich, 1);
  const p = ich.root.position; cm([X + 1.8, p.y - 1, p.z - 13, X, p.y + 3.4, p.z, 46], [X + 1.5, p.y - .8, p.z - 12, X, p.y + 3.4, p.z, 44], k); sh(V(TRX, 0, -20), 26); },
  [[0, 'stairs_creak', .6], [.5, 'stairs_creak', .5]]);
// 46 «Doch als ich die Haustür öffnete,»: desde fuera: la puerta se abre y aparezco yo con la linterna
shot(55.31, 'C', null, L => { mondS(L, { dark: true }); const p = doorP(); MD.pv.rotation.y = lerp(0, -1.55, easeOut(clamp(L.lt / .6)));
  pose(ich, p.x + .4 + L.lt * 1.2, .5, p.z - 1.8, PI / 2, L, HANDP, 'worried'); handy(ich, 1);
  cm([p.x + 17, 5, p.z - 1.8, p.x + 1, 3.6, p.z - 1.8, 42], [p.x + 15, 4.8, p.z - 1.8, p.x + 1, 3.6, p.z - 1.8, 40], L.k); sh(V(p.x, 0, p.z), 14); },
  [[0, 'door_creak', .6]]);
// 47 «blieb mir fast das Herz stehen.»: mi cara iluminada en rojo desde abajo, los ojos como platos (zoom lento + latido)
shot(56.85, 'Z', 'slow', L => { mondS(L, { dark: true }); const p = doorP(); MD.pv.rotation.y = -1.55;
  pose(ich, p.x + 1.6, .5, p.z - 1.8, PI / 2, L, { ...HANDP, aRx: .9, lean: -.08 }, 'shock', { mouth: 'o' }); handy(ich, 1); sweat(ich, L.T, 2); glowAt(0, p.x + 5, .5, p.z - 1.8, 'rot', 50, 12);
  { const h = hp(ich); cm([h.x + 7.5, h.y + .6, h.z + .4, h.x, h.y + .6, h.z, 40], [h.x + 5.5, h.y + .5, h.z + .3, h.x, h.y + .6, h.z, 38], L.k); } sh(V(p.x, 0, p.z), 12); },
  [[0, 'heartbeat', .7], [.6, 'heartbeat', .6]]);
