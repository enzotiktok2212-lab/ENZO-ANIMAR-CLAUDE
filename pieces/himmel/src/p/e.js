// ---------- e: planos intermedios (ritmo 1,2–1,3 s): parten los planos largos con otro ángulo del mismo momento ----------
// «Wir nennen sie die Langen» (2): la mano de uno cuelga sobre los tejados, los dedos se mueven
shot(14.00, 'F', null, L => { marktS(L, 'day', { lonas: false }); lang(LANG, L, MKX + 10, 64, -20, 0, 1, { reachR: .1 }); const hd = LANG.aR.hand.getWorldPosition(V(0, 0, 0)); cm([hd.x + 8, hd.y + 2, hd.z + 18, hd.x, hd.y - 1, hd.z, 40], [hd.x + 7, hd.y + 1, hd.z + 16, hd.x, hd.y - 1, hd.z, 38], L.k); },
  [[.1, 'creak', .4]]);
// «Seitdem bin ich der Himmelswächter» (2): primer plano, yo vigilando con los prismáticos
shot(43.15, 'Z', null, L => { marktS(L); bajoLona(.5); const S_ = hW(MK.SITZ); sit(ich, S_.x, S_.y + 7.4, S_.z + .4, .35, L, { headX: -.25, aRx: 1.5, aLx: 1.5, aRe: 1.6, aLe: 1.6, aRz: -.2, aLz: -.2 }); cara(ich, L.T, { expr: 'determined' }); attach(KAMERA, ich.aR.hand, [-.6, -.3, .5], [0, 0, 0], .7);
  onFace(ich, 4.2, 0, -.5, 40, L.k, 3.6); },
  [[.1, 'binoculars', .4]]);
// «über Herberts Bäckerei hängt» (2): Herbert (panadero) saluda a cámara con la cabeza gacha, sin mirar arriba
shot(54.00, 'C', null, L => { marktS(L); ges(herbert, MKX + 64, 0, 14, -PI / 2 + .9, L, 'saludar', 0, 'happy', { mouth: 'open_smile' }, { headX: .3 }); onBody(herbert, 13, 0, .08, 42, L.k, 11.5); },
  [[.1, 'hello_m', .4]]);
// «Seitdem hängt das Bild» (2): Lotte en la cama, abrazada a la almohada, mira el dibujo
shot(61.40, 'W', null, L => { lzS(L, { lamp: 24 }); lie(lotte, LZX - 9, -2, 4.9, L, { aLx: 1.2, aRx: 1.2, aLe: 1.6, aRe: 1.6, headX: -.4 }); cara(lotte, L.T, { expr: 'happy', eyes: 'happy', mouth: 'smile' }); const h = hp(lotte); cm([h.x + 3, h.y + 3, h.z + 3, h.x, h.y + .4, h.z - 1, 40], [h.x + 2.6, h.y + 2.8, h.z + 2.6, h.x, h.y + .4, h.z - 1, 38], L.k); },
  [[.1, 'sigh_happy', .4]]);
// «will sie ihn in echt sehen» (2): el dibujo de la luna, de cerca (la carita de la luna)
shot(63.50, 'S', 'slow', L => { lzS(L, { lamp: 30 }); cm([LZX - 9, 10.2, -5, LZX - 9, 10.2, -11.7, 40], [LZX - 9, 10.2, -7.5, LZX - 9, 10.2, -11.7, 36], L.k); });
// «Sobald ich auf einen der Langen zeige» (2): mi brazo en primer plano apunta a un Langen lejano
shot(69.00, 'R', null, L => { marktS(L, 'day', { lonas: false }); lang(DICK, L, MKX, 70, -60, 0, 1, { look: [0, -.4] }); pose(ich, MKX - 2, 40, 0, PI, L, UPP, 'determined'); const sh_ = ich.aR.hand.getWorldPosition(V(0, 0, 0));
  ich.root.visible = false; cm([MKX + 1, 52, 8, MKX, 70, -60, 50], [MKX + 1, 52, 7, MKX, 70, -60, 48], L.k); },
  [[.1, 'whoosh_soft', .3]]);
// «Ich habe auf den gezeigt» (2): Lotte mira mi brazo, curiosa
shot(76.80, 'F', null, L => { hausS(L, 'night', { fill: 20 }); pose(lotte, HSX + 1.6, 0, 18.4, PI - .3, L, { headX: -.35, headY: -.3 }, 'confused', { mouth: 'o' }); onFace(lotte, 3.4, .4, .4, 40, L.k, 3); },
  [[.1, 'crickets', .4]]);
// «der über unserem Haus hing» (2): contrapicado desde el jardín: el Langen nos mira
shot(78.70, 'C', null, L => { hausS(L, 'night', { fill: 18 }); lang(LANG, L, HSX, 44, -8, 0, 1, { look: [0, -.8], brow: .2 }); const f = faceOf(LANG); cm([HSX + 2, 4, 18, f.x, f.y, f.z, 48], [HSX + 2, 4, 17, f.x, f.y, f.z, 46], L.k); },
  [[.1, 'low_drone', .4]]);
// «Am nächsten Tag wusste es die ganze Schule» (2): dos compañeros boquiabiertos
shot(87.20, 'W', null, L => { klasseS(L); for (const [c, x, ex] of [[KIDS[4], 4, 'o'], [KIDS[5], 7, 'grimace']]) { pose(c, KLX + x, 0, -8.5, 0, L, { aLx: .8, aRx: .8, aLe: 1.6, aRe: 1.6 }, 'shock', { mouth: ex }); }
  cm([KLX + 5.5, 3.6, -1.5, KLX + 5.5, 3.4, -8.5, 42], [KLX + 5.5, 3.6, -2, KLX + 5.5, 3.4, -8.5, 40], L.k); },
  [[.1, 'kids_wow', .5]]);
// «Das hat den Bürgermeister auf eine Idee gebracht» (2): primer plano del alcalde sonriendo, «IDEE!»
shot(99.40, 'Z', 'punch', L => { hausS(L); ges(bm, HSX + 6, 0, 42, -PI / 2 + .6, L, 'senalar', 0, 'happy', { mouth: 'open_smile', eyes: 'happy' }, { aRx: 0 }); pop3('gold', 'IDEE!', V(HSX + 6, 9, 42), L, .1, 1); onFace(bm, 5.4, -.2, .4, 42, L.k, 4.6); },
  [[.1, 'idea_ding', .6]]);
// «dass alle Langen die Augen schließen» (2): yo asiento, decidido
shot(109.60, 'S', null, L => { marktS(L); bajoLona(.5); ges(ich, MKX + 2.2, 0, 10, -PI / 2 + .6, L, 'asentir', 0, 'determined', { mouth: 'smile' }); onFace(ich, 4, 0, .4, 40, L.k, 3.4); },
  [[.1, 'nod', .4]]);
// «nie lange genug hingeschaut» (2): la Oma, desde el sofá, me mira con pena
shot(126.40, 'C', null, L => { omaS(L); sit(oma, OSX + 8, 3.9, -8.4, 0, L, { lean: .2 }); cara(oma, L.T, { expr: 'sad', mouth: 'frown' }); onFace(oma, 4, -.2, -.5, 40, L.k, 3.5); },
  [[.1, 'clock_tick', .4]]);
// «siebenhundert Leute» (2): caras de la multitud, felices, en contrapicado
shot(129.80, 'R', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 30 }); crowdBox(L, MKX + 5, MKX + 21, 14, 20, 8, 23, { mode: i => i % 2 ? 'cheer' : 'clap', face: V(MKX + 13, 3, 25) }); cm([MKX + 13, 2.5, 25, MKX + 13, 5, 16, 50], [MKX + 13, 2.6, 24.4, MKX + 13, 5.4, 16, 48], L.k); },
  [[.1, 'crowd_cheer', .5]]);
// «ein Foto unter den Sternen» (2): la cámara rosa en las manos de Lotte, de cerca
shot(133.50, 'F', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 30 }); ges(lotte, MKX - 4, 0, 20, PI * .9, L, 'coger', 0, 'happy', { eyes: 'happy', mouth: 'smile' }); attach(KAMERA, lotte.aR.hand, [0, -.6, .3], [0, 0, 0], .9);
  const k_ = KAMERA.getWorldPosition(V(0, 0, 0)); cm([k_.x + 1, k_.y + 1, k_.z - 3.6, k_.x, k_.y, k_.z, 38], [k_.x + .8, k_.y + .8, k_.z - 3, k_.x, k_.y, k_.z, 36], L.k); },
  [[.2, 'camera_click', .5]]);
// «einer nach dem anderen» (2): yo señalo a uno y a otro, rápido, de cerca
shot(141.20, 'C', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 30 }); ges(ich, MKX - 6, 0, 10, PI * .9 + Math.sin(L.lt * 6) * .4, L, 'senalar', 0, 'determined', {}, { aRx: 0 }); actuar(ich, L.lt, [[0, UPP]], { T: L.T }); onBody(ich, 10, .3, .1, 44, L.k, 9); },
  [[.1, 'whoosh_soft', .3], [.5, 'whoosh_soft', .3]]);
// «für ein paar Sekunden war die ganze Stadt still» (2): Lotte, quieta, mirando arriba con la boca abierta
shot(152.70, 'W', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 26 }); pose(lotte, MKX - 3.6, 0, 10.4, PI * .9, L, LOOKUP, 'shock', { mouth: 'o', eyes: 'wide' }); AUGEN.set(L.T, 0, 0, V(MKX, 0, 0), 900); onFace(lotte, 4, 1.2, -.4, 42, L.k, 3.5); });
// «was ich die ganzen Monate getan hatte» (2): recuerdo: varios Langen sobre la plaza cerrando los ojos uno tras otro
shot(165.30, 'F', null, L => { marktS(L, 'day', { lonas: false }); recuerdo(.9); [[DICK, -30], [SCHL, 0], [HERB, 30]].forEach(([g, x], i) => lang(g, L, MKX + x, 72, -40, 0, 1, { lid: lidK(L, .1 + i * .25, .2) })); cm([MKX, 56, 40, MKX, 72, -40, 56], [MKX, 57, 37, MKX, 72, -40, 54], L.k); },
  [[.1, 'eyelid', .4], [.35, 'eyelid', .4], [.6, 'eyelid', .4]]);
// «die Augen zugemacht» (2): Lotte, a mi lado, sigue mirando arriba, asustada
shot(184.40, 'W', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 14 }); lila(.8); DARK = .25; pose(lotte, MKX - 3.6, 0, 10.4, PI * .9, L, { ...LOOKUP, ...shiver(L.T, .6) }, 'scared', { mouth: 'grimace' }); onFace(lotte, 4, 1, .5, 40, L.k, 3.4); },
  [[.1, 'heartbeat', .5]]);
// «sie soll nicht hinschauen» (2): Lotte cierra los ojos y se agarra a mí
shot(187.90, 'C', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 14 }); lila(.8); DARK = .25; pose(lotte, MKX - 3.6, 0, 10.4, PI * .9 + .4, L, { aLx: 1.2, aRx: 1.2, aLz: -.4, aRz: -.4, headX: .3 }, 'scared', { eyes: 'closed', mouth: 'frown', noBlink: true }); onFace(lotte, 3.6, .3, -.3, 40, L.k, 3.1); },
  [[.1, 'whisper', .4]]);
// «Nur Lottes Kleid» (2): yo, de rodillas, cojo el vestido con las manos temblando
shot(195.70, 'S', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 22 }); show(KLEID, MKX - 3.6, 0, 10.6, .4, 1); put(ich, MKX - 5, 0, 10.2, PI * .9 + .9); actuar(ich, 0, [[0, { crouch: 1.1, lLx: 1.2, lRx: .4, lLk: 1.8, lRk: 1.4, lean: .5, aLx: 1.2, aRx: 1.2, aLe: .6, aRe: .6, headX: .5, ...shiver(L.T, .7) }]], { T: L.T });
  cara(ich, L.T, { expr: 'cry', eyes: 'cry' }); tears(ich, L.T); cm([MKX - 1, 5, 4.5, MKX - 4.4, 2, 10.4, 44], [MKX - 1.3, 4.8, 5, MKX - 4.4, 2, 10.4, 42], L.k); },
  [[.1, 'cloth', .5], [.4, 'sob', .5]]);
// «Alle Langen hatten die Augen geschlossen» (2): plano más cerca de dos de ellos, quietos, ojos cerrados
shot(199.10, 'R', null, L => { marktS(L, 'night', { lonas: false, fill: 10 }); lila(1); lang(DICK, L, MKX - 14, 72, -40, .2, 1, { lid: 1, sway: .3 }); lang(SCHL, L, MKX + 14, 72, -46, -.2, 1, { lid: 1, sway: .3 }); cm([MKX, 66, -4, MKX, 70, -42, 48], [MKX, 66, -6, MKX, 70, -42, 46], L.k); },
  [[.1, 'low_drone', .4]]);
// «hingen siebenhundert neue Gestalten» (2): travelling lateral entre las figuras colgantes
shot(205.60, 'W', null, L => { marktS(L, 'night', { lonas: false, fill: 6 }); lila(1); DARK = .1; HAENG.set(L.T, MKX, 0); const x = lerp(-30, 10, L.k); cm([MKX + x, 96, -40, MKX + x + 10, 100, -160, 50], [MKX + x, 96, -40, MKX + x + 10, 100, -160, 50], 1); },
  [[.1, 'rope_creak', .5]]);
