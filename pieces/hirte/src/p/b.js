// ---------- b: el ritual, Jonas salta, los adultos con alas (40,6 – 86,3 s) ----------
const tumbado = (c, x, y, z, ry = 0, tilt = 0) => { put(c, x, y, z, ry); c.root.rotation.x = -PI / 2 + tilt; c.blob.visible = false; return c; };

// 31 «deines Lebens. Dann hebt dich»: la mano gigante de paja baja sobre el niño; la gente aplaude
shot(40.62, 'S', null, L => { const k = easeInOut(clamp(L.lt / 1)); platz(L, { dusk: 1, fest: 1, pose: hirtP(L.T, 'reach', { grabR: .1 + k * .5, aRx: lerp(1.0, 1.3, k) }) }); put(KID, 7.7, 0, 20.5, PI * .9); kidS(KID); actuar(KID, L.lt, [[0, { headX: -.6 }]], { T: L.T }); cara(KID, L.T, { expr: 'lookup' });
  crowdAt(L, 7, 22, 10, 7, 14, 9, { mode: 'clap', face: V(7, 2, 20), gap: 1.6 }); alasOn(); orbit(V(6, 13, 20), lerp(32, 29, L.k), .5, .12, 52); sh(V(7, 0, 18), 30); }, [[0, 'leaves', .5], [.3, 'clap', .45]]);
// 32 «der Hirte mit seinen Händen aus Stroh»: cerca: los dedos de paja se cierran alrededor del niño y lo levantan
shot(41.78, 'Z', null, L => { const k = easeInOut(clamp(L.lt / 1.2)); platz(L, { dusk: 1, fest: 1, pose: hirtP(L.T, 'reach', { grabR: 1, aRx: lerp(1.3, 1.05, k), aRe: lerp(.2, .9, k) }) }); enMano(KID, L, { kid: 1 }); strohStaub(handR(), 0, L.lt, 30, .8);
  const h = handR(); orbit(h.clone().add(V(0, -4, 0)), 13, .7, .08, 44); sh(h, 16); }, [[0, 'rustle', .5], [.2, 'gasp', .35], [.4, 'wood_creak', .4]]);
// 33 «hoch und stellt dich an den»: plano general: el Pastor lleva al niño por encima de la plaza hacia los pozos
shot(43.16, 'W', null, L => { const k = easeInOut(L.k); platz(L, { dusk: 1, fest: 1, pose: hirtP(L.T, 'hold', { aRz: lerp(-.15, -.45, k), aRx: lerp(1.0, .75, k) }) }); enMano(KID, L, { kid: 1 }); crowdAt(L, 0, 30, 14, 8, 20, 11, { mode: 'cheer', face: V(0, 25, 0), full: true }); alasOn();
  orb(L.k, V(2, 22, 6), null, [50, .45, .1, 54], [46, .3, .1, 54]); sh(V(0, 0, 4), 50); }, [[0, 'whoosh', .4], [.4, 'cheer', .35]]);
// 34 «Rand der Brunnen. Aus dem goldenen»: los pies del niño se posan en el suelo entre los dos pozos
shot(44.32, 'F', null, L => { platz(L, { dusk: 1, fest: 1, pose: hirtP(L.T, 'reach', { grabR: .1 }) }); const k = easeOut(clamp(L.lt / .4)); put(KID, 0, lerp(2, 0, k), 9, 0); kidS(KID); KID.blob.visible = true; actuar(KID, L.lt, [[0, 'shock'], [.4, { aLx: .2, aRx: .2, headY: -.5 }]], { T: L.T }); cara(KID, L.T, { expr: 'worried' });
  orbit(V(0, 2.6, 9), lerp(30, 27, L.k), 0, .1, 50); sh(V(0, 0, 8), 30); }, [[.35, 'land', .5], [.5, 'hum_glow', .45]]);
// 35 «kommen Musik und warmes»: del pozo dorado salen notas y luz cálida; el niño se vuelve hacia él
shot(45.77, 'R', null, L => { platz(L, { dusk: 1, fest: 1 }); put(KID, 0, 0, 9, -1.2); kidS(KID); actuar(KID, L.lt, [[0, { headY: -.3, lean: -.05 }]], { T: L.T }); cara(KID, L.T, { expr: 'smile' }); notes(V(GWX, 5, WZ), L.T, 8, 1.1);
  orbit(V(GWX + 4, 5, WZ), lerp(18, 15, L.k), .9, .25, 46); sh(V(GWX, 0, WZ), 24); }, [[0, 'music_box', .55], [.3, 'sparkle', .4]]);
// 36 «Licht. Der schwarze ist nur»: el pozo negro, frío, oscuro; el niño lo mira de reojo
shot(46.93, 'I', null, L => { platz(L, { dusk: 1, fest: 1 }); put(KID, 0, 0, 9, 1.3); kidS(KID); actuar(KID, L.lt, [[0, { headY: .3, aLx: .3, aRx: .3, aLz: -.3, aRz: -.3 }]], { T: L.T }); cara(KID, L.T, { expr: 'scared' });
  orbit(V(BWX - 3, 3.5, WZ), lerp(16, 19, L.k), -1.0, .3, 46); sh(V(BWX, 0, WZ), 24); }, [[0, 'wind', .5], [.5, 'silence_tick', .3]]);
// 37 «still. Spring. Du kannst nicht»: zoom lento a la cara del Pastor que se inclina; la boca cosida se abre: «Spring.»
shot(48.21, 'C', 'slow', L => { const k = easeIn(L.k); platz(L, { dusk: 1, fest: 1, pose: hirtP(L.T, 'look', { headX: .7, jaw: .25 + k * .3, glow: 3 + k * 5, lean: .1 }) }); const h = HEADP(); cam([0, lerp(12, 20, k), lerp(26, 16, k)], [h.x, h.y - 2, h.z], 46); sh(V(0, 30, -8), 40); }, [[0, 'heartbeat', .55], [.35, 'whisper', .5]]);
// 38 «weglaufen, und du kannst nicht Nein»: el niño huye corriendo; el cayado gigante cae delante y le corta el paso
shot(49.53, 'W', null, L => { platz(L, { dusk: 1, fest: 1, pose: hirtP(L.T, 'idle') }); const r = caminar(KID, L.lt, { x: 0, z: 10, ry: .2, run: 1, speed: 7, stopAt: .55, T: L.T }); kidS(KID); cara(KID, L.T, { expr: L.lt > .6 ? 'scream' : 'panic' });
  const kk = easeIn(clamp(L.lt / .55)); HI.crook.position.set(1.8, lerp(70, 24, kk), 18.5); HI.crook.rotation.set(0, PI / 2, 0);
  orbit(V(1.5, 3, 16), lerp(20, 18, L.k), .9, .16, 48); sh(V(1, 0, 15), 24); }, [[0, 'run_cobble', .5], [.55, 'slam', .7], [.6, 'gasp', .35]]);
// 39 «sagen. Wenn du nicht springst,»: el niño sacude la cabeza («nein»); el dedo de paja le señala el pozo
shot(50.85, 'S', null, L => { platz(L, { dusk: 1, fest: 1, pose: hirtP(L.T, 'reach', { grabR: .1, aLx: .4, headX: .6 }) }); put(KID, 0, 0, 12, 0); kidS(KID); actuar(KID, L.lt, [[0, { headY: Math.sin(L.T * 12) * .5, aLx: .5, aRx: .5, aLz: .6, aRz: .6, lean: -.1 }]], { T: L.T }); cara(KID, L.T, { expr: 'cry' }); tears(KID, L.T);
  badge3('red', 'NEIN!', V(0, 7, 12), clamp((L.lt - .1) / .3), .8); orbit(V(0, 3.5, 12), lerp(10, 9, L.k), .3, .1, 44); sh(V(0, 0, 12), 16); }, [[0, 'sob', .4], [.2, 'whoosh_soft', .3]]);
// 40 «wirft er dich hinein. Letzten Monat»: el Pastor lo lanza por el aire al pozo dorado
shot(52.34, 'C', 'punch', L => { platz(L, { dusk: 1, fest: 1, pose: hirtP(L.T, 'raise', { aRx: lerp(2.4, .9, easeOut(clamp(L.lt / .3))) }) }); const k = clamp(L.lt / .8), p = arc([4, 20, 14], [GWX, 2, WZ], 6, k); put(KID, p.x, p.y, p.z, k * 9); kidS(KID); KID.blob.visible = false; actuar(KID, L.lt, [[0, { aLx: 2.8, aRx: 2.8, aLz: .8, aRz: .8, lLx: .8, lRx: -.6 }]], { T: L.T, weight: false }); cara(KID, L.T, { expr: 'scream' }); if (k >= 1) KID.root.visible = false;
  orbit(V(-6, 8, 10), 36, .35, .2, 52); sh(V(-6, 0, 8), 34); }, [[0, 'whoosh', .6], [.1, 'scream_girl', .4], [.8, 'splash', .55]]);
// 41 «war mein bester Freund Jonas»: Mats y Jonas, brazo por el hombro, ante la casa de Mats (día), sonríen
shot(53.77, 'R', null, L => { use('MH'); setEnv('day', .42); day(); put(ich, MHX - 1.8, 0, 6, .15); put(jonas, MHX + 1.8, 0, 6, -.15); actuar(ich, L.lt, [[0, { aRx: 2.2, aRz: -.9, aRe: .8 }]], { T: L.T }); actuar(jonas, L.lt, [[0, { aLx: 2.2, aLz: -.9, aLe: .8, aRx: .4 }]], { T: L.T }); grin(ich, L.T); laughF(jonas, L.T);
  badge3('tag', 'JONAS', V(MHX + 1.8, 8.6, 6), clamp((L.lt - .5) / .25)); orbit(V(MHX, 3.5, 6), lerp(15, 13, L.k), -.25, .1, 44); sh(V(MHX, 0, 5), 18); }, [[0, 'birds', .4], [.5, 'pop', .4], [.2, 'kids_laugh', .3]]);
// 42 «dran. Jonas wollte schon immer»: Jonas en el borde del pozo dorado, su madre detrás con alas
shot(54.97, 'Z', null, L => { platz(L, { dusk: 1, fest: 1, pose: hirtP(L.T, 'look', { headX: .6 }) }); amRand(jonas, 'g', .4, L, { aLx: .3, aRx: .3, headX: .2 }, 'smile'); put(EX[11], GWX - 7, 0, WZ + 6, .8); actuar(EX[11], L.lt, [[0, 'hands_face']], { T: L.T }); cara(EX[11], L.T, { expr: 'worried' }); alasOn();
  orbit(V(GWX + 2, 4.5, WZ + 3), lerp(17, 15, L.k), .5, .12, 46); sh(V(GWX, 0, WZ), 24); }, [[0, 'drum', .35], [.3, 'hum_glow', .4]]);
// 43 «fliegen, also sprang er in»: recuerdo: Jonas de pequeño salta de la cama con los brazos abiertos, como un avión
shot(56.24, 'F', null, L => { drinnen('ZJ', L); const k = clamp((L.lt - .2) / .7); const p = arc([ZJX - 8, 3.4, -4], [ZJX + 1, 0, 2], 2.2, k); put(jonas, p.x, p.y, p.z, .9); jonas.blob.visible = k >= 1; actuar(jonas, L.lt, [[0, { aLz: 1.4, aRz: 1.4, aLx: .2, aRx: .2, lLx: .3, lRx: -.3, lean: .2 }]], { T: L.T, weight: false }); cara(jonas, L.T, { expr: 'joy' });
  orbit(V(ZJX - 3, 4, -1), lerp(16, 14, L.k), .5, .2, 48); sh(V(ZJX - 3, 0, -2), 18); }, [[.2, 'jump', .5], [.85, 'land', .45], [.3, 'kids_laugh', .35]]);
// 44 «den goldenen Brunnen. Einen Moment»: Jonas salta al pozo dorado, de cabeza, con los brazos arriba
shot(57.41, 'I', null, L => { platz(L, { dusk: 1, fest: 1 }); sprungRein(jonas, 'g', .4, L, .1, { expr0: 'smile', expr: 'joy' }); notes(V(GWX, 5, WZ), L.T, 4, .7);
  orbit(V(GWX, 4, WZ), lerp(18, 15, L.k), 2.2, .35, 46); sh(V(GWX, 0, WZ), 24); }, [[.1, 'jump', .5], [.55, 'splash', .6]]);
// 45 «war alles still. Dann schoss er heraus,»: silencio: toda la gente mira el pozo quieta; el agua dorada vibra
shot(58.72, 'S', null, L => { platz(L, { dusk: 1, fest: 1, pose: hirtP(L.T, 'look', { headX: .55, headY: .25 }) }); crowdAt(L, GWX, WZ, 14, 9, 18, 13, { mode: 'shock', face: V(GWX, 2, WZ), gap: .9 }); alasOn(); rings(V(GWX, 2.3, WZ), clamp((L.lt - 1) / .5), '255,214,90');
  orb(L.k, V(GWX, 4, WZ + 2), null, [30, -.1, .3, 48], [28, .05, .28, 48]); sh(V(GWX, 0, WZ), 30); }, [[0, 'silence_tick', .4], [1.1, 'whoosh_up', .6]]);
// 46 «mit zwei riesigen Flügeln auf dem»: golpe: Jonas sale disparado con dos alas enormes abiertas
shot(60.32, 'C', 'punch', L => { platz(L, { dusk: 1, fest: 1 }); rausFlug(jonas, L, 0, { y0: 2, v: 10, drag: 1 }); jonas.wing.root.scale.setScalar(1.35); rings(V(GWX, 6, WZ), clamp(L.lt / .5), '255,214,90'); badge3('num', '2', V(GWX, 16 + L.lt * 9, WZ), clamp((L.lt - .3) / .3), .8);
  orbit(V(GWX, 9 + L.lt * 9, WZ), 16, .2, -.05, 50); sh(V(GWX, 5, WZ), 24); }, [[0, 'whoosh_magic', .65], [.1, 'feathers', .55], [.3, 'cheer', .4]]);
// 47 «Rücken. Er flog über die Kirche,»: Jonas vuela por encima del campanario de la iglesia
shot(61.54, 'W', null, L => { platz(L, { dusk: 1, hirte: false }); const x = lerp(-128, -96, L.k); fly(jonas, L, x, 58, -146, PI / 2 + .1, { amp: 1.2, speed: 9 }); cara(jonas, L.T, { expr: 'joy' });
  cam([x + 10, 62, -112], [x - 2, 48, -150], 50); sh(V(-110, 0, -150), 60); }, [[0, 'wind', .55], [.3, 'bells', .5], [.5, 'feathers', .3]]);
// 48 «über den Marktplatz und über unser»: picado: Jonas cruza la plaza por encima de los puestos y del Pastor
shot(63.06, 'R', null, L => { platz(L, { dusk: 1, fest: 1, pose: hirtP(L.T, 'look', { headX: -.3 }) }); const z = lerp(30, -2, L.k); fly(jonas, L, 4, 62, z, PI, { amp: 1.1 }); cara(jonas, L.T, { expr: 'joy' }); crowdAt(L, 0, 28, 14, 6, 24, 15, { mode: 'wave', face: V(4, 62, z), full: true }); alasOn();
  cam([10, 76, z + 22], [4, 50, z - 4], 50); sh(V(0, 0, 10), 80); }, [[0, 'whoosh', .5], [.3, 'cheer', .4]]);
// 49 «Haus. Und der ganze Körper des»: Jonas pasa por encima del tejado de la casa de Mats
shot(64.24, 'Z', null, L => { use('MH'); setEnv('eve', .42); dusk(); const x = lerp(MHX - 22, MHX + 18, L.k); fly(jonas, L, x, 27, -4, PI / 2, { amp: 1.1 }); cara(jonas, L.T, { expr: 'joy' });
  cam([MHX - 6, 12, 30], [x * .5 + MHX * .5, 25, -8], 54); sh(V(MHX, 0, -6), 40); }, [[0, 'whoosh_up', .45], [.3, 'birds', .35]]);
// 50 «Hirten raschelte, als würde er»: el cuerpo del Pastor tiembla: paja que cae, jirones que se agitan
shot(65.52, 'F', null, L => { platz(L, { dusk: 1, fest: 1, pose: hirtP(L.T, 'laugh', { rustle: 1.6 }) }); strohStaub(V(0, 30, -4), 0, L.lt * 1.2 % 1.3, 70, 2.2); const c = V(0, 22, -8);
  orbit(c, lerp(34, 30, L.k), -.5 + L.k * .2, .05, 50); sh(c, 34); }, [[0, 'leaves', .7], [.3, 'rustle', .5]]);
// 51 «lachen. Als Jonas landete,»: la cabeza echada atrás, la boca cosida se abre en una carcajada; el cuervo sale volando
shot(66.82, 'C', 'punch', L => { platz(L, { dusk: 1, fest: 1, pose: hirtP(L.T, 'laugh', { headX: -.35, jaw: .7 + Math.sin(L.T * 18) * .2, rustle: 1.2 }) }); const h = HEADP(); orbit(h, lerp(30, 27, L.k), .35, -.25, 46); sh(h, 30); }, [[0, 'evil_laugh', .55], [.2, 'leaves', .4]]);
// 52 «hatte er eine schwarze Feder am»: Jonas aterriza junto al pozo y pliega las alas
shot(68.17, 'W', null, L => { platz(L, { dusk: 1, fest: 1 }); const k = clamp(L.lt / .6); fly(jonas, L, GWX + 6, lerp(8, 0, easeOut(k)), WZ + 7, .3, { amp: 1 - k, fold: k, bob: 0 }); if (k >= 1) { jonas.blob.visible = true; actuar(jonas, L.lt, [[0, { aLx: .9, aLe: 1.3, headX: .4 }]], { T: L.T }); } cara(jonas, L.T, { expr: 'smile' });
  orbit(V(GWX + 6, 3, WZ + 7), lerp(14, 12, L.k), .9, .12, 44); sh(V(GWX + 6, 0, WZ + 7), 16); }, [[0, 'feathers', .45], [.55, 'land', .55]]);
// 53 «Handgelenk. Alle jubelten.»: Jonas levanta la muñeca con la pluma negra; todos alrededor vitorean
shot(69.33, 'S', null, L => { platz(L, { dusk: 1, fest: 1 }); put(jonas, GWX + 6, 0, WZ + 7, .3); winged(jonas, 1); actuar(jonas, L.lt, [[0, { aLx: 2.7, aLz: .3, aLe: .3 }]], { T: L.T }); grin(jonas, L.T); crowdAt(L, GWX + 6, WZ + 7, 12, 5, 11, 17, { mode: 'cheer', face: V(GWX + 6, 3, WZ + 7), gap: 1.3 }); alasOn(); confRain(V(GWX + 6, 0, WZ + 7), L.T, 60);
  orbit(V(GWX + 6, 5, WZ + 7), lerp(17, 15, L.k), .3, .2, 48); sh(V(GWX + 6, 0, WZ + 7), 24); }, [[0, 'cheer', .6], [.2, 'confetti', .4], [.1, 'party_horn', .4]]);
// 54 «Seine Mutter weinte vor Glück. Jonas»: la madre de Jonas lo abraza llorando de alegría
shot(70.60, 'I', null, L => { platz(L, { dusk: 1, fest: 1 }); put(jonas, GWX + 6, 0, WZ + 7, .3); winged(jonas, 1); actuar(jonas, L.lt, [[0, { aLx: .4, aRx: .4 }]], { T: L.T }); cara(jonas, L.T, { expr: 'smile' }); put(EX[11], GWX + 6.9, 0, WZ + 9.2, PI + .3); actuar(EX[11], L.lt, [[0, { aLx: 1.4, aRx: 1.4, aLz: -.5, aRz: -.5, aLe: 1, aRe: 1, lean: .3, crouch: .2, headX: .2 }]], { T: L.T }); cara(EX[11], L.T, { expr: 'cry', mouth: 'open_smile' }); tears(EX[11], L.T); alasOn();
  onFace(EX[11], 6, 0, -.8, 42, L.k); sh(V(GWX + 6, 0, WZ + 8), 14); }, [[0, 'sob', .45], [.3, 'hug', .4]]);
// 55 «lächelte nur. Und lächelte.»: zoom lento a la cara de Jonas: una sonrisa fija, los ojos quietos
shot(72.02, 'B', 'slow', L => { platz(L, { dusk: 1, fest: 1, pose: hirtP(L.T, 'idle') }); put(jonas, GWX + 6, 0, WZ + 7, .3); winged(jonas, 1); actuar(jonas, L.lt, [[0, {}]], { T: L.T, breathe: false, weight: false }); cara(jonas, L.T, { eyes: 'wide', mouth: 'grin', noBlink: true });
  onFace(jonas, 4.2, 0, .1, 40, easeIn(L.k), 2.4); sh(V(GWX + 6, 0, WZ + 7), 12); }, [[0, 'creepy_ting', .5]]);
// 56 «Ich fragte ihn, was im Brunnen»: Mats y Jonas en el banco; Mats le pregunta
shot(73.46, 'W', null, L => { platz(L, { dusk: 1, pose: hirtP(L.T, 'idle') }); sit(ich, -35.6, 2.4, 36, PI - .3, L, { aRx: .6, aRe: 1, headY: -.4 }); talk(ich, L.T, L.t0, L.t1, 'worried'); sit(jonas, -32.4, 2.4, 36, PI, L, { aLx: .5, aRx: .5 }); winged(jonas, 1); cara(jonas, L.T, { eyes: 'normal', mouth: 'grin', noBlink: true });
  badge3('q', '?', V(-35.6, 8, 36), clamp((L.lt - .3) / .3), .7); orbit(V(-34, 3.2, 36), lerp(14, 12, L.k), PI + .25, .1, 44); sh(V(-34, 0, 36), 16); }, [[0, 'wind', .3], [.3, 'pop', .3]]);
// 57 «war. Er antwortete nicht.»: plano de Jonas: mira al frente sin contestar; Mats desenfocado detrás
shot(74.66, 'R', null, L => { platz(L, { dusk: 1, pose: hirtP(L.T, 'idle') }); sit(ich, -35.6, 2.4, 36, PI - .3, L, { aRx: .6, aRe: 1, headY: -.6 }); cara(ich, L.T, { expr: 'worried' }); sit(jonas, -32.4, 2.4, 36, PI, L, { aLx: .5, aRx: .5 }); winged(jonas, 1); cara(jonas, L.T, { eyes: 'normal', mouth: 'grin', noBlink: true });
  onFace(jonas, 5, 0, -.45, 40, L.k); sh(V(-34, 0, 36), 14); }, [[0, 'silence_tick', .4], [.4, 'cricket', .3]]);
// 58 «Er lächelte einfach weiter. Jeder»: muy cerca, la sonrisa de Jonas no se mueve; la pluma tiembla
shot(75.90, 'C', null, L => { platz(L, { dusk: 1, pose: hirtP(L.T, 'idle') }); sit(jonas, -32.4, 2.4, 36, PI, L, { aLx: 1.1, aLe: 1.6, aRx: .5 }); winged(jonas, 1); cara(jonas, L.T, { eyes: 'wide', mouth: 'grin', noBlink: true }); jonas.feder.rotation.z = Math.sin(L.T * 40) * .15;
  onFace(jonas, 3, -.3, .25, 38, L.k); sh(V(-32, 0, 36), 12); }, [[0, 'heartbeat', .45], [.3, 'creepy_ting', .35]]);
// 59 «Erwachsene in der Stadt hat so eine»: la calle: todos los adultos pasan con alas plegadas y la pluma negra en la muñeca
shot(77.15, 'Z', null, L => { platz(L, { pose: hirtP(L.T, 'idle') }); crowdAt(L, 0, 22, 18, 3, 16, 19, { mode: 'walk', ry: -PI / 2, jit: .1, full: true, speed: 2.6 }); alasOn();
  orbit(V(0, 3, 22), lerp(26, 24, L.k), .15, .1, 46); sh(V(0, 0, 22), 26); }, [[0, 'steps', .5], [.3, 'city_amb', .4]]);
// 60 «Feder. Mama fliegt jeden Morgen»: mañana: Mama despega delante de casa con su bolso
shot(78.43, 'F', null, L => { use('MH'); setEnv('day', .42); day(); const k = easeIn(clamp((L.lt - .3) / 1)); fly(mama, L, MHX + 3, lerp(0, 12, k), 6, .2, { amp: .4 + k, bob: 0 }); cara(mama, L.T, { expr: 'happy' }); if (k <= 0) mama.blob.visible = true;
  orbit(V(MHX + 3, 4 + k * 8, 6), lerp(17, 19, L.k), -.3, .1, 46); sh(V(MHX, 0, 5), 24); }, [[0, 'birds', .45], [.3, 'whoosh_up', .5], [.4, 'feathers', .35]]);
// 61 «zur Arbeit. Papa fliegt neben»: Mama vuela sobre los tejados del pueblo con otros adultos camino del trabajo
shot(79.71, 'W', null, L => { platz(L, { pose: hirtP(L.T, 'idle') }); const x = lerp(-30, 10, L.k); fly(mama, L, x, 44, 20, PI / 2, { amp: 1 }); cara(mama, L.T, { expr: 'happy' }); [EX[12], EX[13], EX[14]].forEach((c, i) => fly(c, L, x - 8 - i * 6, 46 + i * 3, 12 - i * 7, PI / 2, { amp: 1 }));
  cam([x + 6, 50, 48], [x - 2, 42, 14], 50); sh(V(0, 0, 10), 80); }, [[0, 'wind', .5], [.3, 'feathers', .35]]);
// 62 «seinem Porsche her, nur zum»: un deportivo rojo por la carretera y Papa volando a su lado
shot(81.00, 'S', null, L => { use('MH'); setEnv('day', .42); day(); const x = lerp(MHX - 24, MHX + 6, L.k); show(CAR, x, 0, 10, PI / 2); fly(papa, L, x + 1, 5.5, 14.5, PI / 2, { amp: .9, speed: 10 }); grin(papa, L.T);
  cam([x + 14, 5, 30], [x, 3.5, 11], 46); sh(V(x, 0, 10), 24); }, [[0, 'car', .55], [.3, 'feathers', .35]]);
// 63 «Spaß. Und wer will bitte keinen»: Papa se ríe en el aire, pulgar arriba, junto al coche
shot(82.18, 'I', null, L => { use('MH'); setEnv('day', .42); day(); const x = lerp(MHX - 2, MHX + 14, L.k); show(CAR, x, 0, 10, PI / 2); fly(papa, L, x + 1, 5.5, 14.5, PI / 2 + .6, { amp: .8, pose: { aRx: 1.6, aRz: .2, aRe: 1.6, aLx: -.3, lean: .1 } }); laughF(papa, L.T);
  onFace(papa, 5, 0, -.5, 42, L.k); sh(V(x, 0, 12), 18); }, [[0, 'laugh_deep', .5], [.3, 'car_pass', .4]]);
// 64 «Porsche? Und sie nehmen die Federn»: el deportivo rojo de cerca, brillante, gira lentamente; destellos
shot(83.42, 'R', null, L => { use('MH'); setEnv('day', .42); day(); show(CAR, MHX, 0, 2, .4 + L.k * .5); FX2D.push(c => { const [x, y] = proj(V(MHX + 1.4, 2, 6)); c.save(); c.globalAlpha = Math.max(0, Math.sin(L.lt * 5)); c.fillStyle = '#fff'; c.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28, r = i % 2 ? 14 : 60; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } c.fill(); c.restore(); });
  orbit(V(MHX, 1.6, 2), lerp(12, 10, L.k), .9, .12, 42); sh(V(MHX, 0, 2), 14); }, [[0, 'sparkle', .5], [.3, 'honk', .35]]);
// 65 «nie ab. Nicht in der Badewanne,»: Papa en la bañera con espuma y patito: la pluma sigue en la muñeca
shot(84.73, 'Z', null, L => { drinnen('BD', L); sit(papa, BDX, 1.3, -7, 0, L, { aLx: 1.6, aLz: .3, aLe: 1.2, aRx: .3 }); papa.feder.visible = true; cara(papa, L.T, { expr: 'smile', eyes: 'closed' }); badge3('heart', '', V(BDX, 9, -7), 0);
  orbit(V(BDX, 4.5, -7), lerp(13, 11, L.k), .35, .22, 44); sh(V(BDX, 0, -7), 14); }, [[0, 'water_slosh', .55], [.4, 'toy', .35]]);
