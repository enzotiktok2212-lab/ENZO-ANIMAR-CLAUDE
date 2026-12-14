// ---------- d: pantallas, pánico, Zollhaus, sala de cámaras, mapa A/B/C, «Subjekt Max» (63,97 – 106,4 s) ----------
// Zollhaus en (12, 24) mirando a -x: puerta en (6.45, 24). Sala de cámaras KR (KRX): monitores al fondo z = -17.4, mesa z = -9.
// Sala del mapa MR (MRX): pantalla z = -16, consola z = 0, puertas en x = ±22.7, z = 4.
const HIDCAM = P_(new THREE.Group()); { box(1.2, .7, .9, mat(0xf4f4f4), .2, HIDCAM, 0, 0, 0); cyl(.25, .25, .3, mat(0x111111), 10, HIDCAM, 0, 0, .55).rotation.x = PI / 2; HIDCAM.userData.led = sphere(.09, glowM(0xff2020, 3), HIDCAM, .4, .22, .46, 6, 4); }
const scrOn = (i, draw) => { const q = GS.SCR[i]; draw(q.cv.getContext('2d'), 800, 450); q.tx.needsUpdate = true; };
const noise = (c, w, h, T) => { c.fillStyle = '#0a0a0c'; c.fillRect(0, 0, w, h); for (let k = 0; k < 260; k++) { const r = RNG(k + Math.floor(T * 30) * 977); c.fillStyle = `rgba(255,255,255,${(r() * .5).toFixed(2)})`; c.fillRect(r() * w, r() * h, 6 + r() * 30, 3); } };
const warnBoth = (k, T) => { for (const i of [0, 1]) scrOn(i, (c, w, h) => drawWarn(c, w, h, k, T)); };
const mapK = (L, stage, k, scroll = 0) => { drawCityMap(MR.cv.getContext('2d'), 1280, 720, stage, k, L.T, scroll); MR.tx.needsUpdate = true; };
const pairKR = (L, o = {}) => { const c = put(max, KRX - 4.6, 0, -2.4, PI + (o.a ?? .25)), j = put(jonas, KRX + 4.6, 0, -2.4, PI - (o.a ?? .25)); feeds(L.T); return [c, j]; };
const pairMR = (L, o = {}) => { const c = put(max, MRX - 2.6, 0, 6, PI + (o.a ?? .3)), j = put(jonas, MRX + 2.6, 0, 6, PI - (o.a ?? .3)); return [c, j]; };
const lightFace = (c, j, T) => { for (const ch of [c, j]) cara(ch, T, { expr: 'shock', mouth: 'o' }); };

// 54 «Bis eines Morgens plötzlich»: amanecer sobre la ciudad partida; las dos pantallas gigantes saltan de negro a estática
shot(63.97, 'Z', null, L => { town(L, { morning: true, noScreens: true }); for (const i of [0, 1]) scrOn(i, (c, w, h) => L.lt < .5 ? (c.fillStyle = '#050507', c.fillRect(0, 0, w, h)) : noise(c, w, h, L.T));
  crowdAt(L, -18, -26, 5, 3, 9, 31, { list: DE, mode: 'talk' }); crowdAt(L, 18, -26, 5, 3, 9, 32, { list: AT, mode: 'talk' });
  cm([0, 40, 40, -8, 10, -42, 54], [-2, 24, 12, -10, 14, -44, 50], L.k, easeOut); sh(V(0, 0, -30), 70); }, [[0, 'birds', .4], [.5, 'tv_static', .6]]);
// 55 «jeder Bildschirm der Stadt anging»: la pantalla alemana se enciende en rojo; los vecinos se giran y miran hacia arriba
shot(65.03, 'S', 'punch', L => { town(L, { morning: true, noScreens: true, noBunt: true }); warnBoth(0, L.T); const p = wpos(GS.SCR[0].m);
  crowdAt(L, -22, -30, 6, 3, 8, 33, { list: DE, mode: 'shock', face: V(-24, 16, -46) }); crowdAt(L, 22, -30, 4, 3, 8, 34, { list: AT, mode: 'point', face: V(24, 16, -46) });
  cm([p.x + 8.5, 7, p.z + 24, p.x, 14, p.z, 54], [p.x + 7.5, 8, p.z + 21, p.x, 15, p.z, 52], L.k); sh(V(-22, 0, -32), 30); }, [[0, 'power_on', .6], [.2, 'alarm', .35]]);
// 56 «und eine Nachricht erschien:»: Max y Jonas, delante de la pantalla, levantan la vista; el texto empieza a escribirse
shot(66.72, 'C', null, L => { town(L, { morning: true, noScreens: true, noBunt: true }); warnBoth(clamp(L.lt / 1.2) * .25, L.T); const c = put(max, -21, 0, -26, -.25), j = put(jonas, -25.5, 0, -27, .25);
  for (const ch of [c, j]) actuar(ch, 0, [[0, { headX: -.35, aLx: .2, aRx: .2 }]], { T: L.T }); cara(c, L.T, { expr: 'shock', mouth: 'o' }); cara(j, L.T, { expr: 'sus', mouth: 'flat' });
  cm([-23, 5.5, -12, -23.5, 9, -32, 50], [-23, 5.2, -14, -23.5, 9.5, -32, 48], L.k); sh(V(-23, 0, -27), 22); }, [[0, 'typing', .45]]);
// 57 «„Die Grenze wird heute Nacht»: primer plano de la pantalla: WARNUNG, el texto se escribe letra a letra; zoom lento
shot(67.90, 'F', 'slow', L => { town(L, { morning: true, noScreens: true, noBunt: true }); warnBoth(.25 + clamp(L.lt / .9) * .45, L.T); const p = wpos(GS.SCR[0].m);
  cm([p.x + 3, 15, p.z + 24, p.x, 17, p.z, 44], [p.x + 2, 16.5, p.z + 17, p.x, 17, p.z, 42], L.k); sh(V(-24, 0, -40), 30); }, [[0, 'riser', .5], [.1, 'typing', .45]]);
// 58 «für immer geschlossen.“»: el Schlagbaum cae de golpe y un guardia pasa una cadena con candado; FÜR IMMER GESCHLOSSEN
shot(68.84, 'Z', 'punch', L => { town(L, { morning: true }); warnBoth(1, L.T); const k = clamp(L.lt / .25); armDrop(easeIn(k)); if (k >= 1 && L.lt < .45) SHAKE = .5;
  const w = put(WA[1], 3.6, 0, 22, 2.5); actuar(w, 0, [[0, { aRx: 1.3, aRz: -.1, aRe: .6, aLx: 1.3, aLe: .6, lean: .1 }]], { T: L.T }); cara(w, L.T, { expr: 'determined', mouth: 'flat' });
  badge('red', 'FÜR IMMER GESCHLOSSEN', W / 2, H * .19, clamp((L.lt - .25) / .15), 1, .85); cm([7, 6.5, 10, 0, 4, 22, 44], [6.4, 6.2, 11.5, 0, 4, 22, 42], L.k); sh(V(0, 0, 22), 24); }, [[0, 'whoosh', .4], [.24, 'barrier_slam', .9], [.4, 'chain', .5], [.5, 'impact', .6]]);
// 59 «Alle gerieten in Panik,»: la gente corre por los dos lados del muro; caos y temblor
shot(69.81, 'W', null, L => { town(L, { morning: true }); warnBoth(1, L.T); crowdAt(L, -10, -6, 8, 3, 12, 35, { list: DE, mode: 'run', speed: 8, dir: PI / 2, expr: 'shock' }); crowdAt(L, 10, -6, 8, 3, 12, 36, { list: AT, mode: 'run', speed: 8, dir: -PI / 2, expr: 'shock' });
  SHAKE = .25; badge('red', 'PANIK!', W / 2, H * .19, clamp(L.lt / .15), 1, 1); cm([5, 14, 26, 0, 4, -6, 54], [3, 12, 22, 0, 4, -6, 52], L.k); sh(V(0, 0, -6), 40); }, [[0, 'crowd_panic', .5], [.3, 'alarm', .35]]);
// 60 «denn wer auf der falschen Seite erwischt wird,»: un guardia austriaco agarra del brazo a un alemán que está en el lado equivocado; pito
shot(70.97, 'S', 'punch', L => { town(L, { morning: true }); warnBoth(1, L.T); const v = put(DE[2], 7.4, 0, -12, -.4), w = put(WA[3], 10, 0, -13.2, -PI / 2 + .2);
  actuar(v, L.lt, [[0, GEST.recoil], [.3, { aLx: 1.4, aLz: -.3, aLe: .2, aRx: .4, lean: -.15 }, { dur: .2 }]], { T: L.T }); cara(v, L.T, { expr: 'shock', mouth: 'o' });
  attach(WHISTLE, w.aL.hand, [0, -.4, .3], [0, 0, 0]); actuar(w, 0, [[0, { aRx: 1.5, aRz: .15, aRe: .2, aLx: 2.3, aLz: -.4, aLe: 2.2 }]], { T: L.T }); cara(w, L.T, { expr: 'angry', mouth: 'o' });
  badge('red', 'FALSCHE SEITE!', W / 2, H * .19, clamp((L.lt - .2) / .15), 1, .85); cm([9.6, 6.4, 2, 8.6, 4.6, -12.5, 44], [9.4, 6.2, 0, 8.6, 4.6, -12.5, 42], L.k); sh(V(8.6, 0, -12.5), 20); }, [[0, 'whistle', .8], [.3, 'grab', .5]]);
// 61 «sitzt dort für immer fest.»: un alemán atrapado en el lado austriaco pone la mano en el cristal; al otro lado, su hija pone la suya
shot(72.58, 'F', 'slow', L => { town(L, { morning: true }); warnBoth(1, L.T); const a = put(DE[3], 1.3, 0, -36, -PI / 2 + 1.1), b = put(DE[9], -1.4, 0, -36.2, PI / 2 - 1.1);
  for (const c of [a, b]) actuar(c, 0, [[0, { aRx: 1.55, aRz: -.1, aRe: .15, lean: .08, headX: .1 }]], { T: L.T }); cara(a, L.T, { expr: 'sad', mouth: 'frown' }); cara(b, L.T, { expr: 'sad', mouth: 'frown' });
  badge('tag', 'FÜR IMMER', W / 2, H * .19, clamp((L.lt - .3) / .2), 1, .9); cm([1.6, 5.8, -25, 0, 4.8, -36, 42], [1.5, 5.6, -26.5, 0, 4.8, -36, 38], L.k); sh(V(0, 0, -36), 20); }, [[0, 'riser', .45], [.3, 'glass_knock', .3], [.9, 'impact', .4]]);
// 62 «Also beschlossen Jonas und ich»: atardecer junto al Schlagbaum cerrado: Max (lado AT) y Jonas (lado DE) se miran y asienten
shot(73.94, 'R', null, L => { town(L, { dusk: true }); armDrop(1); const c = put(max, 2.4, 0, 12, -PI / 2 + .6), j = put(jonas, -2.4, 0, 12, PI / 2 - .6); const nod = Math.max(0, Math.sin(L.lt * 7)) * .25;
  actuar(c, 0, [[0, { headX: nod, aLx: .3, aRx: 1.0, aRz: .3, aRe: 1.6 }]], { T: L.T }); actuar(j, 0, [[0, { headX: nod, ...GEST.fists }]], { T: L.T }); cara(c, L.T, { expr: 'determined', mouth: 'flat' }); cara(j, L.T, { expr: 'determined', mouth: 'flat' });
  cm([.6, 8.4, 23, 0, 5.2, 12, 44], [.4, 8, 21.5, 0, 5.2, 12, 42], L.k); sh(V(0, 0, 12), 20); }, [[0, 'wind', .4], [.4, 'heartbeat', .5]]);
// 63 «herauszufinden, wer dahintersteckt.»: la cámara del poste del Zollhaus gira hacia ellos; zoom al piloto rojo: WER?
shot(75.29, 'Z', 'slow', L => { town(L, { dusk: true }); const p = V(12 + 3, 20.6, 24 + 5.8); cm([p.x - 12, p.y - 6, p.z + 2, p.x, p.y, p.z, 44], [p.x - 4.5, p.y - 1.5, p.z + .6, p.x, p.y, p.z, 40], L.k, easeIn);
  badge('red', 'WER?', W / 2, H * .62, clamp((L.lt - .4) / .2), 1, 1.2); sh(V(12, 0, 24), 30); }, [[0, 'riser', .5], [.2, 'servo', .4], [.86, 'impact', .6]]);
// 64 «Wir schlichen uns in das Zollhaus»: de noche, los dos avanzan agachados hacia la puerta del Zollhaus
shot(76.97, 'W', null, L => { town(L, { night: true }); const d = L.lt * 1.6; const c = put(max, 1.8 + d, 0, 19.4 + d * .3, PI / 2 - .5), j = put(jonas, -.4 + d, 0, 21.2 + d * .3, PI / 2 - .5);
  for (const ch of [c, j]) actuar(ch, 0, [[0, { ...GEST.sneak, lLx: Math.sin(L.T * 6) * .3, lRx: -Math.sin(L.T * 6) * .3 }]], { T: L.T }); cara(c, L.T, { expr: 'sus', mouth: 'flat' }); cara(j, L.T, { expr: 'sus', mouth: 'flat' });
  cm([5.4, 5.6, 38, 3.4, 3.6, 21, 46], [5.6, 5.4, 36, 4.6, 3.6, 21.6, 44], L.k); sh(V(4, 0, 21), 22); }, [[0, 'sneak_steps', .45], [.5, 'owl', .25]]);
// 65 «direkt an der Wand»: plano amplio nocturno: el Zollhaus pegado al muro de cristal, la puerta se abre y sale luz
shot(78.47, 'C', null, L => { town(L, { night: true }); const c = put(max, 5.4, 0, 23, PI / 2 + .9), j = put(jonas, 5.2, 0, 25.6, PI / 2 + .6);
  for (const ch of [c, j]) actuar(ch, 0, [[0, GEST.sneak]], { T: L.T }); cara(c, L.T, { expr: 'sus' }); cara(j, L.T, { expr: 'sus' });
  cm([4, 7.6, 46, 5.5, 4.5, 24, 48], [4.4, 7.2, 43, 5.5, 4.5, 24, 46], L.k); sh(V(4, 0, 24), 36); }, [[0, 'door_creak', .6]]);
// 66 «und fanden einen versteckten Raum»: travelling entrando por la puerta a una sala oscura llena de pantallas
shot(79.52, 'I', null, L => { kontrollS(L); const [c, j] = pairKR(L, { a: 0 }); c.root.position.set(KRX + 4, 0, 4); j.root.position.set(KRX + 7.4, 0, 5.4); c.root.rotation.y = j.root.rotation.y = PI - .9;
  for (const ch of [c, j]) actuar(ch, 0, [[0, { headX: -.15, aLx: .3, aRx: .3 }]], { T: L.T }); lightFace(c, j, L.T);
  cm([KRX + 16, 8, 16, KRX - 2, 8, -8, 50], [KRX + 13, 8, 13, KRX - 2, 8.5, -10, 48], L.k); sh(V(KRX, 0, 4), 30); }, [[0, 'door_open', .5], [.3, 'hum', .5]]);
// 67 «voller Kameras.»: el muro de monitores: 28 cámaras en directo; Max y Jonas boquiabiertos delante
shot(80.69, 'Z', 'punch', L => { kontrollS(L); feeds(L.T);
  badge('num', '28', W / 2, H * .62, clamp((L.lt - .2) / .2), 1, 1); cm([KRX - 6, 7, 8, KRX, 11, -17, 50], [KRX - 4, 7.5, 6, KRX, 11, -17, 48], L.k); sh(V(KRX, 0, -4), 30); }, [[0, 'tv_static', .4], [.2, 'beep', .4]]);
// 68 «Aber was wir auf den Monitoren sahen,»: primer plano de Max iluminado de azul por los monitores
shot(81.61, 'S', null, L => { kontrollS(L); const [c, j] = pairKR(L); cara(c, L.T, { expr: 'sus', eyes: 'open', mouth: 'flat' }); cara(j, L.T, { expr: 'sus', mouth: 'flat' }); actuar(c, 0, [[0, { headY: Math.sin(L.T * 2) * .25 }]], { T: L.T });
  onFace(c, 5, 0, .2, 38, L.k, 4.2); sh(V(KRX, 0, -2), 20); }, [[0, 'hum', .4], [.6, 'beep', .3]]);
// 69 «ergab überhaupt keinen Sinn.»: Jonas se rasca la cabeza: KEINEN SINN
shot(83.19, 'R', null, L => { kontrollS(L); const [c, j] = pairKR(L); actuar(j, 0, [[0, { aRx: 2.7, aRz: -.6, aRe: 1.9, headZ: Math.sin(L.T * 6) * .1 }]], { T: L.T }); cara(j, L.T, { expr: 'sus', mouth: 'frown' }); cara(c, L.T, { expr: 'shock', mouth: 'o' });
  bubble(j, '?!', clamp((L.lt - .2) / .15)); badge('tag', 'KEINEN SINN', W / 2, H * .62, clamp((L.lt - .4) / .2), 1, .9); j.root.rotation.y = PI - 1.3; onFace(j, 5.6, 0, .3, 42, L.k, 4.6); sh(V(KRX + 2, 0, -2), 20); }, [[0, 'confused', .4]]);
// 70 «Da waren Kameras in jeder Straße,»: barrido por la fila de monitores con calles
shot(84.38, 'W', null, L => { kontrollS(L); feeds(L.T); const x = lerp(-14, -2, L.k); cm([KRX + x, 6.6, -8, KRX + x, 6.4, -17.4, 44], [KRX + x + 1, 6.6, -8.4, KRX + x + 1, 6.4, -17.4, 42], L.k); sh(V(KRX, 0, -10), 30); badge('tag', 'JEDE STRASSE', W / 2, H * .62, clamp((L.lt - .2) / .2), 1, .9); }, [[0, 'whoosh', .4], [.3, 'camera_shutter', .4]]);
// 71 «in jedem Haus»: subida por los monitores con interiores de casas
shot(85.97, 'S', 'punch', L => { kontrollS(L); feeds(L.T); cm([KRX + 6.4, 8, -12, KRX + 6.4, 10.3, -17.4, 38], [KRX + 6.4, 10, -12.4, KRX + 6.4, 12.3, -17.4, 36], L.k); sh(V(KRX, 0, -10), 30); badge('tag', 'JEDES HAUS', W / 2, H * .62, clamp((L.lt - .1) / .15), 1, .9); }, [[0, 'camera_shutter', .5]]);
// 72 «und sogar in unseren Kinderzimmern.»: el cuarto de Max: zoom a una cámara escondida en la esquina con el piloto rojo
shot(86.61, 'Z', 'slow', L => { zimmerS(L); renderer.toneMappingExposure = .8; const p = V(MZX + 13.6, 14.6, -9.8); show(HIDCAM, p.x, p.y, p.z, -PI / 4 - .2); HIDCAM.userData.led.material.emissiveIntensity = Math.sin(L.T * 8) > 0 ? 4 : .3;
  cm([MZX - 2, 8, 6, p.x, p.y, p.z, 50], [p.x - 4, p.y - 1.8, p.z + 4.2, p.x, p.y, p.z, 42], L.k, easeIn); badge('red', 'KINDERZIMMER', W / 2, H * .62, clamp((L.lt - .6) / .2), 1, .9); sh(V(MZX, 0, 0), 30); }, [[0, 'riser', .5], [.6, 'beep', .4], [1.25, 'impact', .6]]);
// 73 «Dann fiel mir etwas noch Seltsameres auf.»: Max se gira despacio hacia una puerta entreabierta de la que sale luz azul
shot(87.92, 'F', 'slow', L => { kontrollS(L); const [c, j] = pairKR(L); const t = clamp(L.lt / 1.2); c.root.rotation.y = PI + .25 - t * 1.6; cara(c, L.T, { expr: 'sus', eyes: 'open', mouth: 'flat' }); cara(j, L.T, { expr: 'sus' });
  onFace(c, 5.6, 0, -.3, 40, L.k, 4.4); sh(V(KRX, 0, -2), 20); }, [[0, 'riser', .5], [.9, 'impact', .5]]);
// 74 «Ein riesiger Bildschirm»: la sala del mapa: pantalla gigante y los dos, pequeños, delante
shot(89.76, 'I', 'punch', L => { kartenS(L); mapK(L, 0, 1);
  cm([MRX + 15, 8, 15.5, MRX, 11, -10, 54], [MRX + 11, 9, 14.5, MRX, 12, -12, 52], L.k); sh(V(MRX, 0, 0), 40); }, [[0, 'whoosh', .4], [.2, 'power_on', .5]]);
// 75 «zeigte eine Karte unserer Stadt,»: el mapa: el muro en medio, DEUTSCHLAND y ÖSTERREICH
shot(91.16, 'S', null, L => { kartenS(L); mapK(L, 0, 1); cm([MRX - 4, 11, 6, MRX, 12.5, -16, 50], [MRX - 2, 12, 2, MRX, 12.5, -16, 48], L.k); sh(V(MRX, 0, -10), 40); }, [[0, 'beep', .4]]);
// 76 «aber da stand nicht Deutschland und Österreich.»: los nombres se tachan en rojo; Max retrocede
shot(92.27, 'C', 'punch', L => { kartenS(L); mapK(L, 1, clamp(L.lt / .6)); const [c, j] = pairMR(L, { a: .2 }); actuar(c, L.lt, [[0, { aLx: .3, aRx: .3 }], [.3, GEST.recoil, { dur: .2 }]], { T: L.T }); lightFace(c, j, L.T);
  badge('red', 'NICHT DEUTSCHLAND?!', W / 2, H * .62, clamp((L.lt - .4) / .2), 1, .8); onFace(c, 5.4, 0, .2, 40, L.k, 4.6); sh(V(MRX, 0, 6), 20); }, [[0, 'buzzer_no', .5], [.3, 'marker', .4]]);
// 77 «Da stand Versuch A und Versuch B.»: aparecen VERSUCH A (lado alemán) y VERSUCH B (lado austriaco)
shot(94.07, 'Z', null, L => { kartenS(L); mapK(L, 2, clamp(L.lt / .9)); cm([MRX, 12, 4, MRX, 12.5, -16, 48], [MRX, 12.5, 1, MRX, 12.5, -16, 46], L.k); sh(V(MRX, 0, -10), 40);
  badge('gold', 'VERSUCH A + B', W / 2, H * .62, clamp((L.lt - .9) / .2), 1, .85); }, [[0, 'pop', .4], [.5, 'pop', .4]]);
// 78 «Und unter unserer Stadt war noch ein riesiger Bereich,»: el mapa baja: bajo la ciudad aparece una zona enorme sin nombre
shot(95.86, 'W', 'slow', L => { kartenS(L); mapK(L, 3, 1, easeInOut(clamp(L.lt / 1.8))); cm([MRX + 2, 12, 6, MRX, 12, -16, 50], [MRX + 1, 11, 2, MRX, 11.5, -16, 46], L.k); sh(V(MRX, 0, -10), 40); }, [[0, 'riser', .5], [.2, 'rumble', .4]]);
// 79 «den wir noch nie gesehen hatten.»: los dos, iluminados por la pantalla, con la boca abierta
shot(97.99, 'F', null, L => { kartenS(L); mapK(L, 3, 1, 1); const [c, j] = pairMR(L, { a: .2 }); lightFace(c, j, L.T); for (const ch of [c, j]) actuar(ch, 0, [[0, { aLx: .4, aRx: .4, lean: -.08, headX: -.1 }]], { T: L.T });
  cm([MRX, 7, -6, MRX, 5.6, 6, 46], [MRX, 6.8, -4.5, MRX, 5.6, 6, 44], L.k); sh(V(MRX, 0, 6), 20); }, [[0, 'gasp', .5]]);
// 80 «Darauf stand: Versuch C.»: VERSUCH C aparece en grande con golpe; zoom lento + viñeta
shot(99.13, 'Z', 'slow', L => { kartenS(L); mapK(L, 4, clamp((L.lt - .7) / .4), 1); cm([MRX, 11, 6, MRX, 11, -16, 50], [MRX, 11, -2, MRX, 11, -16, 44], L.k, easeIn); sh(V(MRX, 0, -10), 40); }, [[0, 'riser', .55], [.9, 'impact', .8]]);
// 81 «Plötzlich kam eine Stimme aus den Lautsprechern:»: el altavoz del techo: su piloto parpadea en rojo; alarma
shot(100.44, 'S', 'punch', L => { kartenS(L, 1); mapK(L, 4, 1, 1); const s = wpos(MR.SPK[1].sp); cm([s.x - 6, s.y - 4, s.z + 9, s.x, s.y, s.z, 44], [s.x - 4.6, s.y - 3, s.z + 7, s.x, s.y, s.z, 42], L.k); sh(V(MRX, 0, -10), 40); }, [[0, 'alarm', .5], [.4, 'speaker_crackle', .5]]);
// 82 «„Subjekt Max hat die dritte Zone entdeckt.“»: la pantalla gigante cambia a la ficha de Max: SUBJEKT MAX; Max se da la vuelta, en shock
shot(102.36, 'C', 'slow', L => { kartenS(L, 1); drawSubject(MR.cv.getContext('2d'), 1280, 720, L.T, clamp(L.lt / .8)); MR.tx.needsUpdate = true; const [c, j] = pairMR(L); const tr = easeInOut(clamp((L.lt - .2) / .5)); c.root.rotation.y = lerp(PI + .3, .35, tr); j.root.rotation.y = lerp(PI - .3, -.35, tr); lightFace(c, j, L.T); actuar(c, 0, [[0, GEST.shock]], { T: L.T }); actuar(j, 0, [[0, GEST.shock]], { T: L.T + 1 });
  cm([MRX + 4, 6.5, 16, MRX, 9, -10, 54], [MRX + 3, 7, 15, MRX, 9.5, -12, 52], L.k); sh(V(MRX, 0, 4), 30); }, [[0, 'riser', .5], [.2, 'robot_voice', .5], [1.5, 'impact', .7]]);
// 83 «Und dann verriegelten sich alle Türen»: la puerta blindada se cierra de golpe y el piloto pasa de verde a rojo
shot(104.32, 'Z', 'punch', L => { kartenS(L, 1); drawSubject(MR.cv.getContext('2d'), 1280, 720, L.T, 1); MR.tx.needsUpdate = true; const D = MR.DOORS[0]; const k = clamp(L.lt / .3); D.lk.material.color.setHex(k >= 1 ? 0xff2020 : 0x3aff6a); D.lk.material.emissive?.setHex(k >= 1 ? 0xff2020 : 0x3aff6a);
  if (k >= 1 && L.lt < .55) SHAKE = .6; badge('red', 'VERRIEGELT', W / 2, H * .19, clamp((L.lt - .3) / .15), 1, 1); const p = wpos(D.lk); cm([MRX - 6, 8, p.z + 8, p.x, 6, p.z, 54], [MRX - 9, 7.6, p.z + 6, p.x, 6, p.z, 50], L.k); sh(V(MRX - 20, 0, 4), 20); }, [[0, 'door_slam', .9], [.3, 'lock_click', .7], [.5, 'alarm', .4]]);
// 84 «im Raum.»: Max y Jonas espalda con espalda en la sala roja; la cámara se aleja hasta el final
shot(105.85, 'F', null, L => { kartenS(L, 1); drawSubject(MR.cv.getContext('2d'), 1280, 720, L.T, 1); MR.tx.needsUpdate = true; for (const D of MR.DOORS) { D.lk.material.color.setHex(0xff2020); D.lk.material.emissive?.setHex(0xff2020); }
  const c = put(max, MRX - .3, 0, 8, -PI / 2 + .9), j = put(jonas, MRX + 2.1, 0, 8, PI / 2 - .9); for (const ch of [c, j]) actuar(ch, 0, [[0, GEST.brace]], { T: L.T }); lightFace(c, j, L.T);
  cm([MRX + .9, 5, 15, MRX + .9, 3.4, 8, 56], [MRX + .9, 7.5, 16.4, MRX + .9, 3.8, 6, 66], L.k, easeOut); sh(V(MRX, 0, 8), 20); }, [[0, 'heartbeat', .6], [.2, 'alarm', .4]]);
