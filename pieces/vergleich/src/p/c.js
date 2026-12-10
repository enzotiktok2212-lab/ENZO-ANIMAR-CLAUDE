// ---------- c: Max, el balón por encima del muro, Jonas, Brötchen/Semmel (42,98 – 63,97 s) ----------
// patio junto al muro: lado AT x ∈ [2, 10], lado DE x ∈ [-12, -2], z ≈ -28 (entre los postes de z = -24 y -32)
const LADDER = P_(new THREE.Group()); { const w = mat(0x9a6a3a, { roughness: .8 }); for (const s of [-1, 1]) box(.25, 20, .25, w, .05, LADDER, s * .9, 10, 0); for (let y = 1; y < 20; y += 1.6) box(1.8, .2, .22, w, .04, LADDER, 0, y, 0); }
const BANK = P_(new THREE.Group()); { const w = mat(0x8a5a32, { roughness: .8 }), f = mat(0x3a3a3a, { metalness: .6 }); for (let k = 0; k < 3; k++) box(7, .3, .7, w, .08, BANK, 0, 2.1, -.8 + k * .8); box(7, .7, .25, w, .06, BANK, 0, 3.4, -1.3); for (const s of [-1, 1]) box(.3, 2.1, 2.2, f, .05, BANK, s * 3, 1.05, -.2); }
const climb = (L, sp = 6) => { const s = Math.sin(L.T * sp); return { aLx: 2.6 + s * .35, aRx: 2.6 - s * .35, aLe: .5 - s * .3, aRe: .5 + s * .3, lLx: .9 + s * .5, lRx: .9 - s * .5, lLk: 1.2 + s * .4, lRk: 1.2 - s * .4, lean: .1 }; };

// 37 «Jedenfalls,»: grúa que baja sobre la calle austriaca; Max sale caminando hacia cámara entre banderas rojo-blanco-rojo
shot(42.98, 'Z', 'punch', L => { town(L); caminar(max, L.lt, { x: 20, z: -11, ry: .1, speed: 3.2, T: L.T }); grin(max, L.T); flagRow(L, 1, 4, -30, 7, 4, 26, { face: -.6, expr: 'joy' });
  const p = max.root.position; cm([p.x + 4, 24, p.z + 30, p.x, 4, p.z, 50], [p.x + 1.5, 6.6, p.z + 14, p.x, 4.6, p.z, 44], L.k, easeOut); sh(V(20, 0, -8), 30); }, [[0, 'whoosh', .5], [.3, 'steps', .35]]);
// 38 «ich bin Max,»: primer plano: Max se señala el pecho con el pulgar y sonríe; cartel MAX
shot(43.68, 'S', null, L => { town(L); const c = put(max, 22, 0, 12, .45); actuar(c, L.lt, [[0, { aRx: .4, aRe: .3 }], [.1, { aRx: 1.0, aRz: .75, aRe: 1.9, headZ: .08, lean: -.04 }, { dur: .2, anti: 1 }]], { T: L.T }); talk(c, L.T, 43.68, 44.38, 'happy');
  badge('gold', 'MAX', W / 2, H * .6, clamp((L.lt - .15) / .2), 1, 1.1); onFace(c, 5, 0, .3, 38, L.k, 4.3); sh(V(22, 0, 12), 20); }, [[0, 'pop', .45]]);
// 39 «und obwohl ich Deutscher bin,»: Max levanta su pasaporte alemán junto a la cara; detrás, a través del cristal, el lado alemán
shot(44.38, 'C', 'punch', L => { town(L); const c = put(max, 6.5, 0, -40, PI / 2 - .45); actuar(c, L.lt, [[0, { aRx: .6, aRe: .4 }], [.15, { aRx: 2.3, aRz: -.25, aRe: .9, headZ: -.1 }, { dur: .2 }]], { T: L.T }); talk(c, L.T, 44.38, 45.39, 'smug');
  POST.push(() => { c.root.updateMatrixWorld(true); const hw = wpos(c.aR.hand); show(PASS, hw.x + .4, hw.y + .9, hw.z + .3, c.root.rotation.y, 1.5); });
  badge('red', 'DEUTSCHER?!', W / 2, H * .19, clamp((L.lt - .45) / .2), 1, .9); cm([15, 7, -31, 6.6, 5.4, -39.4, 46], [13.6, 6.8, -32, 6.6, 5.4, -39.4, 44], L.k); sh(V(7, 0, -40), 20); }, [[0, 'paper', .5], [.45, 'record_scratch', .35]]);
// 40 «lebe ich seit meiner Geburt»: el cuarto de Max: bandera austriaca grande y una alemana pequeña; Max sentado en la cama con una foto de bebé
shot(45.39, 'I', null, L => { zimmerS(L); const c = sit(max, MZX - 8, 3.4, -3.6, .25, L); actuar(c, 0, [[0, sitPose({ aRx: 1.2, aRz: -.1, aRe: 1.1, aLx: .3, headX: .15 })]], { T: L.T, weight: false }); cara(c, L.T, { expr: 'warm', mouth: 'smile' });
  badge('tag', 'SEIT GEBURT', W / 2, H * .19, clamp((L.lt - .2) / .2), 1, .85); cm([MZX - 2, 7.5, 7, MZX - 7, 6, -4, 44], [MZX - 3.5, 7.2, 5.5, MZX - 7, 6, -4, 42], L.k); sh(V(MZX - 8, 0, -4), 20); }, [[0, 'door_open', .3], [.2, 'clock_tick', .3]]);
// 41 «auf der österreichischen Seite.»: Gruber saluda a Max delante de las casas austriacas: SERVUS, MAX!
shot(46.59, 'W', null, L => { town(L); const c = put(max, 34, 0, 16, PI / 2 - .6), g = put(gruber, 39, 0, 14.4, -PI / 2 + .5);
  actuar(c, L.lt, [[0, GEST.wave]], { T: L.T }); grin(c, L.T); actuar(g, L.lt, [[0, { aRx: 2.4, aRz: -.3, aRe: .5 + Math.sin(L.T * 9) * .3 }]], { T: L.T + 1 }); talk(g, L.T, 46.59, 47.89, 'happy');
  bubble(g, 'SERVUS, MAX!', clamp((L.lt - .2) / .15)); flagRow(L, 1, 3, 6, 6, 10, 46, { face: -.5, expr: 'joy' }); cm([30, 7, 30, 36.5, 4.6, 15, 44], [32, 6.8, 28, 36.5, 4.6, 15, 42], L.k); sh(V(36, 0, 15), 22); }, [[0, 'bell', .35], [.2, 'cheer_small', .3]]);
// 42 «Bis ich eines Tages aus Versehen»: en el patio junto al muro, Max chuta el balón con todas sus fuerzas
shot(47.89, 'S', 'slow', L => { town(L); const c = put(max, 7.5, 0, -27.4, -PI / 2 - .35); const kt = .85;
  actuar(c, L.lt, [[0, { lRx: .2, aLx: .3, aRx: .3 }], [kt - .3, { lRx: -1.0, aLx: .8, aRx: -.5, lean: -.12 }, { dur: .25 }], [kt, { lRx: 1.5, lLk: .15, aLx: -.4, aRx: .8, lean: .12 }, { dur: .1 }]], { T: L.T });
  cara(c, L.T, { expr: L.lt > kt ? 'shock' : 'determined', mouth: L.lt > kt ? 'o' : 'flat' });
  const k = clamp((L.lt - kt) / .5); const b = k > 0 ? arc([6.6, .75, -27], [3, 14, -28.5], 3, k) : V(6.4, .75, -26.8); show(BALL, b.x, b.y, b.z); BALL.rotation.set(L.T * 14, 0, 0);
  if (L.lt > kt) badge('red', 'UPS!', W / 2, H * .19, clamp((L.lt - kt) / .15), 1, 1);
  cm([1.6, 5.6, -15, 6.4, 3.6, -27.5, 44], [2.2, 5.2, -17, 6.4, 3.8, -27.5, 40], L.k); sh(V(6, 0, -27), 20); }, [[0, 'riser', .5], [.85, 'kick', .8], [1.0, 'whoosh', .5]]);
// 43 «meinen Fußball über die Wand geschossen habe.»: desde abajo, el balón vuela por encima del muro de cristal y del alambre de espino
shot(49.16, 'Z', null, L => { town(L); const k = clamp(L.lt / 1.4); const b = arc([4, 14, -28.5], [-9, .75, -30], 12, easeOut(k)); show(BALL, b.x, b.y, b.z); BALL.rotation.set(L.T * 12, L.T * 7, 0);
  const c = put(max, 4.6, 0, -23, -PI / 2 + .7); actuar(c, 0, [[0, { ...GEST.shock, headX: -.3 }]], { T: L.T }); cara(c, L.T, { expr: 'shock', mouth: 'o' });
  badge('red', 'NEIN!', W / 2, H * .18, clamp((L.lt - .5) / .15), 1, 1); cm([10, 3.4, -9, 0, 10, -28, 62], [10.5, 3.8, -10, 0, 10.5, -28, 60], L.k); sh(V(4, 0, -27), 24); }, [[0, 'whoosh', .6], [.9, 'ball_bounce', .4]]);
// 44 «Und als ich rübergeklettert bin,»: visto desde el lado alemán a través del cristal: Max sube por una escalera hasta arriba del muro
shot(50.68, 'W', null, L => { town(L); show(LADDER, 1.5, 0, -28, PI / 2); LADDER.rotation.z = -.08; const c = put(max, 2.4, 4 + clamp(L.lt / 1.2) * 11, -28, -PI / 2); actuar(c, 0, [[0, climb(L)]], { T: L.T, weight: false }); c.blob.visible = false; cara(c, L.T, { expr: 'determined', mouth: 'grimace' });
  const p = c.root.position; cm([-9, p.y + 2, -18, 1, p.y + 2.6, -28, 46], [-8, p.y + 3, -19, 1, p.y + 3, -28, 44], L.k); sh(V(1, 0, -28), 20); }, [[0, 'ladder', .5], [.6, 'ladder', .5]]);
// 45 «um ihn zu holen,»: Max salta del muro al lado alemán y aterriza agachado junto al balón
shot(51.97, 'R', 'punch', L => { town(L); const k = clamp(L.lt / .4); const c = put(max, lerp(-1.2, -3.2, k), lerp(8, 0, easeIn(k)), -28.2, -PI / 2 + .5);
  actuar(c, 0, [[0, k < 1 ? { aLx: 2.4, aRx: 2.4, aLz: .5, aRz: .5, lLx: .6, lRx: .2 } : { crouch: .35 * Math.exp(-(L.lt - .4) * 5), aLx: .7, aRx: .7, aLz: .4, aRz: .4, lean: .15 }]], { T: L.T }); cara(c, L.T, { expr: k < 1 ? 'shock' : 'determined', mouth: k < 1 ? 'o' : 'flat' });
  if (k >= 1 && L.lt < .55) SHAKE = .4; show(BALL, -7.8, .75, -30); cm([-12, 6, -14, -4.6, 3.8, -28.6, 44], [-11.5, 5.4, -16, -4.6, 3.6, -28.6, 42], L.k); sh(V(-4, 0, -28), 20); }, [[0, 'whoosh', .4], [.38, 'land', .8]]);
// 46 «traf ich einen Deutschen namens Jonas.»: Jonas tiene el balón y lo hace girar en un dedo; cartel JONAS
shot(52.66, 'F', null, L => { town(L); const j = put(jonas, -9, 0, -30.4, PI / 2 - .6); actuar(j, 0, [[0, { aRx: 2.2, aRz: -.15, aRe: .9, aLx: .3, aLz: -.4, aLe: 1.6, headX: -.08 }]], { T: L.T }); talk(j, L.T, 52.66, 54.12, 'smug');
  POST.push(() => { j.root.updateMatrixWorld(true); const hw = wpos(j.aR.hand); show(BALL, hw.x, hw.y + 1.6, hw.z); BALL.rotation.set(0, L.T * 18, 0); });
  badge('gold', 'JONAS', W / 2, H * .6, clamp((L.lt - .7) / .2), 1, 1.05); onFace(j, 5.6, -.2, .2, 40, L.k, 4.6); sh(V(-9, 0, -30), 20); }, [[0, 'spin', .4], [.7, 'pop', .45]]);
// 47 «Am Anfang haben wir uns gar nicht verstanden.»: Max y Jonas frente a frente, se miran raro; un «?» sobre cada uno
shot(54.47, 'S', null, L => { town(L); const c = put(max, -4.4, 0, -28.4, -PI / 2 + .55), j = put(jonas, -9.6, 0, -29.2, PI / 2 - .55); show(BALL, -7, .75, -28);
  actuar(c, 0, [[0, GEST.shrug]], { T: L.T }); actuar(j, 0, [[0, { ...GEST.think }]], { T: L.T + 1 }); cara(c, L.T, { expr: 'sus', eyes: 'half', mouth: 'flat' }); cara(j, L.T + .5, { expr: 'sus', mouth: 'frown' });
  bubble(c, '?', clamp((L.lt - .3) / .15)); bubble(j, '?', clamp((L.lt - .55) / .15)); cm([-7, 6.2, -14, -7, 4.6, -28.8, 44], [-7.4, 6, -15.5, -7, 4.6, -28.8, 42], L.k); sh(V(-7, 0, -29), 20); }, [[0, 'crickets', .4], [.3, 'pop', .35]]);
// 48 «Er sagte ständig Sachen wie „Brötchen“,»: Jonas enseña un Brötchen con orgullo: BRÖTCHEN!
shot(56.21, 'Z', 'punch', L => { town(L); const j = put(jonas, -9.4, 0, -29.6, PI / 2 - .35); actuar(j, L.lt, [[0, { aRx: .4 }], [.1, { aRx: .85, aRz: -.45, aRe: .4, aLx: .3, lean: .06 }, { dur: .2 }]], { T: L.T }); talk(j, L.T, 56.21, 57.91, 'happy');
  POST.push(() => { j.root.updateMatrixWorld(true); const hw = wpos(j.aR.hand); show(BROT, hw.x, hw.y - .1, hw.z, j.root.rotation.y, 1.1); });
  bubble(j, 'BRÖTCHEN!', clamp((L.lt - 1.15) / .15)); onBody(j, 9, .35, .1, 40, L.k, 8, .2, 3.6); sh(V(-9, 0, -30), 20); }, [[0, 'paper', .4], [1.15, 'pop', .45]]);
// 49 «„Tüte“ und „Tschüss“,»: Jonas levanta una bolsa de plástico y se despide con la mano
shot(58.15, 'C', null, L => { town(L); const j = put(jonas, -9.4, 0, -29.6, PI / 2 - .7); attach(TUETE, j.aL.hand, [0, -.2, .3], [0, 0, 0], .9);
  actuar(j, 0, [[0, { aLx: .5, aLz: -.3, aLe: .2, aRx: 2.6, aRz: -.4, aRe: .6 + Math.sin(L.T * 12) * .35 }]], { T: L.T }); talk(j, L.T, 58.15, 58.89, 'happy');
  bubble(j, L.lt < .4 ? 'TÜTE!' : 'TSCHÜSS!', clamp(L.lt / .12)); onBody(j, 10, -.45, .12, 42, L.k, 8.8, -.3, 3.4); sh(V(-9, 0, -30), 20); }, [[0, 'plastic_bag', .5], [.4, 'pop', .4]]);
// 50 «und ich stand nur da,»: primer plano de Max, cara en blanco, parpadea; grillos
shot(59.14, 'F', 'slow', L => { town(L); const c = put(max, -4.4, 0, -28.4, -PI / 2 + .75); actuar(c, 0, [[0, { aLx: 0, aRx: 0, headZ: Math.sin(L.T * 2) * .04 }]], { T: L.T }); cara(c, L.T, { expr: 'tired', eyes: (L.lt % .6) < .08 ? 'closed' : 'open', mouth: 'flat' });
  badge('tag', '…', W / 2, H * .6, clamp((L.lt - .2) / .2), 1, 1); onFace(c, 5.4, 0, .2, 38, L.k, 4.4); sh(V(-4, 0, -28), 18); }, [[0, 'crickets', .5], [.4, 'blink', .3]]);
// 51 «denn bei uns heißt das Semmel,»: Max saca una Semmel del bolsillo y la levanta: SEMMEL!
shot(60.03, 'W', 'punch', L => { town(L); const c = put(max, -4.4, 0, -28.4, -PI / 2 + .3); actuar(c, L.lt, [[0, { aRx: .4 }], [.3, { aRx: 2.0, aRz: -.2, aRe: .5, aLx: .2, lean: .05 }, { dur: .2, anti: 1 }]], { T: L.T }); talk(c, L.T, 60.03, 61.29, 'smug');
  POST.push(() => { c.root.updateMatrixWorld(true); const hw = wpos(c.aR.hand); show(SEMMEL, hw.x - .3, hw.y + .55, hw.z + .2, c.root.rotation.y, 1.2); });
  bubble(c, 'SEMMEL!', clamp((L.lt - .6) / .15)); onBody(c, 9, -.35, .1, 40, L.k, 8, -.2, 3.6); sh(V(-4, 0, -28), 20); }, [[0, 'whoosh', .3], [.6, 'pop', .45]]);
// 52 «Sackerl und Servus.»: Max enseña su bolsa (Sackerl) y saluda: SERVUS!; Jonas, al fondo, no entiende nada
shot(61.29, 'R', null, L => { town(L); const c = put(max, -4.2, 0, -28, -PI / 2 + .8), j = put(jonas, -9.6, 0, -30, PI / 2 - .2); attach(TUETE, c.aL.hand, [0, -.2, .3], [0, 0, 0], .9);
  actuar(c, 0, [[0, { aLx: 1.5, aLz: .1, aLe: .3, aRx: 2.6, aRz: -.4, aRe: .6 + Math.sin(L.T * 12) * .35 }]], { T: L.T }); talk(c, L.T, 61.29, 62.34, 'happy');
  actuar(j, 0, [[0, GEST.shrug]], { T: L.T }); cara(j, L.T, { expr: 'sus', mouth: 'frown' });
  bubble(c, L.lt < .5 ? 'SACKERL!' : 'SERVUS!', clamp(L.lt / .12)); bubble(j, '???', clamp((L.lt - .45) / .15)); cm([-1, 6.4, -16, -6.6, 4.6, -29, 46], [-1.8, 6.2, -17.4, -6.6, 4.6, -29, 44], L.k); sh(V(-6, 0, -29), 22); }, [[0, 'plastic_bag', .45], [.5, 'pop', .4]]);
// 53 «Aber irgendwann wurden wir Freunde.»: atardecer: los dos sentados en un banco, chocan los puños y se ríen; FREUNDE
shot(62.51, 'I', 'slow', L => { town(L, { dusk: true }); show(BANK, -8, 0, -22, PI); const c = sit(max, -6.6, 2.3, -22.4, PI - .2, L), j = sit(jonas, -9.4, 2.3, -22.4, PI + .2, L);
  const f = clamp((L.lt - .4) / .25); actuar(c, 0, [[0, sitPose({ aLx: 1.3 * f + .3, aLz: .5 * f, aLe: .5 })]], { T: L.T, weight: false }); actuar(j, 0, [[0, sitPose({ aRx: 1.3 * f + .3, aRz: -.5 * f, aRe: .5 })]], { T: L.T, weight: false });
  laughF(c, L.T); laughF(j, L.T + .3); if (L.lt > .6) confetti(V(-8, 4, -23), L.t0 + .6, L.T, 30, .6);
  badge('gold', 'FREUNDE', W / 2, H * .19, clamp((L.lt - .7) / .2), 1, 1); cm([-8, 6.4, -36, -8, 4.4, -22.4, 44], [-9.5, 6, -34, -8, 4.4, -22.4, 40], L.k); sh(V(-8, 0, -22), 22); }, [[0, 'riser', .45], [.6, 'fist_bump', .6], [.7, 'laugh', .4], [1.3, 'impact', .5]]);
