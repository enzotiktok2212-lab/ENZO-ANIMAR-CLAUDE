// ===== C: Papá Noel, el Rodelberg, el seguimiento y la Krippe (126 – 235 s) =====
const KRY = KR.ry;
const kput = (c, lx, lz, face = 0, y = 0) => { const p = kp(lx, 0, lz); return put(c, p.x, y, p.z, KRY + face); };
const kcam = (L, a, b, e = easeInOut) => { const A = kp(a[0], a[1], a[2]), At = kp(a[3], a[4], a[5]), B = kp(b[0], b[1], b[2]), Bt = kp(b[3], b[4], b[5]); cm([A.x, A.y, A.z, At.x, At.y, At.z, a[6]], [B.x, B.y, B.z, Bt.x, Bt.y, Bt.z, b[6]], L.k, e); };
const crawl = { lean: 1.25, crouch: .65, aLx: 1.6, aRx: 1.6, aLe: .2, aRe: .2, lLx: 1.5, lRx: 1.5, lLk: 1.7, lRk: 1.7, headX: -.6 };
const crawlP = T => ({ ...crawl, aLx: 1.6 + Math.sin(T * 8) * .3, aRx: 1.6 - Math.sin(T * 8) * .3, lLk: 1.7 + Math.sin(T * 8) * .2, lRk: 1.7 - Math.sin(T * 8) * .2 });
// noche dentro de la Krippe: luz de linterna cálida
function krNight(o = {}) { stSet({ night: true, c: V(KR.x, 0, KR.z), sh: 24 }); hemi.intensity = .55; FILL.intensity = 12; const p = kp(o.lx ?? 1, 3.4, o.lz ?? 1); TL.intensity = (o.tl ?? 46) * .4; TL.position.copy(p); BAUM.set('old'); }
const ROCK = () => kp(-3.2, 0, -2.2), BUCHP = () => kp(2.6, .25, .6);
const STAMP = P_(textPlane(2.2, 1.4, 220, 140, (c, w, h) => { c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#2a4ad8'; c.lineWidth = 5; c.strokeRect(8, 8, w - 16, h - 16); txt(c, 'STADTBIBLIOTHEK', w / 2, 36, 20, '#2a4ad8'); txt(c, 'RÜCKGABE BIS', w / 2, 72, 18, '#1a1a1a'); txt(c, '6. JANUAR', w / 2, 104, 30, '#d8202a'); }));
// 109 «Zuerst ging ich zum Weihnachtsmann, weil» Theo sube la escalera de incendios del Rathaus con una linterna
shot(126.71, 'W', null, L => { stSet({ night: true }); const y = lerp(8, 15, L.k); put(theo, -12, y, -66, PI); actuar(theo, 0, [[0, { aLx: 2.6, aRx: 2.2 + Math.sin(L.T * 6) * .3, aLe: .3, aRe: .3, lLx: Math.sin(L.T * 6) * .6, lRx: -Math.sin(L.T * 6) * .6 }]], { T: L.T }); theo.blob.visible = false;
  cara(theo, L.T, { expr: 'determined' }); cm([-4, y + 2, -50, -12, y + 2, -66, 44], [-5, y + 3, -52, -12, y + 3, -66, 42], L.k); }, [[.1, 'ladder_climb', .9]]);
// 110 «er die Wünsche von allen Kindern» el saco de Papá Noel desbordando de cartas de deseos
shot(128.0, 'Z', null, L => { stSet({ night: true }); santaSleep(L); for (let i = 0; i < 6; i++) show(GESCH[i], BALKP.x - 4 + i * 1.4, BALKP.y + .4, BALKP.z + 1.6, i, .6); cm([BALKP.x + 4, BALKP.y + 4, BALKP.z + 10, BALKP.x - 2, BALKP.y + 1, BALKP.z, 42], [BALKP.x + 3, BALKP.y + 3.6, BALKP.z + 8.6, BALKP.x - 2, BALKP.y + 1, BALKP.z, 40], L.k); badge('tag', 'ALLE WÜNSCHE', W / 2, H * .2, clamp((L.lt - .2) / .3)); }, [[.2, 'paper_rustle', .8]]);
// 111 «kennt.» la cara dormida de Papá Noel
shot(129.08, 'C', null, L => { stSet({ night: true }); santaSleep(L); const h = hp(santa); cm([h.x, h.y + 4, h.z + 5, h.x, h.y, h.z, 40], [h.x, h.y + 3.6, h.z + 4.4, h.x, h.y, h.z, 38], L.k); }, [[.05, 'snore', .9]]);
// 112 «Aber er schnarchte nur auf dem» Theo lo zarandea; Papá Noel ronca más fuerte
shot(129.37, 'F', null, L => { stSet({ night: true }); santaSleep(L); put(theo, BALKP.x + 3.6, BALKP.y, BALKP.z + 1, -PI / 2 - .3); actuar(theo, 0, [[0, { ...GEST.push, aLx: 1.2 + Math.sin(L.T * 14) * .2, aRx: 1.2 + Math.sin(L.T * 14) * .2 }]], { T: L.T }); cara(theo, L.T, { expr: 'worried', mouth: 'talk' });
  cm([BALKP.x + 6, BALKP.y + 5, BALKP.z + 10, BALKP.x + 1.6, BALKP.y + 1.5, BALKP.z, 42], [BALKP.x + 5.6, BALKP.y + 4.6, BALKP.z + 9, BALKP.x + 1.6, BALKP.y + 1.5, BALKP.z, 40], L.k); }, [[.1, 'shake_cloth', .8], [.4, 'snore', 1]]);
// 113 «Rathausdach.» los dos en el balcón, el Rathaus iluminado y la nieve
shot(130.5, 'W', null, L => { stSet({ night: true }); santaSleep(L); put(theo, BALKP.x + 3.6, BALKP.y, BALKP.z + 1, -.3); actuar(theo, 0, [[0, GEST.shrug]], { T: L.T }); cara(theo, L.T, { expr: 'confused' }); cm([BALKP.x + 16, BALKP.y + 2, BALKP.z + 26, BALKP.x, BALKP.y + 2, BALKP.z, 46], [BALKP.x + 14, BALKP.y + 2, BALKP.z + 23, BALKP.x, BALKP.y + 2, BALKP.z, 44], L.k); }, [[.2, 'snore', .6], [.6, 'wind_soft', .5]]);
// 114 «Neben ihm lag sein eigener Wunschzettel.» un papel verde junto a la mano de Papá Noel; Theo lo coge
shot(131.33, 'Z', null, L => { stSet({ night: true }); santaSleep(L); const z = show(ZETTEL, BALKP.x + 1.6, BALKP.y + .3 + clamp((L.lt - .9) / .4) * 2.6, BALKP.z + 1.6, 0, .9); z.rotation.x = lerp(-1.4, -.2, clamp((L.lt - .9) / .4));
  cm([BALKP.x + 3, BALKP.y + 3.2, BALKP.z + 5, BALKP.x + 1.6, BALKP.y + .4, BALKP.z + 1.6, 40], [BALKP.x + 2.6, BALKP.y + 2.6, BALKP.z + 4.2, BALKP.x + 1.6, BALKP.y + .6, BALKP.z + 1.6, 38], L.k); }, [[.3, 'paper_slide', .8]]);
// 115 «Darauf stand nur ein einziges Wort.» la carta de cerca (el espectador lee URLAUB en rojo sobre verde)
shot(133.21, 'C', null, L => { stSet({ night: true }); const z = show(ZETTEL, BALKP.x + 2, BALKP.y + 3, BALKP.z + 2, 0, 1); cm([BALKP.x + 2, BALKP.y + 3.1, BALKP.z + 6.4, BALKP.x + 2, BALKP.y + 3, BALKP.z + 2, 40], [BALKP.x + 2, BALKP.y + 3.05, BALKP.z + 5.8, BALKP.x + 2, BALKP.y + 3, BALKP.z + 2, 38], L.k); }, [[.2, 'paper_rustle', .6]]);
// 116 «Aber für mich war der Zettel» Theo mira el papel, entrecierra los ojos
shot(134.89, 'S', null, L => { stSet({ night: true }); put(theo, BALKP.x + 3, BALKP.y, BALKP.z + 1.4, .15); actuar(theo, 0, [[0, { aLx: 1.4, aRx: 1.4, aLe: 1, aRe: 1, headX: .3 }]], { T: L.T }); cara(theo, L.T, { expr: 'confused' }); inHand(ZETTEL, theo, 'R', [-.6, .4, .8], .8);
  onFace(theo, 6, 0, .4, 40, L.k); }, [[.2, 'hmm', .7]]);
// 117 «leer.» lo que ve Theo: el mismo papel... vacío
shot(135.83, 'F', 'punch', L => { stSet({ night: true }); const z = show(ZETTEL0, BALKP.x + 2, BALKP.y + 3, BALKP.z + 2, 0, 1); cm([BALKP.x + 2, BALKP.y + 3.1, BALKP.z + 6, BALKP.x + 2, BALKP.y + 3, BALKP.z + 2, 40], [BALKP.x + 2, BALKP.y + 3.05, BALKP.z + 5.6, BALKP.x + 2, BALKP.y + 3, BALKP.z + 2, 38], L.k); badge('q', '?', W * .72, H * .3, clamp(L.lt / .2)); }, [[0, 'impact', .5]]);
// 118 «Also blieb nur ein Verdächtiger.» desde el balcón, zoom lento a la plaza: la corona brilla entre la multitud
shot(136.11, 'Z', 'slow', L => { stSet({ night: true }); put(jonte, 6, 0, 30, PI * .8); cara(jonte, L.T, { expr: 'smug' }); actuar(jonte, 0, [[0, 'wave']], { T: L.T }); crowdAt(L, 6, 30, 12, 4, 12, 6, { mode: 'walk', full: true, avoid: [[6, 30]] });
  cm([BALKP.x + 2, BALKP.y + 3, BALKP.z + 2, 6, 3, 30, 46], [BALKP.x + 4, BALKP.y + 1, BALKP.z + 6, 6, 4.4, 30, 18], L.k, easeIn); }, [[.1, 'crowd_murmur', .6]]);
// 119 «Der, der am meisten zu verlieren» Jonte con una montaña de regalos detrás
shot(137.37, 'W', null, L => { stSet({ day: true, c: V(6, 0, 30) }); put(jonte, 6, 0, 30, 0); actuar(jonte, 0, [[0, GEST.cross]], { T: L.T }); cara(jonte, L.T, { expr: 'smug' }); GESCH.forEach((g, i) => show(g, 6 - 4 + (i % 5) * 2, Math.floor(i / 5) * 1.7, 27 - (i % 2), i * .3, 1));
  onBody(jonte, 13, .2, .12, 42, L.k, 11); }, [[.2, 'box_drop', .6]]);
// 120 «hatte.» Jonte sonríe de lado
shot(138.67, 'C', null, L => { stSet({ day: true, c: V(6, 0, 30) }); put(jonte, 6, 0, 30, 0); cara(jonte, L.T, { expr: 'smug', mouth: 'smile' }); actuar(jonte, 0, [[0, GEST.cross]], { T: L.T }); onFace(jonte, 5.4, 0, 0, 40, L.k); }, [[.1, 'sparkle', .5]]);
// 121 «Wer jeden Tag Geschenke kriegt, will» Jonte rompe papel tras papel, confeti
shot(139.12, 'S', null, L => { stSet({ day: true, c: V(6, 0, 30) }); put(jonte, 6, 0, 30, 0); actuar(jonte, 0, [[0, { aLx: 1.4 + Math.sin(L.T * 12) * .3, aRx: 1.4 - Math.sin(L.T * 12) * .3, aLe: 1, aRe: 1 }]], { T: L.T }); cara(jonte, L.T, { expr: 'happy' }); const g = show(GESCH[2], 6, 0, 32, 0, 1.1); g.LID.rotation.x = -clamp(L.lt / .4) * 1.8;
  confetti(V(6, 2, 32), L.t0 + .3, L.T, 40, .5); onBody(jonte, 11, -.3, .12, 42, L.k, 9.6); }, [[.2, 'paper_tear', 1], [.6, 'paper_tear', .7]]);
// 122 «doch nie, dass Weihnachten aufhört.» Theo, detective, entrecierra los ojos tras una farola
shot(140.5, 'Z', null, L => { stSet({ day: true, c: V(-22, 0, 30) }); put(theo, -22, 0, 30, .6); actuar(theo, 0, [[0, { ...GEST.think, headX: .1 }]], { T: L.T }); cara(theo, L.T, { expr: 'sus' }); onFace(theo, 6, 0, .3, 40, L.k); }, [[.2, 'hmm', .8], [.5, 'suspense_sting', .6]]);
// 123 «Aber es gab ein Problem.» zoom lento hacia la cima del Rodelberg y la Schanze
shot(141.8, 'R', 'slow', L => { rbSet(); const p = TOP(); put(jonte, p.x, p.y, p.z, 0); actuar(jonte, 0, [[0, GEST.cross]], { T: L.T }); cara(jonte, L.T, { expr: 'smug' }); cm([RBX, 8, 60, RBX, 30, -50, 50], [RBX, 22, 0, RBX, 38, -60, 40], L.k, easeIn); }, [[.1, 'wind_howl', .7]]);
// 124 «Unser Rodelberg hat ein Gesetz:» pergamino clavado en un poste: GESETZ DES KÖNIGS
const GESETZ = P_(textPlane(5, 6, 300, 360, (c, w, h) => { c.fillStyle = '#f2e2b8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#8a5a2a'; c.lineWidth = 8; c.strokeRect(6, 6, w - 12, h - 12); txt(c, 'GESETZ', w / 2, 50, 50, '#8a1a1a'); ['Nur wer von der', 'SCHANZE', 'gefahren ist,', 'darf mit dem', 'KÖNIG', 'sprechen.'].forEach((t, i) => txt(c, t, w / 2, 110 + i * 40, t === t.toUpperCase() ? 38 : 28, '#3a2a1a')); }));
shot(142.84, 'F', null, L => { rbSet({ c: V(RBX + 10, 0, 40) }); show(GESETZ, RBX + 10, 5, 40, -.2); cm([RBX + 11.4, 5, 48, RBX + 10, 5, 40, 40], [RBX + 11.2, 5, 46.6, RBX + 10, 5, 40, 38], L.k); }, [[.1, 'paper_unroll', .9]]);
// 125 «Nur wer von der Schanze gefahren» un niño baja por la pista y salta la Schanze
shot(144.17, 'W', null, L => { rbSet(); const c = KIDS[3]; const z = lerp(-50, -20, L.k), y = RB.hgt(z) + 2 + Math.sin(clamp(L.k * 1.4) * PI) * 6; put(c, RBX, y, z, 0); actuar(c, 0, [[0, { ...sitPose(), aLx: 2.4, aRx: 2.4 }]], { T: L.T, weight: false }); laughF(c, L.T); show(SLED2, RBX, y - .2, z, 0);
  cm([RBX + 26, y + 4, z + 20, RBX, y, z, 46], [RBX + 24, y + 4, z + 16, RBX, y, z, 44], L.k); }, [[.05, 'sled_slide', .9], [.5, 'kid_yay', .7]]);
// 126 «ist, darf mit dem König sprechen.» arriba, el niño habla con Jonte; los demás esperan detrás de una cuerda
shot(145.3, 'S', null, L => { rbSet(); const p = TOP(); put(jonte, p.x, p.y, p.z, .5); actuar(jonte, 0, [[0, { aRx: .6, aRe: 1.2 }]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'smug'); put(KIDS[3], p.x + 3, p.y, p.z + 2, -PI / 2 - .3); actuar(KIDS[3], 0, [[0, GEST.lean_in]], { T: L.T }); cara(KIDS[3], L.T, { expr: 'happy', mouth: 'talk' });
  cm([p.x - 6, p.y + 4, p.z + 12, p.x + 1.4, p.y + 3, p.z, 42], [p.x - 5, p.y + 4, p.z + 11, p.x + 1.4, p.y + 3, p.z, 40], L.k); }, [[.2, 'murmur', .6]]);
// 127 «Zur Schanze führen einunddreißig Stufen aus» los escalones de hielo subiendo, grúa
shot(146.83, 'R', null, L => { rbSet(); const a = RB.STEPS[0], b = RB.STEPS[30]; cm([a.x + 8, a.y + 4, a.z + 6, a.x, a.y, a.z - 10, 48], [a.x + 8, b.y - 6, lerp(a.z, b.z, .55), b.x, b.y, b.z, 46], L.k); badge('cyan', '31 STUFEN', W / 2, H * .18, clamp((L.lt - .3) / .3)); }, [[.2, 'ice_creak', .8]]);
// 128 «Eis.» un escalón brillante de hielo, una gota resbala
shot(148.7, 'C', null, L => { rbSet(); const a = RB.STEPS[2]; cm([a.x + 3, a.y + 1.4, a.z + 3, a.x, a.y, a.z, 38], [a.x + 2.6, a.y + 1.2, a.z + 2.6, a.x, a.y, a.z, 36], L.k); }, [[.1, 'ice_crack', .8]]);
// 129 «Ich schaffte eine.» Theo en el primer escalón, las piernas temblando
shot(149.21, 'Z', null, L => { rbSet(); const s = RB.STEPS[0]; put(theo, s.x, s.y, s.z, PI); actuar(theo, 0, [[0, { aLx: .8, aLz: .6, aRx: .8, aRz: .6, crouch: .2 }]], { T: L.T, extra: shiver(L.T, 2) }); cara(theo, L.T, { expr: 'worried', mouth: 'grimace' }); onBody(theo, 11, .5, .1, 42, L.k, 9.5); badge('cyan', '1', W * .75, H * .3, clamp(L.lt / .2)); }, [[.1, 'step_ice', .9]]);
// 130 «Dann zwei.» segundo escalón, Theo se agarra a la cuerda
shot(149.94, 'S', null, L => { rbSet(); const s = RB.STEPS[1]; put(theo, s.x, s.y, s.z, PI); actuar(theo, 0, [[0, { aLx: 1.6, aLz: .9, aLe: .3, aRx: .6, crouch: .25 }]], { T: L.T, extra: shiver(L.T, 2) }); cara(theo, L.T, { expr: 'shock', mouth: 'grimace' }); onBody(theo, 10, -.6, .15, 42, L.k, 9); badge('cyan', '2', W * .75, H * .3, clamp(L.lt / .2)); }, [[.1, 'step_ice', .9]]);
// 131 «Dann rutschte ich auf dem Bauch» Theo resbala y baja de barriga por los escalones
shot(150.61, 'F', null, L => { rbSet(); const k = clamp(L.lt / .9), s0 = RB.STEPS[1], s1 = V(RB.STEPS[0].x, RB.hgt(36), 36); const p = s0.clone().lerp(s1, k); put(theo, p.x, p.y + .6, p.z, PI); theo.root.rotation.order = 'YXZ'; theo.root.rotation.x = -1.4;
  actuar(theo, 0, [[0, { aLx: 2.8, aRx: 2.8, lLx: .1, lRx: .1 }]], { T: L.T, weight: false }); cara(theo, L.T, { expr: 'shock', mouth: 'o' }); dust(p, L.t0 + .2, L.T, 6, .5); cm([p.x + 14, p.y + 6, p.z + 6, p.x, p.y, p.z, 44], [p.x + 14, p.y + 5, p.z + 9, p.x, p.y, p.z, 42], L.k); }, [[.05, 'slide_whoosh', 1], [.3, 'bump', .7]]);
// 132 «wieder runter.» aterriza abajo, el casco rebota
shot(151.6, 'C', 'punch', L => { rbSet(); put(theo, RB.STEPS[0].x, RB.hgt(36), 36, PI); theo.root.rotation.order = 'YXZ'; theo.root.rotation.x = -1.5; theo.root.position.y += .5; actuar(theo, 0, [[0, { aLx: 2.4, aRx: 2.4 }]], { T: L.T, weight: false }); cara(theo, L.T, { expr: 'tired', mouth: 'grimace' }); dust(V(RB.STEPS[0].x, 0, 36), L.t0, L.T, 10, .9);
  cm([RB.STEPS[0].x + 10, RB.hgt(36) + 5, 44, RB.STEPS[0].x, RB.hgt(36) + 1, 36, 42], [RB.STEPS[0].x + 9, RB.hgt(36) + 4.6, 43, RB.STEPS[0].x, RB.hgt(36) + 1, 36, 40], L.k); }, [[0, 'thud', 1], [.2, 'helmet_bonk', .8]]);
// al pie: Jonte junto al montón de nieve con su corte; Theo se acerca
const BOT = V(RBX + 26, 0, 34);
// 133 «„Entschuldigung, Eure Majestät.“» Theo hace una reverencia torpe ante Jonte
shot(152.36, 'W', null, L => { rbSet({ c: BOT }); put(jonte, BOT.x, RB.hgt(BOT.z), BOT.z, 0); actuar(jonte, 0, [[0, GEST.cross]], { T: L.T }); cara(jonte, L.T, { expr: 'smug' }); put(theo, BOT.x, RB.hgt(BOT.z + 5), BOT.z + 5, PI); actuar(theo, 0, [[0, { lean: .5, headX: .2, aLx: .3, aRx: .3 }]], { T: L.T }); talk(theo, L.T, L.t0, L.t1, 'worried');
  crowdAt(L, BOT.x, BOT.z, 8, 7, 13, 12, { mode: 'idle', full: true, avoid: [[BOT.x, BOT.z], [BOT.x, BOT.z + 5]], face: V(BOT.x, 3, BOT.z + 2) }); cm([BOT.x + 9, 5, BOT.z + 6, BOT.x, 3.5, BOT.z + 2.5, 44], [BOT.x + 8, 5, BOT.z + 5, BOT.x, 3.5, BOT.z + 2.5, 42], L.k); }, [[.1, 'shuffle', .6]]);
// 134 «Jonte schaute über meinen Helm hinweg.» cámara baja tras Theo: Jonte mira por encima de él, aburrido
shot(153.9, 'Z', null, L => { rbSet({ c: BOT }); put(jonte, BOT.x, RB.hgt(BOT.z), BOT.z, 0); actuar(jonte, 0, [[0, { ...GEST.cross, headX: -.25, headY: .3 }]], { T: L.T }); cara(jonte, L.T, { expr: 'tired' }); put(theo, BOT.x, RB.hgt(BOT.z + 3.5), BOT.z + 3.5, PI); cara(theo, L.T, { expr: 'worried' });
  cm([BOT.x - 2.6, 3.4, BOT.z + 9, BOT.x, 5.2, BOT.z, 44], [BOT.x - 2.4, 3.6, BOT.z + 8.4, BOT.x, 5.4, BOT.z, 42], L.k); }, [[.2, 'wind_soft', .6]]);
// 135 «„Könige diskutieren nicht.“» Jonte se da la vuelta con la bufanda al viento
shot(155.97, 'C', null, L => { rbSet({ c: BOT }); put(jonte, BOT.x, RB.hgt(BOT.z), BOT.z, lerp(0, PI * .8, easeInOut(clamp((L.lt - .7) / .5)))); actuar(jonte, 0, [[0, GEST.cross]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'smug'); onFace(jonte, 6, 0, 0, 40, L.k); }, [[.7, 'cloth_whip', .8]]);
// 136 «Und bevor ich noch etwas sagen» Theo abre la boca, levanta un dedo
shot(157.41, 'S', null, L => { rbSet({ c: BOT }); put(theo, BOT.x, RB.hgt(BOT.z + 3.5), BOT.z + 3.5, 0); actuar(theo, 0, [[0, { aRx: 1.8, aRe: 1.4, aRz: -.2 }]], { T: L.T }); cara(theo, L.T, { expr: 'worried', mouth: 'o' }); onFace(theo, 6, 0, 0, 40, L.k); }, [[.3, 'inhale', .6]]);
// 137 «konnte, schubste mich jemand in den» un niño grande empuja a Theo por la espalda
shot(158.59, 'W', null, L => { rbSet({ c: BOT }); const k = clamp(L.lt / .5); put(theo, BOT.x - 2, RB.hgt(BOT.z + 1), BOT.z + 1 + k * 2, PI / 2 - .4); actuar(theo, 0, [[0, {}], [.3, GEST.recoil]], { T: L.T }); cara(theo, L.T, { expr: 'shock', mouth: 'o' });
  const c = KIDS[9]; put(c, BOT.x - 5, RB.hgt(BOT.z), BOT.z - 1 + k * 1.5, PI / 2 - .4); heightTo(c, 1.15); actuar(c, 0, [[0, {}], [.15, GEST.push]], { T: L.T }); cara(c, L.T, { expr: 'smug', mouth: 'grin' }); cm([BOT.x + 8, 5, BOT.z + 10, BOT.x - 3, 3, BOT.z + 1, 44], [BOT.x + 7, 5, BOT.z + 9, BOT.x - 3, 3, BOT.z + 1, 42], L.k); }, [[.25, 'push', 1], [.35, 'oof', .8]]);
// 138 «großen Schneehaufen.» Theo vuela de cabeza al gran montón de nieve
shot(159.68, 'F', 'punch', L => { rbSet({ c: V(RBX, 0, 52) }); const k = clamp(L.lt / .45); put(theo, RBX + lerp(5, 0, k), 3 + Math.sin(k * PI) * 2 + (1 - k) * 0, 52 + lerp(-6, 0, k), PI / 2); theo.root.rotation.order = 'YXZ'; theo.root.rotation.x = lerp(0, -1.2, k);
  actuar(theo, 0, [[0, GEST.shock]], { T: L.T, weight: false }); cara(theo, L.T, { expr: 'shock', mouth: 'o' }); dust(V(RBX, 3.5, 52), L.t0 + .45, L.T, 14, 1.3); cm([RBX + 10, 6, 66, RBX, 3, 52, 46], [RBX + 9, 6, 64, RBX, 3, 52, 44], L.k); }, [[.4, 'snow_poof', 1], [.45, 'thud_soft', .8]]);
// 139 «Ich fiel nicht mal um.» el polvo se asienta: Theo de pie, clavado
const stuck = (L, ex = 'shock') => { put(theo, RBX, 1.6, 52, 0); actuar(theo, 0, [[0, { aLx: .1, aRx: .1, aLz: .1, aRz: .1 }]], { T: L.T }); cara(theo, L.T, { expr: ex }); };
shot(160.59, 'C', null, L => { rbSet({ c: V(RBX, 0, 52) }); stuck(L, 'shock'); dust(V(RBX, 3.5, 52), L.t0 - .6, L.T, 10, 1.3); cm([RBX + 2, 6, 64, RBX, 4.6, 52, 42], [RBX + 2, 6, 62, RBX, 4.6, 52, 40], L.k); }, [[.1, 'snow_settle', .7]]);
// 140 «Ich steckte einfach senkrecht im Schnee,» plano entero: Theo hundido hasta la cintura, brazos pegados
shot(161.57, 'W', null, L => { rbSet({ c: V(RBX, 0, 52) }); stuck(L, 'tired'); cm([RBX - 8, 5, 64, RBX, 3.6, 52, 44], [RBX - 7, 5, 62, RBX, 3.6, 52, 42], L.k); }, [[.2, 'snow_crunch', .7]]);
// 141 «wie eine Karotte mit Helm, während» la cara de Theo y al lado una zanahoria clavada en la nieve con un mini casco
const KAROTTE = P_(new THREE.Group()); { const c = new THREE.Mesh(new THREE.ConeGeometry(.5, 2.6, 10), mat(0xff7a1a, { roughness: .6 })); c.rotation.x = PI; KAROTTE.add(c); for (let i = 0; i < 4; i++) { const l = box(.12, 1, .06, mat(0x2a8a2a), .02, KAROTTE, Math.cos(i) * .15, 1.7, Math.sin(i) * .15); l.rotation.z = (i - 1.5) * .3; } }
shot(163.4, 'Z', null, L => { rbSet({ c: V(RBX, 0, 52) }); stuck(L, 'tired'); show(KAROTTE, RBX + 2.2, 4.6, 53.4, 0, 1); cm([RBX + 1.2, 5.6, 59, RBX + 1.1, 5, 52.6, 40], [RBX + 1.2, 5.5, 58, RBX + 1.1, 5, 52.6, 38], L.k); badge('tag', 'KAROTTE MIT HELM', W / 2, H * .2, clamp((L.lt - .1) / .3)); }, [[.2, 'boing', .5]]);
// 142 «hundertsechzig Kinder riefen:» un círculo de niños alrededor del montón: 160
shot(164.6, 'R', null, L => { rbSet({ c: V(RBX, 0, 52) }); stuck(L, 'sad'); crowdAt(L, RBX, 52, 26, 9, 20, 3, { mode: i => i % 3 ? 'point' : 'cheer', full: true, face: V(RBX, 3, 52) }); cm([RBX, 26, 82, RBX, 2, 52, 50], [RBX + 6, 24, 78, RBX, 2, 52, 48], L.k); badge('gold', '160', W / 2, H * .18, clamp((L.lt - .2) / .3)); }, [[.1, 'crowd_laugh', .9]]);
// 143 «„Ofenhocker!» tres niños gritan con las manos en la boca
shot(165.93, 'C', null, L => { rbSet({ c: V(RBX, 0, 52) }); [KIDS[4], KIDS[7], KIDS[11]].forEach((c, i) => { put(c, RBX - 4 + i * 4, RB.hgt(64), 64, PI + (i - 1) * .2); actuar(c, 0, [[0, { aLx: 2.2, aRx: 2.2, aLe: 2.2, aRe: 2.2, aLz: -.3, aRz: -.3, lean: .15 }]], { T: L.T }); cara(c, L.T + i, { expr: 'shout', mouth: 'open_smile' }); });
  cm([RBX + 1, 5, 54, RBX, 4, 64, 42], [RBX + 1, 5, 55, RBX, 4, 64, 40], L.k); bubble(KIDS[7], 'OFENHOCKER!', clamp(L.lt / .2)); }, [[.05, 'kids_shout', 1]]);
// 144 «Ofenhocker!“» más niños señalando; Theo baja la mirada
shot(166.76, 'F', null, L => { rbSet({ c: V(RBX, 0, 52) }); stuck(L, 'sad'); POST.push(() => actuar(theo, 0, [[0, { headX: .45, aLx: .1, aRx: .1 }]], { T: L.T })); tears(theo, L.T); cm([RBX + .8, 5.4, 57.6, RBX, 5, 52, 40], [RBX + .8, 5.3, 57, RBX, 5, 52, 38], L.k); }, [[.05, 'kids_shout', .9], [.3, 'sniff', .6]]);
// 145 «Ich hätte aufgeben können.» de noche: Theo sentado en un banco de la plaza, solo, nieve cayendo
shot(167.31, 'B', null, L => { stSet({ night: true, c: V(-30, 0, 34) }); sit(theo, -30, 2.4, 34, 0, L, { aLx: .4, aRx: .4, aLe: .8, aRe: .8, headX: .4 }); cara(theo, L.T, { expr: 'sad' }); breath(theo, L); cm([-30, 5, 48, -30, 3, 34, 44], [-30, 5, 46, -30, 3, 34, 42], L.k); }, [[.1, 'wind_soft', .8]]);
// 146 «Aber in sechs Tagen war die» el calendario de Adviento: 6
shot(168.63, 'Z', null, L => { kuSet(); cm([KUX - 13.6, 9.5, -1, KUX - 16.5, 9.5, -3, 38], [KUX - 14.2, 9.5, -2, KUX - 16.5, 9.5, -3, 34], L.k); }, [[.1, 'clock_tick', .9]]);
// 147 «Abstimmung.» 6 TAGE
shot(169.6, 'F', 'punch', L => { kuSet(); cm([KUX - 14, 9.5, -2, KUX - 16.5, 9.5, -3, 36], [KUX - 14.2, 9.5, -2.2, KUX - 16.5, 9.5, -3, 34], L.k); badge('red', '6 TAGE', W / 2, H * .4, clamp(L.lt / .2)); }, [[0, 'impact', .6]]);
// 148 «Und ich hatte einen Plan.» Theo se levanta del banco con una sonrisa decidida
shot(170.07, 'C', null, L => { stSet({ night: true, c: V(-30, 0, 34) }); put(theo, -30, 0, 34, 0); actuar(theo, 0, [[0, GEST.fists]], { T: L.T }); cara(theo, L.T, { expr: 'determined', mouth: 'smile' }); onFace(theo, 5.6, 0, 0, 40, L.k); }, [[.1, 'whoosh_up', .7]]);
// 149 «Also versuchte ich es anders.» Theo se pone gafas de sol y una barba falsa de algodón
const BARTF = P_(sphere(.6, mat(0xffffff, { roughness: 1 }), scene, 0, 0, 0, 12, 10));
shot(170.91, 'W', null, L => { stSet({ day: true, c: V(-20, 0, 30) }); put(theo, -20, 0, 30, .3); actuar(theo, 0, [[0, { aLx: 2, aLe: 2, aRx: 2, aRe: 2, aLz: -.2, aRz: -.2 }]], { T: L.T }); cara(theo, L.T, { expr: 'sus' }); POST.push(() => { const h = hp(theo); const a = theo.root.rotation.y; show(BARTF, h.x + Math.sin(a) * .75, h.y - .5, h.z + Math.cos(a) * .75, a, 1).scale.set(.8, .55, .4); });
  onFace(theo, 6, 0, 0, 40, L.k); }, [[.2, 'cloth', .7], [.5, 'sneaky_pluck', .7]]);
// 150 «Ich folgte ihm, um ihn zu» Jonte pasea por el mercadillo; Theo lo sigue de puntillas a distancia
shot(172.17, 'S', null, L => { stSet({ day: true, c: V(0, 0, 34) }); walk(jonte, L, -8, 36, PI / 2, 2.2, 0, 'happy'); put(theo, -16 + L.lt * 2, 0, 36.5, PI / 2); actuar(theo, 0, [[0, GEST.sneak]], { T: L.T }); cara(theo, L.T, { expr: 'sus' }); crowdAt(L, -4, 30, 6, 6, 12, 4, { mode: 'walk' });
  cm([-6, 6, 54, -8, 3, 36, 46], [-4, 6, 52, -5, 3, 36, 44], L.k); }, [[.1, 'tiptoe', .9]]);
// 151 «erwischen.» Theo se asoma por detrás del muñeco de nieve
shot(173.2, 'C', null, L => { stSet({ day: true, c: V(-15, 0, 9) }); put(theo, -12.6, 0, 11, .4); actuar(theo, 0, [[0, { lean: .2, twist: .3, headY: .3 }]], { T: L.T }); cara(theo, L.T, { expr: 'sus' }); cm([-6, 5, 18, -13, 4.4, 10.5, 42], [-6.6, 5, 17, -13, 4.4, 10.5, 40], L.k); }, [[.2, 'peek', .6]]);
// 152 «Den ganzen Tag war er der» Jonte salta con el trineo, la gente aplaude
shot(173.67, 'R', null, L => { rbSet(); const p = salto(L, 0, .5); crowdAt(L, RBX, 30, 10, 6, 14, 2, { mode: 'cheer', face: p }); cm([RBX + 22, p.y, p.z + 26, RBX, p.y, p.z, 50], [RBX + 20, p.y + 1, p.z + 22, RBX, p.y, p.z, 48], L.k); }, [[.1, 'whoosh', .8], [.4, 'crowd_cheer', .6]]);
// 153 «König.» los niños le ponen una capa / le aplauden; Jonte saluda como un rey
shot(174.67, 'C', null, L => { rbSet({ c: BOT }); put(jonte, BOT.x, RB.hgt(BOT.z), BOT.z, 0); actuar(jonte, 0, [[0, 'wave']], { T: L.T }); cara(jonte, L.T, { expr: 'smug', mouth: 'smile' }); onBody(jonte, 10, 0, .12, 42, L.k, 8.6); }, [[.1, 'fanfare', .5]]);
// 154 «Saltos,» voltereta rápida (de lado)
shot(174.99, 'W', null, L => { rbSet(); const p = salto(L, 0, .9); cm([RBX - 18, p.y, p.z, RBX, p.y, p.z, 46], [RBX - 17, p.y, p.z + 2, RBX, p.y, p.z, 44], L.k); }, [[.05, 'whoosh', .9]]);
// 155 «Winken,» Jonte saluda a la multitud desde la Schanze
shot(175.66, 'S', null, L => { rbSet(); const p = TOP(); put(jonte, p.x, p.y, p.z, 0); actuar(jonte, 0, [[0, 'wave']], { T: L.T }); cara(jonte, L.T, { expr: 'happy', mouth: 'open_smile' }); onBody(jonte, 9, 0, .1, 42, L.k, 8); }, [[.1, 'crowd_cheer', .6]]);
// 156 «Geschenke auspacken,» Jonte arranca el papel de un regalo
shot(176.31, 'Z', null, L => { stSet({ day: true, c: V(6, 0, 30) }); put(jonte, 6, 0, 30, 0); actuar(jonte, 0, [[0, { aLx: 1.4, aRx: 1.4, aLe: 1, aRe: 1, lean: .2 }]], { T: L.T }); cara(jonte, L.T, { expr: 'happy' }); const g = show(GESCH[4], 6, 0, 32.2, 0, 1); g.LID.rotation.x = -clamp(L.lt / .3) * 1.9; confetti(V(6, 2, 32), L.t0 + .1, L.T, 30, .4);
  onBody(jonte, 9, .3, .15, 42, L.k, 8); }, [[.05, 'paper_tear', 1]]);
// 157 «fünf Lebkuchenherzen.» Jonte con cinco corazones de Lebkuchen colgados al cuello; muerde uno
shot(177.21, 'C', null, L => { stSet({ day: true, c: V(40, 0, 0) }); put(jonte, 34, 0, 4, -PI / 2 + .6); actuar(jonte, 0, [[0, { aRx: 2.3, aRe: 2.4, aRz: -.3 }]], { T: L.T }); cara(jonte, L.T, { expr: 'happy', mouth: Math.sin(L.T * 12) > 0 ? 'o' : 'smile' });
  HERZ.forEach((h, i) => { POST.push(() => { jonte.root.updateMatrixWorld(true); const p = jonte.root.localToWorld(V((i - 2) * .55, 2.4 - Math.abs(i - 2) * .2, .9)); show(h, p.x, p.y, p.z, jonte.root.rotation.y, .9); }); }); onFace(jonte, 7, 0, 0, 40, L.k); badge('gold', '5', W * .78, H * .3, clamp(L.lt / .2)); }, [[.1, 'crunch', 1], [.5, 'munch', .7]]);
// 158 «Ich versteckte mich hinter dem Glühweinstand,» Theo agachado detrás del puesto, asomando el casco rosa
shot(178.12, 'W', null, L => { stSet({ day: true, c: V(32, 0, 20) }); const p = V(36.5, 0, 25); put(theo, p.x, 0, p.z, -2.4); actuar(theo, 0, [[0, GEST.sneak]], { T: L.T }); cara(theo, L.T, { expr: 'sus' }); put(froehlich, 30.5, 0, 17.5, -PI / 2 - .55 + PI); cara(froehlich, L.T, { expr: 'happy' });
  cm([42, 6, 34, 35, 3, 22, 44], [41, 6, 33, 35, 3, 22, 42], L.k); }, [[.1, 'tiptoe', .7], [.4, 'pour', .6]]);
// 159 «hinter einem dicken Rentier und einmal» Theo pegado a la barriga de un reno gordo, el reno lo mira
shot(179.9, 'C', null, L => { stSet({ day: true, c: V(-30, 0, 40) }); const r = REN[0]; show(r, -30, 0, 44, .3); r.HEAD.rotation.x = .2; r.HEAD.rotation.y = .6 + Math.sin(L.T * 2) * .1; put(theo, -26.5, 0, 46, .4 + PI); actuar(theo, 0, [[0, { ...GEST.sneak, crouch: .3 }]], { T: L.T }); cara(theo, L.T, { expr: 'worried' });
  cm([-18, 6, 58, -28, 3.6, 44, 46], [-19, 6, 56, -28, 3.6, 44, 44], L.k); }, [[.2, 'reindeer_snort', .8]]);
// 160 «sogar in einem Geschenkkarton.» una caja de regalo gigante: la tapa se levanta y asoma el casco rosa
shot(181.53, 'Z', null, L => { stSet({ day: true, c: V(10, 0, 36) }); const g = show(GESCH[5], 4, 0, 34, .2, 2.4); g.LID.rotation.x = -clamp((L.lt - .3) / .4) * .7; put(theo, 4, lerp(-.6, 1.4, clamp((L.lt - .3) / .4)), 34.6, .2); actuar(theo, 0, [[0, { aLx: 2.6, aRx: 2.6, aLe: 1.6, aRe: 1.6 }]], { T: L.T }); cara(theo, L.T, { expr: 'sus' }); theo.blob.visible = false;
  cm([6, 7, 50, 4, 4, 34, 44], [5.6, 7, 48, 4, 4, 34, 42], L.k); }, [[.3, 'box_creak', .9]]);
// 161 «Stundenlang passierte nichts.» timelapse: el reloj gira, las sombras corren; Theo aburrido dentro de la caja
shot(182.85, 'R', null, L => { stSet({ day: true, c: V(4, 0, 34) }); ST.RH.setClock(10 + L.k * 7, (L.lt * 600) % 60, .2); sh(V(4, 0, 34), 30); sun.position.x += Math.sin(L.k * 3) * 80; const g = show(GESCH[5], 4, 0, 34, .2, 2.4); g.LID.rotation.x = -.6; put(theo, 4, 1.2, 34.6, .2); actuar(theo, 0, [[0, { aLx: 1.6, aRx: 1.6, aLe: 2, aRe: 2, headZ: .3 }]], { T: L.T }); cara(theo, L.T, { expr: 'tired' }); theo.blob.visible = false;
  crowdAt(L, 4, 34, 8, 8, 16, 7, { mode: 'run', speed: 26 }); cm([6, 8, 52, 4, 4, 34, 46], [5.6, 8, 50, 4, 4, 34, 44], L.k); badge('tag', '3 STUNDEN SPÄTER', W / 2, H * .2, clamp((L.lt - .3) / .3)); }, [[.1, 'clock_fast', .9]]);
// 162 «Aber in der Dämmerung, als alle» la plaza al anochecer, la gente se va
shot(184.21, 'W', null, L => { stSet({ c: V(0, 0, 30) }); crowdAt(L, 0, 34, 16, 5, 20, 8, { mode: 'walk', dir: PI, list: [...KIDS, ...ELT] }); cm([8, 14, 52, 0, 6, 20, 50], [7, 13, 50, 0, 6, 20, 48], L.k); }, [[.1, 'footsteps_crowd', .8], [.5, 'church_bell', .6]]);
// 163 «zum Heiligabend nach Hause gingen, ging» familias con farolillos entrando en casa, ventanas cálidas
shot(185.37, 'S', null, L => { stSet({ c: V(-40, 0, 50) }); for (let i = 0; i < 4; i++) { walk(ELT[i], L, -46 + i * 4, 44, PI, 1.6, i, 'happy'); walk(KIDS[i + 10], L, -44 + i * 4, 45, PI, 1.6, i + 3, 'happy'); } winLit(2.2); cm([-30, 6, 30, -42, 5, 52, 46], [-31, 6, 31, -42, 5, 52, 44], L.k); }, [[.1, 'door_close', .7], [.5, 'bells_church', .6]]);
// 164 «der König nicht.» la plaza vacía y Jonte solo junto al árbol, mirando alrededor
shot(186.88, 'Z', 'slow', L => { stSet({ c: V(-20, 0, 20) }); put(jonte, -22, 0, 20, PI / 2 - .4); cara(jonte, L.T, { expr: 'neutral' }); actuar(jonte, 0, [[0, {}]], { T: L.T }); cm([-4, 8, 40, -22, 3, 20, 50], [-10, 6, 32, -22, 4, 20, 36], L.k, easeIn); }, [[.1, 'wind_soft', .8]]);
// 165 «Er schaute nach links und nach» Jonte mira a la izquierda
shot(187.68, 'C', null, L => { stSet({ c: V(-22, 0, 20) }); put(jonte, -22, 0, 20, PI / 2 - .4); actuar(jonte, 0, [[0, { headY: -.9 }]], { T: L.T }); cara(jonte, L.T, { expr: 'sus' }); onFace(jonte, 6, 0, 0, 40, L.k); }, [[.2, 'whoosh_soft', .4]]);
// 166 «rechts.» y a la derecha
shot(188.61, 'F', null, L => { stSet({ c: V(-22, 0, 20) }); put(jonte, -22, 0, 20, PI / 2 - .4); actuar(jonte, 0, [[0, { headY: .9 }]], { T: L.T }); cara(jonte, L.T, { expr: 'sus' }); onFace(jonte, 6, -.2, 0, 40, L.k); }, [[.1, 'whoosh_soft', .4]]);
// 167 «Er nahm seine Krone ab.» se quita la corona con las dos manos
shot(189.17, 'Z', null, L => { stSet({ c: V(-22, 0, 20) }); put(jonte, -22, 0, 20, PI / 2 - .4); const k = clamp(L.lt / .6); jonte.props.crown.position.y = 1.4 + k * 1.2; actuar(jonte, 0, [[0, { aLx: 2.6, aRx: 2.6, aLe: 1.8, aRe: 1.8, aLz: -.2, aRz: -.2 }]], { T: L.T }); cara(jonte, L.T, { expr: 'neutral' });
  POST.push(() => { jonte.props.crown.position.y = 1.4; }); onFace(jonte, 6.5, 0, .5, 40, L.k); }, [[.2, 'metal_ting', .7]]);
// 168 «Und er kroch in die leere» Jonte gatea hacia la Krippe oscura
shot(190.31, 'W', null, L => { krNight({ tl: 0 }); jonte.props.crown.visible = false; kput(jonte, 0, lerp(9, 5, L.k), PI, 1.2); actuar(jonte, 0, [[0, crawlP(L.T)]], { T: L.T, weight: false }); cara(jonte, L.T, { expr: 'neutral' });
  kcam(L, [8, 5, 14, 0, 2, 4, 46], [7, 5, 13, 0, 2, 3, 44]); }, [[.1, 'straw_rustle', .9]]);
// 169 «Krippe auf dem Weihnachtsmarkt.» plano general: la Krippe con su farolillo en el mercadillo nevado
shot(191.32, 'S', null, L => { krNight({ tl: 0 }); kcam(L, [5, 7, 20, 0, 5, 0, 50], [4, 7, 18, 0, 5, 0, 48]); }, [[.1, 'wind_soft', .7], [.5, 'bell_tiny', .5]]);
// 170 «Ich kroch hinterher.» Theo gatea detrás, el casco rosa delante
shot(192.5, 'C', null, L => { krNight({ tl: 0 }); kput(theo, 1, lerp(10, 7, L.k), PI, 1.1); actuar(theo, 0, [[0, crawlP(L.T)]], { T: L.T, weight: false }); cara(theo, L.T, { expr: 'sus' }); kcam(L, [3, 3, 2, 1, 2, 9, 42], [3, 3, 2.6, 1, 2, 8, 40]); }, [[.1, 'straw_rustle', .8]]);
// 171 «Und was ich da sah, veränderte» zoom lento hacia el interior oscuro: un haz de linterna
shot(193.34, 'Z', 'slow', L => { krNight({ tl: 30 }); kcam(L, [0, 4, 16, -2, 3, -2, 46], [-.5, 3.4, 7, -2.6, 3, -2.4, 40], easeIn); }, [[.1, 'heartbeat', .8]]);
// 172 «alles.» golpe de luz: la linterna se enciende
shot(194.5, 'F', 'punch', L => { krNight({ tl: 60 }); const r = ROCK(); show(RAKETE, r.x, 0, r.z, KRY); kcam(L, [1, 4, 8, -3, 5, -2, 44], [1, 4, 7.4, -3, 5, -2, 42]); }, [[0, 'impact', .7], [.05, 'flashlight_click', .9]]);
// 173 «Im Stroh stand eine Rakete.» el cohete de papel de regalo en la paja, con su mecha
shot(195.06, 'W', null, L => { krNight({ tl: 50, lx: 0, lz: 2 }); const r = ROCK(); show(RAKETE, r.x, 0, r.z, KRY); kcam(L, [2, 3, 7, -3.2, 5, -2.2, 46], [1.4, 4, 6.4, -3.2, 6, -2.2, 44]); badge('gold', 'RAKETE', W / 2, H * .18, clamp((L.lt - .3) / .3)); }, [[.2, 'magic_chime', .8]]);
// 174 «Größer als er.» Jonte de pie junto al cohete: el cohete le saca dos cabezas
shot(196.5, 'C', null, L => { krNight({ tl: 50 }); const r = ROCK(); show(RAKETE, r.x, 0, r.z, KRY); jonte.props.crown.visible = false; kput(jonte, -.6, -1.6, 0); actuar(jonte, 0, [[0, { aLx: .4, aLz: .5, aLe: 1.6 }]], { T: L.T }); cara(jonte, L.T, { expr: 'happy' }); kcam(L, [-1.4, 5, 10, -1.8, 5.4, -2, 46], [-1.4, 5, 9.4, -1.8, 5.4, -2, 44]); }, [[.2, 'whoosh_soft', .4]]);
// 175 «Gebaut aus Geschenkpapier, Keksdosen und vier» recorrido de cerca: papel de estrellas, la lata de galletas
shot(197.36, 'S', null, L => { krNight({ tl: 50 }); const r = ROCK(); show(RAKETE, r.x, 0, r.z, KRY); kcam(L, [0, 3, 2.6, -3.2, 3, -2.2, 40], [0, 8, 2.4, -3.2, 7.6, -2.2, 40]); }, [[.1, 'paper_rustle', .7], [.6, 'tin_tap', .8]]);
// 176 «Jahren Socken.» las aletas: cuatro calcetines rellenos
shot(199.5, 'Z', null, L => { krNight({ tl: 50 }); const r = ROCK(); show(RAKETE, r.x, 0, r.z, KRY); kcam(L, [.4, 2.6, 2.8, -3.2, 1.6, -2.2, 40], [.2, 2.4, 2.4, -3.2, 1.6, -2.2, 38]); badge('tag', 'SOCKEN', W / 2, H * .2, clamp((L.lt - .1) / .3)); }, [[.1, 'cloth', .7]]);
// 177 «Daneben lag ein Buch, dick wie» el libro gordísimo en la paja, abierto boca abajo
shot(200.19, 'W', null, L => { krNight({ tl: 50, lx: 2, lz: 2 }); const b = BUCHP(); show(BUCH, b.x, b.y, b.z, KRY + .3, 1.5).rotation.x = -PI / 2; kcam(L, [4.4, 3, 4, 2.6, .4, .6, 40], [4, 2.6, 3.4, 2.6, .4, .6, 38]); }, [[.2, 'book_thud', .8]]);
// 178 «ein Christstollen:» al lado, un Stollen de verdad del mismo tamaño (comparación)
const STOLLEN = P_(new THREE.Group()); { const b = cyl(1, 1, 3.4, mat(0xd8a868, { roughness: .8 }), 16, STOLLEN, 0, .7, 0); b.rotation.z = PI / 2; b.scale.set(1, .7, 1); const s = cyl(1.02, 1.02, 3.42, mat(0xffffff, { roughness: 1 }), 16, STOLLEN, 0, .78, 0); s.rotation.z = PI / 2; s.scale.set(1, .7, 1); s.material.transparent = true; s.material.opacity = .85; }
shot(201.4, 'C', null, L => { krNight({ tl: 50, lx: 2, lz: 2 }); const b = BUCHP(); show(BUCH, b.x, b.y, b.z, KRY + .3, 1.5).rotation.x = -PI / 2; const s = kp(4.4, 0, .8); show(STOLLEN, s.x, 0, s.z, KRY, .7); kcam(L, [3.6, 3, 4.6, 3.4, .5, .6, 40], [3.6, 2.8, 4.2, 3.4, .5, .6, 38]); badge('tag', '= CHRISTSTOLLEN', W / 2, H * .2, clamp((L.lt - .1) / .3)); }, [[.1, 'ding', .5]]);
// 179 «„Feuerwerk für Anfänger“.» la portada en primer plano
shot(202.03, 'Z', null, L => { krNight({ tl: 22, lx: -1, lz: 3 }); const b = BUCHP(); show(BUCH, b.x, b.y + 1.6, b.z, KRY, 1.5).rotation.x = -.2; kcam(L, [2.6, 2.2, 3.8, 2.6, 1.9, .6, 38], [2.6, 2.1, 3.4, 2.6, 1.9, .6, 36]); }, [[.1, 'page_turn', .7]]);
// 180 «„Du darfst nicht mit mir reden.» Jonte se gira de golpe con la linterna, enfadado
shot(203.31, 'F', null, L => { krNight({ tl: 50 }); jonte.props.crown.visible = false; kput(jonte, -1, -.6, lerp(PI * .8, 0, easeOut(clamp(L.lt / .3))), 0); actuar(jonte, 0, [[0, { aRx: 1.5, aRe: .2 }]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'angry'); inHand(LAMPE, jonte, 'R', [0, -.1, .4], 1);
  const h = hp(jonte); cm([h.x + Math.sin(KRY) * 6, h.y + .4, h.z + Math.cos(KRY) * 6, h.x, h.y - .2, h.z, 40], [h.x + Math.sin(KRY) * 5.4, h.y + .4, h.z + Math.cos(KRY) * 5.4, h.x, h.y - .2, h.z, 38], L.k); }, [[.05, 'cloth_whip', .8]]);
// 181 «Du bist nicht gefahren.“» la linterna apunta a la cara de Theo, que entrecierra los ojos
shot(204.48, 'C', null, L => { krNight({ tl: 26, lx: 1, lz: 4 }); kput(theo, 1, 3, PI, 0); actuar(theo, 0, [[0, { aLx: 1.6, aLe: 2, aLz: -.2 }]], { T: L.T }); cara(theo, L.T, { expr: 'tired', eyes: 'squint' }); FILL.intensity = 60; const h = hp(theo); cm([h.x - Math.sin(KRY) * 5.6, h.y + .4, h.z - Math.cos(KRY) * 5.6, h.x, h.y - .2, h.z, 40], [h.x - Math.sin(KRY) * 5, h.y + .4, h.z - Math.cos(KRY) * 5, h.x, h.y - .2, h.z, 38], L.k); }, [[.1, 'flashlight_click', .5]]);
// 182 «Ich zeigte ins Stroh.» Theo señala hacia abajo
shot(205.52, 'S', null, L => { krNight({ tl: 50 }); kput(theo, 1, 3, PI, 0); actuar(theo, 0, [[0, { aRx: .9, aRe: .1, aRz: .2, headX: .4 }]], { T: L.T }); cara(theo, L.T, { expr: 'smug' }); onBody(theo, 10, 0, .15, 42, L.k, 8.6); }, [[.1, 'straw_rustle', .6]]);
// 183 «„Deine Krone liegt da unten.“» la corona de oro tirada en la paja; Jonte la mira y se pone rojo
shot(206.46, 'Z', null, L => { krNight({ tl: 50 }); const p = kp(0, .3, 1.4); show(KRONE, p.x, .3, p.z, .4, 1); KRONE.rotation.z = .5; kcam(L, [0, 2.4, 4.4, 0, .4, 1.4, 38], [0, 2.2, 4, 0, .4, 1.4, 36]); }, [[.1, 'metal_ting', .9]]);
// 184 «Das Buch war aus der Stadtbibliothek.» el sello azul de la Stadtbibliothek dentro de la tapa
shot(207.62, 'C', null, L => { krNight({ tl: 22, lx: -1, lz: 3 }); const b = BUCHP(); show(STAMP, b.x, 1.8, b.z, KRY, 1); kcam(L, [2.6, 2, 3.6, 2.6, 1.8, .6, 38], [2.6, 1.9, 3.2, 2.6, 1.8, .6, 36]); }, [[.1, 'stamp', 1]]);
// 185 «Vor vier Jahren hätte er es» la fecha de devolución: 6. JANUAR — hace 4 años
shot(209.12, 'Z', null, L => { krNight({ tl: 22, lx: -1, lz: 3 }); const b = BUCHP(); show(STAMP, b.x, 1.8, b.z, KRY, 1); kcam(L, [2.6, 1.6, 2.4, 2.6, 1.6, .6, 34], [2.6, 1.6, 2.1, 2.6, 1.6, .6, 32]); badge('red', 'VOR 4 JAHREN', W / 2, H * .22, clamp((L.lt - .1) / .3)); }, [[.1, 'clock_tick', .7]]);
// 186 «zurückgeben müssen.» Jonte encoge los hombros con el libro bajo el brazo
shot(210.12, 'W', null, L => { krNight({ tl: 50 }); jonte.props.crown.visible = false; kput(jonte, -1, -.6, 0, 0); actuar(jonte, 0, [[0, GEST.shrug]], { T: L.T }); cara(jonte, L.T, { expr: 'sad' }); onBody(jonte, 10, 0, .12, 42, L.k, 8.6); }, [[.2, 'shrug', .6]]);
// 187 «Er hatte es zweihundertfünfzig Mal gelesen.» las páginas pasan solas, gastadas: 250
shot(210.78, 'S', null, L => { krNight({ tl: 22, lx: -1, lz: 3 }); const b = BUCHP(); show(BUCH, b.x, b.y + 1.4, b.z, KRY + Math.sin(L.T * 20) * .1, 1.5).rotation.x = -.3; kcam(L, [2.6, 3, 3.6, 2.6, 1.6, .6, 40], [2.6, 2.8, 3.2, 2.6, 1.6, .6, 38]); badge('gold', '250×', W / 2, H * .2, clamp((L.lt - .2) / .3)); }, [[.05, 'page_flip_fast', 1]]);
// 188 «„Aber du liebst doch Weihnachten.» Theo confundido
shot(212.61, 'C', null, L => { krNight({ tl: 40, lx: 1, lz: 3 }); kput(theo, 1, 3, PI, 0); actuar(theo, 0, [[0, GEST.shrug]], { T: L.T }); talk(theo, L.T, L.t0, L.t1, 'confused'); const h = hp(theo); cm([h.x - Math.sin(KRY) * 5.6, h.y + .4, h.z - Math.cos(KRY) * 5.6, h.x, h.y - .2, h.z, 40], [h.x - Math.sin(KRY) * 5, h.y + .4, h.z - Math.cos(KRY) * 5, h.x, h.y - .2, h.z, 38], L.k); }, [[.1, 'hmm', .5]]);
// 189 «Du kriegst jeden Tag Geschenke!“» Theo abre los brazos
shot(213.86, 'W', null, L => { krNight({ tl: 40 }); kput(theo, 1, 3, PI, 0); actuar(theo, 0, [[0, { aLx: .9, aLz: 1, aRx: .9, aRz: 1, aLe: .3, aRe: .3 }]], { T: L.T }); talk(theo, L.T, L.t0, L.t1, 'confused'); kput(jonte, -1, -.6, 0, 0); jonte.props.crown.visible = false; cara(jonte, L.T, { expr: 'tired' });
  kcam(L, [6, 5, 4, 0, 3.2, 1.2, 44], [5.6, 5, 3.6, 0, 3.2, 1.2, 42]); }, [[.2, 'gesture', .4]]);
// 190 «„Ich kriege jeden Abend dasselbe.» Jonte, cansado, mira al suelo
shot(215.21, 'Z', null, L => { krNight({ tl: 40 }); jonte.props.crown.visible = false; kput(jonte, -1, -.6, 0, 0); actuar(jonte, 0, [[0, GEST.slump]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'tired'); const h = hp(jonte); cm([h.x + Math.sin(KRY) * 5.8, h.y + .4, h.z + Math.cos(KRY) * 5.8, h.x, h.y - .2, h.z, 40], [h.x + Math.sin(KRY) * 5.2, h.y + .4, h.z + Math.cos(KRY) * 5.2, h.x, h.y - .2, h.z, 38], L.k); }, [[.1, 'sigh', .8]]);
// 191 «Socken.» una montaña de calcetines cae de golpe del techo del establo
shot(216.63, 'F', 'punch', L => { krNight({ tl: 50 }); jonte.props.crown.visible = false; kput(jonte, -1, -.6, 0, 0); actuar(jonte, 0, [[0, GEST.cower]], { T: L.T }); cara(jonte, L.T, { expr: 'tired' }); SOCK.forEach((s, i) => { const r = RNG(i + 4), t = L.lt - i * .03, y = Math.max(0, 9 - 50 * t * t); const p = kp(-1 + (r() - .5) * 3, 0, -.6 + (r() - .5) * 2); show(s, p.x, y, p.z, i, 1).rotation.z = y > 0 ? t * 9 : PI / 2; });
  kcam(L, [4, 5, 6, -1, 3, -.6, 44], [3.6, 5, 5.6, -1, 3, -.6, 42]); }, [[0, 'cloth_pile', 1]]);
// 192 «Seit vier Jahren.“» Jonte sentado entre calcetines, triste
shot(217.09, 'C', null, L => { krNight({ tl: 40 }); jonte.props.crown.visible = false; const p = kp(-1, 0, -.6); sit(jonte, p.x, .4, p.z, KRY, L, { aLx: .7, aRx: .7, aLe: 1, aRe: 1, headX: .4 }); cara(jonte, L.T, { expr: 'sad' }); SOCK.forEach((s, i) => { const q = kp(-1 + Math.sin(i * 2) * 1.6, 0, -.6 + Math.cos(i * 3) * 1.2); show(s, q.x, .2, q.z, i, 1).rotation.z = PI / 2; }); onFace(jonte, 6.4, 0, .4, 40, L.k); }, [[.1, 'sad_pad', .6]]);
// 193 «„Ich hänge jedes Jahr eine grüne» Jonte saca una bola verde del bolsillo
shot(217.94, 'W', null, L => { krNight({ tl: 50 }); jonte.props.crown.visible = false; kput(jonte, -1, -.6, 0, 0); actuar(jonte, 0, [[0, { aRx: 1.6, aRe: .5 }]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'sad'); inHand(KUG[0], jonte, 'R', [.3, .1, .5], .9); onBody(jonte, 9, .2, .12, 40, L.k, 7.6, null, 3.8); }, [[.2, 'glass_clink', .7]]);
// 194 «Kugel.» la bola verde reluce a la luz de la linterna
shot(219.3, 'C', null, L => { krNight({ tl: 50 }); const p = kp(0, 3.4, 1.2); show(KUG[0], p.x, p.y, p.z, L.T, 1.2); kcam(L, [0, 3.6, 4, 0, 3.4, 1.2, 36], [0, 3.6, 3.6, 0, 3.4, 1.2, 34]); badge('green', 'GRÜN', W / 2, H * .22, clamp(L.lt / .2)); }, [[.05, 'sparkle', .8]]);
// 195 «Ich will meine Rakete an Silvester» Jonte da unas palmaditas al cohete con orgullo
shot(219.77, 'S', null, L => { krNight({ tl: 50 }); const r = ROCK(); show(RAKETE, r.x, 0, r.z, KRY); jonte.props.crown.visible = false; kput(jonte, -.4, -1, -.8, 0); actuar(jonte, 0, [[0, { aRx: 1.6, aRz: .6, aRe: .5 + Math.sin(L.T * 10) * .2 }]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'happy'); kcam(L, [3, 5, 8, -1.8, 4.6, -1.6, 46], [2.6, 5, 7.4, -1.8, 4.6, -1.6, 44]); }, [[.2, 'pat', .8]]);
// 196 «steigen lassen.» sueño: el cohete sale disparado por el tejado al cielo y estalla
shot(221.2, 'Z', null, L => { stSet({ night: true }); dream(); const p = trail(L, kp(-3.2, 4, -2.2), kp(-3.2, 80, -2.2), 0, .5); fw(L, [[.5, KR.x, 82, KR.z, 1.3, 2]]); cm([KR.x + 16, 8, KR.z + 30, KR.x, 40, KR.z, 56], [KR.x + 14, 8, KR.z + 26, KR.x, 50, KR.z, 54], L.k); }, [[.05, 'firework_launch', 1], [.5, 'firework_boom', 1]]);
// 197 «Und ich will den zweiten Band.» Jonte abraza el libro
shot(221.87, 'C', null, L => { krNight({ tl: 50 }); jonte.props.crown.visible = false; kput(jonte, -1, -.6, 0, 0); actuar(jonte, 0, [[0, GEST.hold]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'happy'); inHand(BUCH, jonte, 'R', [-.6, .2, .6], 1.1); onBody(jonte, 9, -.2, .12, 40, L.k, 7.6, null, 3.8); }, [[.2, 'book_hug', .5]]);
// 198 «Aber die Bibliothek hat zwischen den» la puerta de la biblioteca: ZWISCHEN DEN JAHREN GESCHLOSSEN
shot(223.09, 'W', null, L => { flSet(); cm([FLX - 4, 9, 2, FLX - 4, 9, -8.5, 44], [FLX - 4, 9.4, 0, FLX - 4, 9.6, -8.5, 42], L.k); }, [[.1, 'door_rattle', .9]]);
// 199 «Jahren zu.» el candado del buzón RÜCKGABE
shot(224.37, 'C', null, L => { flSet(); cm([FLX - 4, 6, -3, FLX - 4, 5.6, -8.6, 40], [FLX - 4, 6, -4, FLX - 4, 5.6, -8.6, 38], L.k); }, [[.1, 'lock_rattle', 1]]);
// 200 «Und zwischen den Jahren sind wir» Jonte en la Krippe hace un gesto de «qué le vamos a hacer»
shot(225.0, 'S', null, L => { krNight({ tl: 50 }); jonte.props.crown.visible = false; kput(jonte, -1, -.6, .2, 0); actuar(jonte, 0, [[0, GEST.shrug]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'tired'); onFace(jonte, 6, 0, 0, 40, L.k); }, [[.2, 'sigh', .6]]);
// 201 «seit vier Jahren.“» 4 JAHRE ZWISCHEN DEN JAHREN, el calendario girando
shot(225.95, 'R', null, L => { kuSet(); cm([KUX - 13.6, 9.5, -1, KUX - 16.5, 9.5, -3, 40], [KUX - 14, 9.5, -1.6, KUX - 16.5, 9.5, -3, 38], L.k); badge('red', '4 JAHRE', W / 2, H * .3, clamp((L.lt - .1) / .3)); }, [[.1, 'clock_spin', .8]]);
// 202 «Der König war es nicht.» Theo se da cuenta (cara de sorpresa)
shot(226.95, 'Z', null, L => { krNight({ tl: 40, lx: 1, lz: 3 }); kput(theo, 1, 3, PI, 0); actuar(theo, 0, [[0, GEST.shock]], { T: L.T }); cara(theo, L.T, { expr: 'shock', mouth: 'o' }); const h = hp(theo); cm([h.x - Math.sin(KRY) * 5.6, h.y + .4, h.z - Math.cos(KRY) * 5.6, h.x, h.y - .2, h.z, 40], [h.x - Math.sin(KRY) * 5, h.y + .4, h.z - Math.cos(KRY) * 5, h.x, h.y - .2, h.z, 38], L.k); }, [[.05, 'ding_reveal', .8]]);
// 203 «Er steckte genauso fest wie ich.» los dos sentados en la paja, uno al lado del otro, el cohete detrás
shot(227.87, 'W', null, L => { krNight({ tl: 40 }); const r = ROCK(); show(RAKETE, r.x, 0, r.z, KRY); jonte.props.crown.visible = false; const a = kp(-1.2, 0, 1), b = kp(1.4, 0, 1); sit(jonte, a.x, .4, a.z, KRY, L, { aLx: .6, aRx: .6, aLe: .8, aRe: .8, headX: .3 }); sit(theo, b.x, .4, b.z, KRY, L, { aLx: .6, aRx: .6, aLe: .8, aRe: .8, headX: .3 }); cara(jonte, L.T, { expr: 'sad' }); cara(theo, L.T, { expr: 'sad' });
  kcam(L, [0, 4, 11, 0, 2.6, 0, 44], [0, 4, 10, 0, 2.6, 0, 42]); }, [[.2, 'straw_rustle', .6]]);
// 204 «Aber wer war es dann?» zoom lento a Theo, interrogación
shot(229.44, 'Z', 'slow', L => { krNight({ tl: 40 }); const b = kp(1.4, 0, 1); sit(theo, b.x, .4, b.z, KRY, L, { ...GEST.think }); cara(theo, L.T, { expr: 'confused' }); onFace(theo, 7, 0, 0, 40, L.k, 4.6); badge('q', '?', W * .74, H * .26, clamp((L.lt - .3) / .3)); }, [[.1, 'hmm', .6]]);
// 205 «„Ich helfe dir bei der Rakete.» Theo se levanta y le tiende la mano
shot(230.38, 'C', null, L => { krNight({ tl: 50 }); kput(theo, 1.2, 1.6, -PI / 2, 0); actuar(theo, 0, [[0, { aRx: 1.4, aRe: .3 }]], { T: L.T }); talk(theo, L.T, L.t0, L.t1, 'happy'); jonte.props.crown.visible = false; const a = kp(-1.2, 0, 1.4); sit(jonte, a.x, .4, a.z, KRY + PI / 2, L, { headX: -.3 }); cara(jonte, L.T, { expr: 'shock' });
  kcam(L, [0, 4, 8, 0, 3, 1.4, 42], [0, 4, 7.4, 0, 3, 1.4, 40]); }, [[.2, 'cloth', .5]]);
// 206 «Und dann finden wir das Kind» apretón de manos de cerca
shot(231.58, 'F', null, L => { krNight({ tl: 50 }); kput(theo, 1, 1.4, -PI / 2, 0); kput(jonte, -1, 1.4, PI / 2, 0); jonte.props.crown.visible = false; for (const c of [theo, jonte]) actuar(c, 0, [[0, { aRx: 1.4, aRe: .2, aRz: .15 + Math.sin(L.T * 10) * .05 }]], { T: L.T }); cara(theo, L.T, { expr: 'happy' }); cara(jonte, L.T, { expr: 'smile' });
  kcam(L, [0, 4, 7.4, 0, 2.8, 1.4, 40], [0, 3.8, 6.8, 0, 2.8, 1.4, 38]); }, [[.1, 'handshake', 1]]);
// 207 «zusammen.“» los dos sonríen; la linterna entre ellos
shot(232.7, 'C', null, L => { krNight({ tl: 50 }); kput(theo, 1, 1.4, -PI / 2 + .5, 0); kput(jonte, -1, 1.4, PI / 2 - .5, 0); jonte.props.crown.visible = false; grin(theo, L.T); grin(jonte, L.T + 1); kcam(L, [0, 4, 7, 0, 3.8, 1.4, 40], [0, 4, 6.4, 0, 3.8, 1.4, 38]); }, [[.1, 'warm_chime', .6]]);
// 208 «Ich hatte keine Ahnung, dass ich» zoom lento sobre Theo sonriendo… la música baja
shot(233.14, 'Z', 'slow', L => { krNight({ tl: 40 }); kput(theo, 1, 1.4, -PI / 2 + .5, 0); cara(theo, L.T, { expr: 'happy' }); onFace(theo, 7, 0, 0, 40, L.k, 4.2); }, [[.1, 'tension_low', .7]]);
// 209 «es schon gefunden hatte.» golpe: el muñeco de nieve sin cara bajo la luna
shot(234.2, 'C', 'punch', L => { stSet({ night: true, c: V(-15, 0, 9) }); cm([-15, 11.4, 18, -15, 10.9, 9, 36], [-15, 11.2, 16.6, -15, 10.9, 9, 34], L.k); }, [[0, 'braam', 1]]);
