// ---------- a: gancho y los dos lados (0 – 21,28 s) ----------
// Grenzstadt: muro de cristal en x = 0; alemanes (EX) en x < 0, austriacos (TR) en x > 0. Hueco con Schlagbaum en z ∈ [16, 32].
const DE = EX, AT = TR;
// fila de gente agitando banderitas junto al muro (side -1 DE, +1 AT)
function flagRow(L, side, n, z0, dz = 4, from = 0, x0 = 6, o = {}) { const list = (side < 0 ? DE : AT).slice(from, from + n); list.forEach((c, i) => { const x = side * (x0 + (i % 2) * 3.4), z = z0 + i * dz;
  put(c, x, 0, z, o.ry ?? side * -PI / 2 + (o.face ?? 0)); flagWave(c, side < 0 ? 'de' : 'at', L, i + from, { l: i % 3 === 0 }); cara(c, L.T + i, { expr: o.expr || 'angry', mouth: Math.sin(L.T * 8 + i) > 0 ? 'talk_wide' : 'grimace' }); }); }

// 1 «In dieser Stadt»: desde muy alto, golpe de zoom sobre la ciudad partida: el muro de cristal en el centro, banderas alemanas a la izquierda
//   y austriacas a la derecha, y la gente de cada lado agitando banderitas hacia el otro.
shot(0, 'Z', null, L => { town(L); flagRow(L, -1, 8, -6, 4.4, 0, 5); flagRow(L, 1, 8, -6, 4.4, 0, 5);
  cm([0, 62, 120, 0, 4, -6, 52], [0, 36, 64, 0, 5, -2, 48], L.k, easeOut); sh(V(0, 0, 0), 80); }, [[0, 'crowd_cheer', .35], [.1, 'wind', .3]]);
// 2 «ist die linke Seite deutsch»: lado alemán: cartel DEUTSCHLAND, banderas negro-rojo-oro y vecinos que las agitan; travelling lateral
shot(.68, 'W', null, L => { town(L); flagRow(L, -1, 6, 26, 3.4, 0, 6, { face: .9, expr: 'joy' }); crowdAt(L, -18, 34, 6, 6, 12, 4, { mode: 'cheer', list: DE, from: 6, gap: 1.4 });
  cm([-4, 8, 66, -12, 8, 32, 46], [-14, 8, 64, -14, 8, 32, 44], L.k); sh(V(-12, 0, 34), 34); }, [[0, 'crowd_cheer', .3], [.3, 'flag_flap', .4]]);
// 3 «und die rechte Seite österreichisch.»: lado austriaco: cartel ÖSTERREICH, banderas rojo-blanco-rojo, gente en Tracht que las agita
shot(2.0, 'S', null, L => { town(L); flagRow(L, 1, 6, 26, 3.4, 0, 6, { face: -.9, expr: 'joy' }); crowdAt(L, 18, 34, 6, 6, 12, 5, { mode: 'cheer', list: AT, from: 6, gap: 1.4 });
  cm([4, 8, 66, 12, 8, 32, 46], [14, 8, 63, 14, 8, 32, 44], L.k); sh(V(12, 0, 34), 34); }, [[0, 'crowd_cheer', .3], [.4, 'flag_flap', .4]]);
// 4 «Und glaub mir,»: Max, apoyado en el muro (lado austriaco), mira a cámara y levanta una ceja con media sonrisa
shot(3.56, 'F', 'punch', L => { town(L); const c = put(max, 2.2, 0, 44, -.35); actuar(c, L.lt, [[0, { aLx: .3, aLz: -.2, lean: -.08, twist: .1 }], [.15, { aRx: 1.0, aRz: -.2, aRe: 1.2, headZ: .12 }, { dur: .35, anti: 1 }]], { T: L.T });
  talk(c, L.T, 3.56, 4.23, 'smug'); crowdAt(L, 16, 46, 4, 8, 14, 6, { list: AT, from: 12, mode: 'talk' }); onFace(c, 5.2, 0, .4, 36, L.k, 4.6); sh(V(2, 0, 44), 20); }, [[0, 'pop', .4]]);
// 5 «diese zwei Seiten können sich»: un alemán y un austriaco, nariz contra nariz a cada lado del cristal, se gritan
shot(4.23, 'C', null, L => { town(L); const a = put(DE[11], -1.9, 0, 4, PI / 2 - .9), b = put(AT[8], 1.9, 0, 4, -PI / 2 + .9);
  for (const [c, s] of [[a, 1], [b, -1]]) { actuar(c, L.lt, [[0, { lean: .25, aLx: .6, aRx: .6, aLe: 1.6, aRe: 1.6, headX: -.1 }], [.4, { lean: .32, aRx: 1.5, aRz: -.1, aRe: .2, headX: -.05 }, { dur: .25 }]], { T: L.T + s }); cara(c, L.T + s, { expr: 'angry', mouth: Math.sin(L.T * 14 + s) > -.2 ? 'talk_wide' : 'grimace' }); }
  crowdAt(L, -11, -14, 5, 3, 8, 7, { list: DE, from: 9, mode: 'point', expr: 'angry' }); crowdAt(L, 11, -14, 5, 3, 8, 8, { list: AT, from: 9, mode: 'point', expr: 'angry' });
  cm([.9, 6.4, 19, 0, 5, 4, 38], [.8, 6.2, 17, 0, 5, 4, 37], L.k); sh(V(0, 0, 4), 22); }, [[0, 'crowd_angry', .45], [.4, 'shout', .5]]);
// 6 «überhaupt nicht ausstehen.»: los dos golpean el cristal con las palmas a la vez; el cristal vibra; golpe de zoom
shot(5.23, 'R', 'punch', L => { town(L); const a = put(DE[11], -1.6, 0, 4, PI / 2 - .8), b = put(AT[8], 1.6, 0, 4, -PI / 2 + .8); const hit = (L.lt % .45) < .12;
  for (const c of [a, b]) { actuar(c, 0, [[0, { lean: .3, aLx: 1.6, aRx: 1.6, aLz: -.15, aRz: -.15, aLe: hit ? .05 : .5, aRe: hit ? .05 : .5, crouch: hit ? .06 : 0 }]], { T: L.T }); cara(c, L.T, { expr: 'angry', eyes: 'angry', mouth: 'grimace' }); }
  crowdAt(L, -10, -12, 4, 3, 8, 9, { list: DE, from: 14, mode: 'point', expr: 'angry' }); crowdAt(L, 10, -12, 4, 3, 8, 10, { list: AT, from: 14, mode: 'shock' });
  SHAKE = hit ? .6 : 0; cm([-.8, 6, 18.5, 0, 5.2, 4, 38], [-.7, 6, 16.5, 0, 5.2, 4, 36], L.k, easeOut); sh(V(0, 0, 4), 18); }, [[0, 'glass_knock', .8], [.45, 'glass_knock', .8], [.9, 'glass_knock', .7]]);
// 7 «Auf der deutschen Seite trennt jeder»: Herr Krause, con chaleco reflectante, coge una botella y la mira con lupa antes de tirarla
shot(6.36, 'W', null, L => { town(L); const c = put(krause, -25.6, 0, -6, PI / 2 - .5); const B = show(P_(new THREE.Group()), 0, 0, 0); cyl(.3, .3, 1.4, new THREE.MeshPhysicalMaterial({ color: 0x8ad8a0, transmission: .4, roughness: .1, transparent: true, opacity: .8 }), 12, B, 0, 0, 0);
  attach(B, c.aR.hand, [0, -.4, .1], [0, 0, 0]); actuar(c, L.lt, [[0, { aRx: 1.9, aRz: -.4, aRe: 1.5, aLx: 1.6, aLz: -.6, aLe: 1.9, headX: .2, headY: .1 }], [.8, { aRx: 1.5, aRz: .2, aRe: .6, headY: .4 }, { dur: .4, anti: 1 }]], { T: L.T });
  cara(c, L.T, { expr: 'sus', mouth: 'flat' }); onBody(c, 9.5, -.5, .14, 40, L.k, 8, -.35, 3.6); sh(V(-26, 0, -6), 20); }, [[0, 'glass_clink', .4], [.8, 'bottle_drop', .5]]);
// 8 «seinen Müll in sieben Tonnen,»: la fila de siete contenedores; Krause va tirando una cosa en cada uno y los números 1–7 saltan encima
shot(7.70, 'S', null, L => { town(L); const n = Math.min(7, Math.floor(L.lt / .2) + 1); const i = n - 1; const x = -30 + 1.8, z = -6 + (i - 3) * 3.2 + 1.2;
  const c = put(krause, x + 2.4, 0, z, -PI / 2); actuar(c, 0, [[0, { aRx: 1.2 + Math.abs(Math.sin(L.T * 14)) * .5, aRz: .1, aRe: .4, lean: .15 }]], { T: L.T }); cara(c, L.T, { expr: 'determined', mouth: 'flat' });
  GS.TR.T.forEach((t, k) => { t.userData.lid.rotation.x = k === i ? -1.2 * Math.sin(clamp((L.lt - k * .2) / .2) * PI) : 0; badge3(k === 6 ? 'gold' : 'num', String(k + 1), V(-30, 6.2, -6 + (k - 3) * 3.2), clamp((L.lt - k * .2) / .14), .65); });
  cm([-12, 7, 14, -30, 3.4, -6, 50], [-14, 7, 6, -30, 3.4, -6, 50], L.k); sh(V(-30, 0, -6), 24); }, [[0, 'trash', .4], [.4, 'trash', .4], [.8, 'trash', .4], [1.2, 'pop', .4]]);
// 9 «rast mit dem BMW»: en la Autobahn, el BMW azul pasa rozando la cámara baja; el paisaje se desliza
shot(9.18, 'Z', null, L => { autobahnS(L); const z = 60 - L.lt * 160; show(CAR, AUX + 7.5, 0, z, PI); show(CAR2, AUX - 2.5, 0, 160 - L.lt * 60, PI);
  const p = CAR.position; cam([p.x + 9, 2.6, p.z - 16 + L.lt * 6], [p.x, 2.2, p.z], 48); sh(V(AUX, 0, p.z), 40); }, [[0, 'car_pass', .7], [.1, 'engine_rev', .6]]);
// 10 «ohne Tempolimit über die Autobahn»: bajo el pórtico con la señal de fin de límite, el BMW pasa a toda velocidad; marcador 250 km/h
shot(9.92, 'W', null, L => { autobahnS(L); const z = -36 + L.lt * 26; show(CAR, AUX + 7.5, 0, z - 30 + L.lt * 60, PI); show(CAR2, AUX - 2.5, 0, -150 + L.lt * 40, PI);
  cm([AUX + 2, 5, -10, AUX + 7, 11, -60, 54], [AUX + 4, 4.2, -22, AUX + 7, 8, -60, 54], L.k); sh(V(AUX, 0, -50), 60); badge('red', 'KEIN TEMPOLIMIT', W / 2, H * .2, clamp((L.lt - .2) / .2), 1, .7); badge('num', Math.round(180 + L.k * 70) + ' KM/H', W / 2, H * .62, clamp((L.lt - .5) / .2), 1, .9); }, [[0, 'whoosh_up', .5], [.3, 'car_pass', .7]]);
// 11 «und isst Currywurst zum Frühstück.»: a las 7:00 en el puesto, un alemán en traje se come una currywurst con el tenedor de plástico; el sol de la mañana
shot(11.50, 'I', null, L => { town(L, { morning: true }); const c = put(DE[3], -26.4, 0, 30, PI / 2); POST.push(() => { c.root.updateMatrixWorld(true); const hw = wpos(c.aL.hand); show(CW, hw.x + .9, hw.y - .2, hw.z + .2, PI / 2, .95); });
  const bite = Math.max(0, Math.sin(L.lt * 6)); actuar(c, 0, [[0, { aLx: .7, aLz: -.1, aLe: .9, aRx: 1.3 + bite * .8, aRz: -.4, aRe: 1.6 + bite * .4, headX: .15 - bite * .1 }]], { T: L.T }); cara(c, L.T, { expr: 'happy', eyes: bite > .5 ? 'happy' : 'normal', mouth: bite > .5 ? 'o' : 'smile' });
  badge('tag', '07:00 UHR', W / 2, H * .17, clamp(L.lt / .2), 1, .9); onBody(c, 10, .15, .06, 40, L.k, 8.8, .25, 3.9); sh(V(-28, 0, 30), 22); }, [[0, 'sizzle', .5], [.4, 'chew', .5]]);
// 12 «Aber auf der österreichischen Seite»: grúa por el lado austriaco: terraza del café con sombrillas rojas y blancas, banderas, gente en Tracht
shot(13.25, 'R', null, L => { town(L); crowdAt(L, 32, -30, 8, 2, 9, 11, { list: AT, from: 0, mode: 'sitb', seat: 2.6, expr: 'happy' }); crowdAt(L, 22, -10, 5, 4, 10, 12, { list: AT, from: 8, mode: 'walk' });
  cm([6, 26, 30, 30, 4, -26, 50], [12, 12, 12, 32, 5, -28, 46], L.k); sh(V(30, 0, -26), 40); }, [[0, 'cafe_ambience', .4], [.6, 'birds', .3]]);
// 13 «sagen wir „Grüß Gott“,»: Frau Gruber saluda con la mano a un vecino que se quita el sombrero tirolés; bocadillo GRÜSS GOTT
shot(14.51, 'C', null, L => { town(L); const g = put(gruber, 21, 0, 4, -PI / 2 + .75), v = put(AT[0], 15.4, 0, 4, PI / 2 - .75);
  actuar(g, 0, [[0, 'wave']], { T: L.T }); cara(g, L.T, { expr: 'happy', mouth: 'open_smile' }); actuar(v, L.lt, [[0, {}], [.2, { aRx: 2.8, aRz: -.3, aRe: 1.8, headX: .2, lean: .1 }, { dur: .3 }]], { T: L.T }); cara(v, L.T, { expr: 'warm', mouth: 'smile' });
  bubble(g, 'GRÜSS GOTT!', clamp((L.lt - .2) / .2)); cm([18.6, 6, 20, 18.2, 4.6, 4, 44], [18.2, 5.8, 17, 18.2, 4.6, 4, 42], L.k); sh(V(18, 0, 4), 20); }, [[0, 'hello', .5], [.25, 'cloth', .3]]);
// 14 «trinken Red Bull,»: un chico austriaco con Lederhosen abre la lata (chasquido) y bebe; le salen alitas de energía
shot(15.78, 'Z', 'punch', L => { town(L); const c = put(AT[2], 18, 0, -12, .25);
  const k = clamp((L.lt - .25) / .3); actuar(c, 0, [[0, { aRx: lerp(1.3, 2.3, k), aRz: lerp(-.35, -.4, k), aRe: lerp(1.6, 1.2, k), headX: -.25 * k, aLx: .4 }]], { T: L.T }); cara(c, L.T, { expr: 'joy', eyes: k > .6 ? 'closed' : 'happy', mouth: k > .6 ? 'o' : 'open_smile' }); POST.push(() => { c.root.updateMatrixWorld(true); const hw = wpos(c.aR.hand); show(CAN, hw.x + .25, hw.y - 1.0, hw.z + .55, .25, .9); CAN.rotation.x = -.35 * k; });
  if (L.lt > .45) badge('cyan', '⚡ ENERGIE!', W / 2, H * .2, clamp((L.lt - .45) / .2), 1, .7); onBody(c, 9, .35, .08, 40, L.k, 7.8, .25, 3.6); sh(V(18, 0, -12), 20); }, [[0, 'can_open', .7], [.3, 'gulp', .5]]);
// 15 «das ja von hier kommt,»: primer plano de la lata sobre un muro de piedra con la bandera austriaca enorme detrás; sello MADE IN AUSTRIA
shot(16.58, 'F', null, L => { town(L); show(CAN, 14, 4.2, -14, -.3, 1.6); const wl = show(P_(new THREE.Group()), 14, 0, -14); box(6, 4.2, 3, mat(0xb8b0a0, { roughness: 1 }), .2, wl, 0, 2.1, 0);
  cm([16.8, 6.6, -8.2, 14, 5.6, -14, 36], [16, 6.2, -9.6, 14, 5.6, -14, 34], L.k); sh(V(14, 0, -14), 14); badge('red', 'MADE IN AUSTRIA', W / 2, H * .2, clamp((L.lt - .1) / .2), 1, .7); }, [[0, 'pling', .5], [.2, 'flag_flap', .3]]);
// 16 «essen Manner-Schnitten zum Kaffee»: en el café vienés, una señora moja una Manner-Schnitte y se la come; la taza humea
shot(17.37, 'I', null, L => { cafeS(L); const T0 = KH.TABLES[1], tp = T0.position; const c = sit(AT[1], KHX + tp.x - 3, 2.8, tp.z, PI / 2, L, { aLx: .6, aLe: 1.2 });
  attach(SCHNITTE, c.aR.hand, [0, -.4, .3], [PI / 2, 0, 0], .9); const b = Math.max(0, Math.sin(L.lt * 4.2)); actuar(c, 0, [[0, sitPose({ aRx: 1.2 + b * 1.0, aRz: -.45, aRe: 1.5 + b * .6, aLx: .6, aLe: 1.2, headX: .1 })]], { T: L.T, weight: false });
  cara(c, L.T, { expr: 'happy', eyes: b > .6 ? 'happy' : 'normal', mouth: b > .6 ? 'o' : 'smile' }); show(MAN, KHX + tp.x - .6, 4.3, tp.z + .4, .4, .8); show(CUP, KHX + tp.x + .6, 4.25, tp.z - .3, 0, 1);
  crowdAt(L, KHX - 9, -4, 3, 2, 4, 13, { list: AT, from: 3, mode: 'sitb', seat: 2.8, expr: 'happy', face: V(KHX - 9, 4, -4) });
  cm([KHX + tp.x - 1, 7.4, tp.z + 9, KHX + tp.x - 1.8, 5, tp.z, 42], [KHX + tp.x - .6, 6.8, tp.z + 7.6, KHX + tp.x - 1.8, 5, tp.z, 40], L.k); sh(V(KHX, 0, tp.z), 20); }, [[0, 'cafe_ambience', .4], [.3, 'crunch', .5], [1.1, 'crunch', .4]]);
// 17 «und jammern trotzdem jeden Tag»: en la terraza, un abuelo austriaco gruñe y gesticula con los brazos cruzados; los de al lado asienten
shot(19.05, 'W', null, L => { town(L); const c = sit(AT[4], 33, 2.6, -29, -PI / 2 - .4, L); actuar(c, 0, [[0, sitPose({ aRx: 1.0 + Math.sin(L.T * 5) * .4, aRz: -.3, aRe: 1.6, aLx: 1.2, aLz: -.6, aLe: 1.9, headZ: Math.sin(L.T * 3) * .15 })]], { T: L.T, weight: false });
  cara(c, L.T, { expr: 'angry', mouth: Math.sin(L.T * 11) > 0 ? 'talk' : 'frown' }); const d = sit(AT[5], 38.4, 2.6, -31, -PI / 2 - .9, L); cara(d, L.T, { expr: 'sad', mouth: 'frown' }); actuar(d, 0, [[0, sitPose({ headX: .15 + Math.abs(Math.sin(L.T * 4)) * .2 })]], { T: L.T, weight: false });
  show(CUP, 36, 3.5, -29.8, 0, 1); onBody(c, 10.5, .25, .14, 40, L.k, 9.2, .15, 3.2); sh(V(35, 0, -30), 20); }, [[0, 'grumble', .5], [.6, 'cup_set', .3]]);
// 18 «über die Piefke von nebenan.»: los austriacos señalan a través del cristal; el bocadillo PIEFKE!; al otro lado, un alemán ofendido
shot(20.34, 'C', 'punch', L => { town(L); const a = put(AT[6], 2.6, 0, 8.2, -PI / 2 + .45), b = put(AT[7], 4.6, 0, 12.2, -PI / 2 + .55), g = put(DE[9], -4.4, 0, 13.4, .35);
  for (const c of [a, b]) { actuar(c, 0, [[0, 'point']], { T: L.T }); cara(c, L.T + c.seed, { expr: 'smug', mouth: 'grin' }); } actuar(g, 0, [[0, { aLx: 1.0, aLz: .6, aRx: 1.0, aRz: .6, aLe: 1.5, aRe: 1.5, lean: -.12 }]], { T: L.T }); cara(g, L.T, { expr: 'angry', mouth: 'o' });
  bubble(a, 'PIEFKE!', clamp((L.lt - .1) / .18)); cm([-10, 6, 19, 1, 4.6, 10, 46], [-9, 5.8, 17, 1, 4.6, 10, 44], L.k); sh(V(0, 0, 10), 24); }, [[0, 'impact', .5], [.1, 'gasp', .4]]);
