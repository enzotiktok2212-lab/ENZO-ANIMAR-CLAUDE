// ---------- a: gancho, el mundo sin aplausos, Bäcker Udo (0 – 19,85 s) ----------
// 1 «In dieser Stadt»: GANCHO. Calle al atardecer llena de gente; en el centro el cartel KLATSCHEN VERBOTEN; un señor levanta las manos para
// aplaudir a un músico callejero y TODOS le señalan; golpe de zoom + zoom lento hacia él.
shot(0, 'W', 'hook', L => { strasse(L, 'dusk'); const X0 = 25; clearNear(X0, 16, 8, 20); clearNear(X0, 5, -14, -12); show(VERBOT[0], X0 + 3, SW, -15.6, 0);
  const g = pose(EX[6], X0 - 5, SW, -16.4, .5, L, { aRx: 1.2 + Math.sin(L.T * 12) * .2, aRe: 1.4, aLx: 1.1, aLe: 1.2, aLz: .2, headY: Math.sin(L.T * 3) * .2 }, 'happy', { mouth: 'open_smile' }); attach(GUITAR, g.aL.hand, [0, -.4, .6], [0, 0, -1.1], .9);
  pose(NB[0], X0, SW, -13.6, 0, L, [[0, { aLx: .4, aRx: .4 }], [.3, { aLx: 1.35, aRx: 1.35, aLz: -.12, aRz: -.12, aLe: 1.1, aRe: 1.1, lean: .05 }]], L.lt > .35 ? 'shock' : 'happy', { mouth: L.lt > .35 ? 'grimace' : 'open_smile' });
  crowdBox(L, X0 - 12, X0 + 12, -18.5, -15, 7, 3, { list: EX.slice(10), mode: i => L.lt > .3 ? 'point' : 'walk', face: V(X0, 3, -13.6), avoid: [[X0, -13.6], [X0 + 4.4, -16.4], [X0 - 5, -16.4]] });
  crowdBox(L, X0 - 15, X0 - 6, -8, -4, 3, 7, { list: EX.slice(20), mode: i => L.lt > .3 ? 'point' : 'walk', face: V(X0, 3, -13.6) }); crowdBox(L, X0 + 6, X0 + 15, -8, -4, 3, 8, { list: EX.slice(24), mode: i => L.lt > .3 ? 'point' : 'walk', face: V(X0, 3, -13.6) });
  cm([X0, 9, 22, X0, 4.6, -14, 48], [X0, 7.4, 12, X0, 4.4, -14, 46], L.k); sh(V(X0, 0, -12), 34); },
  [[0, 'city_amb', .5], [.05, 'guitar', .5], [.3, 'gasp', .6], [.45, 'murmur', .4]]);
// 2 «darfst du nicht in die Hände klatschen.»: de cerca, sus manos se juntan… y una señora le sujeta el brazo justo antes («PSST!»)
shot(0.96, 'Z', null, L => { strasse(L, 'dusk'); const X0 = 25; clearNear(X0, 16, 8, 20); show(VERBOT[0], X0 + 3.4, SW, -17.4, 0);
  const m = pose(NB[0], X0, SW, -13.6, .15, L, [[0, { aLx: 1.35, aRx: 1.35, aLz: .05, aRz: .05, aLe: 1.1, aRe: 1.1 }], [.45, { aLx: 1.35, aRx: 1.35, aLz: -.14, aRz: -.14, aLe: 1.1, aRe: 1.1 }], [.6, { aLx: 1.3, aRx: 1.3, aLz: -.08, aRz: -.08, aLe: 1.2, aRe: 1.2, lean: -.06 }]], L.lt > .6 ? 'shock' : 'happy', { mouth: L.lt > .6 ? 'o' : 'smile' });
  const w = pose(BRIDE, X0 - 2.6, SW, -13, 1.1, L, [[0, { aRx: .4, lean: 0 }], [.5, { aRx: 1.5, aRz: -.4, aRe: .3, aLx: 1.6, aLe: 1.6, lean: .12 }]], 'angry', { mouth: 'o' });
  if (L.lt > .55) bubble(w, 'PSST!', (L.lt - .55) / .3, 1.6);
  crowdBox(L, X0 - 10, X0 + 10, -19, -16.5, 4, 11, { list: EX.slice(10), mode: 'look', face: V(X0, 3, -13.6), avoid: [[X0, -13.6], [X0 - 2.6, -13], [X0 + 3.4, -17.4]] });
  const h = hp(m); cm([h.x - .2, h.y - .2, h.z + 15, h.x - 1.2, h.y - 1, h.z, 42], [h.x - .6, h.y - .4, h.z + 12.5, h.x - 1.2, h.y - 1, h.z, 40], L.k); sh(V(X0, 0, -13), 22); },
  [[.55, 'whisper', .6], [.6, 'cloth', .5]]);
// 3 «… klatschen. Aber»: primerísimo plano de las manos detenidas a un dedo de tocarse; tiemblan; «VERBOTEN!»
shot(2.19, 'F', 'punch', L => { strasse(L, 'dusk'); const m = pose(NB[0], 25, SW, -13.6, 0, L, { aLx: 1.35, aRx: 1.35, aLz: -.1 + Math.sin(L.T * 40) * .015, aRz: -.1 - Math.sin(L.T * 40) * .015, aLe: 1.1, aRe: 1.1 }, 'shock', { mouth: 'grimace' }); sweat(m, L.T, 2);
  badge('red', 'VERBOTEN!', W / 2, H * .2, L.lt / .25, 1, 1.1);
  const a = wpos(m.aL.hand), b = wpos(m.aR.hand), c = a.clone().lerp(b, .5); cm([c.x + .4, c.y + 1.2, c.z + 6, c.x, c.y + .9, c.z, 40], [c.x + .2, c.y + 1.1, c.z + 5.2, c.x, c.y + .9, c.z, 40], L.k); sh(c, 14); },
  [[0, 'freeze', .6], [.1, 'buzzer', .4]]);
// 4 «jede Nacht,»: noche en Mondtal; la cámara vuela hacia la casa de Mika
shot(2.83, 'R', null, L => { mondS(L); const p = hW(MD.pv);
  cm([p.x + 46, 26, p.z + 34, p.x - 4, 8, p.z, 50], [p.x + 30, 17, p.z + 16, p.x - 4, 8, p.z, 46], L.k, easeOut); sh(V(p.x, 0, p.z), 40); }, [[0, 'owl', .5], [.2, 'crickets', .5]]);
// 5 «wenn ich einschlafe,»: Mika en su cama, se le cierran los ojos; zzz
shot(3.69, 'I', null, L => { kzS(L); lie(mika, KZX - 9, -7.4, 4.15, L); KZ.quilt.position.y = 4.6; cara(mika, L.T, L.lt < .4 ? { eyes: 'half', mouth: 'smile' } : { eyes: 'closed', mouth: 'smile' }); const h = hp(mika); zzz(h.clone().add(V(0, 1, 0)), L.T);
  cm([h.x + 5, h.y + 5, h.z + 6, h.x, h.y, h.z + 1, 44], [h.x + 3.6, h.y + 4, h.z + 4.6, h.x, h.y, h.z + 1, 42], L.k); sh(V(KZX - 9, 0, -4), 18); }, [[0, 'yawn_big', .4], [.4, 'zzz', .4]]);
// 6 «höre ich das Gleiche:»: cenital de su cara en la almohada: abre un ojo… luego los dos
shot(4.71, 'S', null, L => { kzS(L); lie(mika, KZX - 9, -7.4, 4.15, L); KZ.quilt.position.y = 4.6; const o = L.lt > .45;
  cara(mika, L.T, o ? { expr: 'worried', eyes: 'wide', mouth: 'flat' } : { eyes: L.lt > .2 ? 'half' : 'closed', mouth: 'flat' });
  const h = hp(mika); cm([h.x + .3, h.y + 6.4, h.z + 1.5, h.x, h.y, h.z - .6, 40], [h.x + .3, h.y + 4.8, h.z + 1.1, h.x, h.y, h.z - .6, 38], L.k); sh(V(KZX - 9, 0, -4), 18); }, [[.4, 'creepy_ting', .5]]);
// 7 «KLATSCH! KLATSCH!»: se incorpora de golpe; la lámpara parpadea y la habitación tiembla
shot(5.85, 'C', 'punch', L => { kzS(L, { lamp: 18 + Math.abs(Math.sin(L.T * 20)) * 30 }); sitUp(mika, KZX - 9, -7.4, L.lt / .25, L, { aLx: .6, aRx: .6, aLz: .5, aRz: .5, aLe: 1.2, aRe: 1.2 }); KZ.quilt.position.y = 4.6;
  cara(mika, L.T, { expr: 'shock', eyes: 'wide', mouth: 'o' }); klatschFX(L, 5.8, 6.9); klatschHit(L, 5.8, 6.9);
  const p = mika.root.position; cm([p.x + 7, 7.4, p.z + 10, p.x, 5, p.z, 44], [p.x + 6, 7, p.z + 8.4, p.x, 5.2, p.z, 42], L.k); sh(V(KZX - 9, 0, -4), 18); }, [[.02, 'gasp', .6], [.1, 'shake', .5]]);
// 8 «KLATSCH! KLATSCH!»: primer plano: se tapa las orejas y da un respingo con cada golpe
shot(6.91, 'G', null, L => { kzS(L); sitUp(mika, KZX - 9, -7.4, 1, L); KZ.quilt.position.y = 4.6; actuar(mika, L.lt, [[0, { lLx: 1.5, lRx: 1.5, aLx: 2.2, aRx: 2.2, aLz: .9, aRz: .9, aLe: 2.3, aRe: 2.3, headX: .05 }]], { T: L.T, weight: false });
  const j = WORDS.filter(w => /KLATSCH/.test(w[2]) && w[0] <= L.T).pop(); const d = j ? L.T - j[0] : 9; mika.root.position.y += d < .15 ? (1 - d / .15) * .25 : 0;
  cara(mika, L.T, { expr: 'shock', eyes: d < .2 ? 'closed' : 'wide', mouth: 'grimace' }); klatschFX(L, 6.9, 8, { pos: [[.28, .28], [.72, .2]] }); klatschHit(L, 6.9, 8, .8);
  onFace(mika, 3.4, .2, .6, 40, L.k, 3); }, [[.05, 'shiver', .4]]);
// 9 «Wie ist das möglich?»: sentado en el borde de la cama, se rasca la cabeza; «?»
shot(8.01, 'W', null, L => { kzS(L); const x = KZX - 4.4; put(mika, x, sitY(mika, 3.9), -3, PI / 2 - .3); mika.blob.visible = false; actuar(mika, L.lt, [[0, { lLx: 1.5, lRx: 1.5, lLk: 1.5, lRk: 1.5, ...GEST.think }]], { T: L.T, weight: false }); cara(mika, L.T, { expr: 'confused', mouth: 'flat' });
  pop3('q', '?', hp(mika).add(V(0, 2.4, 0)), L, .25); const h = hp(mika); cm([h.x + 7, h.y + 1, h.z + 3, h.x, h.y - 1, h.z, 44], [h.x + 6, h.y + .8, h.z + 1.4, h.x, h.y - 1, h.z, 42], L.k); sh(V(x, 0, -3), 18); }, [[.25, 'pop', .5], [.3, 'hum', .3]]);
// 10 «Hier klatscht doch niemand.»: de día, un mago termina su número y el público solo levanta los pulgares en silencio
shot(9.22, 'S', null, L => { strasse(L, 'day'); const m = pose(EX[8], -108, SW, -15.6, 0, L, [[0, { aRx: 1.2, aRe: .3, aLx: .4 }], [.4, { aRx: 2.9, aRz: .3, aRe: .1, aLx: 2.6, aLz: .4 }]], 'happy', { mouth: 'open_smile' });
  crowdAt(L, -108, -15.6, 7, 5, 7.5, 9, { list: EX.slice(14), mode: i => i % 2 ? 'look' : 'wave', face: V(-108, 3, -15.6), gap: 1.6 });
  POST.push(() => EX.slice(14, 22).forEach((c, i) => { if (c.root.visible && i % 2 === 0) actuar(c, 0, [[0, { aRx: 1.7, aRz: -.1, aRe: .9, aLx: .3 }]], { T: L.T }); }));
  cm([-108, 8.4, 9, -108, 4, -14, 46], [-106.8, 8, 6, -108, 4, -14, 44], L.k); sh(V(-108, 0, -12), 24); }, [[0, 'city_amb', .4], [.4, 'sparkle', .4], [.5, 'silence_tick', .5]]);
// 11 «Nicht beim Fußball,»: estadio: ¡gol! la grada salta con los brazos arriba… sin aplaudir
shot(10.49, 'Z', null, L => { stadionS(L, 'day'); const k = clamp(L.lt / .5); show(BALL, SDX + lerp(4, 1.5, k), lerp(1, 3.2, Math.sin(k * PI)), lerp(-20, -34, k), L.T * 6, 1.6);
  pose(EX[2], SDX + 4, 0, -21, PI - .5 + (L.lt > .5 ? PI - .2 : 0), L, [[0, runP(L.T, 0)], [.5, GEST.cheer]], L.lt > .5 ? 'joy' : 'determined', { mouth: 'open_smile' });
  crowdBox(L, SDX - 34, SDX - 26, -16, 2, 10, 5, { list: EX.slice(18), mode: L.lt > .5 ? 'cheer' : 'look', face: V(SDX, 3, -20), jit: .1 });
  POST.push(() => { EX.slice(18, 28).forEach((c, i) => { if (!c.root.visible) return; const row = i % 3; c.root.position.x = SDX - 25.6 - row * 2.6; c.root.position.y += 1.6 + row * 1.6; }); });
  if (L.lt > .5) badge('gold', 'TOOOR!', W / 2, H * .2, (L.lt - .5) / .3);
  cm([SDX + 10, 7, -6, SDX + 1, 3.6, -30, 50], [SDX + 9, 6.4, -9, SDX + 1, 3.6, -30, 48], L.k); sh(V(SDX, 0, -26), 30); }, [[0, 'kick', .6], [.45, 'net', .6], [.5, 'cheer', .5]]);
// 12 «nicht auf Hochzeiten,»: boda: los novios se besan delante de la tarta; los invitados sonríen con las manos a la espalda
shot(11.55, 'I', null, L => { saalS(L); show(BAN.hz, SAX, 11, -15.6, 0, 1);
  const b = pose(BRIDE, SAX - 1.2, 0, -1.4, .9, L, { aLx: .6, aLz: .3, aRx: .4 }, 'happy', { eyes: 'closed', mouth: 'smile' }); const g = pose(NB[2], SAX + 1.2, 0, -1.4, -.9, L, { aRx: .6, aRz: .3, aLx: .4, lean: .06 }, 'happy', { eyes: 'closed', mouth: 'smile' });
  if (L.lt > .3) BAD_.push({ kind: 'heart', w3: hp(b).lerp(hp(g), .5).add(V(0, 1.6 + L.lt, 0)), s: spring(clamp((L.lt - .3) * 3) * 1.6) * .6, a: 1, on: true });
  crowdBox(L, SAX - 12, SAX + 12, -11, -9, 6, 21, { list: EX.slice(10), mode: 'look', face: V(SAX, 3, -1.4), avoid: [[SAX, -10]] }); crowdBox(L, SAX - 13, SAX - 8, -4, 2, 2, 22, { list: EX.slice(16), mode: 'look', face: V(SAX, 3, -1.4) }); crowdBox(L, SAX + 8, SAX + 13, -4, 2, 2, 23, { list: EX.slice(18), mode: 'look', face: V(SAX, 3, -1.4) });
  POST.push(() => EX.slice(10, 20).forEach(c => { if (c.root.visible) actuar(c, 0, [[0, { aLx: -.5, aRx: -.5, aLz: .2, aRz: .2, aLe: .6, aRe: .6 }]], { T: L.T }); }));
  cm([SAX + 1.2, 5.6, 9, SAX, 4.4, -1.4, 44], [SAX + .6, 5.4, 7, SAX, 4.4, -1.4, 42], L.k); sh(V(SAX, 0, 0), 22); }, [[0, 'bells', .5], [.3, 'hug', .4], [.5, 'sparkle', .4]]);
// 13 «nicht mal nach einem Konzert.»: concierto: luces de colores, la guitarrista acaba y el público solo mece mecheros
shot(12.67, 'P', null, L => { saalS(L); SA.CK.visible = false; show(BAN.kz, SAX, 11, -15.6, 0, 1); SA.LC.forEach((l, i) => l.intensity = 120 + Math.sin(L.T * 6 + i) * 60);
  const g = pose(EX[7], SAX + 2.4, 3.8, -6.2, 0, L, { aRx: 1 + Math.sin(L.T * 14) * .3, aRe: 1.2, aLx: 1.2, aLe: .8, aLz: .2, headX: .2 + Math.sin(L.T * 8) * .15 }, 'happy', { eyes: 'closed', mouth: 'open_smile' }); attach(GUITAR, g.aL.hand, [0, -.4, .6], [0, 0, -1.1], .9);
  crowdBox(L, SAX - 13, SAX + 13, 0, 7, 9, 31, { list: EX.slice(10), mode: 'look', face: V(SAX + 2.4, 6, -6), avoid: [[SAX + 2.4, 2], [SAX + 2.4, 5], [SAX + 1, 7], [SAX + 3.8, 7]] });
  POST.push(() => EX.slice(10, 19).forEach((c, i) => { if (!c.root.visible || i > 5) return; actuar(c, 0, [[0, { aRx: 2.8, aRz: Math.sin(L.T * 2 + i) * .3, aRe: .2 }]], { T: L.T }); attach(LIGHTER[i], c.aR.hand, [0, -.6, 0], [PI, 0, 0], .9); }));
  cm([SAX + 3.4, 9, 16, SAX + 2.4, 6.4, -6, 44], [SAX + 1.4, 8.6, 13, SAX + 2.4, 6.6, -6, 42], L.k); sh(V(SAX, 0, -2), 22); }, [[0, 'guitar', .6], [.6, 'silence_tick', .5]]);
// 14 «Der Letzte, der geklatscht hat,»: RECUERDO sepia: delante de la BÄCKEREI, el panadero aplaude feliz; los vecinos se escandalizan
shot(13.95, 'F', null, L => { strasse(L, 'day'); recuerdo(); const x = -234; pose(udo, x, SW, -16, 0, L, { aLx: 1.35, aRx: 1.35, aLz: -.2 - Math.abs(Math.sin(L.T * 14)) * .25, aRz: -.2 - Math.abs(Math.sin(L.T * 14)) * .25, aLe: 1.2, aRe: 1.2 }, 'joy', { mouth: 'open_smile' });
  crowdAt(L, x, -15, 5, 5, 7, 41, { list: EX.slice(10), mode: i => i % 2 ? 'shock' : 'point', face: V(x, 3, -16), gap: 1.4 });
  cm([x + 2, 6.4, 2, x, 5, -16, 44], [x + 1, 6.2, -1, x, 5, -16, 42], L.k); sh(V(x, 0, -15), 22); }, [[0, 'film_roll', .5], [.1, 'clap', .6], [.4, 'clap', .6], [.5, 'gasp_old', .5]]);
// 15 «war Bäcker Udo,»: plano medio de Udo aplaudiendo, la harina vuela; etiqueta con su nombre
shot(15.21, 'S', null, L => { strasse(L, 'day'); recuerdo(); const x = -234; const u = pose(udo, x, SW, -16, .1, L, { aLx: 1.0, aRx: 1.0, aLz: -.2 - Math.abs(Math.sin(L.T * 14)) * .25, aRz: -.2 - Math.abs(Math.sin(L.T * 14)) * .25, aLe: 1.2, aRe: 1.2, headY: Math.sin(L.T * 3) * .1 }, 'joy', { mouth: 'laugh' });
  const c = wpos(u.aL.hand).lerp(wpos(u.aR.hand), .5); dust(c, L.t0 + Math.floor(L.lt / .45) * .45, L.T, 8, .4); badge('tag', 'BÄCKER UDO', W / 2, H * .63, (L.lt - .15) / .3);
  const h = hp(u); cm([h.x + 3, h.y + .2, h.z + 12, h.x, h.y - 1.2, h.z, 42], [h.x + 2.4, h.y + .1, h.z + 10.4, h.x, h.y - 1.2, h.z, 40], L.k); sh(V(x, 0, -15), 14); }, [[.05, 'clap', .6], [.5, 'clap', .6], [.2, 'iris_pop', .4]]);
// 16 «vor genau zwölf Jahren.»: cartel VERMISST en la pared, viejo y ondeando; «12 JAHRE»
shot(16.25, 'R', null, L => { strasse(L, 'dusk'); const P = POSTER[0]; P.visible = true; P.position.set(12, 5.4, -13.2); P.rotation.set(0, 0, Math.sin(L.T * 3) * .03); P.scale.setScalar(1);
  badge('red', '12 JAHRE', W / 2, H * .62, (L.lt - .25) / .3);
  clearNear(12, 6, 8, 20); cm([13, 5.6, -3, 12, 5.2, -13.2, 42], [12.6, 5.5, -5.4, 12, 5.2, -13.2, 40], L.k); sh(V(12, 0, -13), 14); }, [[.1, 'paper', .6], [.25, 'pop', .4], [0, 'wind', .4]]);
// 17 «Seitdem hat ihn niemand mehr gesehen.»: de noche, la panadería cerrada; su gorro tirado en la acera; zoom lento
shot(17.86, 'B', 'slow', L => { strasse(L, 'night'); const x = -234; show(HAT, x + 1, SW, -15, .4, .7); HAT.rotation.z = 1.3;
  cm([x + 4, 5, 2, x, 3, -16, 46], [x + 2, 3.4, -6, x + 1, 1.6, -15, 44], L.k); sh(V(x, 0, -14), 18); }, [[0, 'wind', .5], [.4, 'creepy_ting', .5]]);
