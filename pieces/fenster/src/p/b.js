// ---------- b: el Fernglas, el pueblo entero, «Fenster-Linus», Emil desaparece, la búsqueda (18,26 – 36,00 s) ----------
// 20 «Also hab ich mir»: en su cuarto, Linus mira la estantería… y se le ocurre (gesto de pensar, bombilla)
shot(18.26, 'Z', null, L => { inside(1, 30); use('ZI'); const c = put(linus, ZX + 7.6, 0, -1.6, 1.8); act(c, L, [[0, 'think'], [.55, { aRx: 2.6, aRz: .2, aRe: .3, headX: -.1 }]]); cara(c, L.T, at(L, .55) ? { expr: 'happy', mouth: 'open_smile', eyes: 'wide' } : { expr: 'sus', mouth: 'flat' });
  if (at(L, .55)) badge3('q', '!', hp(c).add(V(0, 2.4, 0)), (L.lt - .55) * 3, .8); const e = easeInOut(L.k); cam([ZX + lerp(11.6, 11, e), 4.2, lerp(-5, -4.4, e)], [ZX + 7.8, 3.2, -1.6], 50); },
  [[.55, 'pling', .8]]);
// 21 «ein Fernglas geschnappt»: lo coge de la estantería y lo levanta como un trofeo; FERNGLAS
shot(19.22, 'F', 'punch', L => { inside(1, 30); use('ZI'); const c = put(linus, ZX + 8.4, 0, -1.6, PI / 2 + .9); act(c, L, [[0, { aRx: 2.9, aRe: .3, aRz: .15, aLx: .5, aLz: .2, headX: -.15 }]]); grin(c, L.T); attach(FERN, c.aR.hand, [0, -.8, .2], [PI / 2, 0, 0], 1.1);
  funk(L, hp(c).add(V(0, 2.4, 0)), .05); NB('FERNGLAS', L, .1, 'gold', .2, 1); onBody(c, 15, .1, .12, 42, L.k, 13.5); },
  [[0, 'cloth', .6], [.1, 'magic_hit', .7]]);
// 22 «und jeden Tag»: desde la calle, Linus con los prismáticos en la ventana; el cielo pasa de mañana a tarde y noche; TAG 1 → TAG 7
shot(20.20, 'W', null, L => { const ph = Math.min(2, Math.floor(L.k * 3)); [day, gold, () => night(4)][ph](); use('D'); const w = WIN(); const c = enVentana(linus, L); mitFernglas(c, L, 1); cara(c, L.T, { expr: 'determined', mouth: 'flat' });
  if (ph === 2) mond(30); const n = 1 + Math.min(6, Math.floor(L.k * 7)); NB('TAG ' + n, L, 0, 'gold', .17, .95); crowdBox(L, -12, 12, -2, 2, 3, 20 + ph, { mode: 'walk', ry: PI / 2, list: EX.slice(ph * 3) });
  cam([w.x + 2.4, w.y - 2.6, w.z + 12], [w.x, w.y - .6, w.z], 44); },
  [[0, 'clock_spin', .7], [.3, 'tick', .5], [.6, 'tick', .5]]);
// 23 «das ganze Dorf»: lo que ve por los prismáticos: la calle, la fuente, la casa de Hanna (barrido)
shot(21.17, 'I', null, L => { dorf_(); const w = WIN(); prisma(L, kk(L, 0, .3)); crowdBox(L, -16, 16, -3, 4, 6, 31, { mode: i => ['walk', 'talk', 'walk', 'look', 'walk', 'wave'][i] }); put(hanna, 15, 0, 8, PI); act(hanna, L, [[0, 'wave']]); grin(hanna, L.T);
  const a = lerp(-.5, .45, easeInOut(L.k)); cam([w.x, w.y + .4, w.z + 1.5], [w.x + Math.sin(a) * 30, 2, w.z + 1.5 + Math.cos(a) * 30], 38); },
  [[0, 'zoom_in', .6], [.3, 'birds', .5]]);
// 24 «beobachtet»: la fachada: Linus barre el pueblo con los prismáticos de izquierda a derecha
shot(22.11, 'S', null, L => { dorf_(); const w = WIN(); const c = enVentana(linus, L, { ry: Math.sin(L.T * 3) * .5 }); mitFernglas(c, L, 1); cara(c, L.T, { expr: 'determined', mouth: 'flat' });
  const e = easeInOut(L.k); cam([w.x - lerp(3, 1.5, e), w.y - .4, w.z + 10.5], [w.x, w.y - .2, w.z], 44); },
  [[0, 'cloth', .5]]);
// 25 «jeden Weg»: vista cenital del pueblo: los caminos se dibujan en amarillo
shot(22.87, 'R', null, L => { dorf_(); const k = easeOut(kk(L, 0, .85)); camino(L, [[-40, 0], [0, 0], [0, 9], [2, 12]], k * 1.6); camino(L, [[0, 0], [16, 0], [16, 8]], k * 1.6 - .5, 26); camino(L, [[0, 0], [30, 0], [36, -6], [40, -30]], k * 1.6 - .2, 40);
  crowdBox(L, -20, 20, -3, 3, 4, 41, { mode: 'walk', ry: PI / 2 }); cam([2, lerp(62, 54, L.k), 14], [2, 0, -2], 52); camera.up.set(0, 0, -1); camera.lookAt(2, 0, -2); },
  [[0, 'whoosh_up', .5], [.2, 'chalk', .7]]);
// 26 «jedes Loch im Zaun»: por los prismáticos: la valla de detrás del granero y su agujero (anillo rojo)
shot(23.76, 'P', 'punch', L => { day('farm_field'); use('FD'); const h = V(FDX + FD.HOLE, 1.1, -18); prisma(L); anillo(h, kk(L, .2, .8), 150);
  const e = easeOut(L.k); cam([h.x + 6, 5, h.z + 34], [h.x, 1.4, h.z], lerp(26, 16, e)); NB('LOCH IM ZAUN', L, .3, 'red', .17, .8); },
  [[.2, 'pencil', .7], [.05, 'zoom_in', .5]]);
// 27 «Im Dorf hieß ich nur noch»: en la calle, Ben, Mila y otros niños señalan la ventana y se ríen
shot(24.98, 'W', null, L => { dorf_(); const w = WIN(); [[ben, -3, -2.5], [mila, 1.5, -3.6], [KIDS[0], 4.6, -2], [KIDS[1], -6, -1.4]].forEach(([c, x, z], i) => { put(c, x, 0, z, PI + (x > 0 ? .25 : -.25)); act(c, L, [[0, { aRx: 2.2, aRe: .1, aRz: .1, aLx: .6, aLz: -.5, aLe: 1.5, lean: -.1, headX: -.3 }]]); laughF(c, L.T + i); c.root.position.y = Math.abs(Math.sin(L.T * 9 + i)) * .15; });
  const v = enVentana(linus, L); act(v, L, [[0, 'slump']]); cara(v, L.T, { expr: 'sad', mouth: 'wavy' });
  const e = easeOut(L.k); cam([lerp(-5, -3, e), 3, 8.4], [-.5, 5, -6], 54); },
  [[0, 'kids_laugh', .8], [.5, 'laugh_deep', .4]]);
// 28 «Fenster-Linus»: el mote se le pega encima: FENSTER-LINUS; Linus se encoge de vergüenza
shot(26.11, 'C', 'punch', L => { dorf_(); const w = WIN(); const c = enVentana(linus, L); act(c, L, [[0, 'hug_self']]); cara(c, L.T, { expr: 'worried', mouth: 'wavy', blush: 1 });
  badge3('tag', 'FENSTER-LINUS', w.clone().add(V(0, 2.6, .5)), kk(L, 0, .3) * 1.5, 1.3); crowdBox(L, -6, 6, -2, 0, 3, 44, { mode: 'point', list: KIDS.slice(2), ry: PI });
  cam([w.x + .8, w.y - 1.2, w.z + 8.5], [w.x, w.y + .3, w.z], 44); },
  [[0, 'slam', .7], [.3, 'kids_laugh', .6]]);
// 29 «HUSS! HUSS! HUSS!» (2): en su cuarto, con los prismáticos colgados, el gesto del meme; tres golpes de zoom
shot(27.17, 'G', 'punch', L => { inside(1, 30); use('ZI'); const c = put(linus, ZX - 1, 0, -3, .2); attach(FERN, c.spine, [0, 1.0, .75], [0, 0, 0], .9); const { n, kh } = huss(c, L, [0, .6, .98]); rayos(L, kh);
  onFace(c, [7.5, 6.6, 5.6, 4.8][n], 0, -.4, 40); camera.fov *= 1 - kh * .12; },
  [[0, 'chist', 1], [.6, 'chist', 1], [.98, 'chist', 1]]);
// 30 «Eines Abends war»: atardecer: el pueblo dorado y las farolas que se van encendiendo
shot(28.62, 'B', null, L => { gold(); use('D'); const on = Math.floor(kk(L, .1, .8) * 6); D.LAMPS.forEach((l, i) => { const lm = l.userData.lamp; if (lm && lm.material) lm.material.emissiveIntensity = i % 6 < on ? 3 : 0; });
  crowdBox(L, -20, 10, -2, 3, 3, 50, { mode: 'walk', ry: -PI / 2, list: OLD }); const e = easeInOut(L.k); cam([lerp(24, 20, e), 8, 3.6], [-6, 4, -4], 52); },
  [[0, 'crickets', .6], [.3, 'switch', .5], [.6, 'switch', .5]]);
// 31 «Emil weg»: Emil (sudadera de dinosaurio) con su peluche delante de su casa… ¡puf! solo queda el peluche; WEG!
shot(29.46, 'Z', 'punch', L => { gold(); use('D'); const d = doorW(D.HS.hanna); const p = V(d.x - 1, 0, d.z - 4); const t = .45;
  if (!at(L, t)) { const c = put(emil, p.x, 0, p.z, PI - .3); act(c, L, [[0, { aLx: .8, aLe: 1.2, aRx: 2.6, aRz: .3, aRe: .4 }]]); grin(c, L.T); attach(KUSCHEL, c.aL.hand, [0, -.7, .5], [0, 0, 0], .6); tag(c, 'EMIL', 1.2, 2.8); }
  else { show(KUSCHEL, p.x + .3, 0, p.z, .6, .6); KUSCHEL.rotation.z = 1.3; NB('WEG!', L, t + .05, 'red', .2, 1.2); }
  if (L.lt > t - .1 && L.lt < t + 1) burstAt(scene, 'poof', L.lt - t, [p.x, 1.6, p.z], { size: 1.3 }); cam([p.x + 2, 2.6, p.z - 7.5], [p.x, 1.6, p.z], 46); },
  [[.45, 'poof', 1], [.5, 'whoosh', .5]]);
// 32 «der kleine Bruder»: Hanna enseña la foto de Emil, angustiada; KLEINER BRUDER
shot(30.39, 'S', null, L => { gold(); use('D'); const d = doorW(D.HS.hanna); const h = put(hanna, d.x, 0, d.z - 3, PI); act(h, L, [[0, { aRx: .8, aRe: .5, aRz: -.1, aLx: .8, aLe: .5, aLz: .1, headX: .15 }]]); cara(h, L.T, { expr: 'worried', mouth: 'wavy' });
  attach(FOTO, h.aR.hand, [-.7, -.9, .5], [-.8, PI, PI], 1.1); NB('KLEINER BRUDER', L, .15, 'big', .18, .85); onBody(h, 15, 0, .05, 42, L.k, 13.5, null, 3.0); },
  [[0, 'paper', .7]]);
// 33 «von meiner Freundin Hanna»: primer plano de Hanna llorando; cartel HANNA
shot(31.30, 'R', null, L => { gold(); use('D'); const d = doorW(D.HS.hanna); const h = put(hanna, d.x, 0, d.z - 3, PI); act(h, L, [[0, 'hands_face'], [.4, { aLx: .5, aRx: .5, headX: .2 }]]); cara(h, L.T, { expr: 'cry', mouth: 'wavy' }); tears(h, L.T);
  tag(h, 'HANNA', kk(L, .1, .45) * 1.4, 2.5); onFace(h, 6.4, .2, .3, 40, L.k, 5.4); },
  [[.1, 'pop', .6], [.3, 'cry_girl', .6]]);
// 34 «Das ganze Dorf hat mit Taschenlampen»: de noche, los vecinos bajan la calle con linternas (haces de luz)
shot(32.23, 'W', null, L => { night(2); use('D'); mond(25); const G_ = [[foerster, -2, 1], [baeuerin, 2.6, -1.8], [OLD[0], -5.6, -2.4], [EX[1], 5.6, 1.8], [EX[2], -8.6, 2.6], [OLD[2], 8.4, -.6]];
  G_.forEach(([c, x, z], i) => { anda(c, L, x - 6, z, PI / 2, 2.6, i, { expr: 'worried', mouth: 'o' }); conLampe(c, L, i, { sweep: .4 }); });
  NB('TASCHENLAMPEN', L, .25, 'gold', .17, .8); const e = easeInOut(L.k); cam([lerp(19, 16, e), 5.2, 5.6], [-3, 2.4, 0], 48); },
  [[0, 'steps', .6], [.2, 'click_metal', .6], [.5, 'crowd_run', .3]]);
// 35 «gesucht»: en el campo, los haces barren el maizal y el granero; gritan su nombre
shot(33.31, 'I', null, L => { night(1); use('FD'); mond(30); [[foerster, -4, 12], [baeuerin, 4, 14], [EX[1], 12, 10], [OLD[0], -12, 16]].forEach(([c, x, z], i) => { put(c, FDX + x, 0, z, PI + (x > 0 ? .3 : -.3)); act(c, L, [[0, { aLx: .4, headX: -.1 }]]); cara(c, L.T, { expr: 'worried', mouth: i % 2 ? 'o' : 'talk_wide' }); conLampe(c, L, i, { sweep: .6, down: 2.6 }); });
  if (at(L, .3)) bubble(foerster, 'EMIL?!', (L.lt - .3) * 3); const e = easeInOut(L.k); cam([FDX + lerp(-2, 2, e), 5, 30], [FDX, 2.4, 0], 52); },
  [[0, 'crickets', .6], [.3, 'shout_m', .6], [.6, 'leaves', .5]]);
// 36 «aber keiner hat ihn gefunden»: bajo una farola, los vecinos se encogen de hombros; Hanna llora; ?
shot(34.46, 'C', 'punch', L => { night(3); use('D'); const x0 = 9; [[foerster, x0 - 3.4, -1, .3], [baeuerin, x0 + 3.4, -1.2, -.3], [OLD[0], x0 - 6.4, -3, .5], [EX[1], x0 + 6.6, -3.2, -.5]].forEach(([c, x, z, ry]) => { put(c, x, 0, z, ry); act(c, L, [[0, 'shrug']]); cara(c, L.T, { expr: 'sad', mouth: 'wavy' }); });
  const h = put(hanna, x0, 0, .6, 0); act(h, L, [[0, 'hands_face']]); cara(h, L.T, { expr: 'cry', mouth: 'wavy' }); tears(h, L.T);
  badge3('q', '?', hp(h).add(V(0, 3, 0)), kk(L, .3, .7) * 1.4); NB('KEINER', L, .05, 'red', .18, .9); cam([x0, 4.4, 13.5], [x0, 2.8, -1], 46); },
  [[0, 'sad_tone', .8], [.4, 'sigh', .5]]);
