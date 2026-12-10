// ---------- b: el muro, quién es mejor, Córdoba y Beethoven (21,28 – 42,98 s) ----------
const SBP = V(0, 0, 16.6);   // poste del Schlagbaum (el brazo va hacia +z)
const armDrop = k => { GS.SB.userData.arm.rotation.x = -PI / 2 * (1 - k); };

// 19 «Dazwischen steht eine riesige Glaswand»: grúa que sube pegada al muro de cristal: banderas DE a la izquierda y AT a la derecha; zoom lento
shot(21.28, 'Z', 'slow', L => { town(L); armDrop(0); flagRow(L, -1, 4, -30, 6, 2, 7, { expr: 'angry' }); flagRow(L, 1, 4, -30, 6, 2, 7, { expr: 'angry' });
  cm([2.5, 3, 40, 0, 10, -20, 52], [2.5, 22, 46, 0, 16, -30, 50], L.k, easeInOut); sh(V(0, 0, 0), 70); }, [[0, 'wind', .35], [.2, 'glass_ring', .4]]);
// 20 «mit einem Schlagbaum,»: el brazo rojo y blanco baja de golpe y rebota; un guardia austriaco pulsa el botón de la caseta
shot(23.03, 'W', 'punch', L => { town(L); const k = clamp(L.lt / .3); armDrop(k < 1 ? easeIn(k) : 1); GS.SB.userData.arm.rotation.x += k >= 1 ? Math.sin((L.lt - .3) * 26) * Math.exp(-(L.lt - .3) * 8) * .05 : 0;
  const w = put(WA[1], 5.4, 0, 21, -PI / 2 + .9); actuar(w, L.lt, [[0, { aRx: 1.4, aRz: -.2, aRe: .3 }], [.1, { aRx: 1.2, aRz: -.1, aRe: .6, lean: .1 }, { dur: .15 }]], { T: L.T }); cara(w, L.T, { expr: 'determined', mouth: 'flat' });
  cm([9, 7.5, 40, 0, 4.2, 24, 44], [8, 6.2, 36, 0, 4, 24, 42], L.k, easeOut); sh(V(0, 0, 24), 26); }, [[0, 'button', .4], [.28, 'barrier_slam', .9]]);
// 21 «und rübergehen ist streng verboten.»: un vecino alemán intenta pasar por debajo; el guardia le corta el paso y pita; cartel VERBOTEN
shot(23.83, 'C', null, L => { town(L, { noVI: true }); armDrop(1); const c = put(DE[4], -4 + clamp(L.lt / .5) * 2.6, 0, 26, PI / 2); actuar(c, L.lt, [[0, GEST.sneak], [.6, GEST.recoil, { dur: .25 }]], { T: L.T }); cara(c, L.T, { expr: L.lt > .6 ? 'shock' : 'sus', mouth: L.lt > .6 ? 'o' : 'flat' });
  const w = put(WA[0], 3.2, 0, 26.5, -PI / 2 - .5); attach(WHISTLE, w.aL.hand, [0, -.4, .3], [0, 0, 0]); actuar(w, L.lt, [[0, { aRx: 1.6, aRz: -.1, aRe: .1 }], [.35, { aRx: 1.65, aRz: -.05, aRe: .05, aLx: 2.3, aLz: -.4, aLe: 2.2, lean: -.05 }, { dur: .2 }]], { T: L.T }); cara(w, L.T, { expr: 'angry', mouth: L.lt > .4 ? 'o' : 'flat' });
  badge('red', 'VERBOTEN!', W / 2, H * .2, clamp((L.lt - .5) / .2), 1, .9); cm([4.2, 7.4, 10, 0, 4.4, 26, 42], [4, 7, 12.5, 0, 4.4, 26, 40], L.k); sh(V(0, 0, 26), 22); }, [[0, 'steps', .4], [.4, 'whistle', .8], [.6, 'record_scratch', .4]]);
// 22 «Sogar mit Vignette.»: el alemán enseña la pegatina de la Vignette 2026; el guardia niega con el dedo
shot(25.55, 'S', 'punch', L => { town(L, { noVI: true }); armDrop(1); const c = put(DE[4], -2.2, 0, 26, PI / 2 + .6); actuar(c, 0, [[0, { aRx: 1.6, aRz: -.1, aRe: .3, lean: .08 }]], { T: L.T }); cara(c, L.T, { expr: 'happy', mouth: 'grin' });
  POST.push(() => { c.root.updateMatrixWorld(true); const hw = wpos(c.aR.hand); show(VIGN, hw.x + .5, hw.y + .5, hw.z - .4, PI / 2 + .6, 1.4); });
  const w = put(WA[0], 2.6, 0, 26.6, -PI / 2 - .6); actuar(w, 0, [[0, { aRx: 2.2, aRz: -.1, aRe: 1.2, headY: Math.sin(L.T * 10) * .25 }]], { T: L.T }); cara(w, L.T, { expr: 'smug', mouth: 'flat' });
  bubble(w, 'NEIN.', clamp((L.lt - .25) / .15)); cm([-3.6, 6.6, 15, .2, 5.4, 26, 36], [-3.2, 6.4, 16.5, .2, 5.4, 26, 34], L.k); sh(V(0, 0, 26), 20); }, [[0, 'paper', .5], [.25, 'buzzer_no', .5]]);
// 23 «Aber das Lustigste ist:»: Max se ríe sentado en el borde de la fuente austriaca, golpeándose la rodilla
shot(26.29, 'R', null, L => { town(L); const c = sit(max, 14, 2.4, -18, -.2, L, { aRx: .8, aRe: .6 }); const j = Math.abs(Math.sin(L.T * 9)); actuar(c, 0, [[0, sitPose({ aRx: .6 + j * .5, aRz: -.2, aRe: .7, aLx: .4, lean: -.1 - j * .1, headX: -.15 - j * .1 })]], { T: L.T, weight: false }); laughF(c, L.T);
  const bk = show(P_(new THREE.Group()), 14, 0, -19.5); box(8, 2.2, 2, mat(0xb8b0a0, { roughness: 1 }), .2, bk, 0, 1.1, 0); onBody(c, 13, .25, .1, 40, L.k, 11, .1, 3.6); sh(V(14, 0, -18), 20); }, [[0, 'laugh', .45]]);
// 24 «Beide Seiten glauben,»: travelling a lo largo del muro: a cada lado una fila de vecinos con los brazos cruzados y la barbilla alta
shot(27.38, 'W', null, L => { town(L); for (const [list, s] of [[DE, -1], [AT, 1]]) list.slice(12, 16).forEach((c, i) => { put(c, s * (3 + (i % 2) * 1.4), 0, 14 - i * 4, s * -PI / 2 + s * .9); actuar(c, 0, [[0, { ...GEST.cross, headX: -.22 }]], { T: L.T + i }); cara(c, L.T + i, { expr: 'smug', mouth: 'flat', eyes: 'half' }); });
  cm([-3, 8.5, 27, 0, 4.6, 7, 46], [3, 8, 25, 0, 4.6, 6, 44], L.k); sh(V(0, 0, 8), 26); }, [[0, 'hmph', .4]]);
// 25 «sie sind die Besseren.»: un alemán y una austriaca alzan su dedo gigante de espuma «NR. 1» a cada lado del cristal
shot(28.38, 'Z', 'punch', L => { town(L); const a = put(DE[5], -2.2, 0, 4, PI / 2 - .8), b = put(AT[9], 2.2, 0, 4, -PI / 2 + .8);
  for (const [c, f] of [[a, FOAM[0]], [b, FOAM[1]]]) { const j = Math.abs(Math.sin(L.T * 7 + c.seed)); actuar(c, 0, [[0, { aRx: 2.85, aRz: .2 + j * .1, aRe: .2, aLx: .4, crouch: j * .05 }]], { T: L.T }); POST.push(() => { c.root.updateMatrixWorld(true); const hw = wpos(c.aR.hand); show(f, hw.x, hw.y + 1.2, hw.z + .2, c.root.rotation.y, 1.1); }); grin(c, L.T); }
  cm([.9, 7, 19, 0, 6.6, 4, 40], [.8, 6.8, 17, 0, 6.6, 4, 38], L.k); sh(V(0, 0, 4), 20); }, [[0, 'crowd_cheer', .3], [.1, 'pop', .4]]);
// 26 «Die Deutschen finden uns zu langsam,»: un alemán mira el reloj y golpea el suelo con el pie mientras el camarero austriaco llega a paso de caracol con el café
shot(29.33, 'S', null, L => { town(L); const c = put(DE[6], 31.6, 0, -12, PI / 2 - .9); actuar(c, 0, [[0, { aLx: 1.5, aLz: -.4, aLe: 1.6, aRx: .6, aRz: -.2, aRe: 1.2, headX: .3, lRx: Math.max(0, Math.sin(L.T * 14)) * -.25 }]], { T: L.T }); cara(c, L.T, { expr: 'angry', mouth: 'frown' });
  const w = put(AT[10], 36.8 - L.lt * .5, Math.abs(Math.sin(L.T * 3)) * .08, -14.5, -PI / 2 + .7); attach(TRAY, w.aR.hand, [0, -.3, .6], [PI / 2, 0, 0], .9); actuar(w, 0, [[0, { aRx: 1.4, aRz: -.1, aRe: 1.5, lLx: Math.sin(L.T * 3) * .25, lRx: -Math.sin(L.T * 3) * .25 }]], { T: L.T }); cara(w, L.T, { expr: 'happy', eyes: 'half', mouth: 'smile' });
  badge('tag', 'LANGSAM…', W / 2, H * .18, clamp((L.lt - .3) / .2), 1, .8); cm([33.4, 6.2, 2, 34, 4.6, -13, 44], [33.8, 6, .4, 34, 4.6, -13, 42], L.k); sh(V(34, 0, -13), 22); }, [[0, 'clock_tick', .5], [.3, 'tap_foot', .4]]);
// 27 «und wir finden sie laut»: un alemán grita por un megáfono hacia el lado austriaco; los austriacos se tapan los oídos
shot(30.53, 'C', 'punch', L => { town(L); const c = put(DE[7], -2.8, 0, 11, .95); attach(MEGA, c.aR.hand, [0, -.1, .5], [PI, 0, 0], 1.1); actuar(c, 0, [[0, { aRx: 1.75, aRz: -.25, aRe: 1.6, aLx: .5, aLz: .5, lean: .12, headX: -.1 }]], { T: L.T }); cara(c, L.T, { expr: 'shout', mouth: 'talk_wide', eyes: 'angry' });
  AT.slice(11, 13).forEach((a, i) => { put(a, 3.2 + i * 2, 0, 9.5 - i * 1.8, -PI / 2 + .6); actuar(a, 0, [[0, { aLx: 2.6, aLz: .4, aLe: 2.3, aRx: 2.6, aRz: .4, aRe: 2.3, headZ: Math.sin(L.T * 9) * .1 }]], { T: L.T }); cara(a, L.T + i, { expr: 'tired', eyes: 'closed', mouth: 'grimace' }); });
  badge('red', 'LAUT!', W * .5, H * .2, clamp((L.lt - .1) / .15), 1, 1.1); cm([-5, 6.4, 25, .6, 5, 9.5, 48], [-4.4, 6.1, 23.5, .6, 5, 9.5, 46], L.k); sh(V(0, 0, 10), 22); }, [[0, 'megaphone', .6], [.2, 'shout', .5]]);
// 28 «und besserwisserisch.»: delante de la pizarra de normas, un alemán con gafas levanta el índice y da la lección
shot(31.90, 'F', null, L => { town(L); const c = put(krause, -14, 0, 12, .35); show(TAFELN, -17.5, 5.4, 9.5, .35, 1); const ln = P_(new THREE.Group()); show(ln, -17.5, 0, 9.4, .35); cyl(.2, .2, 5.4, mat(0x6a4224), 6, ln, -3, 2.7, 0); cyl(.2, .2, 5.4, mat(0x6a4224), 6, ln, 3, 2.7, 0);
  actuar(c, L.lt, [[0, { aRx: 2.5, aRz: -.25, aRe: .7, aLx: .9, aLz: -.6, aLe: 1.9, headZ: .15 }], [.5, { aRx: 2.7, aRz: -.15, aRe: .4, aLx: .9, aLz: -.6, aLe: 1.9, headZ: -.15 }, { dur: .25 }]], { T: L.T }); talk(c, L.T, 31.9, 33.06, 'smug');
  badge('gold', 'ICH HAB RECHT!', W / 2, H * .17, clamp((L.lt - .3) / .2), 1, .75); onBody(c, 12, -.3, .12, 42, L.k, 10.5, -.2, 3.8); sh(V(-15, 0, 11), 22); }, [[0, 'chalk', .5], [.5, 'ahem', .4]]);
// 29 «Seit Österreich 1978»: estadio de noche-atardecer, el marcador gigante WM 1978 y las banderas de los dos países en la grada
shot(33.06, 'I', null, L => { stadionS(L); cm([STX, 10, -40, STX, 30, -100, 48], [STX, 14, -55, STX, 32, -100, 46], L.k, easeOut); sh(V(STX, 0, -60), 60); badge('num', '1978', W / 2, H * .62, clamp((L.lt - .2) / .2), 1, 1.2); }, [[0, 'stadium_crowd', .5], [.4, 'whistle_ref', .4]]);
// 30 «in Córdoba»: vista aérea del estadio lleno; cartel CÓRDOBA
shot(34.84, 'R', null, L => { stadionS(L); crowdAt(L, STX - 20, 0, 6, 4, 26, 21, { list: AT, mode: 'run', speed: 6, dir: PI / 2 }); crowdAt(L, STX + 20, 0, 6, 4, 26, 22, { list: DE, mode: 'run', speed: 6, dir: -PI / 2 });
  cm([STX - 40, 60, 90, STX, 0, 0, 50], [STX - 10, 50, 80, STX, 0, 0, 50], L.k); sh(V(STX, 0, 0), 90); badge('tag', 'CÓRDOBA, ARGENTINIEN', W / 2, H * .2, clamp(L.lt / .2), 1, .9); }, [[0, 'stadium_crowd', .5]]);
// 31 «Deutschland drei»: un austriaco remata, el balón vuela a la portería alemana y el portero se tira sin llegar
shot(35.96, 'Z', 'punch', L => { stadionS(L); const k = clamp(L.lt / .6); const s = put(AT[13], STX + 48, 0, 4, PI / 2); actuar(s, L.lt, [[0, { lRx: -.9, aLx: .6, aRx: -.4, lean: -.1 }], [.08, { lRx: 1.3, lLk: .2, aLx: -.3, aRx: .6, lean: .1 }, { dur: .12 }]], { T: L.T }); cara(s, L.T, { expr: 'determined', mouth: 'o' });
  const b = arc([STX + 49.5, .75, 4.4], [STX + 69, 4.8, -3], 1.6, easeOut(k)); show(BALL, b.x, b.y, b.z); BALL.rotation.set(L.T * 12, L.T * 9, 0);
  const g = put(DE[13], STX + 66.5, 0, 0, -PI / 2); const d = clamp((L.lt - .15) / .4); g.root.position.z = lerp(0, 3.8, d); g.root.position.y = Math.sin(d * PI) * 1.6; g.root.rotation.z = d * .9; actuar(g, 0, [[0, { aLx: 2.8, aRx: 2.8, aLz: .6, aRz: .6, lLx: -.5, lRx: .4 }]], { T: L.T }); cara(g, L.T, { expr: 'shock', mouth: 'o' });
  cm([STX + 40, 6, 22, STX + 60, 3, 0, 48], [STX + 44, 5, 18, STX + 64, 3, 0, 46], L.k); sh(V(STX + 58, 0, 2), 30); }, [[0, 'kick', .7], [.55, 'net', .6], [.6, 'stadium_roar', .5]]);
// 32 «zu zwei geschlagen hat,»: el marcador 3 : 2 y el jugador austriaco celebrando de rodillas
shot(36.90, 'F', null, L => { stadionS(L); const s = put(AT[13], STX, 0, -78, 0); actuar(s, 0, [[0, { ...GEST.cheer, crouch: .4, lLx: 1.1, lRx: -.3, lLk: 1.4 }]], { T: L.T }); cara(s, L.T, { expr: 'joy', mouth: 'laugh' });
  cm([STX, 5, -58, STX, 22, -100, 50], [STX, 6, -62, STX, 26, -100, 48], L.k); sh(V(STX, 0, -80), 30); confetti(V(STX, 0, -78), L.t0 + .1, L.T, 50); }, [[0, 'stadium_roar', .5], [.2, 'firework', .4]]);
// 33 «redet hier keiner mehr über Fußball.»: en la plaza, un alemán ofrece su balón y los vecinos se dan la vuelta; el balón rueda solo
shot(37.98, 'W', null, L => { town(L); const c = put(DE[14], -14, 0, 20, .6); attach(BALL, c.aR.hand, [0, -.9, .4], [0, 0, 0]); actuar(c, L.lt, [[0, { aRx: 1.5, aRz: -.1, aRe: .3 }], [.8, { aRx: .4, aRz: .1, aRe: .2, headX: .3 }, { dur: .4 }]], { T: L.T }); cara(c, L.T, { expr: L.lt > .8 ? 'sad' : 'happy', mouth: L.lt > .8 ? 'frown' : 'smile' });
  DE.slice(15, 18).forEach((d, i) => { put(d, -10 + i * 3, 0, 15 - i, PI + .3); actuar(d, 0, [[0, GEST.cross]], { T: L.T + i }); cara(d, L.T, { expr: 'sad' }); });
  badge('red', 'FUSSBALL? NEIN!', W / 2, H * .18, clamp((L.lt - .2) / .2), 1, .7); cm([-18, 7, 34, -12, 4.6, 17, 44], [-17, 6.6, 31, -12, 4.6, 17, 42], L.k); sh(V(-12, 0, 18), 24); }, [[0, 'sad_trombone', .35], [.5, 'ball_bounce', .4]]);
// 34 «Und über Beethoven streiten sie bis heute:»: la estatua de Beethoven sobre el muro; alemanes y austriacos tiran de una cuerda cada uno hacia su lado
shot(39.60, 'C', null, L => { town(L); show(BEET, 0, 0, 40); applyPose(BEET.userData.fig, { aRx: 1.4, aRz: -.5, aRe: 2.0, aLx: .2, headX: -.1 }); const sw = Math.sin(L.T * 4) * .6;
  show(ROPE, sw, 9.5, 40, 0); ROPE.rotation.z = PI / 2;
  for (const [list, s] of [[DE, -1], [AT, 1]]) list.slice(18, 21).forEach((c, i) => { put(c, s * (8 + i * 3) + sw, 0, 40 + (i % 2) * .6, s * PI / 2); actuar(c, 0, [[0, { aLx: 1.55, aRx: 1.55, aLe: .2, aRe: .2, lean: -.35, lLx: -.5, lRx: .5, lLk: .3, crouch: .15 }]], { T: L.T + i }); cara(c, L.T + i, { expr: 'angry', mouth: 'grimace' }); });
  cm([-17, 9, 60, 0, 7, 40, 50], [-14, 8.5, 56, 0, 7.4, 40, 48], L.k); sh(V(0, 0, 40), 30); }, [[0, 'rope_creak', .5], [.3, 'grunt', .5]]);
// 35 «geboren in Bonn,»: pantalla gigante del lado alemán: mapa con el alfiler en BONN
shot(41.27, 'S', null, L => { town(L, { noScreens: true, noBunt: true }); const S0 = GS.SCR[0]; drawPinMap(S0.cv.getContext('2d'), 800, 450, 'BONN', clamp(L.lt / .4)); S0.tx.needsUpdate = true; drawFlagScreen2(GS.SCR[1].cv.getContext('2d'), 800, 450, 1); GS.SCR[1].tx.needsUpdate = true;
  crowdAt(L, -24, -32, 5, 3, 8, 23, { list: DE, mode: 'cheer', face: V(-24, 10, -46) }); const p = wpos(S0.m); cm([p.x + 6, 14, p.z + 30, p.x, 15, p.z, 46], [p.x + 4, 15, p.z + 24, p.x, 16, p.z, 44], L.k); sh(V(-24, 0, -40), 30); }, [[0, 'pling', .5], [.3, 'crowd_cheer', .3]]);
// 36 «gestorben in Wien.»: la pantalla austriaca: alfiler en WIEN; los austriacos aplauden
shot(42.18, 'Z', null, L => { town(L, { noScreens: true, noBunt: true }); const S1 = GS.SCR[1]; drawPinMap(S1.cv.getContext('2d'), 800, 450, 'WIEN', clamp(L.lt / .35)); S1.tx.needsUpdate = true; drawFlagScreen2(GS.SCR[0].cv.getContext('2d'), 800, 450, 0); GS.SCR[0].tx.needsUpdate = true;
  crowdAt(L, 24, -32, 5, 3, 8, 24, { list: AT, mode: 'clap', face: V(24, 10, -46) }); const p = wpos(S1.m); cm([p.x - 6, 14, p.z + 30, p.x, 15, p.z, 46], [p.x - 4, 15, p.z + 24, p.x, 16, p.z, 44], L.k); sh(V(24, 0, -40), 30); }, [[0, 'pling', .5], [.3, 'applause', .3]]);
