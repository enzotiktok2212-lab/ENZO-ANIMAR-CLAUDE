// ---------- c: la pista, el permiso, el rescate y el final (36,00 – 63,50 s) ----------
// 37 «Doch ich wusste etwas.»: de noche, Linus en la ventana abre mucho los ojos (zoom lento); abajo pasan las linternas
shot(36.00, 'I', 'slow', L => { night(2); use('D'); const w = WIN(); const c = enVentana(linus, L); attach(FERN, c.spine, [0, 1.0, .75], [0, 0, 0], .9); act(c, L, [[0, { aLx: .3, aRx: .3 }], [.7, { aRx: 2.3, aRe: .2, aRz: .1, headX: -.1 }]]); cara(c, L.T, at(L, .7) ? { expr: 'shock', eyes: 'wide', mouth: 'o' } : { expr: 'worried', mouth: 'flat' });
  [[EX[1], -6, 2, 0], [OLD[0], 6, 2.6, 1]].forEach(([p, x, z, i]) => { anda(p, L, x, z, i ? -PI / 2 : PI / 2, 2, i, { expr: 'worried' }); conLampe(p, L, i, { sweep: .5 }); }); if (at(L, .8)) badge3('q', '!', hp(c).add(V(0, 2.2, .5)), (L.lt - .8) * 3, .9);
  const e = easeIn(L.k); cam([w.x + lerp(2, .6, e), lerp(4, w.y - .4, e), w.z + lerp(15, 5.6, e)], [w.x, w.y - .3, w.z], 46); },
  [[.1, 'heartbeat', .7], [.8, 'pling', .6]]);
// 38 «Durch mein Fernglas hatte ich ihn»: RECUERDO (sepia), por los prismáticos: Emil camina solo detrás del granero con su peluche
shot(37.49, 'F', null, L => { day('farm_field'); use('FD'); recuerdo(); prisma(L); const h = HOLEW(); const c = anda(emil, L, h.x - 9, h.z + 5, PI / 2 + .5, 2.4, 0, { expr: 'happy', mouth: 'smile' }); attach(KUSCHEL, c.aL.hand, [0, -.7, .5], [0, 0, 0], .6);
  NB('FRÜHER', L, .1, 'gold', .14, .7); const p = c.root.position; cam([p.x + 3, 6, p.z + 28], [p.x + 1, 1.6, p.z], 22); },
  [[0, 'film_roll', .7], [.2, 'steps', .4]]);
// 39 «immer»: (sepia) Emil llega a la valla y mira a los lados, travieso
shot(38.83, 'W', null, L => { day('farm_field'); use('FD'); recuerdo(); const h = HOLEW(); const c = put(emil, h.x - .6, 0, h.z + 2.4, PI + Math.sin(L.T * 3) * .5); act(c, L, [[0, 'sneak']]); cara(c, L.T, { expr: 'sus', mouth: 'grin' }); attach(KUSCHEL, c.aL.hand, [0, -.7, .5], [0, 0, 0], .6);
  const e = easeInOut(L.k); cam([h.x + lerp(5, 4, e), 3, h.z + lerp(9, 8, e)], [h.x - .4, 1.4, h.z], 46); },
  [[0, 'leaves', .5]]);
// 40 «durch das Loch im Zaun»: (sepia) se mete gateando por el agujero de la valla
shot(39.70, 'Z', null, L => { day('farm_field'); use('FD'); recuerdo(); const h = HOLEW(); gatear(emil, L, h.x + .2, h.z + 2.2, PI, 2.6, 0); cara(emil, L.T, { expr: 'happy', mouth: 'smile' });
  anillo(h.clone().add(V(0, 1, 0)), kk(L, 0, .5), 160); const e = easeOut(L.k); cam([h.x + 3.6, 2.4, h.z + lerp(8, 6.6, e)], [h.x, 1, h.z], 46); },
  [[0, 'crawl', .8], [.3, 'wood_creak', .5]]);
// 41 «hinter der Scheune kriechen sehen»: (sepia) plano alto: el granero, la valla y el camino que sale del agujero
shot(40.51, 'S', null, L => { day('farm_field'); use('FD'); recuerdo(); const h = HOLEW(); const k = easeOut(kk(L, 0, .9)); camino(L, [[h.x - 12, h.z + 8], [h.x, h.z + 2], [h.x, h.z - 4], [h.x + 3, h.z - 30]], k * 1.2);
  anda(emil, L, h.x, h.z - 3, PI + .1, 3, 0, { expr: 'happy' }); NB('SCHEUNE', L, .2, 'big', .16, .75); cam([h.x - 6, lerp(30, 34, L.k), h.z + 26], [h.x - 2, 0, h.z - 6], 50); },
  [[0, 'whoosh_up', .5], [.2, 'chalk', .6]]);
// 42 «bis zum alten Hochsitz»: (sepia) Emil por el camino entre el maíz, que le pasa por encima de la cabeza
shot(41.57, 'R', null, L => { day('farm_field'); use('FD'); recuerdo(); const t = .32 + L.k * .12, h = HOLEW(), hs = HSW(); const x = lerp(h.x, hs.x, t), z = lerp(-20, hs.z + 8, t); const ry = Math.atan2(hs.x - h.x, hs.z + 8 + 20);
  anda(emil, L, x, z, ry, 0, 0, { expr: 'happy', mouth: 'smile' }); emil.root.position.y = Math.abs(Math.sin(L.T * 9)) * .1; cam([x - 2.4, 10.5, z + 6], [x, 1.2, z], 50); },
  [[0, 'leaves', .7], [.4, 'steps', .4]]);
// 43 «am Waldrand»: (sepia) el Hochsitz al borde del bosque; Emil sube la escalera; HOCHSITZ
shot(42.60, 'P', 'slow', L => { day('misty_pines'); use('FD'); recuerdo(); const hs = HSW(); const k = kk(L, 0, 1); const c = put(emil, hs.x - .3, k * 3.2, hs.z + 3.6 - k * .6, PI); act(c, L, [[0, { aLx: 2.6 + Math.sin(L.T * 9) * .3, aRx: 2.6 - Math.sin(L.T * 9) * .3, lLx: .9 + Math.sin(L.T * 9) * .4, lRx: .9 - Math.sin(L.T * 9) * .4, lLk: 1, lRk: 1 }]]);
  NB('HOCHSITZ', L, .15, 'gold', .14, .9); const e = easeIn(L.k); cam([hs.x + lerp(14, 9, e), lerp(5, 6, e), hs.z + lerp(24, 18, e)], [hs.x, 6, hs.z], 50); },
  [[.1, 'wood_creak', .6], [.5, 'birds', .4]]);
// 44 «Ich hab Mama angebettelt»: en el pasillo, de noche: Linus de rodillas, manos juntas; Mama con los brazos cruzados
shot(43.56, 'W', null, L => { inside(.7, 20); use('FL'); const m = put(mama, KX + .6, 0, -7, -.1); act(m, L, [[0, CROSS]]); cara(m, L.T, { expr: 'worried', mouth: 'flat' });
  const c = put(linus, KX - .6, -.9, -3.2, PI - .15); act(c, L, [[0, { lLx: -.1, lRx: -.1, lLk: 1.6, lRk: 1.6, aLx: 1.2, aRx: 1.2, aLz: -.45, aRz: -.45, aLe: 1.3, aRe: 1.3, headX: -.25 }]]); talk(c, L.T, 43.56, 45.08, 'worried', { eyes: 'wide' });
  c.root.position.y = -.9 + Math.abs(Math.sin(L.T * 6)) * .06; NB('BITTE!', L, .3, 'big', .18, .85); cam([KX - 5.4, 4, -8.4], [KX - .2, 2.6, -3.6], 48); },
  [[.1, 'cloth', .5], [.3, 'whisper', .5]]);
// 45 «und zum allerersten Mal»: la cara de Mama se ablanda (zoom lento); 1. MAL
shot(45.08, 'R', 'slow', L => { inside(.7, 20); use('FL'); const m = put(mama, KX, 0, -7, 0); act(m, L, [[0, CROSS], [.7, { aLx: .2, aRx: .2, headZ: .12, headX: .05 }]]); cara(m, L.T, at(L, .7) ? { expr: 'warm', mouth: 'smile' } : { expr: 'worried', mouth: 'wavy' });
  NB('1. MAL', L, .35, 'gold', .2, 1.1); onFace(m, 6.4, 0, .2, 40, L.k, 4.6); },
  [[.35, 'pling', .7]]);
// 46 «hat sie Ja gesagt»: Mama asiente: JA! — Linus da un salto de alegría
shot(46.68, 'F', 'punch', L => { inside(.8, 22); use('FL'); const m = put(mama, KX + 1.4, 0, -7, -.4); act(m, L, [[0, { headX: .25 + Math.sin(L.T * 10) * .15, aLx: .2, aRx: .2 }]]); cara(m, L.T, { expr: 'warm', mouth: 'open_smile' });
  const j = Math.sin(clamp(L.lt / .6) * PI); const c = put(linus, KX - 1.4, j * 1.6, -3.4, PI - .5); act(c, L, [[0, { aLx: 2.9, aRx: 2.9, aLz: .45, aRz: .45, lLk: j * 1.2, lRk: j * 1.2 }]]); laughF(c, L.T);
  NB('JA!', L, .02, 'green', .2, 1.4); funk(L, hp(c), .1); cam([KX - 2, 4, 4.4], [KX - .2, 3.4, -5], 50); },
  [[.02, 'magic_hit', .8], [.15, 'cheer', .5]]);
// 47 «Ich rannte»: de noche, la puerta de casa se abre de golpe y Linus sale corriendo con la linterna
shot(47.53, 'C', null, L => { night(3); use('D'); mond(30); const d = UDOOR(); openDoor(UH().userData.door, kk(L, 0, .15)); const c = corre(linus, L, d.x, d.z - .2, 1.0, 9, 0, { expr: 'determined', mouth: 'flat' }); conLampe(c, L, 0, { sweep: .1, down: 2 });
  const p = c.root.position; cam([d.x - 2, 3.4, d.z + 12], [p.x, 2.6, p.z], 50); },
  [[0, 'door_crash', .8], [.15, 'run_cobble', .7]]);
// 48 «durch das Maisfeld»: Linus corre por el camino entre el maíz con la linterna; las plantas se apartan
shot(48.35, 'S', null, L => { night(1); use('FD'); mond(35); const h = HOLEW(), hs = HSW(); const t = .25 + L.k * .14, x = lerp(h.x, hs.x, t), z = lerp(-20, hs.z + 8, t); const ry = Math.atan2(hs.x - h.x, hs.z + 8 + 20);
  const c = corre(linus, L, x, z, ry, 0, 0, { expr: 'determined', mouth: 'flat' }); conLampe(c, L, 0, { sweep: .15, down: 2.5 }); FD.LOOSE.forEach((p, i) => { const dz = Math.hypot(p.position.x + FDX - x, p.position.z - z); if (dz < 5) p.rotation.z = Math.sin(L.T * 14 + i) * .25 * (1 - dz / 5); });
  cam([x - Math.sin(ry) * 5 + 1, 10.5, z - Math.cos(ry) * 5], [x, 1.6, z], 52); },
  [[0, 'run_grass', .8], [.1, 'leaves', .7]]);
// 49 «den Weg, den nur ich kannte»: vista cenital del maizal de noche: el camino secreto se ilumina hasta el Hochsitz
shot(49.04, 'W', null, L => { night(4); use('FD'); mond(60); const h = HOLEW(), hs = HSW(); const k = easeOut(kk(L, 0, .9)); camino(L, [[h.x, h.z], [hs.x, hs.z + 8]], k * 1.4, 0, 2.6); const t = .3 + k * .5;
  const c = corre(linus, L, lerp(h.x, hs.x, t), lerp(-20, hs.z + 8, t), Math.atan2(hs.x - h.x, hs.z + 28), 0); conLampe(c, L, 0, { sweep: .1 }); NB('NUR ICH', L, .3, 'gold', .17, .85);
  cam([lerp(h.x, hs.x, .5) + 4, 78, lerp(-20, hs.z, .5) + 20], [lerp(h.x, hs.x, .5), 0, lerp(-20, hs.z, .5) + 4], 50); },
  [[0, 'whoosh_up', .5], [.2, 'sparkle', .6]]);
// 50 «und da saß er»: Linus llega al Hochsitz y apunta la linterna hacia arriba
shot(50.12, 'Z', null, L => { night(2); use('FD'); mond(40); const hs = HSW(); const c = put(linus, hs.x + 1.2, 0, hs.z + 8, PI + .1); act(c, L, [[0, { aRx: 2.4, aRe: .2, aRz: -.1, headX: -.4, aLx: .3 }]]); cara(c, L.T, { expr: 'shock', mouth: 'o', eyes: 'wide' });
  const lam = attach(LAMPE[0], c.aR.hand, [0, -.75, .25], [-PI / 2 + .2, 0, 0], 1.1); c.root.updateMatrixWorld(true); beam(0, wpos(lam), V(hs.x, 9.2, hs.z), { ang: .2, k: 380 }); lp(0, hs.x, 9, hs.z + 2.5, 30, 0xfff0c0, 10);
  const e = easeOut(L.k); cam([hs.x + lerp(3.4, 2.6, e), 9.5, hs.z + lerp(14, 13, e)], [hs.x + .8, 4.6, hs.z + 4], 54); },
  [[0, 'run_grass', .4], [.25, 'click_metal', .7], [.4, 'gasp', .5]]);
// 51 «eingeschlafen»: arriba, en la cabina del Hochsitz: Emil dormido abrazado a su peluche (Zzz) a la luz de la linterna (zoom lento)
shot(51.10, 'I', 'slow', L => { night(1); use('FD'); const hs = HSW(); const b = HSB(.4); const c = sit(emil, b.x, SEAT, b.z, HRY, L, { headX: .45, headZ: .3, aLx: 1.1, aRx: 1.1, aLz: -.5, aRz: -.5, aLe: 1.3, aRe: 1.3 }); cara(c, L.T, { eyes: 'closed', mouth: 'smile', noBlink: true }); attach(KUSCHEL, c.spine, [0, .8, 1], [0, 0, 0], .7);
  zzz(c, L); lp(0, b.x, 10.6, b.z + 2.2, 40, 0xfff0c0, 10); lp(1, b.x, 12, b.z + 5, 12, 0x8aa8ff, 14); NB('ZZZ…', L, .2, 'cyan', .16, .7);
  const e = easeIn(L.k); cam([b.x + lerp(.8, .2, e), lerp(10.4, 10, e), b.z + lerp(15, 11, e)], [b.x, 9.4, b.z], 40); },
  [[.1, 'snore', .7], [.6, 'zzz', .6]]);
// 52 «oben auf dem Hochsitz»: Linus sube la escalera; Emil se despierta y le abraza (plano del Hochsitz)
shot(52.30, 'S', null, L => { night(2); use('FD'); mond(40); const hs = HSW(); const k = kk(L, 0, .6); const c = put(linus, hs.x - .3, k * 5.4, hs.z + 3.6 - k * .8, PI); act(c, L, [[0, { aLx: 2.6 + Math.sin(L.T * 9) * .3, aRx: 2.6 - Math.sin(L.T * 9) * .3, lLx: .9, lRx: .9, lLk: 1, lRk: 1 }]]); cara(c, L.T, { expr: 'happy', mouth: 'smile' });
  const b = HSB(.4); const e2 = sit(emil, b.x, SEAT, b.z, HRY, L, at(L, .7) ? { aLx: 2.2, aRx: 2.2, aLz: .4, aRz: .4 } : { headX: .3 }); cara(e2, L.T, at(L, .7) ? { expr: 'joy', mouth: 'open_smile' } : { eyes: 'half', mouth: 'o' }); lp(0, hs.x + 1, 9.5, hs.z + 4, 36, 0xfff0c0, 12);
  NB('GEFUNDEN!', L, .75, 'green', .18, 1); cam([hs.x + 9, 6.4, hs.z + 16], [hs.x, 7, hs.z], 52); },
  [[0, 'wood_creak', .6], [.7, 'cheer', .5], [.75, 'hug', .6]]);
// 53 «Seitdem sagt niemand mehr»: por la mañana, Linus vuelve por la calle con Emil a caballito; Hanna corre a abrazarlos
shot(53.64, 'W', null, L => { day(); use('D'); const c = anda(linus, L, -6, 1, PI / 2, 2.2, 0, { expr: 'happy', mouth: 'open_smile' }); const p = c.root.position; act(c, L, [[0, { ...walkP(L.T, 0), aLx: .9, aRx: .9, aLe: 1.4, aRe: 1.4, aLz: .3, aRz: .3 }]]);
  const e2 = put(emil, p.x - Math.sin(PI / 2) * .6, p.y + 1.7, p.z, PI / 2); act(e2, L, [[0, { lLx: 1.2, lRx: 1.2, lLk: 1, lRk: 1, aLx: 2.8, aRx: 2.8, aLz: .5, aRz: .5 }]]); laughF(e2, L.T); e2.blob.visible = false;
  const h = corre(hanna, L, p.x + 7 - L.lt * 4, 1.4, -PI / 2, 0, 3); crowdBox(L, -14, 14, -4.5, -3, 4, 60, { mode: 'clap', list: EX.slice(3) }); cam([p.x + 2, 3.6, 13], [p.x + 2, 2.6, 0], 50); },
  [[0, 'birds', .5], [.3, 'cheer', .6], [.5, 'run_cobble', .4]]);
// 54 «Fenster-Linus»: todo el pueblo lo levanta en hombros, confeti
shot(54.60, 'C', 'punch', L => { day(); use('D'); const c = put(linus, 0, 1.8 + Math.abs(Math.sin(L.T * 6)) * .5, 2, .1); act(c, L, [[0, { aLx: 2.9, aRx: 2.9, aLz: .45, aRz: .45 }]]); laughF(c, L.T); c.blob.visible = false;
  [[ben, -1.2, 1.6], [foerster, 1.3, 2.4]].forEach(([p, x, z]) => { put(p, x, 0, z, 0); act(p, L, [[0, { aLx: 2.9, aRx: 2.9, aLz: .1, aRz: .1, aLe: .3, aRe: .3 }]]); laughF(p, L.T); });
  crowdAt(L, 0, 1, 7, 4, 7, 61, { mode: 'cheer', list: [...KIDS, ...EX], gap: 1.5 }); if (L.lt < 1.2) burstAt(scene, 'confetti', L.lt, [0, 6, 2], { size: 2 }); cam([1.5, 4.4, 14], [0, 4.4, 1], 50); },
  [[0, 'party_horn', .7], [.1, 'cheer', .8], [.2, 'confetti', .6]]);
// 55 «zu mir»: el cartel FENSTER-LINUS se tacha con una X roja; Linus sonríe
shot(55.50, 'R', null, L => { day(); use('D'); const c = put(linus, 0, 0, 2, 0); act(c, L, [[0, { aLx: .4, aRx: .4, aLz: .3, aRz: .3, headZ: .1 }]]); grin(c, L.T); const hp_ = hp(c).add(V(0, 2.3, 0));
  badge3('tag', 'FENSTER-LINUS', hp_, 1, 1.3); if (at(L, .2)) badge3('x', '', hp_, (L.lt - .2) * 3, .85); onBody(c, 15, .15, .12, 42, L.k, 13); },
  [[.2, 'rip', .8], [.3, 'glass_crack', .4]]);
// 56 «Jetzt bin ich der, der jeden»: Linus guía a sus amigos por el pueblo, señalando el camino
shot(56.46, 'Z', null, L => { day(); use('D'); const c = anda(linus, L, -8, 0, PI / 2 + .1, 3, 0, { expr: 'happy', mouth: 'open_smile' }); act(c, L, [[0, { ...walkP(L.T, 0), aRx: 1.7, aRe: .1, aRz: .1 }]]); talk(c, L.T, 56.46, 57.7, 'happy');
  anda(ben, L, -11, -1.8, PI / 2, 3, 1, { expr: 'happy', mouth: 'smile' }); anda(mila, L, -12, 1.8, PI / 2, 3, 2, { expr: 'happy', mouth: 'smile' }); anda(hanna, L, -14.5, 0, PI / 2, 3, 3, { expr: 'happy', mouth: 'smile' });
  const p = c.root.position; cam([p.x + 9, 3.4, 7], [p.x - 1.5, 2.4, 0], 50); },
  [[0, 'steps', .5], [.4, 'kids_laugh', .4]]);
// 57 «Winkel im Dorf kennt»: vista cenital del pueblo: estrellitas en cada rincón que Linus conoce
shot(57.70, 'S', null, L => { day(); use('D'); const k = kk(L, 0, .8); [[-30, 9], [-16, -8], [2, 16], [16, 9], [30, -7], [40, -30], [-6, 17], [-40, -8]].forEach((p, i) => { if (k * 8 > i) badge3('gold', '★', V(p[0], 1, p[1]), (k * 8 - i) * 1.5, .7); });
  NB('JEDER WINKEL', L, .1, 'gold', .2, .9); cam([2, lerp(70, 62, L.k), 22], [2, 0, -2], 52); camera.up.set(0, 0, -1); camera.lookAt(2, 0, -2); },
  [[0, 'whoosh_up', .5], [.2, 'sparkle', .5], [.6, 'sparkle', .5]]);
// 58 «kennt»: en lo alto del Hochsitz, Linus y sus amigos miran el pueblo con el Fernglas
shot(58.60, 'P', null, L => { day('farm_field'); use('FD'); const hs = HSW(); const B = [-1.6, 0, 1.6].map(HSB); const c = sit(linus, B[0].x, SEAT, B[0].z, HRY, L); mitFernglas(c, L, 1); cara(c, L.T, { expr: 'happy', mouth: 'smile' });
  const h = sit(hanna, B[1].x, SEAT, B[1].z, HRY, L, { aRx: 2.4, aRe: .1 }); grin(h, L.T); const e = sit(emil, B[2].x, SEAT, B[2].z, HRY, L, { aLx: 2.8, aRx: 2.8, aLz: .4, aRz: .4 }); laughF(e, L.T);
  const q = easeInOut(L.k); lp(0, B[1].x, 11, B[1].z + 2.5, 30, 0xfff4e0, 10); cam([B[1].x + lerp(-1.5, 1.5, q), 10.2, B[1].z + 15], [B[1].x, 9.4, B[1].z], 40); },
  [[0, 'birds', .6], [.3, 'wind', .4]]);
// 59 «Und Mama lässt mich endlich raus.»: Mama abre la puerta sonriendo y Linus sale disparado; ENDLICH!
shot(59.35, 'W', null, L => { day(); use('D'); const d = UDOOR(); openDoor(UH().userData.door, kk(L, 0, .2)); const m = put(mama, d.x - 1.6, 0, d.z - .4, .5); act(m, L, [[0, 'wave']]); cara(m, L.T, { expr: 'warm', mouth: 'open_smile' });
  const c = corre(linus, L, d.x + .4, d.z - .2, .1, 8, 0, { mouth: 'laugh' }); c.root.position.y += Math.sin(clamp(L.lt / .5) * PI) * 1.2; act(c, L, [[0, { ...runP(L.T, 0), aLx: 2.8, aRx: 2.8, aLz: .4, aRz: .4 }]]);
  NB('ENDLICH!', L, .3, 'green', .2, 1.1); cam([d.x + 3, 3.6, d.z + 12], [d.x, 2.8, d.z + 2], 50); },
  [[0, 'door_open', .8], [.1, 'cheer', .6], [.2, 'run_cobble', .6]]);
// 60 «raus»: Linus en bici con Ben y Mila por la calle del pueblo, riendo
shot(60.55, 'R', null, L => { day(); use('D'); const c = radeln(linus, L, BIKES[2], -10, 0, PI / 2, 10, 0, { mouth: 'laugh' }); radeln(ben, L, BIKES[0], -14, -2.4, PI / 2, 10, 2); radeln(mila, L, BIKES[1], -14.5, 2.4, PI / 2, 10, 4);
  const p = c.root.position; cam([p.x + 9, 3, 2], [p.x - 2, 2.4, 0], 50); },
  [[0, 'bell_far', .8], [.1, 'wheels', .6]]);
// 61 «Aber wenn die Laternen angehen»: anochece: primer plano de una farola que se enciende
shot(61.23, 'B', null, L => { gold(); use('D'); const l = D.LAMPS[9]; const lm = l.userData.lamp, p = wpos(lm ?? l); const on = at(L, .4); if (lm && lm.material) lm.material.emissiveIntensity = on ? 4 : 0; if (on) lp(0, p.x, p.y - .6, p.z, 40 * Math.min(1, (L.lt - .4) * 5), 0xffb466, 20);
  NB('LATERNEN AN', L, .45, 'gold', .2, .9); const e = easeInOut(L.k); cam([p.x + lerp(4, 3, e), p.y - lerp(3.6, 2.6, e), p.z + 8], [p.x, p.y - 1.2, p.z], 46); },
  [[.4, 'switch', 1], [.45, 'hum_low', .5]]);
// 62 «bin ich zu Hause!»: Linus llega corriendo a toda prisa y entra; Mama en la puerta señala la farola; portazo — ZU HAUSE!
shot(62.13, 'F', 'punch', L => { gold(); use('D'); const d = UDOOR(); openDoor(UH().userData.door, 1 - kk(L, .7, .85)); const m = put(mama, d.x - 1.8, 0, d.z - .6, .3); act(m, L, [[0, { aRx: 2.5, aRz: .4, aRe: .1 }]]); cara(m, L.T, { expr: 'happy', mouth: 'smile' });
  if (!at(L, .7)) corre(linus, L, d.x + 8, d.z + 2.4, -PI / 2 - .3, 11, 0, { expr: 'shock', mouth: 'o' }); NB('ZU HAUSE!', L, .75, 'gold', .2, 1.2); rayos(L, at(L, .7) ? 0 : .5);
  cam([d.x + 4, 3.4, d.z + 13], [d.x + 1.2, 3, d.z], 50); },
  [[0, 'run_cobble', .8], [.72, 'portazo', 1], [.8, 'impact', .6]]);
