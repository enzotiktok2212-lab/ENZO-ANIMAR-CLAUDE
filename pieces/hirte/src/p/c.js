// ---------- c: Jonas cambia, la noche del enjambre, Krämer y el Maul (86,3 – 138 s) ----------
// enjambre nocturno con Mama, Jonas y Krämer metidos en el círculo
const SW = (L, o = {}) => schwarm(L, HX, HZ, o.r ?? 26, o.h ?? 24, o.n ?? 24, { w: .4, expr: 'grin', eyes: 'normal', mouth: 'grin', ...o });
function swarmMain(L, o = {}) { const a = L.T * .4, mk = (c, da, dr, dy) => { const A = a + da, R = (o.r ?? 26) + dr; fly(c, L, HX + Math.cos(A) * R, (o.h ?? 24) + dy, HZ + Math.sin(A) * R, A + PI, { lean: .1 }); cara(c, L.T, { eyes: 'normal', mouth: 'grin', noBlink: true }); };
  if (o.mama !== false) mk(mama, 1.2, 0, 2); if (o.jonas !== false) mk(jonas, 2.0, 2, 4); if (o.kraemer !== false) mk(kraemer, 2.9, 1, 1); }
const nacht = (L, pose = 'idle', ex = {}) => platz(L, { night: 1, pose: hirtP(L.T, pose, { glow: 5, ...ex }) });

// 66 «nicht im Bett. Dann fing Jonas an,»: Mama y Papa dormidos en la cama; las plumas negras sobre el edredón
shot(86.25, 'W', null, L => { drinnen('EZ', L, { night: 1 }); tumbado(mama, EZX - 10, 3.6, -2.5); tumbado(papa, EZX - 6, 3.6, -2.5); for (const c of [mama, papa]) { actuar(c, L.lt, [[0, { aLx: .4, aLz: -.3, aLe: 1.2 }]], { T: L.T, weight: false }); c.feder.visible = true; cara(c, L.T, { expr: 'sleepy', eyes: 'closed' }); }
  cm([EZX - 2, 12, 6, EZX - 8, 3.5, -5, 46], [EZX - 3, 11, 4, EZX - 8, 3.5, -5, 46], L.k); sh(V(EZX - 8, 0, -5), 14); }, [[0, 'snore', .45], [.4, 'clock_tick', .35]]);
// 67 «sich komisch zu verhalten. Er flog»: Jonas quieto en la plaza, la cabeza torcida, mira al Pastor sin parpadear
shot(87.72, 'R', null, L => { platz(L, { dusk: 1, pose: hirtP(L.T, 'look', { headX: .6, headY: .2 }) }); put(jonas, 3, 0, 14, PI + .1); winged(jonas, 1); actuar(jonas, L.lt, [[0, { headZ: .35 + Math.sin(L.T * 9) * .05, headX: -.35, aLx: .05, aRx: .05 }]], { T: L.T, breathe: false }); cara(jonas, L.T, { eyes: 'wide', mouth: 'flat', noBlink: true });
  onFace(jonas, 6, 0, .5, 42, L.k); sh(V(3, 0, 12), 20); }, [[0, 'wind', .45], [.4, 'creepy_ting', .35]]);
// 68 «nicht mehr. Jede Nacht stand»: los otros niños vuelan; Jonas se queda en el suelo con las alas caídas
shot(89.00, 'S', null, L => { platz(L, { dusk: 1, pose: hirtP(L.T, 'idle') }); put(jonas, -6, 0, 26, .2); winged(jonas, 0); jonas.wing.flap(0, 0, 0, -.6); actuar(jonas, L.lt, [[0, 'slump']], { T: L.T }); cara(jonas, L.T, { eyes: 'normal', mouth: 'grin', noBlink: true });
  [EX[20], EX[21], EX[22]].forEach((c, i) => { fly(c, L, -10 + i * 6, 9 + i * 2 + L.lt * 3, 18 - i * 3, PI * .3); kidS(c); }); orbit(V(-6, 6, 24), lerp(22, 20, L.k), -.2, .02, 48); sh(V(-6, 0, 22), 24); }, [[0, 'feathers', .45], [.3, 'kids_laugh', .3]]);
// 69 «er nur am Fenster und starrte»: noche: Jonas de pie ante la ventana de su cuarto, a contraluz
shot(90.27, 'F', null, L => { drinnen('ZJ', L, { night: 1 }); put(jonas, ZJX - 3, 0, -9, PI); winged(jonas, 1); actuar(jonas, L.lt, [[0, { headX: .05 }]], { T: L.T, breathe: false }); cara(jonas, L.T, { eyes: 'wide', mouth: 'grin', noBlink: true });
  cm([ZJX + 3, 6.5, 4, ZJX - 3.5, 6, -10, 46], [ZJX + 2, 6.5, 1.5, ZJX - 3.5, 6, -10, 46], L.k); sh(V(ZJX - 3, 0, -8), 14); }, [[0, 'cricket', .4], [.4, 'clock_tick', .35]]);
// 70 «auf den Marktplatz. Hörst du»: lo que ve: la plaza de noche y el Pastor con los ojos encendidos
shot(91.57, 'Z', null, L => { nacht(L, 'look', { headX: .1, headY: -.2, glow: 7 }); cm([30, 40, 52, 0, 32, -8, 46], [27, 39, 47, 0, 32, -8, 46], L.k); sh(V(0, 0, 0), 60); }, [[0, 'owl', .4], [.3, 'wind', .45]]);
// 71 «das, Mats? Er pfeift.»: Jonas se gira hacia Mats con su sonrisa: susurra
shot(92.77, 'C', null, L => { drinnen('ZJ', L, { night: 1 }); put(jonas, ZJX - 3, 0, -9, lerp(PI, .4, easeOut(clamp(L.lt / .35)))); winged(jonas, 1); actuar(jonas, L.lt, [[0, { aRx: .6, aRz: -.2, aRe: 2.2, headX: .1 }]], { T: L.T }); talk(jonas, L.T, L.t0, L.t1, 'talk', { eyes: 'wide', noBlink: true });
  bubble(jonas, 'Er pfeift.', clamp((L.lt - .6) / .3)); onFace(jonas, 4.2, 0, .3, 40, L.k); sh(V(ZJX - 3, 0, -8), 12); }, [[0, 'whisper', .55], [.4, 'creepy_ting', .3]]);
// 72 «Ich hörte gar nichts. Deshalb»: Mats escucha con la mano en la oreja: silencio total
shot(94.07, 'I', null, L => { drinnen('ZJ', L, { night: 1 }); put(ich, ZJX + 3, 0, -4, -1.2); actuar(ich, L.lt, [[0, 'listen']], { T: L.T }); cara(ich, L.T, { expr: 'confused' }); badge3('q', '?', V(ZJX + 3, 8, -4), clamp((L.lt - .3) / .3), .7);
  onFace(ich, 4.6, 0, .4, 42, L.k); sh(V(ZJX + 3, 0, -4), 14); }, [[0, 'silence_tick', .4], [.4, 'cricket', .35]]);
// 73 «schlich ich mich in dieser Nacht raus»: Mats sale de puntillas de casa, de noche
shot(95.24, 'W', null, L => { use('MH'); setEnv('night', .32); night(30); TINT = 'rgba(10,14,60,.24)'; setLights(1.6); caminar(ich, L.lt, { x: MHX + 1, z: -2, ry: .25, speed: 1.6, T: L.T, extra: GEST.sneak }); cara(ich, L.T, { expr: 'worried', eyes: 'side_l' });
  orbit(V(MHX + 1.5, 3, 0), lerp(14, 12, L.k), .9, .14, 46); sh(V(MHX, 0, 0), 20); }, [[0, 'door_open', .45], [.4, 'steps', .35]]);
// 74 «und folgte ihm. Jonas war»: por la calle oscura: Jonas vuela bajito delante, Mats le sigue escondiéndose
shot(96.60, 'S', null, L => { platz(L, { night: 1, pose: hirtP(L.T, 'idle', { glow: 5 }) }); const z = lerp(50, 42, L.k); fly(jonas, L, -50, 6, z - 9, PI, { amp: .7 }); caminar(ich, L.lt, { x: -51.5, z: 52, ry: PI, speed: 3.6, T: L.T, extra: GEST.sneak }); cara(ich, L.T, { expr: 'worried' });
  cm([-46, 7, 60, -50, 5, 40, 48], [-46, 7, 56, -50, 5, 36, 48], L.k); sh(V(-50, 0, 46), 20); }, [[0, 'run_cobble', .3], [.2, 'feathers', .35], [.6, 'owl', .3]]);
// 75 «nicht der Einzige. Die ganze Stadt»: Mats mira arriba: muchas siluetas con alas cruzan el cielo nocturno
shot(97.95, 'R', null, L => { platz(L, { night: 1, pose: hirtP(L.T, 'idle', { glow: 5 }) }); put(ich, -34, 0, 42, PI + .3); actuar(ich, L.lt, [[0, { headX: -.6, aLx: .4 }]], { T: L.T }); cara(ich, L.T, { expr: 'gasp' });
  EX.slice(0, 16).forEach((c, i) => fly(c, L, -60 + (i % 4) * 9 + L.lt * 12, 20 + (i * 7 % 10) + Math.floor(i / 4) * 3, 30 - Math.floor(i / 4) * 9, PI * .75, { amp: 1 })); cm([-33, 3.5, 50, -30, 20, 26, 58], [-33, 3.5, 49, -28, 22, 24, 58], L.k); sh(V(-40, 0, 30), 40); }, [[0, 'feathers', .55], [.3, 'wind', .45]]);
// 76 «flog im Schlafanzug zum»: los vecinos vuelan en pijama, con los ojos cerrados y sonriendo
shot(99.22, 'F', null, L => { platz(L, { night: 1, pose: hirtP(L.T, 'idle', { glow: 5 }) }); [EX[3], EX[4], EX[8]].forEach((c, i) => { fly(c, L, -20 + i * 5 + L.lt * 6, 22 + i * 1.5, 26 - i * 2, PI / 2, { amp: .8 }); cara(c, L.T, { eyes: 'closed', mouth: 'smile' }); });
  cam([-12 + L.lt * 6, 23, 42], [-15 + L.lt * 6, 23, 24], 46); sh(V(-15, 0, 24), 30); }, [[0, 'yawn_big', .35], [.3, 'feathers', .4], [.6, 'snore', .3]]);
// 77 «Marktplatz. Und alle lächelten.»: llegan a la plaza; caras sonrientes en fila, todas iguales
shot(100.40, 'Z', null, L => { nacht(L); SW(L, { r: 20, h: 14, n: 18 }); cm([22, 16, 30, 12, 16, 4, 44], [19, 17, 27, 10, 16, 2, 44], L.k); sh(V(0, 0, 0), 40); }, [[0, 'feathers', .45], [.4, 'creepy_ting', .35]]);
// 78 «Sogar Mama. Und als der Mond»: Mama vuela con la misma sonrisa fija, en camisón
shot(102.02, 'C', null, L => { nacht(L); fly(mama, L, 8, 20, 14, PI / 2 + .3, { amp: .9 }); cara(mama, L.T, { eyes: 'normal', mouth: 'grin', noBlink: true });
  onFace(mama, 5.2, 0, .3, 42, L.k); sh(V(8, 0, 14), 20); }, [[0, 'sad_tone', .4], [.3, 'feathers', .35]]);
// 79 «herauskam, sah ich es. Sie»: la luna sale de detrás de las nubes; Mats escondido tras un puesto, ojos muy abiertos
shot(103.27, 'W', null, L => { platz(L, { night: 1, pose: hirtP(L.T, 'idle', { glow: 5 }) }); sky.moon.position.set(-300, 300 + L.k * 140, -900); put(ich, 31, 0, 33, -2.8); actuar(ich, L.lt, [[0, { headX: -.5 }]], { T: L.T }); cara(ich, L.T, { expr: 'shock' });
  cm([34, 4.5, 41, 29, 10, 24, 58], [34, 4.6, 40, 28, 12, 22, 58], L.k); sh(V(32, 0, 28), 24); }, [[0, 'owl', .4], [.4, 'gasp_f', .4]]);
// 80 «flogen alle zusammen in einem riesigen»: el enjambre gira alrededor del Pastor (plano general)
shot(104.56, 'S', null, L => { nacht(L, 'look', { headX: -.2 }); SW(L); swarmMain(L); orb(L.k, V(0, 26, -8), null, [62, -.4, .08, 56], [58, -.1, .1, 56]); sh(V(0, 20, -8), 70); }, [[0, 'feathers', .55], [.2, 'wind', .45]]);
// 81 «Schwarm, immer im Kreis um den»: contrapicado desde los pies: el círculo de alas da vueltas sobre la cabeza
shot(106.00, 'R', null, L => { nacht(L, 'look', { headX: -.4, glow: 6 }); SW(L, { h: 30 }); swarmMain(L, { h: 30 }); cam([4, 2, 16], [0, 36, -8], 60); sh(V(0, 20, -8), 60); }, [[0, 'feathers', .5], [.3, 'drone', .4]]);
// 82 «Hirten. Wie Tauben um einen»: vista cenital: los vecinos giran como palomas
shot(107.22, 'I', null, L => { nacht(L, 'look', { headX: -.5 }); SW(L, { h: 26, r: 22 }); swarmMain(L, { h: 26, r: 22 }); cam([.1, 110, 4], [0, 0, -6], 50); camera.up.set(0, 0, -1); camera.lookAt(0, 0, -6); sh(V(0, 0, -8), 70); }, [[0, 'feathers', .45], [.3, 'wind', .4]]);
// 83 «Mann mit Brotkrumen. Dann hob»: la mano de paja abierta suelta migas; los que vuelan bajan a por ellas
shot(108.40, 'W', null, L => { nacht(L, 'reach', { grabR: 0 }); const h = handR(); STRAWP.forEach((m, i) => { if (i > 40) return; const r = RNG(i + 3), t = (L.lt * 1.2 + r()) % 1.2; m.visible = true; m.position.set(h.x + (r() - .5) * 4, h.y - 2 - t * 8, h.z + (r() - .5) * 4); m.scale.set(2, .3, 2); m.rotation.set(i, i * 2, 0); });
  SW(L, { r: 12, h: 18, n: 10, w: .6 }); orbit(h.clone().add(V(0, -4, 0)), 22, .6, .1, 50); sh(h, 24); }, [[0, 'sprinkle', .45], [.3, 'feathers', .4]]);
// 84 «der Hirte seine Knochenpfeife.»: zoom lento: el Pastor sube el silbato de hueso a la boca cosida
shot(109.61, 'C', 'slow', L => { const k = easeInOut(clamp(L.lt / .8)); nacht(L, 'blow', { aRx: lerp(1.0, 1.7, k), aRe: lerp(1.0, 2.1, k), glow: 7 }); SW(L, { h: 30, r: 30 }); const h = HEADP(); orbit(wpos(HI.whistle).lerp(h, .45), lerp(44, 30, easeIn(L.k)), .15, 0, 46); sh(h, 30); }, [[0, 'wood_creak', .5]]);
// 85 «Jonas drehte sich in der Luft um und»: Jonas se gira en el aire, lento, en medio del enjambre
shot(110.81, 'S', null, L => { nacht(L); const a = lerp(0, PI, easeInOut(clamp(L.lt / 1))); fly(jonas, L, 6, 24, 20, a + PI / 2, { amp: .6 }); cara(jonas, L.T, { eyes: 'normal', mouth: 'grin', noBlink: true }); SW(L, { n: 14 });
  orbit(V(6, 25, 20), 14, .7, -.05, 46); sh(V(6, 20, 20), 24); }, [[0, 'whoosh_soft', .45], [.3, 'feathers', .35]]);
// 86 «sah mich direkt an. Immer noch»: golpe: Jonas mira directo a cámara
shot(112.17, 'C', 'punch', L => { nacht(L); fly(jonas, L, 6, 24, 20, PI * .1, { amp: .5, bob: .1 }); cara(jonas, L.T, { eyes: 'wide', mouth: 'grin', noBlink: true }); onFace(jonas, 3.4, 0, 0, 40, L.k); sh(V(6, 20, 20), 14); }, [[0, 'braam_short', .5], [.2, 'heartbeat', .4]]);
// 87 «lächelnd. Dann pfiff der»: contraplano: Mats tras el puesto, tapándose la boca, aterrado
shot(113.50, 'W', null, L => { platz(L, { night: 1, pose: hirtP(L.T, 'blow', { glow: 7 }) }); put(ich, 33, 0, 30, -2.6); actuar(ich, L.lt, [[0, 'hands_face']], { T: L.T, extra: shiver(L.T, .8) }); cara(ich, L.T, { expr: 'terror' }); sweat(ich, L.T);
  onFace(ich, 4.4, 0, -.35, 42, L.k); sh(V(33, 0, 30), 14); }, [[0, 'heartbeat', .55], [.3, 'breath', .4]]);
// 88 «Hirte. Ein einziges Mal.»: el silbido: ondas que salen de la boca del Pastor; todos se paran en el aire
shot(114.65, 'F', 'punch', L => { nacht(L, 'blow', { glow: 9 }); const w = wpos(HI.whistle); rings(w, 1 - clamp(L.lt / 1.2), '255,255,255'); SW(L, { w: 0, r: 30, h: 26 }); badge3('num', '1×', V(w.x, w.y + 8, w.z), clamp((L.lt - .5) / .3), .8);
  orbit(w, lerp(26, 22, L.k), .3, -.08, 46); sh(w, 30); }, [[0, 'whistle', .9], [.6, 'freeze', .4]]);
// 89 «Herr Krämer, der Metzger, löste»: Herr Krämer, el carnicero, con su delantal manchado y su gorro de papel, en el enjambre
shot(116.09, 'R', null, L => { nacht(L); fly(kraemer, L, -10, 26, 18, PI / 2, { amp: .8 }); cara(kraemer, L.T, { eyes: 'normal', mouth: 'grin', noBlink: true }); SW(L, { n: 10 }); badge3('tag', 'METZGER', V(-10, 32, 18), clamp((L.lt - .3) / .3));
  onBody(kraemer, 13, .5, .05, 44, L.k); sh(V(-10, 22, 18), 20); }, [[0, 'feathers', .4], [.3, 'pop', .35]]);
// 90 «sich aus dem Schwarm und flog im Sturzflug»: Krämer se sale del círculo y cae en picado de cabeza
shot(117.38, 'Z', null, L => { nacht(L, 'look', { headX: .5, headY: .3 }); const k = easeIn(L.k); fly(kraemer, L, lerp(-10, GWX + 2, k), lerp(26, 12, k), lerp(18, WZ + 2, k), PI / 2, { amp: 1.4, speed: 14, pose: { aLx: 2.9, aRx: 2.9, lean: 1.2, headX: -.6 } }); cara(kraemer, L.T, { expr: 'scream' }); SW(L, { n: 12 });
  cam([-2, 32, 34], [lerp(-10, GWX, k), lerp(24, 12, k), lerp(18, WZ, k)], 50); sh(V(-10, 0, 14), 30); }, [[0, 'whoosh_down', .6], [.3, 'shout_m', .5]]);
// 91 «nach unten. Er strampelte und schrie,»: de cerca: patalea y grita mientras baja
shot(118.92, 'I', null, L => { nacht(L); const y = lerp(12, 8, L.k); fly(kraemer, L, GWX + 2, y, WZ + 2, .3, { amp: 1.5, speed: 16, pose: { aLx: 2.6 + Math.sin(L.T * 20) * .4, aRx: 2.6 - Math.sin(L.T * 20) * .4, aLz: .8, aRz: .8, lLx: Math.sin(L.T * 24) * .9, lRx: -Math.sin(L.T * 24) * .9, lean: -.2 } }); cara(kraemer, L.T, { expr: 'scream' }); sweat(kraemer, L.T, 3);
  onBody(kraemer, 12, .2, .1, 46, L.k); sh(V(GWX, 0, WZ), 20); }, [[0, 'shout_m', .6], [.4, 'feathers', .5]]);
// 92 «aber seine Flügel hörten nicht auf»: las alas baten solas; él intenta sujetarlas con las manos
shot(120.39, 'S', null, L => { nacht(L); fly(kraemer, L, GWX + 2, 8, WZ + 2, PI + .4, { amp: 1.6, speed: 18, pose: { aLx: 2.4, aRx: 2.4, aLz: -.4, aRz: -.4, aLe: 2.2, aRe: 2.2, headX: .3 } }); cara(kraemer, L.T, { expr: 'panic' });
  onBody(kraemer, 10, -.6, .25, 44, L.k); sh(V(GWX, 0, WZ), 18); }, [[0, 'feathers', .6], [.3, 'shout_m', .45]]);
// 93 «ihn. Der goldene Brunnen öffnete»: el brocal del pozo dorado se hincha y se abre
shot(121.61, 'W', null, L => { nacht(L); GW.open(easeInOut(clamp((L.lt - .3) / .9)) * .5); orbit(V(GWX, 3, WZ), lerp(18, 16, L.k), .4, .35, 46); sh(V(GWX, 0, WZ), 20); }, [[0, 'growl', .55], [.3, 'metal_creak', .4]]);
// 94 «sich, aber er war kein Brunnen»: suben los labios oscuros y las coronas de dientes
shot(122.87, 'C', null, L => { nacht(L); GW.open(lerp(.5, .9, easeOut(L.k))); orbit(V(GWX, 6, WZ), lerp(20, 18, L.k), -.4, .5, 48); sh(V(GWX, 0, WZ), 22); }, [[0, 'growl', .6], [.3, 'bone_crack', .3]]);
// 95 «mehr. Er war ein Maul voller»: zoom lento hacia la garganta: dientes alrededor, lengua oscura
shot(124.09, 'F', 'slow', L => { nacht(L); GW.open(1); cam([GWX + .5, lerp(26, 15, easeIn(L.k)), WZ + 6], [GWX, 2, WZ], 46); sh(V(GWX, 0, WZ), 20); }, [[0, 'breath', .5], [.5, 'growl', .45]]);
// 96 «Zähne. Er verschluckte Herrn»: Krämer cae dentro de la boca
shot(125.36, 'C', 'punch', L => { nacht(L); GW.open(1); const k = clamp(L.lt / .7); fly(kraemer, L, GWX, lerp(12, -2, easeIn(k)), WZ, .3, { amp: 1.6, speed: 18, pose: { aLx: 2.9, aRx: 2.9, aLz: .9, aRz: .9, lLx: .8, lRx: -.8 } }); cara(kraemer, L.T, { expr: 'scream' }); if (k >= 1) kraemer.root.visible = false;
  orbit(V(GWX, 5, WZ), 24, .9, .3, 48); sh(V(GWX, 0, WZ), 22); }, [[0, 'scream_girl', .35], [.6, 'gulp', .8]]);
// 97 «Krämer in einem Stück. Und»: la boca se cierra; sube una sola pluma negra
shot(126.57, 'R', null, L => { nacht(L); GW.open(lerp(1, .05, easeIn(clamp(L.lt / .5)))); const f = FEDERN[0]; f.visible = true; f.position.set(GWX + Math.sin(L.T * 3), 4 + L.lt * 3, WZ); f.rotation.set(Math.sin(L.T * 4) * .6, L.T, PI);
  orbit(V(GWX, 4, WZ), lerp(14, 12, L.k), 1.6, .2, 44); sh(V(GWX, 0, WZ), 18); }, [[0, 'chew', .6], [.4, 'gulp', .5], [.8, 'feathers', .3]]);
// 98 «die ganze Stadt klatschte.»: todos aplauden en el aire, sonriendo
shot(127.85, 'I', null, L => { nacht(L, 'laugh', { glow: 7 }); EX.slice(0, 18).forEach((c, i) => { const a = i / 18 * 6.28; fly(c, L, Math.cos(a) * 24, 18 + (i % 3) * 3, Math.sin(a) * 18 + 6, a + PI / 2 + PI, { amp: .7, pose: { aLx: 1.3, aRx: 1.3, aLz: -.2 - Math.sin(L.T * 14 + i) * .25, aRz: -.2 - Math.sin(L.T * 14 + i) * .25, aLe: 1.3, aRe: 1.3 } }); cara(c, L.T, { eyes: 'happy', mouth: 'grin' }); });
  cam([10, 22, 52], [0, 18, 4], 50); sh(V(0, 10, 6), 50); }, [[0, 'clap', .7], [.3, 'cheer', .3]]);
// 99 «Da verstand ich es. Die Feder»: Mats, solo, se da cuenta: cara de horror
shot(129.11, 'W', null, L => { platz(L, { night: 1, pose: hirtP(L.T, 'idle', { glow: 6 }) }); put(ich, 33, 0, 30, -2.4); actuar(ich, L.lt, [[0, 'shock']], { T: L.T }); cara(ich, L.T, { expr: 'terror' });
  onFace(ich, lerp(6, 4, L.k), 0, .3, 42, L.k); sh(V(33, 0, 30), 14); }, [[0, 'braam_short', .45], [.3, 'heartbeat', .4]]);
// 100 «ist kein Geschenk. Sie ist ein»: una muñeca con la pluma negra, de cerca (de Mama, que vuela)
shot(130.43, 'S', null, L => { nacht(L); fly(mama, L, 8, 22, 14, PI / 2, { amp: .5, pose: { aLx: 1.2, aLz: .3, aLe: .4, aRx: -.4, lean: .3 } }); cara(mama, L.T, { mouth: 'grin', noBlink: true }); const f = federP(mama); badge3('red', 'KEIN GESCHENK', V(f.x, f.y + 4, f.z), clamp((L.lt - .3) / .3), .6);
  orbit(f, lerp(7, 5.5, L.k), PI / 2 - .4, .2, 40); sh(f, 10); }, [[0, 'whoosh_soft', .4], [.3, 'creepy_ting', .4]]);
// 101 «Brandzeichen. Wir sind seine»: la pluma arde al rojo como un hierro de marcar
shot(131.65, 'C', 'punch', L => { nacht(L); fly(mama, L, 8, 22, 14, PI / 2, { amp: .5, pose: { aLx: 1.2, aLz: .3, aLe: .4, aRx: -.4, lean: .3 } }); cara(mama, L.T, { mouth: 'grin', noBlink: true }); const f = federP(mama); rings(f, 1 - clamp(L.lt / 1), '255,70,30'); TINT = `rgba(160,20,0,${(.25 * (1 - L.k)).toFixed(3)})`;
  orbit(f, 5, PI / 2 - .2, .25, 40); sh(f, 10); }, [[0, 'pan_sizzle', .65], [.1, 'impact', .4]]);
// 102 «Herde. Und die Flügel sind»: el enjambre visto como un rebaño: dan vueltas y se oyen balidos
shot(132.81, 'R', null, L => { nacht(L, 'look', { headX: .5 }); SW(L, { h: 10, r: 22, w: .3 }); swarmMain(L, { h: 10, r: 22, kraemer: false }); orbit(V(0, 14, -6), lerp(58, 54, L.k), .7, .35, 54); sh(V(0, 0, -6), 60); }, [[0, 'baa', .6], [.4, 'baa', .45]]);
// 103 «nicht zum Fliegen da. Sie sind»: las alas de Jonas batiendo, de muy cerca: no las mueve él
shot(134.08, 'W', null, L => { nacht(L); fly(jonas, L, 6, 24, 20, PI * .2, { amp: 1.2, speed: 12 }); cara(jonas, L.T, { mouth: 'grin', noBlink: true }); onBody(jonas, 8, PI - .3, .2, 44, L.k, null, null, 4); sh(V(6, 20, 20), 14); }, [[0, 'feathers', .6], [.3, 'wind', .35]]);
// 104 «dafür da, dass wir von selbst zu»: todos vuelan en línea recta hacia la cara del Pastor
shot(135.37, 'Z', null, L => { nacht(L, 'look', { headX: .2, glow: 7 }); EX.slice(0, 16).forEach((c, i) => { const a = i / 16 * 6.28, r = lerp(44, 16, (L.k + i * .03) % 1); fly(c, L, Math.cos(a) * r, 30 + (i % 4) * 3, -8 + Math.sin(a) * r * .6 + 6, Math.atan2(-Math.cos(a), -Math.sin(a)), { amp: 1 }); cara(c, L.T, { eyes: 'closed', mouth: 'smile' }); });
  cam([0, 34, 52], [0, 32, -8], 56); sh(V(0, 20, -8), 60); }, [[0, 'whoosh', .5], [.3, 'feathers', .5]]);
// 105 «ihm kommen, wenn er Hunger hat.»: zoom lento: la boca cosida se abre, negra; los ojos arden
shot(136.67, 'F', 'slow', L => { const k = easeIn(L.k); nacht(L, 'look', { headX: .3, jaw: .2 + k * .8, glow: 6 + k * 6 }); const h = HEADP(); orbit(h.clone().add(V(0, -2, 0)), lerp(34, 18, k), .05, -.05, 46); sh(h, 30); }, [[0, 'stomach', .6], [.4, 'growl', .45]]);
