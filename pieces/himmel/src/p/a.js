// ---------- a: gancho, los Langen, la regla, yo de niño, Himmelswächter, nombres (0 – 54,94 s) ----------
// GASSE: calle a lo largo de z (x ∈ ±11), lonas a y = 17. MARKT en MKX. Langen: lang(L_, L, x, yCara, z, ry, escala, estado).
// 1 «In dieser Stadt ist es verboten»: vista aérea del pueblo cubierto de lonas, la gente camina debajo; tres Langen cuelgan de las nubes. Golpe de zoom.
shot(0, 'Z', 'hook', L => { gasseS(L); bajoLona(.4);
  for (let i = 0; i < 6; i++) walk(EX[i], L, (i % 3 - 1) * 5, 40 + i * 16, i % 2 ? PI : 0, 2.2, i, { expr: 'worried', pose: { headX: .35 } });
  lang(LANG, L, -22, 62, 150, .3, 1.2, { reachL: .25 + Math.sin(L.T * 2) * .1, look: [0, -.6] }); lang(DICK, L, 26, 70, 190, -.4, 1.1, { look: [0, -.5] }); lang(LG[4], L, 2, 84, 240, 0, 1, {});
  cm([0, 34, -40, 0, 34, 150, 52], [0, 30, -20, 0, 36, 150, 46], L.k); sh(V(0, 0, 80), 120); },
  [[0, 'whoosh_up', .5], [.2, 'wind', .4], [.5, 'crowd_steps', .4]]);
// 2 «verboten, in den Himmel zu schauen»: el cartel rojo IN DEN HIMMEL SCHAUEN VERBOTEN; una señora pasa delante con la cabeza gacha
shot(1.06, 'W', null, L => { gasseS(L); bajoLona();
  walk(EX[6], L, 9.6, 24, -PI / 2 - .2, 1.6, 0, { expr: 'worried', pose: { headX: .45, lean: .1 } });
  cm([5, 6.6, 42, 8.4, 5.8, 18, 46], [5.6, 6.4, 38, 8.4, 5.8, 18, 44], L.k); },
  [[.1, 'footsteps', .5]]);
// 3 «Egal, ob es regnet»: lluvia sobre las lonas al final de la calle; debajo, un hombre seco con la cabeza gacha
shot(2.30, 'S', null, L => { gasseS(L, 'storm'); regenAn(L, V(0, 0, -75), 24, 40); walk(EX[7], L, -1, -54, PI, 1.6, 0, { expr: 'worried', pose: { headX: .4 } });
  cm([3, 6, -80, -1, 6, -58, 44], [2.5, 6, -77, -1, 6, -57, 42], L.k); },
  [[0, 'rain', .7], [.4, 'rain_tarp', .5]]);
// 4 «ob du ein Flugzeug hörst»: un niño oye un avión arriba y aprieta los ojos sin levantar la cabeza
shot(4.00, 'R', null, L => { gasseS(L); bajoLona(); const c = pose(KIDS[0], 2, 0, 60, PI + .2, L, { headX: .3, aLx: 2.4, aRx: 2.4, aLz: .4, aRz: .4, aLe: 1.9, aRe: 1.9 }, 'scared', { eyes: 'closed', mouth: 'grimace' });
  onFace(c, 3.2, -.2, .3, 38, L.k, 2.6); },
  [[.1, 'airplane', .7]]);
// 5 «oder ob dir jemand sagt»: un chico señala hacia arriba hablando; su amiga mira al suelo y niega
shot(5.30, 'C', null, L => { gasseS(L); bajoLona(); ges(EX[8], -2.4, 0, 100, .5, L, 'senalar', 0, 'happy', { mouth: kitLips(L.T, spoken(5.3, 6.6)) || 'open_smile' }, { aRx: 2.2 });
  ges(EX[9], 2.4, 0, 101, -.5, L, 'negar', .1, 'worried', { mouth: 'frown' }, { headX: .35 }); const c = V(0, 4.4, 100.5); orbit(c, lerp(19, 16, easeOut(L.k)), .15, .08, 42); },
  [[.1, 'talk_soft', .4]]);
// 6 «dass da ein Regenbogen ist»: una abuela le baja la cabeza a su nieto, que quería mirar (manos en la cabeza)
shot(6.60, 'F', null, L => { gasseS(L); bajoLona(); const k = easeOut(clamp(L.lt / .5));
  pose(KIDS[1], 0, 0, 150, PI, L, { headX: lerp(-.5, .4, k) }, k < .5 ? 'happy' : 'sad', { mouth: k < .5 ? 'open_smile' : 'frown' });
  pose(EX[10], 1.6, 0, 151.4, PI - .5, L, { aLx: 2.2, aLz: -.3, aLe: 1.2, lean: .2 }, 'angry', { mouth: 'talk' });
  cm([-2, 4.6, 141.5, .6, 3.6, 150.8, 42], [-1.6, 4.4, 143, .6, 3.6, 150.8, 40], L.k); },
  [[.1, 'gasp', .4], [.4, 'cloth', .4]]);
// 7 «Heb niemals den Kopf»: primer plano, la mano empuja la cabeza hacia abajo; zoom lento
shot(7.75, 'I', 'slow', L => { gasseS(L); bajoLona(); pose(KIDS[1], 0, 0, 150, PI, L, { headX: .45 }, 'sad', { mouth: 'frown', eyes: 'down' });
  pose(EX[10], 1.6, 0, 151.4, PI - .5, L, { aLx: 2.3, aLz: -.3, aLe: 1.1, lean: .25 }, 'angry', { mouth: 'flat' });
  onFace(KIDS[1], 3.8, .4, -.6, 40, L.k, 2.6); });
// 8 «Denn da oben gibt es Dinge»: por encima de las lonas: el techo de lona del pueblo y, en las nubes, una mano enorme que se abre
shot(9.30, 'W', null, L => { gasseS(L); lang(LANG, L, 6, 52, 120, PI, 1.3, { reachL: .4, reachR: .2 });
  cm([0, 34, 60, 0, 40, 120, 50], [0, 36, 70, 0, 44, 120, 48], L.k); },
  [[0, 'wind', .5], [.4, 'creak', .4]]);
// 9 «die seit Jahren darauf warten»: la cara de un Langen entre las nubes, oscura y morada, mirando hacia abajo
shot(10.60, 'G', null, L => { marktS(L, 'dusk', { lonas: false }); lila(.8); lang(LANG, L, MKX, 70, -30, 0, 1, { look: [0, -.6] }); const f = faceOf(LANG);
  cm([f.x + 4, f.y - 6, f.z + 30, f.x, f.y + 1, f.z, 40], [f.x + 2, f.y - 5, f.z + 25, f.x, f.y + 1, f.z, 38], L.k); },
  [[0, 'low_drone', .6]]);
// 10 «dass du sie ansiehst»: zoom lento a los ojos (riser + golpe)
shot(12.00, 'Z', 'slow', L => { marktS(L, 'dusk', { lonas: false }); lila(1); lang(LANG, L, MKX, 70, -30, 0, 1, { look: [0, -.2], brow: .4 }); const f = faceOf(LANG);
  cm([f.x, f.y - 1, f.z + 22, f.x, f.y + 1, f.z, 36], [f.x, f.y, f.z + 15, f.x, f.y + 1, f.z, 34], L.k); });
// 11 «Wir nennen sie die Langen»: el cielo sobre el pueblo, varios Langen colgando de las nubes, de día
shot(13.10, 'R', null, L => { marktS(L, 'day', { lonas: false }); [[LANG, -40, 0], [DICK, 25, -30], [LG[4], 0, -90], [LG[5], -70, -70], [LG[6], 70, -60]].forEach(([g, x, z], i) => lang(g, L, MKX + x, 66 + i * 6, z, (i - 2) * .2, 1, {}));
  pop3('tag', 'DIE LANGEN', V(MKX - 10, 64, -10), L, .3, 1.1);
  cm([MKX, 30, 70, MKX, 66, -40, 54], [MKX + 4, 32, 64, MKX, 68, -40, 52], L.k); },
  [[.3, 'pop', .5], [.1, 'wind', .4]]);
// 12 «Sie hängen zwischen den Wolken»: uno solo entre nubes, la cámara gira en arco
shot(14.90, 'S', null, L => { marktS(L, 'day', { lonas: false }); lang(DICK, L, MKX, 72, -20, 0, 1, { look: [.4, -.2] }); const f = faceOf(DICK);
  const m = movCam('arco', V(f.x, f.y + 8, f.z), L.k, { d: 52, yaw: 0, pitch: -.08, fov: 44, amt: 1.6 }); camera.position.copy(m.pos); cam(m.pos.toArray(), m.mira.toArray(), m.fov); },
  [[.2, 'wind', .5]]);
// 13 «und ihre Arme sind so lang»: grúa que baja por el brazo larguísimo hasta la mano
shot(16.20, 'W', null, L => { marktS(L, 'day', { lonas: false }); lang(LANG, L, MKX, 80, -20, 0, 1, { reachR: .05 }); const f = faceOf(LANG);
  const y = lerp(f.y, f.y - 30, easeInOut(L.k)); cm([f.x + 16, f.y + 2, f.z + 30, f.x + 5, f.y - 4, f.z, 44], [f.x + 12, f.y - 30, f.z + 24, f.x + 5, f.y - 36, f.z, 44], L.k); },
  [[0, 'stretch', .5]]);
// 14 «dass sie jede Straße erreichen»: la mano baja sobre las lonas de la Gasse; los dedos rozan la lona
shot(17.90, 'C', null, L => { gasseS(L); lang(LANG, L, 0, 56, 120, PI, 1.2, { reachL: .3 + .2 * easeInOut(L.k) }); for (let i = 0; i < 3; i++) walk(EX[11 + i], L, (i - 1) * 5, 100 + i * 6, PI, 2, i, { expr: 'worried', pose: { headX: .4 } });
  cm([-26, 30, 96, 0, 18, 122, 46], [-22, 26, 100, 0, 18, 122, 44], L.k); },
  [[.3, 'tarp_rustle', .6]]);
// 15 «Wer einem von ihnen in die Augen schaut»: un hombre levanta la cabeza (desde arriba, su cara mirando a cámara)
shot(19.50, 'F', null, L => { gasseS(L); bajoLona(); const k = easeOut(clamp(L.lt / .5)); pose(EX[14], 0, 0, 180, PI, L, { headX: lerp(.3, -.7, k), lean: -.08 }, k > .5 ? 'shock' : 'neutral', { mouth: k > .5 ? 'o' : 'flat' });
  const h = hp(EX[14]); cm([h.x + .5, h.y + 6, h.z - 3.5, h.x, h.y, h.z, 44], [h.x + .3, h.y + 5, h.z - 3, h.x, h.y, h.z, 42], L.k); },
  [[.2, 'gasp', .5]]);
// 16 «schaut»: los ojos del Langen lo miran a él (pupilas abajo)
shot(20.80, 'Z', 'punch', L => { marktS(L, 'day', { lonas: false }); lang(HERB, L, MKX, 70, -30, 0, 1, { look: [0, -.9], brow: .5 }); const f = faceOf(HERB);
  cm([f.x, f.y - 4, f.z + 26, f.x, f.y + .5, f.z, 38], [f.x, f.y - 4, f.z + 23, f.x, f.y + .5, f.z, 36], L.k); });
// 17 «verschwindet»: puf: el hombre desaparece en una nube; su gorra cae al suelo
shot(21.45, 'I', null, L => { gasseS(L); bajoLona(); const t = L.lt; if (t < .12) pose(EX[14], 0, 0, 180, PI, L, { headX: -.7 }, 'shock', { mouth: 'o' }); burstAt(scene, 'poof', t - .1, [0, 4, 180], { size: 3 });
  cm([-6, 7, 166, 0, 3.5, 180, 44], [-5, 6.5, 168, 0, 3.5, 180, 42], L.k); },
  [[.1, 'poof', .8], [.3, 'whoosh_soft', .4]]);
// 18 «Deshalb sind alle Straßen mit Planen überdacht»: la Gasse entera bajo las lonas, gente paseando, travelling hacia delante
shot(22.24, 'W', null, L => { gasseS(L); bajoLona(); for (let i = 0; i < 8; i++) walk(EX[15 + i], L, ((i * 3) % 7 - 3) * 2.6, 40 + i * 9, i % 2 ? PI : 0, 2.2, i, { expr: i % 3 ? 'happy' : 'neutral' });
  cm([0, 9, 10, 0, 9, 80, 52], [0, 9, 20, 0, 9.5, 90, 50], L.k); },
  [[0, 'crowd_steps', .5], [.4, 'chatter', .4]]);
// 19 «Planen überdacht»: un vecino tensa la cuerda de una lona desde una escalera
shot(23.60, 'R', null, L => { gasseS(L); bajoLona(); const j = Math.sin(L.T * 6); pose(EX[23], -10.6, 0, 96, PI / 2, L, { aLx: 2.7 + j * .2, aRx: 2.4 - j * .2, aLe: .5, aRe: .7, headX: -.5, lean: -.1 }, 'determined');
  onBody(EX[23], 15, .6, .05, 42, L.k, 13, .4); },
  [[.1, 'rope_pull', .6], [.6, 'rope_pull', .5]]);
// 20 «sogar die Spielplätze»: el parque infantil bajo su tejado de lona; niños en los columpios
shot(24.68, 'S', null, L => { spielS(L); bajoLona(); SPL.SWINGS.forEach((s, i) => { s.rotation.x = Math.sin(L.T * 2.6 + i * 1.7) * .5; });
  for (let i = 0; i < 2; i++) { const sw = SPL.SWINGS[i]; sw.updateMatrixWorld(true); const p = new THREE.Vector3(0, -6.4, 0).applyMatrix4(sw.matrixWorld); put(KIDS[2 + i], p.x, p.y - 2.4 * .6, p.z, 0); KIDS[2 + i].root.rotation.x = sw.rotation.x; actuar(KIDS[2 + i], 0, [[0, { ...sitPose(), aLx: 2.6, aRx: 2.6, aLe: .2, aRe: .2 }]], { T: L.T, weight: false }); cara(KIDS[2 + i], L.T, { expr: 'happy', mouth: 'open_smile' }); }
  walk(KIDS[4], L, 8, 8, -PI / 2, 2, 0, { expr: 'happy' }); cm([SPX - 10, 6, 16, SPX - 12, 4.5, -2, 46], [SPX - 9, 6.4, 14, SPX - 12, 4.5, -2, 44], L.k); },
  [[0, 'kids_play', .5], [.3, 'swing_creak', .5]]);
// 21 «Und weil niemand weiß, welche Farbe der Himmel wirklich hat»: la clase: niños dibujando en sus pupitres
shot(25.59, 'C', null, L => { klasseS(L); KL.desks.forEach((d, i) => { if (i > 5) return; const p = hW(d); const c = KIDS[i]; const j = Math.sin(L.T * 8 + i); put(c, p.x, sitY(c, 2.7), p.z + 2.4, PI); actuar(c, 0, [[0, sitPose({ aRx: 1.3 + j * .1, aRz: -.1, aRe: 1, headX: .4 })]], { T: L.T, weight: false }); cara(c, L.T + i, { expr: 'neutral', eyes: 'down' }); });
  cm([KLX + 2, 9, -12, KLX, 3.5, 6, 50], [KLX + 1.5, 8.6, -11, KLX, 3.5, 6, 48], L.k); },
  [[0, 'pencil', .6], [.5, 'class_amb', .4]]);
// 22 «der Himmel wirklich hat»: el dibujo: casa, niños y un cielo GRIS; la ceras pinta gris
shot(27.40, 'F', null, L => { klasseS(L); const d = KL.desks[1], p = hW(d); const c = KIDS[1]; put(c, p.x, sitY(c, 2.7), p.z + 2.4, PI); const j = Math.sin(L.T * 10); actuar(c, 0, [[0, sitPose({ aRx: 1.35 + j * .12, aRz: -.15 + j * .1, aRe: 1, headX: .45 })]], { T: L.T, weight: false });
  cm([p.x - 1, 9, p.z + 3.5, p.x - 1, 3.9, p.z, 34], [p.x - 1, 8.2, p.z + 3, p.x - 1, 3.9, p.z, 32], L.k); },
  [[.1, 'crayon', .6]]);
// 23 «malen ihn die Kinder grau»: una niña enseña su dibujo gris, orgullosa
shot(28.85, 'Z', null, L => { klasseS(L); const c = KIDS[2]; ges(c, KLX + 5.5, 0, -9, 0, L, 'levantar', 0, 'happy', { mouth: 'open_smile', eyes: 'happy' }); pop(c, L.lt); attach(MONDB2, c.aR.hand, [0, -1.2, .4], [0, 0, 0], .5);
  cm([KLX + 5.5, 3.6, -1.5, KLX + 5.5, 3.4, -9, 42], [KLX + 5.5, 3.6, -2.5, KLX + 5.5, 3.4, -9, 40], L.k); },
  [[.05, 'paper', .6], [.3, 'giggle', .4]]);
// 24 «Ich aber kann sie ansehen»: yo, con la cabeza alta y una sonrisa; zoom lento
shot(30.15, 'W', 'slow', L => { marktS(L); bajoLona(.5); pose(ich, MKX - 4, 0, 30, PI * .9, L, { headX: -.35 }, 'smug', { mouth: 'smile' }); onFace(ich, 4.6, -.6, .4, 40, L.k, 3.2); });
// 25 «Das habe ich mit sechs gemerkt»: recuerdo: yo pequeño (6) en la Gasse jugando con el balón
shot(31.72, 'B', null, L => { gasseS(L); bajoLona(); recuerdo(.8); const k = L.lt; const c = run(kid, L, 0, 200, PI, 3, 0, { expr: 'happy', mouth: 'open_smile' });
  show(BALL, c.root.position.x + .4, .6 + Math.abs(Math.sin(L.T * 7)) * .8, c.root.position.z - 1.6, L.T * 4, .6); pop3('big', '6', V(c.root.position.x, 7, c.root.position.z), L, .3, .9);
  onBody(kid, 15, 0, .12, 42, L.k, 12); },
  [[.1, 'ball_bounce', .6], [.4, 'kid_laugh', .4], [.3, 'pop', .4]]);
// 26 «als beim Fußball»: chuto el balón muy alto
shot(33.10, 'C', null, L => { gasseS(L); bajoLona(); recuerdo(.8); const t = L.lt; const kick = clamp(t / .25); pose(kid, 0, 0, 196, PI, L, { lRx: lerp(-.6, 1.4, easeOut(kick)), lRk: lerp(.9, .1, kick), aLx: -.6, aRx: .8, lean: -.15 }, 'determined', { mouth: 'grin' });
  const bt = Math.max(0, t - .22); show(BALL, 0, .6 + bt * 22 - 4 * bt * bt, 194.8 - bt * 3, -t * 10, .6);
  onBody(kid, 12, .7, .1, 44, L.k, 11); },
  [[.22, 'kick', .9], [.3, 'whoosh_up', .4]]);
// 27 «eine Plane gerissen ist»: desde abajo: el balón rasga la lona; un rayo de luz entra por el agujero
shot(33.90, 'F', null, L => { gasseS(L); recuerdo(.8); const t = L.lt; rotaLona(t > .3 ? 1 : 0);
  show(BALL, 0, Math.min(16, 6 + t * 30), 186, t * 10, .6); burstAt(scene, 'debris', t - .3, [0, 16.5, 186], { size: .6, color: '#7d8a5a', floor: 0 });
  cm([3, 2, 176, 0, 17, 186, 50], [3, 2.2, 177, 0, 17, 186, 48], L.k); },
  [[.3, 'rip', 1], [.35, 'thud', .5]]);
// 28 «Ohne nachzudenken habe ich hochgeschaut»: picado desde el agujero: yo de niño con la cara hacia arriba, la luz me da en la cara
shot(35.05, 'Z', null, L => { gasseS(L); recuerdo(.7); const k = easeOut(clamp(L.lt / .6)); pose(kid, 0, 0, 186, PI, L, { headX: lerp(.1, -.75, k), lean: -.1 }, k > .5 ? 'shock' : 'neutral', { mouth: k > .5 ? 'o' : 'flat' });
  lp(0, 0, 12, 186, 90, 0xfff4d8, 30); const h = hp(kid); cm([h.x, h.y + 9, h.z - 1.5, h.x, h.y, h.z, 42], [h.x, h.y + 7, h.z - 1.2, h.x, h.y, h.z, 40], L.k); },
  [[.2, 'gasp', .5]]);
// 29 «und direkt über mir hing einer»: contrapicado desde los ojos del niño: por el agujero de la lona, un Langen justo encima
shot(36.83, 'S', null, L => { gasseS(L); recuerdo(.7); rotaLona(1);
  lang(LANG, L, 0, 46, 177, PI, .9, { look: [0, .6] }); cm([0, 3, 190, 0, 40, 186, 52], [0, 3.2, 189, 0, 42, 186, 48], L.k); },
  [[0, 'low_drone', .6], [.3, 'heartbeat', .5]]);
// 30 «Er hat mich ein paar Sekunden angestarrt»: la cara del Langen, quieta, mirando; zoom lento
shot(38.68, 'I', 'slow', L => { marktS(L, 'day', { lonas: false }); recuerdo(.6); lang(LANG, L, MKX, 70, -30, 0, 1, { look: [0, .3], sway: .3 }); const f = faceOf(LANG); cm([f.x, f.y - 3, f.z + 24, f.x, f.y + .5, f.z, 38], [f.x, f.y - 2, f.z + 18, f.x, f.y + .5, f.z, 36], L.k); });
// 31 «und dann die Augen geschlossen»: los párpados bajan despacio
shot(40.50, 'C', null, L => { marktS(L, 'day', { lonas: false }); recuerdo(.6); lang(LANG, L, MKX, 70, -30, 0, 1, { lid: lidK(L, .45, .5), sway: .3 }); const f = faceOf(LANG); cm([f.x, f.y - 1, f.z + 17, f.x, f.y + .8, f.z, 36], [f.x, f.y - 1, f.z + 16, f.x, f.y + .8, f.z, 35], L.k); },
  [[.45, 'eyelid', .6]]);
// 32 «Seitdem bin ich der Himmelswächter»: yo (ahora) en el Hochsitz de la plaza con el cartel HIMMELSWÄCHTER; grúa que sube
shot(42.07, 'W', null, L => { marktS(L); bajoLona(.5); const S_ = hW(MK.SITZ); sit(ich, S_.x, S_.y + 7.4, S_.z + .4, .35, L, { headX: -.3, aRx: 1.2, aLx: 1.2, aRe: 1.4, aLe: 1.4 }); cara(ich, L.T, { expr: 'smug', mouth: 'smile' });
  cm([S_.x + 6, 4, S_.z + 22, S_.x, 6, S_.z, 46], [S_.x + 5, 10, S_.z + 20, S_.x, 8, S_.z, 44], L.k); },
  [[0, 'swoosh_up', .5], [.4, 'wood_creak', .4]]);
// 33 «Für fünfzig Euro am Tag»: el alcalde me da un billete; 50 € salta
shot(44.31, 'C', null, L => { marktS(L); bajoLona(.5); const t = L.lt; ges(bm, MKX - 8.4, 0, 20.6, -PI / 2 - .3, L, 'dar', 0, 'happy', { mouth: 'smile' }); ges(ich, MKX - 12.5, 0, 19.4, PI / 2 - .2, L, 'coger', .15, 'happy', { mouth: 'open_smile', eyes: 'happy' });
  pop3('gold', '50 €', V(MKX - 10.5, 8.5, 20), L, .15, 1.1); COINS.slice(0, 5).forEach((c, i) => { const tt = Math.max(0, t - .2 - i * .05); show(c, MKX - 10.5 + (i - 2) * .6, 6 + tt * 6 - 9 * tt * tt, 20 + i * .2, 0, 1).rotation.set(PI / 2 + tt * 8, tt * 5, 0); if (c.position.y < .2) c.position.y = .2; });
  cm([MKX - 10.5, 5, 32, MKX - 10.5, 4.5, 20, 42], [MKX - 10.5, 5, 31, MKX - 10.5, 4.5, 20, 40], L.k); },
  [[.15, 'cash', .7], [.3, 'coins', .6]]);
// 34 «sitze ich auf dem Marktplatz»: plano general de la plaza cubierta de lonas, yo arriba en el Hochsitz
shot(45.49, 'S', null, L => { marktS(L); bajoLona(.5); const S_ = hW(MK.SITZ); sit(ich, S_.x, S_.y + 7.4, S_.z + .4, .35, L, { headX: -.2 }); cara(ich, L.T, { expr: 'neutral' });
  for (let i = 0; i < 6; i++) walk(EX[i], L, MKX - 40 + i * 14, 40 - (i % 3) * 14, i % 2 ? PI / 2 : -PI / 2, 2, i);
  cm([MKX + 30, 18, 60, MKX - 15, 6, 0, 52], [MKX + 26, 16, 54, MKX - 16, 6, 0, 50], L.k); },
  [[0, 'market_amb', .5]]);
// 35 «und warne alle»: me pongo de pie en el Hochsitz y grito con las manos en la boca
shot(46.69, 'Z', 'punch', L => { marktS(L); bajoLona(.5); const S_ = hW(MK.SITZ); ges(ich, S_.x, S_.y + 7.2, S_.z, .35, L, 'gritar', 0, 'shout', { mouth: 'talk_wide' }); onBody(ich, 10, 0, .1, 42, L.k, 9); },
  [[.05, 'whistle', .8], [.3, 'shout', .5]]);
// 36 «sobald einer näher kommt»: la gente corre a esconderse bajo las lonas; una mano gigante asoma al borde
shot(47.80, 'R', null, L => { marktS(L); bajoLona(.5); for (let i = 0; i < 7; i++) run(EX[i + 6], L, MKX - 30 + i * 9, 20 + (i % 2) * 8, PI + (i % 3 - 1) * .3, 7, i, { expr: 'shock' });
  lang(DICK, L, MKX + 10, 46, -70, 0, 1.2, { reachR: .5, reachL: .3 }); cm([MKX, 10, 62, MKX, 14, -10, 52], [MKX + 3, 11, 58, MKX, 15, -10, 50], L.k); },
  [[0, 'crowd_panic', .6], [.3, 'running', .5]]);
// 37 «Inzwischen haben manche sogar Namen»: tres Langen juntos entre las nubes
shot(48.96, 'W', null, L => { marktS(L, 'day', { lonas: false }); lang(DICK, L, MKX - 34, 70, -40, .2, 1, { look: [.3, 0] }); lang(SCHL, L, MKX, 76, -50, 0, 1, { lid: .55 }); lang(HERB, L, MKX + 34, 70, -40, -.2, 1, { look: [-.3, 0] });
  cm([MKX, 50, 60, MKX, 70, -45, 56], [MKX + 3, 52, 56, MKX, 71, -45, 54], L.k); },
  [[.2, 'wind', .4]]);
// 38 «der Dicke»: el gordo, con su etiqueta
shot(50.54, 'C', null, L => { marktS(L, 'day', { lonas: false }); lang(DICK, L, MKX, 70, -30, 0, 1, { look: [.2, -.2], smile: 1.3 }); const f = faceOf(DICK); pop3('tag', 'DER DICKE', V(f.x, f.y - 9, f.z), L, .1, 1.1);
  cm([f.x + 3, f.y - 4, f.z + 28, f.x, f.y - 1, f.z, 42], [f.x + 2, f.y - 4, f.z + 25, f.x, f.y - 1, f.z, 40], L.k); },
  [[.1, 'pop', .5], [.2, 'boing_soft', .3]]);
// 39 «der Schläfer»: el dormilón con gorro de dormir y los ojos medio cerrados
shot(51.53, 'S', null, L => { marktS(L, 'day', { lonas: false }); lang(SCHL, L, MKX, 70, -30, .1, 1, { lid: .6 + Math.sin(L.T * 2) * .1 }); const f = faceOf(SCHL); pop3('tag', 'DER SCHLÄFER', V(f.x, f.y - 9, f.z), L, .1, 1.1);
  cm([f.x - 3, f.y - 3, f.z + 26, f.x, f.y, f.z, 42], [f.x - 2, f.y - 3, f.z + 24, f.x, f.y, f.z, 40], L.k); },
  [[.1, 'pop', .5], [.3, 'snore', .5]]);
// 40 «und Herbert»: el del bigote
shot(52.40, 'R', null, L => { marktS(L, 'day', { lonas: false }); lang(HERB, L, MKX, 70, -30, -.1, 1, { look: [-.2, 0] }); const f = faceOf(HERB); pop3('tag', 'HERBERT', V(f.x, f.y - 9, f.z), L, .1, 1.1);
  cm([f.x + 2, f.y - 4, f.z + 26, f.x, f.y, f.z, 42], [f.x + 1, f.y - 4, f.z + 24, f.x, f.y, f.z, 40], L.k); },
  [[.1, 'pop', .5]]);
// 41 «weil er immer über Herberts Bäckerei hängt»: Herbert (el panadero) barre delante de su tienda; arriba, Herbert el Langen
shot(53.10, 'F', null, L => { marktS(L); const z0 = 14; const j = Math.sin(L.T * 6); pose(herbert, MKX + 64, 0, z0, -PI / 2 + .6, L, { aLx: .9 + j * .3, aRx: .7 + j * .3, aLe: .4, aRe: .6, lean: .15 }, 'happy', { mouth: 'smile' });
  lang(HERB, L, MKX + 66, 50, z0, -PI / 2, .8, { look: [0, -.6] }); MK.LONAS.forEach(l => { if (l.x > 40) { l.g.visible = false; } }); cm([MKX + 40, 5, z0 + 6, MKX + 64, 22, z0, 54], [MKX + 42, 5.5, z0 + 5, MKX + 64, 24, z0, 52], L.k); },
  [[0, 'broom', .5], [.5, 'bakery_bell', .4]]);
