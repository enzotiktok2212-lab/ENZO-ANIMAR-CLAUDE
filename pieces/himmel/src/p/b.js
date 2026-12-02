// ---------- b: Lotte, el descubrimiento, la luna, la cola, la idea del alcalde (54,94 – 110,49 s) ----------
// LZ (LZX): cama en (-9, 0, -2) con cabecero en z ≈ -9.4; dibujo de la luna encima (x -9, y 10.2, z -11.7); mesilla (-3.4, -8.6). HAUS (HSX): puerta en (0, 0, 0), jardín z 0..36.
// 42 «Meine Schwester Lotte ist sieben»: Lotte en su cuarto bota el balón y salta; «7»
shot(54.94, 'W', null, L => { lzS(L); const j = Math.abs(Math.sin(L.T * 5)); ges(lotte, LZX + 2, j * .4, 4, -.2, L, 'celebrar', 0, 'happy', { mouth: 'open_smile', eyes: 'happy' }); pop(lotte, L.lt);
  show(BALL, LZX + 4, .8 + Math.abs(Math.sin(L.T * 5 + 1)) * 2.4, 5, L.T * 3, .7); pop3('big', '7', V(LZX + 2, 7.5, 4), L, .5, .9); onBody(lotte, 15, -.2, .12, 42, L.k, 13, -.1); },
  [[.05, 'ball_bounce', .6], [.5, 'pop', .5], [.3, 'giggle', .5]]);
// 43 «und jeden Abend soll ich ihr die Sterne»: de noche, Lotte en la cama tapada; yo sentado al lado explico con las manos
shot(56.44, 'S', null, L => { lzS(L, { lamp: 26 }); LZ.WN.p.material.map = LZ.WN.night; lie(lotte, LZX - 9, -2, 4.9, L, { aLx: .4, aRx: .4 }); cara(lotte, L.T, { expr: 'happy', mouth: 'smile' });
  sit(ich, LZX - 3.6, 3.2, 2, -PI / 2 + .3, L, { aRx: 1.4 + Math.sin(L.T * 4) * .3, aRz: .4, aRe: .6, aLx: 1.1, aLz: .5, aLe: .4 }); talk(ich, L.T, L.t0, L.t1, 'happy');
  cm([LZX - 3, 8, 6, LZX - 7.5, 4.6, -3.5, 42], [LZX - 3.4, 7.6, 5, LZX - 7.5, 4.6, -3.5, 40], L.k); },
  [[.1, 'night_room', .5]]);
// 44 «die Sterne beschreiben»: primer plano de mis manos dibujando estrellas en el aire; chispas
shot(57.70, 'F', null, L => { lzS(L, { lamp: 26 }); sit(ich, LZX - 3.6, 3.2, 2, -PI / 2 + .3, L, { aRx: 2 + Math.sin(L.T * 5) * .3, aRz: .6 + Math.sin(L.T * 3) * .3, aRe: .3, aLx: 1.8, aLz: .8, aLe: .3, headX: -.2 }); talk(ich, L.T, L.t0, L.t1, 'happy', { eyes: 'happy' });
  burstAt(scene, 'sparkle', (L.lt % .6), [LZX - 5.5, 7.5, 2.2], { size: 1.2, color: '#ffe27a', seed: Math.floor(L.lt / .6) + 3 }); onFace(ich, 5, .2, -.8, 42, L.k, 4.4); },
  [[.1, 'sparkle', .5], [.6, 'sparkle', .4]]);
// 45 «Also habe ich ihr den Mond gemalt»: en el escritorio pinto una luna amarilla en un papel azul
shot(58.72, 'C', null, L => { lzS(L, { lamp: 30 }); const j = Math.sin(L.T * 9); sit(ich, LZX + 6, 3.2, -4, PI, L, { aRx: 1.25 + j * .08, aRz: -.15 + j * .08, aRe: 1.1, headX: .45 }); cara(ich, L.T, { expr: 'determined', eyes: 'down' });
  show(MONDB2, LZX + 6, 4.1, -6.6, 0, .5).rotation.x = -PI / 2 + .15; cm([LZX + 8.5, 8, -3, LZX + 6, 4, -6.6, 38], [LZX + 8, 7.4, -3.6, LZX + 6, 4, -6.6, 36], L.k); },
  [[0, 'crayon', .6], [.6, 'crayon', .5]]);
// 46 «Seitdem hängt das Bild über ihrem Bett»: el dibujo de la luna en la pared encima del cabecero; travelling lento
shot(60.46, 'R', null, L => { lzS(L, { lamp: 30 }); cm([LZX - 9, 7, 2, LZX - 9, 9.6, -11.7, 44], [LZX - 9, 8, -1, LZX - 9, 10, -11.7, 40], L.k); },
  [[.1, 'paper', .4]]);
// 47 «denn eines Tages will sie ihn in echt sehen»: Lotte de rodillas en la cama mira el dibujo, abraza la almohada, soñando
shot(62.37, 'I', null, L => { lzS(L, { lamp: 30 }); put(lotte, LZX - 9, 3.4, -1.5, PI); actuar(lotte, L.lt, [[0, { lLx: 1.6, lRx: 1.6, lLk: 2.2, lRk: 2.2, crouch: 1.6, aLx: 1.1, aRx: 1.1, aLe: 1.6, aRe: 1.6, headX: -.4, aLz: -.2, aRz: -.2 }]], { T: L.T });
  cara(lotte, L.T, { expr: 'happy', eyes: 'happy', mouth: 'smile' }); cm([LZX - 4, 6.5, -8, LZX - 9, 6.5, -1.5, 44], [LZX - 4.5, 6.5, -7.6, LZX - 9, 6.6, -1.5, 42], L.k); },
  [[.1, 'sigh_happy', .4]]);
// 48 «Vor zwei Monaten»: yo en el Hochsitz, aburrido, con la barbilla en la mano; «vor 2 Monaten»
shot(64.71, 'W', null, L => { marktS(L); bajoLona(.5); const S_ = hW(MK.SITZ); sit(ich, S_.x, S_.y + 7.4, S_.z + .4, .35, L, { aRx: 1.6, aRe: 2.2, headX: .15, headZ: .2 }); cara(ich, L.T, { expr: 'tired' });
  pop3('tag', 'VOR 2 MONATEN', V(S_.x, 17, S_.z), L, .1, 1); cm([S_.x + 4, 12, S_.z + 13, S_.x, 10.5, S_.z, 42], [S_.x + 3.6, 11.6, S_.z + 12, S_.x, 10.5, S_.z, 40], L.k); },
  [[.1, 'pop', .4], [.3, 'yawn', .4]]);
// 49 «habe ich dann etwas Unglaubliches entdeckt»: me incorporo de golpe con los ojos como platos; zoom lento
shot(66.10, 'Z', 'slow', L => { marktS(L); bajoLona(.5); const S_ = hW(MK.SITZ); sit(ich, S_.x, S_.y + 7.4, S_.z + .4, .35, L, { headX: -.3, lean: -.1, aLx: .6, aRx: .6, aLz: .4, aRz: .4, aLe: 1.2, aRe: 1.2 }); cara(ich, L.T, { expr: 'shock', mouth: 'o' }); pop(ich, L.lt);
  onFace(ich, 4.4, -.3, .3, 40, L.k, 3); });
// 50 «Sobald ich auf einen der Langen zeige»: de pie en el Hochsitz señalo al cielo
shot(67.97, 'C', null, L => { marktS(L); bajoLona(.5); const S_ = hW(MK.SITZ); ges(ich, S_.x, S_.y + 7.2, S_.z, .35, L, 'senalar', 0, 'determined', {}, { aRx: 0 }); actuar(ich, L.lt, [[0, UPP]], { T: L.T });
  cm([S_.x + 6, S_.y + 4, S_.z + 9, S_.x, S_.y + 11, S_.z, 46], [S_.x + 5, S_.y + 3.6, S_.z + 8, S_.x, S_.y + 11.5, S_.z, 44], L.k); },
  [[.1, 'whoosh_soft', .4]]);
// 51 «schließt er die Augen»: el Langen cierra los ojos
shot(69.95, 'F', null, L => { marktS(L, 'day', { lonas: false }); lang(DICK, L, MKX, 70, -30, 0, 1, { lid: lidK(L, .05, .3), look: [0, -.5] }); const f = faceOf(DICK); cm([f.x, f.y - 3, f.z + 20, f.x, f.y + .5, f.z, 38], [f.x, f.y - 3, f.z + 18, f.x, f.y + .5, f.z, 36], L.k); },
  [[.05, 'eyelid', .6]]);
// 52 «Zuerst dachte ich an Zufall»: pensativo, mano en la barbilla; signo de interrogación
shot(71.05, 'R', null, L => { marktS(L); bajoLona(.5); ges(ich, MKX - 8, 0, 22, PI * .85, L, 'pensar', 0, 'confused', { mouth: 'flat' }); pop3('q', '?', V(MKX - 8, 7, 22), L, .3, .9); onBody(ich, 11, 0, .1, 42, L.k, 9.5); },
  [[.3, 'pop', .4], [.2, 'hmm', .4]]);
// 53 «doch es hat bei allen»: señalo a otro: ¡también cierra los ojos!
shot(72.61, 'S', null, L => { marktS(L, 'day', { lonas: false }); lang(SCHL, L, MKX - 20, 72, -30, .2, 1, { lid: lerp(.55, 1, lidK(L, .1, .25)) }); lang(HERB, L, MKX + 20, 72, -30, -.2, 1, { lid: lidK(L, .45, .25) });
  cm([MKX, 60, 40, MKX, 70, -30, 54], [MKX, 61, 37, MKX, 70, -30, 52], L.k); },
  [[.1, 'eyelid', .5], [.45, 'eyelid', .5]]);
// 54 «funktioniert»: yo apunto a dos más y celebro con el puño
shot(73.41, 'Z', 'punch', L => { marktS(L); bajoLona(.5); ges(ich, MKX - 8, 0, 22, PI * .85, L, 'celebrar', 0, 'happy', { mouth: 'open_smile', eyes: 'happy' }); onBody(ich, 10, .2, .1, 44, L.k, 9); },
  [[.05, 'cheer_short', .5]]);
// 55 «Deshalb habe ich Lotte eines Nachts in den Garten geholt»: de noche salgo de casa con Lotte de la mano al jardín
shot(74.30, 'W', null, L => { hausS(L, 'night', { fill: 20 }); const t = L.lt; const z = 2 + t * 2.6; walk(ich, L, HSX - 1.1, z, 0, 0, 0, { expr: 'happy', mouth: 'smile', pose: { aLx: .6, aLz: -.3 } }); ich.root.position.z = z;
  walk(lotte, L, HSX + 1.2, z - .4, 0, 0, 1, { expr: 'happy', pose: { aRx: .6, aRz: -.3 } }); lotte.root.position.z = z - .4; lp(0, HSX, 8, 1, 60, 0xffc878, 30);
  cm([HSX + 4, 6, 22, HSX, 3, 4, 44], [HSX + 3.6, 5.6, 20, HSX, 3, 5, 42], L.k, easeOut); },
  [[0, 'door_open', .6], [.4, 'crickets', .5], [.6, 'footsteps_grass', .4]]);
// 56 «Ich habe auf den gezeigt»: en el jardín señalo hacia arriba; Lotte mira mi brazo
shot(75.70, 'C', null, L => { hausS(L, 'night', { fill: 20 }); ges(ich, HSX - 1.6, 0, 18, PI, L, 'senalar', 0, 'determined'); actuar(ich, L.lt, [[0, UPP]], { T: L.T }); pose(lotte, HSX + 1.6, 0, 18.4, PI - .3, L, { headX: -.3 }, 'happy', { mouth: 'o' });
  cm([HSX, 4.6, 8.5, HSX, 5.2, 18, 50], [HSX, 4.7, 9.5, HSX, 5.4, 18, 48], L.k); },
  [[.1, 'whoosh_soft', .4]]);
// 57 «der über unserem Haus hing»: nuestra casa de noche y, encima, un Langen colgando con los ojos abiertos
shot(77.70, 'R', null, L => { hausS(L, 'night', { fill: 18 }); lang(LANG, L, HSX, 44, -8, 0, 1, { look: [0, -.6] }); cm([HSX + 6, 5, 32, HSX, 26, 0, 54], [HSX + 5, 5, 30, HSX, 28, 0, 52], L.k); },
  [[0, 'low_drone', .5]]);
// 58 «und als er die Augen schloss»: de cerca, los ojos del Langen se cierran (noche)
shot(79.59, 'F', null, L => { hausS(L, 'night', { fill: 18 }); lang(LANG, L, HSX, 44, -8, 0, 1, { lid: lidK(L, .2, .4), look: [0, -.6] }); const f = faceOf(LANG); cm([f.x, f.y - 4, f.z + 20, f.x, f.y, f.z, 38], [f.x, f.y - 4, f.z + 18, f.x, f.y, f.z, 36], L.k); },
  [[.2, 'eyelid', .6]]);
// 59 «hat meine Schwester zum ersten Mal»: Lotte mira arriba, boca abierta, la luz de la luna en la cara
shot(80.99, 'I', null, L => { hausS(L, 'night', { fill: 14 }); pose(lotte, HSX + 1.6, 0, 18.4, PI, L, { headX: -.6, aLx: .5, aRx: .5, aLe: 1, aRe: 1 }, 'shock', { mouth: 'o', eyes: 'wide' }); lp(1, HSX + 1.6, 12, 14, 50, 0xdce8ff, 20);
  onFace(lotte, 3.4, 1.2, 0, 40, L.k, 3); },
  [[.1, 'magic_chime', .5]]);
// 60 «den Mond gesehen»: la luna llena, enorme y brillante sobre los tejados; estrellas
shot(82.20, 'Z', null, L => { hausS(L, 'night', { fill: 14 }); show(MOND, HSX + 20, 175, -260, 0, 22); cm([HSX, 4, 30, HSX + 20, 160, -260, 40], [HSX, 4, 30, HSX + 20, 166, -260, 36], L.k); },
  [[0, 'magic_chime', .5]]);
// 61 «Fünfzehn Minuten lang»: Lotte y yo tumbados en el césped mirando arriba; reloj de 15 MIN
shot(83.26, 'W', null, L => { hausS(L, 'night', { fill: 18 }); for (const [c, x] of [[lotte, HSX + 1.8], [ich, HSX - 1.8]]) { put(c, x, .4, 24, 0); c.root.rotation.x = -PI / 2; c.blob.visible = false; actuar(c, 0, [[0, { aLz: .4, aRz: .4 }]], { T: L.T, weight: false }); cara(c, L.T, { expr: 'happy', mouth: 'smile' }); }
  pop3('cyan', '15 MIN', V(HSX, 5, 24), L, .2, 1); cm([HSX, 12, 34, HSX, 0, 26, 46], [HSX, 11, 33, HSX, 0, 26, 44], L.k); },
  [[.2, 'tick', .5], [.5, 'crickets', .5]]);
// 62 «hat sie nicht weggeschaut»: los ojos de Lotte con el reflejo de la luna
shot(84.65, 'C', 'slow', L => { hausS(L, 'night', { fill: 18 }); put(lotte, HSX + 1.8, .4, 24, 0); lotte.root.rotation.x = -PI / 2; lotte.blob.visible = false; actuar(lotte, 0, [[0, { aLz: .4, aRz: .4 }]], { T: L.T, weight: false }); cara(lotte, L.T, { eyes: 'wide', mouth: 'smile', noBlink: true });
  const h = hp(lotte); cm([h.x, h.y + 4.2, h.z + .6, h.x, h.y, h.z, 40], [h.x, h.y + 3.4, h.z + .5, h.x, h.y, h.z, 38], L.k); });
// 63 «Am nächsten Tag wusste es die ganze Schule»: en clase, Lotte de pie lo cuenta con los brazos; los niños boquiabiertos
shot(86.06, 'S', null, L => { klasseS(L); ges(lotte, KLX + 5.5, 0, -8, 0, L, 'discutir', 0, 'happy', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'open_smile', eyes: 'happy' });
  KL.desks.forEach((d, i) => { if (i < 3 || i > 8) return; const p = hW(d); const c = KIDS[i - 3]; put(c, p.x, sitY(c, 2.7), p.z + 2.4, PI); actuar(c, 0, [[0, sitPose({ headX: -.1 })]], { T: L.T, weight: false }); cara(c, L.T + i, { expr: 'shock', mouth: 'o' }); });
  cm([KLX + 9, 6, 3, KLX + 5.5, 4, -8, 46], [KLX + 8.6, 6, 2, KLX + 5.5, 4, -8, 44], L.k); },
  [[0, 'class_amb', .5], [.4, 'kids_wow', .5]]);
// 64 «und nach einer Woche»: delante de nuestra valla, la gente hace cola por la calle
shot(88.33, 'W', null, L => { hausS(L); bajoLona(.3); for (let i = 0; i < 12; i++) { const c = EX[i], x = HSX + 3 + i * 3.4; pose(c, x, 0, 42 + (i % 2) * .6, -PI / 2, L, { headY: Math.sin(L.T + i) * .2 }, i % 3 ? 'happy' : 'neutral'); }
  pop3('tag', '1 WOCHE SPÄTER', V(HSX + 18, 10, 42), L, .1, 1); cm([HSX - 6, 9, 70, HSX + 18, 3, 40, 46], [HSX - 4, 8.4, 66, HSX + 18, 3, 40, 44], L.k); },
  [[.1, 'pop', .4], [.2, 'crowd_murmur', .5]]);
// 65 «stand eine Schlange vor unserem Haus»: la cola larguísima vista desde arriba, hasta la puerta del jardín
shot(89.70, 'R', null, L => { hausS(L); for (let i = 0; i < 20; i++) { const c = EX[i]; const x = HSX + 1 + i * 3.2; pose(c, x, 0, 42 + Math.sin(i) * .5, -PI / 2, L, {}, 'neutral'); } walk(EX[20], L, HSX + .8, 39, PI, 1.6, 0, { expr: 'happy' });
  cm([HSX - 6, 6, 47, HSX + 30, 4, 42, 50], [HSX - 4, 6, 47.5, HSX + 30, 4, 42, 48], L.k); },
  [[.2, 'crowd_murmur', .5]]);
// 66 «Für fünf Euro»: yo en una mesita con la caja: 5 € / 1 MIN; un señor me da una moneda
shot(91.08, 'C', null, L => { hausS(L); show(KASSE, HSX + 2.4, 0, 33, 0, 1); ges(ich, HSX + 2.4, 0, 30.4, 0, L, 'coger', .1, 'happy', { mouth: 'smile' }); ges(EX[0], HSX + 2.6, 0, 37.6, PI, L, 'dar', 0, 'happy', { mouth: 'smile' });
  const t = Math.max(0, L.lt - .3); show(COINS[0], HSX + 2.5, 4.2 - t * 3, 34.5 - t * 3, 0, .8); pop3('gold', '5 €', V(HSX + 2.4, 8, 33), L, .1, 1);
  cm([HSX + 12, 7, 37, HSX + 2.4, 3.6, 33, 42], [HSX + 11, 6.6, 36, HSX + 2.4, 3.6, 33, 40], L.k); },
  [[.1, 'cash', .7], [.4, 'coin', .6]]);
// 67 «gab es eine Minute Himmel»: el cliente mira arriba (yo señalo); un reloj de arena de 1 MINUTE
shot(92.32, 'F', null, L => { hausS(L, 'night', { fill: 18 }); ges(ich, HSX - 3, 0, 18, 0, L, 'senalar', 0, 'determined'); actuar(ich, L.lt, [[0, UPP]], { T: L.T }); pose(EX[0], HSX + 1.6, 0, 20, PI, L, LOOKUP, 'happy', { mouth: 'o' });
  pop3('cyan', '1 MINUTE', V(HSX, 9, 19), L, .1, 1); cm([HSX + 2, 4, 32, HSX - .5, 5, 19, 44], [HSX + 1.6, 4.2, 30, HSX - .5, 5, 19, 42], L.k); },
  [[.1, 'tick', .5]]);
// 68 «Erwachsene haben geweint»: un hombre mayor llora mirando el cielo; lágrimas
shot(93.88, 'S', null, L => { hausS(L, 'night', { fill: 18 }); const c = pose(EX[5], HSX, 0, 20, PI, L, { ...LOOKUP, aRx: 1.4, aRe: 1.8 }, 'cry', { eyes: 'cry', mouth: 'frown' }); tears(c, L.T);
  onFace(c, 3.6, 1, -.4, 40, L.k, 3.1); },
  [[.1, 'sob', .6]]);
// 69 «weil sie seit über vierzig Jahren keine Sterne»: una pareja mayor abrazada mirando las estrellas; «40 JAHRE»
shot(95.33, 'W', null, L => { hausS(L, 'night', { fill: 18 }); pose(EX[29], HSX - 1.5, 0, 20, 0, L, { ...LOOKUP, aRx: .6, aRz: -.4 }, 'happy', { mouth: 'smile', eyes: 'happy' }); pose(EX[30], HSX + 1.5, 0, 20, 0, L, { ...LOOKUP, aLx: .6, aLz: -.4 }, 'cry', { mouth: 'smile' }); tears(EX[30], L.T);
  pop3('red', '40 JAHRE', V(HSX, 9, 20), L, .5, 1); cm([HSX, 4.5, 30, HSX, 6.5, 20, 46], [HSX, 4.6, 28.5, HSX, 6.6, 20, 44], L.k); },
  [[.5, 'pop', .5], [.2, 'sob', .4]]);
// 70 «keine Sterne gesehen hatten»: el cielo nocturno lleno de estrellas sobre las lonas (que están quitadas sobre el jardín)
shot(96.77, 'Z', null, L => { hausS(L, 'night', { fill: 18 }); lang(LANG, L, HSX, 50, -8, 0, 1, { lid: 1 }); cm([HSX, 3, 34, HSX, 60, -40, 54], [HSX, 3, 34, HSX, 64, -40, 52], L.k); },
  [[0, 'magic_chime', .4]]);
// 71 «Das hat den Bürgermeister auf eine Idee gebracht»: el alcalde en la cola, se le ilumina la cara; chispas sobre la cabeza
shot(98.31, 'C', null, L => { hausS(L); const t = L.lt; ges(bm, HSX + 6, 0, 42, -PI / 2 + .6, L, t < .8 ? 'pensar' : 'senalar', t < .8 ? 0 : .8, t < .8 ? 'confused' : 'happy', { mouth: t < .8 ? 'flat' : 'open_smile' }, { aRx: 0 });
  burstAt(scene, 'sparkle', t - .9, [HSX + 6, 8.5, 42], { size: 1.6, color: '#ffe27a' }); onBody(bm, 12, 0, .1, 42, L.k, 10.5); },
  [[.9, 'idea_ding', .7], [.95, 'sparkle', .4]]);
// 72 «ein Fest ohne Planen auf dem Marktplatz»: en la plaza, el alcalde señala las lonas con los brazos abiertos
shot(100.63, 'W', null, L => { marktS(L); bajoLona(.5); ges(bm, MKX, 0, 10, PI, L, 'encoger', 0, 'happy', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'open_smile' }, {}); actuar(bm, L.lt, [[0, { aLx: 2.4, aRx: 2.4, aLz: .6, aRz: .6, headX: -.3 }]], { T: L.T });
  cm([MKX, 6, -6, MKX, 5, 10, 48], [MKX, 6, -4.5, MKX, 5.2, 10, 46], L.k); },
  [[.1, 'crowd_murmur', .4]]);
// 73 «ohne Planen»: las lonas se pliegan (prueba) y entra la luz del sol
shot(101.80, 'R', null, L => { marktS(L); const k = easeInOut(clamp(L.lt / 1)); MK.LONAS.forEach((l, i) => { l.g.position.y = k * 30 * (1 + (i % 3) * .2); l.g.rotation.z = k * (i % 2 ? .6 : -.6); });
  cm([MKX + 20, 6, 40, MKX, 22, 0, 52], [MKX + 18, 6, 36, MKX, 24, 0, 50], L.k); },
  [[0, 'tarp_rustle', .7], [.4, 'whoosh_up', .4]]);
// 74 «mit Musik»: el escenario con altavoces y notas
shot(102.95, 'F', null, L => { marktS(L, 'dusk', { fest: true, lonas: false }); burstAt(scene, 'notes', L.lt % 1.6, [MKX - 10, 6, -51], { size: 1.6 }); burstAt(scene, 'notes', (L.lt + .8) % 1.6, [MKX + 10, 6, -51], { size: 1.6 });
  cm([MKX + 6, 6, -26, MKX, 7, -52, 46], [MKX + 5, 6.4, -28, MKX, 7, -52, 44], L.k); },
  [[0, 'music_up', .6]]);
// 75 «Essen»: la mesa con tartas y comida
shot(103.75, 'S', null, L => { marktS(L, 'dusk', { fest: true, lonas: false }); const t = hW(MK.TISCHE[1]); cm([t.x + 3, 7, t.z + 6, t.x, 4, t.z, 40], [t.x + 2.6, 6.6, t.z + 5.5, t.x, 4, t.z, 38], L.k); },
  [[0, 'plates', .5]]);
// 76 «und Feuerwerk»: fuegos artificiales sobre la plaza
shot(104.31, 'Z', 'punch', L => { marktS(L, 'night', { fest: true, lonas: false }); for (let k = 0; k < 3; k++) burstAt(scene, 'sparkle', (L.lt * 1.4 + k * .3) % 1, [MKX - 30 + k * 30, 60 + k * 8, -60], { size: 8, spread: 10, color: ['#ff4a6a', '#ffd23f', '#4ab0ff'][k], seed: k + Math.floor(L.lt * 1.4) * 3 });
  cm([MKX, 6, 40, MKX, 40, -60, 52], [MKX, 6, 38, MKX, 42, -60, 50], L.k); },
  [[0, 'firework', .8], [.3, 'firework', .6]]);
// 77 «Er nannte es die Nacht des Himmels»: la pancarta NACHT DES HIMMELS sobre el escenario; el alcalde la presenta
shot(104.97, 'C', null, L => { marktS(L, 'dusk', { fest: true, lonas: false }); ges(bm, MKX + 7, 2.4, -50, 0, L, 'senalar', 0, 'happy', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'open_smile' }, { aRx: 0 }); actuar(bm, L.lt, [[0, { aLx: 1.6, aLz: -.6, headY: -.4 }]], { T: L.T });
  cm([MKX + 4, 8, -32, MKX + 5, 9, -50, 48], [MKX + 4, 8.2, -34, MKX + 5, 9.2, -50, 46], L.k); },
  [[.1, 'fanfare', .6]]);
// 78 «des Himmels»: la pancarta de cerca (zoom lento)
shot(106.09, 'I', 'slow', L => { marktS(L, 'dusk', { fest: true, lonas: false }); cm([MKX, 13, -36, MKX, 14, -58, 46], [MKX, 13.6, -42, MKX, 14, -58, 42], L.k); });
// 79 «Und ich sollte dafür sorgen»: el alcalde me da la mano; yo, orgulloso
shot(107.42, 'W', null, L => { marktS(L); bajoLona(.5); pose(bm, MKX + 9, 0, 10, PI / 2, L, { aRx: 1.2, aRz: -.2, aRe: .3 + Math.sin(L.T * 9) * .1 }, 'happy', { mouth: 'smile' }); pose(ich, MKX + 13.2, 0, 10, -PI / 2, L, { aRx: 1.2, aRz: -.2, aRe: .3 + Math.sin(L.T * 9) * .1, headX: -.2 }, 'smug', { mouth: 'smile' });
  cm([MKX + 11, 5, 20, MKX + 11, 4.5, 10, 42], [MKX + 11, 5, 19, MKX + 11, 4.5, 10, 40], L.k); },
  [[.1, 'handshake', .5]]);
// 80 «dass alle Langen die Augen schließen»: los Langen sobre la plaza, todos con los ojos cerrándose a la vez (imaginado)
shot(108.69, 'R', null, L => { marktS(L, 'dusk', { lonas: false }); [[LANG, -36], [DICK, 0], [HERB, 36]].forEach(([g, x], i) => lang(g, L, MKX + x, 70, -40, -x * .005, 1, { lid: lidK(L, .5 + i * .15, .3) }));
  cm([MKX, 54, 50, MKX, 70, -40, 56], [MKX, 55, 46, MKX, 70, -40, 54], L.k); },
  [[.5, 'eyelid', .5], [.65, 'eyelid', .5], [.8, 'eyelid', .5]]);
