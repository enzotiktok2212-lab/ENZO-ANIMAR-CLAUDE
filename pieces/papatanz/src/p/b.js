// ---------- b: yo bailo en todas partes, el mar de dinero, la canción triste, la cueva (28,7 – 78,1 s) ----------
const grau = (s = .35) => { grade.uniforms.sat.value = s; SATO = s; };
const erinnerung = () => { grade.uniforms.sepia.value = .55; grade.uniforms.vig.value = .7; };
// billetes en arco de a → b (altura h); fase por billete
function strom(T, n, a, b, h, sc = 1, sp = .5, w = 2) { billsAlong(n, T, (i, T) => { const r = RNG(i * 11 + 3), k = (T * sp + i / n) % 1; return [lerp(a.x, b.x, k) + (r() - .5) * w * (1 + k * 2), lerp(a.y, b.y, k) + Math.sin(k * PI) * h + (r() - .5) * w, lerp(a.z, b.z, k) + (r() - .5) * w * (1 + k * 2), sc]; }); }
// chorro de billetes que sube desde Papa Frita por el agujero del techo
function chorro(T, n = 40, sp = .8, y0 = 9) { billsAlong(n, T, (i, T) => { const r = RNG(i * 5 + 2), k = (T * sp + i / n) % 1, a = r() * 6.283, d = 1.6 * (1 - k) + .4; return [HOX + Math.cos(a + T) * d, y0 + k * 16, -6 + Math.sin(a + T) * d, .9]; }); }
// gente de la calle bailando cansada (canción triste)
const muede = { bpm: 3.6, k: .55, face: { expr: 'bored' } };

// 1 «Und ich?»: yo en la calle me señalo a mí mismo, sonrisa pícara
shot(wt('Und', 1, 28.5), 'W', null, L => { stadt(L); put(ich, 0, 0, 30, 0); actuar(ich, L.lt, [[0, 'idle'], [.1, { aRx: 1.2, aRz: -.3, aRe: 1.9, headZ: .1 }]], { T: L.T }); cara(ich, L.T, { expr: 'smug' });
  tanzCrowd(L, 0, 12, 8, 4, 12, 7, { sync: true }); onBody(ich, 13, -.25, .1, 42, L.k, 11, -.15); sh(V(0, 0, 28), 30); }, [[0, 'swipe', .3]]);
// 2 «Ich tanze ihn überall.»: golpe de zoom: bailo en medio de la calle, me caen billetes a la cabeza
shot(wt('Ich', 1, 29.2), 'C', 'punch', L => { stadt(L, { rain: 1.3 }); put(ich, 0, 0, 30, 0); tanz(ich, L, 0, { sync: true, face: { expr: 'joy' } }); plusEuro(ich, L.lt - .25); plusEuro(ich, L.lt - .85);
  tanzCrowd(L, 0, 14, 10, 5, 14, 8, { sync: true }); onBody(ich, 17, .2, .12, 44, L.k, 12, .1); sh(V(0, 0, 28), 30); }, [[0, 'whoosh_fast', .45], [.25, 'pling', .4], [.85, 'pling', .4]]);
// 3 «Papa Fritas,» (canción): bailo encima de la fuente de la plaza; el agua salpica billetes
shot(wt('Papa', 1, 30.3), 'S', null, L => { stadt(L, { rain: 1.2 }); put(ich, -34, 1.6, -183.2, .2); tanz(ich, L, 0, { sync: true });
  tanzCrowd(L, -15, -182, 8, 3, 9, 9, { sync: true }); orbit(V(-34, 5.2, -183.2), lerp(17, 14, L.k), .1 + L.k * .3, .12, 46); sh(V(-34, 0, -192), 35); }, [[0, 'slide', .3], [.2, 'water_splash', .3]]);
// 4 «Papa Papa Fritas,»: con la abuela delante del café, los dos con el mismo paso
shot(wt('Papa', 1, 31.5), 'R', null, L => { stadt(L, { rain: 1.1 }); put(ich, -6, 0, 30, .4); put(oma, -11, 0, 31, .5); tanz(ich, L, 0, { sync: true }); tanz(oma, L, 0, { sync: true }); plusEuro(oma, L.lt - .3);
  orbit(V(-8.5, 3.6, 31), lerp(17, 14, L.k), .5, .06, 44); sh(V(-8, 0, 30), 30); }, [[0, 'spin_whoosh', .35], [.3, 'pling', .4]]);
// 5 «una,»: desde arriba: giro sobre mí mismo y los billetes giran conmigo
shot(wt('una', 1, 32.5), 'I', null, L => { stadt(L, { rain: false }); put(ich, 0, 0, 40, L.T * 5); tanz(ich, L, 0, { sync: true }); tanzCrowd(L, 0, 40, 12, 6, 13, 10, { sync: true });
  billsAlong(50, L.T, (i, T) => { const r = RNG(i * 3 + 1), a = i / 50 * 6.283 + T * 2.4, d = 3 + r() * 4; return [Math.cos(a) * d, 1 + r() * 7, 40 + Math.sin(a) * d, 1]; });
  cm([0, 26, 46, 0, 0, 40, 50], [0, 21, 44, 0, 0, 40, 50], L.k); sh(V(0, 0, 40), 30); }, [[0, 'iris', .3], [.1, 'paper_flutter', .4]]);
// 6 «dos!»: golpe de zoom: pose final con los brazos arriba, estallan monedas
shot(wt('dos', 1, 33), 'Z', 'punch', L => { stadt(L, { rain: 1.3 }); put(ich, 0, 0, 30, 0); actuar(ich, L.lt, [[0, { aLx: 2.9, aRx: 2.9, aLz: .5, aRz: .5, lLx: .3, lLk: .6, twist: .1 }]], { T: L.T }); cara(ich, L.T, { expr: 'joy' });
  coinBurst(V(0, 2, 27), 0, L.lt, 14); tanzCrowd(L, 0, 16, 8, 5, 12, 11, { sync: true }); onBody(ich, 12, 0, .08, 44, L.k, 9.5, 0); sh(V(0, 0, 30), 30); }, [[0, 'impact', .45], [.05, 'coins', .45]]);
// 7 «In der Badewanne,»: bailo dentro de la bañera llena de espuma; caen billetes al agua
shot(wt('In', 1, 33.9), 'F', null, L => { innen('BA', L, { h: .9 }); show(WANNE, BAX - 5.5, 0, -6, 0, 1); put(ich, BAX - 5.5, 1.4, -6, .3); tanz(ich, L, 0, { sync: true, k: .8 });
  moneyRain(V(BAX - 5.5, 2, -6), L.T, 40, 8, 4, 10); BILLSUSED = 1; cm([BAX + 2, 7, 6, BAX - 5.5, 4, -6, 46], [BAX + 1, 6.6, 4.5, BAX - 5.5, 4.2, -6, 46], L.k); sh(V(BAX - 5.5, 0, -6), 20); }, [[0, 'flash', .3], [.1, 'water_splash', .45], [.4, 'pling', .3]]);
// 8 «beim Frühstück,»: en la cocina, bailando junto a la mesa; un billete cae en la taza
shot(wt('beim', 1, 34.5), 'B', null, L => { innen('KU', L, { env: 'day' }); show(TASSEN[0], KUX + 1, 3.85, 2, 0, 1.3); put(ich, KUX - 8, 0, 7, .5); tanz(ich, L, 0, { sync: true });
  billsAlong(14, L.T, (i, T) => { const r = RNG(i * 9 + 4), k = (T * .5 + i / 14) % 1; return [KUX + (r() - .5) * 12, 13 - k * 11, 2 + (r() - .5) * 8, 1]; });
  cm([KUX - 4, 6, 18, KUX - 5, 4, 4, 46], [KUX - 4.5, 5.8, 16, KUX - 5, 4.2, 4, 46], L.k); sh(V(KUX - 6, 0, 5), 20); }, [[0, 'whoosh_soft', .3], [.2, 'cup_clink', .4]]);
// 9 «mitten im Unterricht.»: bailo encima del pupitre; la profesora con la boca abierta
shot(wt('mitten', 1, 35), 'R', null, L => { innen('KL', L, { env: 'day' }); put(ich, KLX, 3.75, 6, 0); tanz(ich, L, 0, { sync: true }); const t = EX[12]; put(t, KLX - 7, 0, -12, .2); actuar(t, L.lt, [[0, 'shock']], { T: L.T }); cara(t, L.T, { expr: 'gasp' });
  const a = EX[13], b = EX[14]; put(a, KLX - 11, 0, 9, .4); put(b, KLX + 11, 0, 9, -.4); tanz(a, L, 1); tanz(b, L, 2); plusEuro(ich, L.lt - .3);
  billsAlong(20, L.T, (i, T) => { const r = RNG(i * 9 + 5), k = (T * .5 + i / 20) % 1; return [KLX + (r() - .5) * 26, 18 - k * 17, (r() - .5) * 20, 1]; });
  cm([KLX + 4, 9, 22, KLX, 5, 2, 46], [KLX + 2, 8.5, 20, KLX, 5.5, 2, 46], L.k); sh(V(KLX, 0, 4), 30); }, [[0, 'whoosh_spin', .35], [.3, 'gasp', .3], [.3, 'pling', .3]]);
// 10 «Am Mittwoch stand uns das Geld»: la calle con dinero hasta la espinilla; MITTWOCH
shot(wt('Am', 1, 36.3), 'W', null, L => { stadt(L, { geld: .6 + L.k * .5 }); put(ich, 0, 0, 30, 0); caminar(ich, L.lt, { x: 0, z: 26, ry: 0, speed: 1.5, T: L.T }); cara(ich, L.T, { expr: 'happy' });
  crowdAt(L, 0, 14, 10, 4, 14, 12, { mode: 'walk' }); badge('gold', 'MITTWOCH', W * .5, H * .2, clamp(L.lt / .2)); cm([4, 9, 50, 0, 3, 26, 46], [3, 8, 44, 0, 3, 27, 46], L.k); sh(V(0, 0, 28), 30); }, [[0, 'swipe', .35], [.2, 'paper_rustle', .45]]);
// 11 «bis zu den Knien.»: plano bajo de las rodillas hundidas en billetes; la gente camina con esfuerzo
shot(wt('Geld', 1, 37.2), 'S', null, L => { stadt(L, { geld: 1.6 }); put(ich, 1, 0, 30, -.2); caminar(ich, L.lt, { x: 1, z: 28, ry: .1, speed: 1.2, T: L.T, extra: { lLk: .9, lRk: .9, lean: .2 } }); cara(ich, L.T, { expr: 'worried' });
  const a = EX[6]; put(a, -3, 0, 26, .3); caminar(a, L.lt, { x: -3, z: 24, ry: .2, speed: 1, T: L.T, extra: { lLk: .9, lRk: .9 } });
  cm([4, 2.6, 42, 0, 2, 27, 44], [3.2, 2.8, 39, 0, 2.2, 27, 44], L.k); sh(V(0, 0, 28), 25); }, [[0, 'slide', .3], [.1, 'paper_rustle', .5], [.6, 'paper_rustle', .4]]);
// 12 «Am Samstag war die»: la escuela entre montañas de billetes; SAMSTAG
shot(wt('Am', 1, 38.4), 'Z', null, L => { use('SC'); setEnv('day', .45); day(); RAIN.push(1); show(GELDW, SCX, 3 + L.k * 6, 0, 0, 1.4); GELDW.rotation.x = -PI / 2;
  [[-30, 10], [30, 6], [-10, 22], [16, 20]].forEach(([x, z], i) => show(HAUF[i], SCX + x, 2, z - 20, i, 5 + i));
  badge('gold', 'SAMSTAG', W * .5, H * .2, clamp(L.lt / .2)); cm([SCX, 22, 70, SCX, 12, -26, 48], [SCX, 20, 62, SCX, 12, -26, 48], L.k); }, [[0, 'whoosh_up', .35], [.2, 'paper_rustle', .4]]);
// 13 «Schule verschwunden.»: golpe de zoom: solo asoma el tejado; un niño se rasca la cabeza encima
shot(wt('Schule', 1, 39), 'C', 'punch', L => { use('SC'); setEnv('day', .45); day(); RAIN.push(1.2); show(GELDW, SCX, 26, 0, 0, 1.4); GELDW.rotation.x = -PI / 2; const c = EX[15]; put(c, SCX + 4, 26, -14, 0); actuar(c, L.lt, [[0, 'shrug']], { T: L.T }); cara(c, L.T, { expr: 'gasp' });
  cm([SCX + 8, 36, 30, SCX, 28, -26, 48], [SCX + 6, 34, 18, SCX, 28.5, -26, 46], L.k, easeOut); sh(V(SCX + 4, 26, -14), 15); }, [[0, 'impact', .4], [.1, 'paper_burst', .4]]);
// 14 «Ein Meer aus Geld.»: vuelo sobre el pueblo: solo asoman los tejados en un mar de billetes
shot(wt('Ein', 1, 40.2), 'F', null, L => { stadt(L, { meer: 9, rain: 1.2 }); const c = ich; put(c, 0, 9.5, 20, 0); actuar(c, L.lt, [[0, { aLx: 1.6, aRx: 1.6, aLz: .6, aRz: .6 }]], { T: L.T }); c.root.position.y = 6.6 + Math.sin(L.T * 3) * .2; cara(c, L.T, { expr: 'gasp' });
  cm([-10, 34, 80, 0, 8, 0, 50], [10, 30, 70, 0, 8, -10, 50], L.k); }, [[0, 'flash', .35], [.1, 'whoosh_long', .35], [.3, 'waves', .35]]);
// 15 «Dann merkte ich etwas.»: zoom lento a mi cara: arrugo la frente, ya no sonrío
shot(wt('Dann', 1, 41.2), 'I', 'slow', L => { stadt(L, { meer: 9, rain: .9 }); put(ich, 0, 6.6, 20, 0); actuar(ich, L.lt, [[0, { aLx: 1.2, aRx: 1.2, aLz: .6, aRz: .6 }], [.4, { aLx: .4, aRx: 1.8, aRe: 2.2, aLz: .3, headX: -.1 }]], { T: L.T }); ich.root.position.y = 6.6 + Math.sin(L.T * 3) * .15;
  cara(ich, L.T, { expr: L.lt < .35 ? 'neutral' : 'worried' }); onBody(ich, 13, .1, .08, 42, L.k, 7, 0); }, [[0, 'iris', .3]]);
// 16 «Papa Fritas,» (canción triste): la calle gris, todos bailan despacio y sin ganas
shot(wt('Papa', 1, 42.4), 'B', null, L => { stadt(L, { dusk: 1, rain: .7, geld: .8 }); grau(.3); tanzCrowd(L, 0, 30, 14, 3, 14, 13, { sync: true, bpm: 3.6, k: .55, face: { expr: 'bored' } });
  cm([0, 8, 62, 0, 4, 30, 46], [0, 7, 56, 0, 4, 30, 46], L.k); sh(V(0, 0, 32), 35); }, [[0, 'whoosh_soft', .3], [.2, 'wind_sad', .35]]);
// 17 «Papa Papa Fritas,»: la abuela baila con cara de cansada; los billetes caen más despacio
shot(wt('Papa', 1, 43.8), 'W', null, L => { stadt(L, { dusk: 1, rain: .6, geld: .8, bak: 1 }); grau(.3); put(oma, -8, 0, 24, .4); tanz(oma, L, 0, { sync: true, ...muede, face: { expr: 'sleepy' } });
  onBody(oma, 13, .5, .08, 42, L.k, 11, .4); sh(V(-8, 0, 24), 25); }, [[0, 'swipe', .25], [.3, 'sigh', .35]]);
// 18 «una, dos!»: yo, quieto en medio de la gente, miro al cielo gris mientras todos bailan
shot(wt('una', 1, 45), 'R', null, L => { stadt(L, { dusk: 1, rain: .7, geld: .8 }); grau(.3); put(ich, 0, 0, 30, 0); actuar(ich, L.lt, [[0, { headX: -.5, aLx: .2, aRx: .2 }]], { T: L.T }); cara(ich, L.T, { expr: 'worried' });
  tanzCrowd(L, 0, 26, 10, 3.5, 10, 14, { sync: true, ...muede, avoid: [[0, 30], [0, 34], [0, 37], [1, 40]] }); cm([0, 1.8, 40, 0, 7, 28, 50], [1, 1.6, 38, 0, 8, 28, 52], L.k); sh(V(0, 0, 30), 30); }, [[0, 'spin_whoosh', .3]]);
// 19 «Das Lied klang nicht mehr fröhlich.»: me llevo la mano a la oreja; las notas salen azules y caen
shot(wt('Das', 1, 46.5), 'S', null, L => { stadt(L, { dusk: 1, rain: .6, geld: .8 }); grau(.35); put(ich, 0, 0, 30, -.3); actuar(ich, L.lt, [[0, 'listen']], { T: L.T }); cara(ich, L.T, { expr: 'worried' });
  notes(hp(ich).add(V(2.5, 1, 0)), L.T * .5, 4, .8); tanzCrowd(L, 0, 22, 8, 4, 12, 15, { sync: true, ...muede }); onBody(ich, 10, -.35, .06, 42, L.k, 8.5, -.25); sh(V(0, 0, 30), 25); }, [[0, 'slide', .3], [.3, 'music_box_sad', .35]]);
// 20 «Niemand hat je gefragt,»: la gente recoge billetes a puñados, nadie levanta la vista
shot(wt('Niemand', 1, 48), 'Z', null, L => { stadt(L, { rain: 1, geld: .8 }); [16, 17, 18, 19, 20].forEach((j, q) => { const c = EX[j]; put(c, -8 + q * 4, 0, 28 - (q % 2) * 3, .3 - q * .15); actuar(c, L.lt + q * .2, [[0, 'reach'], [.3, { crouch: .4, lean: .5, aLx: 1.2, aRx: 1.2, aLe: 1.2, aRe: 1.2 }]], { T: L.T }); cara(c, L.T + q, { expr: 'grin' }); });
  cm([0, 11, 52, 0, 2, 26, 46], [0, 9, 46, 0, 2, 26, 46], L.k); sh(V(0, 0, 27), 30); }, [[0, 'whoosh_fast', .35], [.2, 'paper_rustle', .5], [.6, 'greedy_laugh', .3]]);
// 21 «woher das Geld kommt.»: zoom lento desde la calle hacia la colina: de la cima sale un chorro de billetes al cielo
shot(wt('woher', 1, 49), 'F', 'slow', L => { stadt(L, { rain: .7 }); put(ich, 2, 0, 40, PI); actuar(ich, L.lt, [[0, 'point']], { T: L.T });
  billsAlong(90, L.T, (i, T) => { const r = RNG(i * 7 + 9), k = (T * .35 + i / 90) % 1, a = r() * 6.283; return [Math.cos(a) * k * 60 + (r() - .5) * 4, 128 + k * 70 - k * k * 40, HZ + 6 + Math.sin(a) * k * 40 + k * 120, 7]; });
  cm([4, 5, 52, 0, 40, -300, 40], [2, 8, 46, 0, 110, -440, 26], L.k); }, [[0, 'flash', .3], [.1, 'paper_flutter', .4]]);
// 22 «Also folgte ich den Euros,»: salgo del pueblo siguiendo el rastro de billetes en el suelo
shot(wt('Also', 1, 50.2), 'I', null, L => { stadt(L, { rain: .8 }); const p = caminar(ich, L.lt, { x: 22, z: -200, ry: PI, speed: 3.6, T: L.T }); cara(ich, L.T, { expr: 'sus' });
  billsAlong(40, L.T, (i, T) => { const r = RNG(i * 3 + 7); return [22 + (r() - .5) * 5, .3, -196 - i * 3.2, 1.2]; });
  cm([p.x + 6, 6, p.z + 14, p.x, 3.5, p.z - 6, 46], [p.x + 5, 6, p.z + 12, p.x, 3.5, p.z - 8, 46], L.k); sh(V(p.x, 0, p.z), 25); }, [[0, 'iris', .3], [.1, 'footsteps', .45]]);
// 23 «den Hügel hinauf.»: subo por el sendero de la ladera; los billetes bajan volando a mi lado
shot(wt('den', 1, 51.5), 'W', null, L => { hang(L, { rain: false }); const p = caminar(ich, L.lt, { x: LAX, z: 0, ry: PI, speed: 4, T: L.T, extra: { lean: .2 } }); cara(ich, L.T, { expr: 'worried' }); sweat(ich, L.T);
  billsAlong(40, L.T, (i, T) => { const r = RNG(i * 3 + 2), k = (T * .4 + i / 40) % 1; return [LAX + (r() - .5) * 12, 14 - k * 4 + (r() - .5) * 4, -80 + k * 120, 1.1]; });
  cm([LAX + 4, 5, p.z + 12, p.x, 4, p.z - 4, 44], [LAX + 3, 5.5, p.z + 10, p.x, 4, p.z - 5, 44], L.k); sh(V(p.x, 0, p.z), 25); }, [[0, 'swipe', .3], [.1, 'footsteps', .45], [.5, 'panting', .35]]);
// 24 «Ah, Papa Frita,» (voz original): llego a la cima; de la boca negra de la cueva sale su voz
shot(wt('Ah', 1, 52.3), 'B', null, L => { gipf(L, { rain: .5 }); put(ich, GIX + 1.5, 0, 14 - L.k * 2, PI); caminar(ich, L.lt, { x: GIX + 1.5, z: 15, ry: PI, speed: 2, stopAt: .5, T: L.T }); cara(ich, L.T, { expr: 'gasp' });
  notes(V(GIX, 6, -2), L.T, 5, .9); billsAlong(40, L.T, (i, T) => { const r = RNG(i * 3 + 4), k = (T * .7 + i / 40) % 1; return [GIX + (r() - .5) * 4, 4 + k * 30, -4 + (r() - .5) * 3 + k * 4, 1.2]; });
  cm([GIX + 10, 4, 34, GIX, 6, -2, 46], [GIX + 8, 4, 30, GIX, 6, -2, 44], L.k); sh(V(GIX + 1.5, 0, 13), 20); }, [[0, 'whoosh_soft', .3], [.1, 'wind_mountain', .35], [.5, 'cave_echo', .35]]);
// 25 «bien saladita!»: me asomo a la cueva, de espaldas; las notas salen de la oscuridad
shot(wt('bien', 1, 53.5), 'R', null, L => { gipf(L, { rain: .4 }); put(ich, GIX + 1, 0, 6, PI); actuar(ich, L.lt, [[0, 'sneak']], { T: L.T }); cara(ich, L.T, { expr: 'scared' });
  notes(V(GIX, 5, -3), L.T, 6, 1); cm([GIX + 4, 6, 15, GIX, 4.5, -3, 44], [GIX + 3, 5.6, 12, GIX, 4.5, -3, 42], L.k); sh(V(GIX + 1, 0, 6), 15); }, [[0, 'spin_whoosh', .3], [.3, 'heartbeat', .4]]);
// 26 «Papa Fritas,» (canción): golpe de zoom: dentro, una Papa Frita gigante y flaquísima baila sin parar; el dinero sube por el agujero
shot(wt('Papa', 1, 55), 'C', 'punch', L => { cueva(L); pf(L, HOX, 0, -6, 0, 2.4, 'dance', { thin: 1, sync: true, face: { eyes: 'half', mouth: 'flat' } }); put(ich, HOX + 2, 0, 7, PI); actuar(ich, L.lt, [[0, 'shock']], { T: L.T }); cara(ich, L.T, { expr: 'shock' });
  chorro(L.T); cm([HOX - 2, 3, 24, HOX, 7, -6, 50], [HOX - 1.5, 3.4, 20, HOX, 7.5, -6, 50], L.k, easeOut); sh(V(HOX, 0, -6), 25); }, [[0, 'impact', .45], [.05, 'braam', .3], [.2, 'paper_flutter', .4]]);
// 27 «Papa Papa Fritas,»: su cara de cerca: ojeras, sonrisa forzada, bota sin ganas
shot(wt('Papa', 1, 56.2), 'S', null, L => { cueva(L); pf(L, HOX, 0, -6, 0, 2.4, 'dance', { thin: 1, sync: true, face: { eyes: 'half', mouth: 'frown' } }); chorro(L.T, 30);
  const h = PF.face.getWorldPosition(V(0, 0, 0)); cm([h.x + 3, h.y - 1, h.z + 9, h.x, h.y - .5, h.z, 44], [h.x + 2, h.y - .6, h.z + 7.5, h.x, h.y - .5, h.z, 44], L.k); }, [[0, 'slide', .3], [.2, 'sigh', .35]]);
// 28 «una,»: desde el suelo hacia arriba: el chorro de billetes sale por el agujero del techo al cielo
shot(wt('una', 1, 57.5), 'I', null, L => { cueva(L); pf(L, HOX, 0, -6, 0, 2.4, 'dance', { thin: 1, sync: true, face: { eyes: 'half', mouth: 'flat' } }); chorro(L.T, 50, 1.1);
  cm([HOX + 5, 1.5, 4, HOX, 16, -6, 56], [HOX + 4, 1.5, 3, HOX, 16, -6, 58], L.k); }, [[0, 'iris', .3], [.1, 'whoosh_up', .4]]);
// 29 «dos!»: mi cara: boca abierta, ojos como platos
shot(wt('dos', 1, 58), 'Z', 'punch', L => { cueva(L); pf(L, HOX, 0, -6, 0, 2.4, 'dance', { thin: 1, sync: true }); put(ich, HOX + 3, 0, 9, PI); actuar(ich, L.lt, [[0, 'hands_face']], { T: L.T }); cara(ich, L.T, { expr: 'shock' }); chorro(L.T, 30);
  const h = hp(ich); cm([h.x - 1.5, h.y, h.z - 6, h.x, h.y - .2, h.z, 44], [h.x - 1, h.y, h.z - 4.5, h.x, h.y - .2, h.z, 44], L.k, easeOut); }, [[0, 'impact', .4], [.05, 'gasp', .4]]);
// 30 «Kein Ketchup.»: la estantería de kétchup vacía, telarañas
shot(wt('Kein', 1, 58.6), 'W', null, L => { cueva(L); const s = HO.shelf.position; cm([HOX + s.x + 8, 7, s.z + 14, HOX + s.x, 5, s.z, 44], [HOX + s.x + 7, 6.6, s.z + 12.5, HOX + s.x, 5, s.z, 44], L.k);
  badge('red', 'KEIN KETCHUP', W * .5, H * .2, clamp(L.lt / .2)); }, [[0, 'swipe', .3], [.15, 'wood_creak', .4]]);
// 31 «Kein Bett.»: la marca en el suelo donde había una cama; solo tierra fría
shot(wt('Kein', 1, 59.3), 'F', null, L => { cueva(L); const b = HO.bedMark.position; cm([HOX + b.x - 2, 13, b.z + 8, HOX + b.x, 0, b.z, 46], [HOX + b.x - 1.5, 12, b.z + 6.5, HOX + b.x, 0, b.z, 46], L.k);
  badge('red', 'KEIN BETT', W * .5, H * .2, clamp(L.lt / .2)); dust(V(HOX + b.x, .3, b.z), 0, L.lt, 8); }, [[0, 'flash', .3], [.15, 'wind_cave', .4]]);
// 32 «Nur eine riesige,»: de abajo arriba, toda su altura: es enorme
shot(wt('Nur', 1, 59.9), 'R', null, L => { cueva(L); pf(L, HOX, 0, -6, 0, 2.4, 'dance', { thin: 1, sync: true, k: .7, face: { eyes: 'half', mouth: 'flat' } }); put(ich, HOX + 7, 0, 4, PI - .6); actuar(ich, L.lt, [[0, { headX: -.5 }]], { T: L.T }); cara(ich, L.T, { expr: 'gasp' }); chorro(L.T, 30);
  cm([HOX + 9, 1.5, 12, HOX, 2, -6, 50], [HOX + 8, 1.5, 11, HOX, 12, -6, 50], L.k); sh(V(HOX, 0, -6), 25); }, [[0, 'spin_whoosh', .3], [.2, 'deep_boom', .3]]);
// 33 «dünne Papa Frita.»: de perfil: es delgadísima, se le marcan los bultos
shot(wt('dünne', 1, 60.5), 'B', null, L => { cueva(L); pf(L, HOX, 0, -6, 0, 2.4, 'dance', { thin: 1, sync: true, k: .7, face: { eyes: 'sad', mouth: 'frown' } }); chorro(L.T, 30);
  cm([HOX + 18, 7, -4, HOX, 7, -6, 44], [HOX + 15, 7, -2, HOX, 7, -6, 44], L.k); sh(V(HOX, 0, -6), 25); }, [[0, 'whoosh_soft', .3], [.2, 'stomach_growl', .4]]);
// 34 «Jeden Euro, den wir haben,»: con cada paso se le desprende un billete del cuerpo y sube
shot(wt('Jeden', 1, 61.8), 'S', null, L => { cueva(L); pf(L, HOX, 0, -6, 0, 2.4, 'dance', { thin: 1, sync: true, face: { eyes: 'half', mouth: 'flat' } });
  billsAlong(16, L.T, (i, T) => { const r = RNG(i * 7 + 3), k = (T * .9 + i / 16) % 1, a = r() * 6.283; return [HOX + Math.cos(a) * (2.6 + k), 3 + r() * 8 + k * 10, -6 + Math.sin(a) * (2.2 + k), 1]; });
  badge('red', '-1 €', W * .5, H * .26, clamp((L.lt % .5) / .15), 1, .9); orbit(V(HOX, 7, -6), 17, .4 + L.k * .3, .05, 46); }, [[0, 'slide', .3], [.1, 'paper_tear', .4], [.6, 'paper_tear', .35]]);
// 35 «hat sie bezahlt.»: desde la cima: el chorro sale de la cueva y llueve sobre todo el pueblo
shot(wt('hat', 1, 63), 'Z', null, L => { stadt(L, { rain: false }); billsAlong(120, L.T, (i, T) => { const r = RNG(i * 7 + 9), k = (T * .3 + i / 120) % 1, a = (r() - .5) * 1.6; return [Math.sin(a) * k * 150, 128 + k * 50 - k * k * 120, HZ + Math.cos(a) * k * 420, 6]; });
  cm([30, 150, HZ - 30, 0, 40, 0, 48], [20, 145, HZ - 20, 0, 30, 40, 48], L.k); }, [[0, 'whoosh_up', .35], [.2, 'paper_flutter', .4]]);
// 36 «Sie hat ihren Ketchup verkauft.»: recuerdo (sepia): entrega sus botes de kétchup y se convierten en billetes
shot(wt('Sie', 1, 63.8), 'I', null, L => { cueva(L); erinnerung(); pf(L, HOX, 0, -6, 0, 2.2, 'idle', { thin: .3, pose: { arms: [[1.4, .3, .6], [1.4, -.3, .6]] }, face: { eyes: 'sad', mouth: 'smile' } });
  const k = clamp((L.lt - .5) / .4); [KETCH, KETCH2, KETCH3].forEach((o, i) => { show(o, HOX - 2.5 + i * 2.5, 3, -1, 0, 1.3 * (1 - k)); }); coinBurst(V(HOX, 4, -1), .5, L.lt, 12);
  if (k > 0) billsAlong(12, L.T, (i, T) => [HOX + (i - 6) * .6, 4 + (L.lt - .5) * 8 + (i % 3), -1 + Math.sin(i) * 1.5, 1]); cm([HOX + 6, 7, 22, HOX, 6.5, -4, 46], [HOX + 5, 7, 20, HOX, 6.5, -4, 46], L.k); }, [[0, 'iris', .3], [.5, 'poof', .4], [.55, 'cash_reg', .4]]);
// 37 «Ihr Kissen.»: su almohada rosa: puf, billetes
shot(wt('Ihr', 1, 65.2), 'W', null, L => { cueva(L); erinnerung(); const k = clamp((L.lt - .25) / .3); show(KISS, HOX + 6, 1, 4, .3, 2.2 * (1 - k)); coinBurst(V(HOX + 6, 2, 4), .25, L.lt, 10);
  if (k > 0) billsAlong(14, L.T, (i, T) => { const r = RNG(i + 3), t = L.lt - .25; return [HOX + 6 + (r() - .5) * 4 * (1 + t * 3), 2 + t * 6 + r() * 2, 4 + (r() - .5) * 3, 1]; }); cm([HOX + 12, 6, 16, HOX + 6, 2.5, 4, 44], [HOX + 11, 5.6, 14.5, HOX + 6, 2.5, 4, 44], L.k); }, [[0, 'swipe', .3], [.25, 'poof', .45]]);
// 38 «Ihren goldenen Lieblingssalzstreuer.»: el salero dorado brilla en su mano… y se deshace en billetes; ella llora
shot(wt('Ihren', 1, 65.8), 'F', null, L => { cueva(L); erinnerung(); pf(L, HOX, 0, -6, 0, 2.2, 'idle', { thin: .4, pose: { arms: [[1.5, .2, .9], [.2, -.3, .3]] }, face: { eyes: 'sad', mouth: 'frown' } }); tears(PF, L.T);
  const k = clamp((L.lt - 1.1) / .3); PF.root.updateMatrixWorld(true); const p = wpos(PF.arms[0].el || PF.arms[0].sh); show(STREU, p.x, p.y - 1, p.z + 1.5, L.T, 2 * (1 - k)); coinBurst(V(p.x, p.y, p.z + 1.5), 1.1, L.lt, 14);
  if (k > 0) billsAlong(14, L.T, (i, T) => { const r = RNG(i + 9), t = L.lt - 1.1; return [p.x + (r() - .5) * 5 * (1 + t * 2), p.y + t * 7 + r() * 2, p.z + 1.5 + (r() - .5) * 3, 1]; });
  cm([HOX - 4, 8, 16, HOX, 8, -5, 46], [HOX - 3, 8.5, 14, HOX, 8.5, -5, 44], L.k); }, [[0, 'flash', .3], [.1, 'shimmer', .4], [1.1, 'poof', .45]]);
// 39 «Dann sah sie mich an.»: zoom lento a su cara gigante que baja la mirada hacia mí
shot(wt('Dann', 1, 67.6), 'R', 'slow', L => { cueva(L); pf(L, HOX, 0, -6, .2, 2.4, 'idle', { thin: 1, pose: { arms: [[.3, .4, .3], [.3, -.4, .3]] }, face: { eyes: 'sad', mouth: 'flat', ly: -.4, lx: .2 } }); PF.body.rotation.x = .15;
  const h = PF.face.getWorldPosition(V(0, 0, 0)); cm([h.x + 3, h.y - 4, h.z + 12, h.x, h.y - .5, h.z, 46], [h.x + 1.5, h.y - 1.5, h.z + 6, h.x, h.y - .4, h.z, 42], L.k); }, [[0, 'spin_whoosh', .3]]);
// 40 «Papa Fritas,» (canción): su cuerpo da un tirón y empieza a bailar otra vez sin querer
shot(wt('Papa', 1, 68.6), 'B', null, L => { cueva(L); const k = clamp(L.lt / .4); pf(L, HOX, 0, -6, 0, 2.4, 'dance', { thin: 1, sync: true, k: .3 + k * .7, face: { eyes: 'sad', mouth: 'frown' } }); tears(PF, L.T); chorro(L.T, 30);
  put(ich, HOX + 7, 0, 6, PI - .5); actuar(ich, L.lt, [[0, 'reach']], { T: L.T }); cara(ich, L.T, { expr: 'worried' }); cm([HOX - 3, 4, 22, HOX + 1, 6.5, -4, 48], [HOX - 2.5, 4, 20, HOX + 1, 6.5, -4, 48], L.k); }, [[0, 'whoosh_soft', .3], [.1, 'jolt', .4]]);
// 41 «Papa Papa Fritas,»: abajo en el pueblo, un hombre se pone a bailar
shot(wt('Papa', 1, 69.8), 'S', null, L => { stadt(L, { rain: 1 }); const c = EX[21]; put(c, 4, 0, 30, -.2); tanz(c, L, 0, { sync: true }); plusEuro(c, L.lt - .3); onBody(c, 15, -.3, .1, 44, L.k, 12, -.2); sh(V(4, 0, 30), 25); }, [[0, 'slide', .3], [.3, 'pling', .4]]);
// 42 «una, dos!»: arriba, ella baila llorando; una lágrima sale volando
shot(wt('una', 1, 71), 'I', null, L => { cueva(L); pf(L, HOX, 0, -6, 0, 2.4, 'dance', { thin: 1, sync: true, face: { eyes: 'sad', mouth: 'frown' } }); tears(PF, L.T); chorro(L.T, 40);
  orbit(V(HOX, 10, -6), 19, -.5 + L.k * .3, .08, 46); }, [[0, 'iris', .3], [.6, 'sob', .35]]);
// 43 «Unten tanzte schon wieder jemand.»: desde la boca de la cueva, abajo el pueblo: golpe de zoom a Lukas bailando
shot(wt('Unten', 1, 72.2), 'Z', 'punch', L => { stadt(L, { rain: .8 }); put(lukas, 0, 0, 20, 0); tanz(lukas, L, 0, { sync: true }); plusEuro(lukas, L.lt - .4);
  const z = lerp(0, 1, easeOut(clamp(L.lt / .45))); cm([0, 125, HZ + 20, 0, 4, 20, 40], [0, 9, 34, 0, 4, 20, 46], z, x => x); sh(V(0, 0, 20), 25); }, [[0, 'whoosh_fast', .45], [.4, 'pling', .4]]);
// 44 «Noch ein Euro fiel ihr vom Kopf.»: de cerca: un billete se despega de su cabeza y sube; −1 €
shot(wt('Noch', 1, 73.5), 'W', null, L => { cueva(L); pf(L, HOX, 0, -6, 0, 2.4, 'dance', { thin: 1, sync: true, k: .5, face: { eyes: 'sad', mouth: 'frown' } }); const h = PF.face.getWorldPosition(V(0, 0, 0));
  const t = clamp((L.lt - .3) / 1); show(SCHEIN, h.x + .5, h.y + 4.5 + t * 6, h.z, L.T * 3, 1.1); SCHEIN.rotation.x = .4; badge('red', '-1 €', W * .5, H * .22, clamp((L.lt - .3) / .2));
  cm([h.x + 3, h.y + 1, h.z + 15, h.x, h.y + 2.5, h.z, 46], [h.x + 2.5, h.y + 2, h.z + 14, h.x, h.y + 4, h.z, 46], L.k); }, [[0, 'swipe', .3], [.3, 'paper_tear', .45]]);
// 45 «Sie war die beste Freundin der ganzen Stadt.»: recuerdo (sepia): Papa Frita redonda en la plaza, abraza a los niños, todos bailan con ella
shot(wt('Sie', 1, 75), 'F', null, L => { stadt(L, { rain: false }); erinnerung(); pf(L, 0, 0, -170, 0, 1.4, 'hug', { face: { eyes: 'happy', mouth: 'grin' } });
  [22, 23, 0].forEach((j, q) => { const c = EX[j]; put(c, q === 1 ? 0 : (q ? 4.2 : -4.2), 0, q === 1 ? -167.5 : -169, q === 1 ? PI : (q ? -1.4 : 1.4)); actuar(c, L.lt, [[0, 'hug']], { T: L.T }); cara(c, L.T, { expr: 'joy' }); });
  tanzCrowd(L, 0, -172, 8, 7, 13, 16, { sync: true }); badge('heart', '', W * .5, H * .25, clamp((L.lt - .3) / .3)); orbit(V(0, 6, -170), lerp(21, 18, L.k), .3, .22, 46); sh(V(0, 0, -170), 30); }, [[0, 'flash', .3], [.1, 'kids_laugh', .35], [.4, 'heart_pop', .35]]);
// 46 «Und wir haben sie ausgenutzt.»: zoom lento a mi cara en la cueva: lágrimas, aprieto los puños
shot(wt('Und', 1, 76.8), 'R', 'slow', L => { cueva(L); pf(L, HOX, 0, -6, 0, 2.4, 'dance', { thin: 1, sync: true, k: .5, face: { eyes: 'sad', mouth: 'frown' } }); chorro(L.T, 25); put(ich, HOX + 3, 0, 8, PI - .3); actuar(ich, L.lt, [[0, 'slump'], [.6, 'fists']], { T: L.T }); cara(ich, L.T, { expr: 'cry' }); tears(ich, L.T, 1);
  const h = hp(ich); cm([h.x - 4, h.y + .5, h.z - 9, h.x, h.y - .3, h.z, 46], [h.x - 2, h.y, h.z - 4.5, h.x, h.y - .2, h.z, 42], L.k); }, [[0, 'spin_whoosh', .3], [.6, 'fist_clench', .35]]);
