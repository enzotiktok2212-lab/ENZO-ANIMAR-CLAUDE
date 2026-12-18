// ===== D: el robot, la estación y la pista de Lotte (168.2 – 236.3 s) =====
// robot con su foco: lo coloca y enciende el SPOT delante
function robo(L, x, y, z, ry, o = {}) { show(ROBO, x, y, z, ry, o.s ?? 1); ROBO.swim(L.T); const fx = Math.sin(ry), fz = Math.cos(ry); SPOT.intensity = o.light ?? 2500; SPOT.angle = .38; SPOT.penumbra = .6; SPOT.position.set(x + fx * 3, y, z + fz * 3); SPOT.target.position.set(x + fx * 40, y - 6, z + fz * 40); }
// pizarra esquemática en la pantalla grande: la compuerta tapada por rocas, el motor con una X
const gateDraw = (c, w, h, o = {}) => { ui(c, w, h, o.title ?? 'ROBOTER · STATION KALTSTROM', '#ffd23f'); c.strokeStyle = '#9ae8ff'; c.lineWidth = 8; c.beginPath(); c.arc(w * .42, h * .58, h * .26, 0, 7); c.stroke(); c.fillStyle = '#5a5650';
  for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(w * (.3 + (i % 4) * .06), h * (.7 + Math.floor(i / 4) * .08), h * .07, 0, 7); c.fill(); } c.fillStyle = '#8a6a3a'; c.fillRect(w * .62, h * .2, w * .14, h * .16); c.font = `700 ${h * .06}px ${FONT}`; c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.fillText('TORMOTOR', w * .69, h * .17);
  if (o.x) { c.strokeStyle = '#ff2a1a'; c.lineWidth = 12; c.beginPath(); c.moveTo(w * .6, h * .16); c.lineTo(w * .78, h * .4); c.moveTo(w * .78, h * .16); c.lineTo(w * .6, h * .4); c.stroke(); c.fillStyle = '#ff2a1a'; c.font = `700 ${h * .1}px ${FONT}`; c.fillText('FEST', w * .69, h * .5); } };
// página del cuaderno de Lotte (inserto 2D): medusas sobre una grieta de la que sale agua azul
function bookUI(L) { const k = spring(clamp(L.lt / .25)); FX2D.push(c => { c.save(); c.fillStyle = 'rgba(0,10,20,.4)'; c.fillRect(0, 0, W, H); c.translate(W / 2, H * .4); c.scale(k, k); c.rotate(.04); const w = W * .8, h = w * .75;
  c.fillStyle = '#2ad8c8'; c.beginPath(); c.roundRect(-w / 2 - 24, -h / 2 - 24, w + 48, h + 48, 24); c.fill(); c.fillStyle = '#fffef6'; c.fillRect(-w / 2, -h / 2, w, h); c.strokeStyle = 'rgba(80,140,220,.25)'; c.lineWidth = 2; for (let y = -h / 2 + 40; y < h / 2; y += 40) { c.beginPath(); c.moveTo(-w / 2, y); c.lineTo(w / 2, y); c.stroke(); }
  c.fillStyle = '#6a5a4a'; c.beginPath(); c.moveTo(-w / 2, h * .45); c.lineTo(-w * .1, h * .05); c.lineTo(-w * .02, h * .45); c.closePath(); c.fill(); c.beginPath(); c.moveTo(w * .02, h * .45); c.lineTo(w * .1, h * .05); c.lineTo(w / 2, h * .45); c.closePath(); c.fill();
  c.strokeStyle = '#2a9aff'; c.lineWidth = 10; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo((i - 1) * 30, h * .4); c.quadraticCurveTo((i - 1) * 50, h * .1, (i - 1) * 70, -h * .05); c.stroke(); }
  for (let i = 0; i < 3; i++) { const x = (i - 1) * w * .25, y = -h * .22 + (i % 2) * 30, col = ['#ff4ab0', '#2ad8c8', '#8a5aff'][i]; c.fillStyle = col; c.beginPath(); c.arc(x, y, 50, PI, 0); c.fill(); c.strokeStyle = col; c.lineWidth = 6; for (let j = 0; j < 4; j++) { c.beginPath(); c.moveTo(x - 30 + j * 20, y); for (let t = 0; t < 70; t += 10) c.lineTo(x - 30 + j * 20 + Math.sin(t * .15 + j) * 6, y + t); c.stroke(); } }
  c.font = `700 52px ${FONT}`; c.fillStyle = '#2a6ad8'; c.textAlign = 'center'; c.fillText('KALT + KLAR!', 0, -h * .4); c.restore(); }); }
// 130 «Der kleine Roboter sah aus wie ein Thunfisch» en el hangar: la grúa baja el robot-atún al agua de la piscina
shot(168.22, 'F', null, L => { hang(); const y = lerp(9, 1.5, easeInOut(clamp(L.k * 1.2))); show(ROBO, HGX, y, -4, PI / 2); ROBO.swim(L.T); const c = put(CREW[2], HGX - 8, 0, 8, .8); actuar(c, 0, [[0, { aRx: 2.2, aRz: .3, aRe: .4 }]], { T: L.T }); cara(c, L.T, { expr: 'determined' });
  if (y < 2) bubbles(hgp(0, 0, -4), L.T, 30, { r: 3, h: 3 }); badge('tag', 'THUNFISCH-ROBOTER', W / 2, H * .14, clamp((L.lt - .4) / .3)); cm([HGX + 6, 9, 14, HGX, 4, -4, 42], [HGX + 5, 8, 12, HGX, 3.4, -4, 40], L.k); }, [[.1, 'crane_motor', .8], [.8, 'splash', .9]]);
// 131 «und tauchte in den dunklen Canyon.» el robot baja por el cañón oscuro con los focos encendidos
shot(169.98, 'W', null, L => { cyn({ c: cyp(0, 0, -60) }); const y = lerp(40, 20, L.k); robo(L, CYX + 4, y, lerp(-20, -50, L.k), PI - .2); cm([CYX + 6, y + 10, lerp(0, -26, L.k), CYX + 4, y - 2, lerp(-30, -60, L.k), 50], [CYX + 6, y + 8, lerp(0, -26, L.k) - 2, CYX + 4, y - 2, lerp(-30, -60, L.k), 48], L.k); }, [[.05, 'dive_whoosh', .8], [.4, 'sonar_ping', .5]]);
// 132 «Seine Lampen fanden die Station ganz langsam.» zoom lento: la estación aparece en la oscuridad bajo los focos
shot(171.51, 'B', 'slow', L => { cyn({ c: cyp(80, 0, -290), fog: .006 }); hemi.intensity = .35; sun.intensity = .4; robo(L, CYX + 30, 16, -270, PI / 2 + .3, { light: 5000 }); feed('ROBOTER · KAMERA 1', { noise: .03 }); cm([CYX + 20, 18, -262, CYX + 80, 14, -292, 50], [CYX + 34, 17, -270, CYX + 80, 14, -292, 44], L.k, easeIn); }, [[.1, 'sonar_ping', .7], [.5, 'deep_hum', .7]]);
// 133 «Zuerst ein Rohr, so groß wie ein Haus,» el robot diminuto pasa junto a la tubería gigante
shot(173.43, 'S', null, L => { cyn({ c: cyp(95, 0, -160), fog: .005 }); robo(L, CYX + 110, 16, lerp(-140, -170, L.k), PI, { light: 4000 }); feed('ROBOTER · KAMERA 1', { noise: .03 }); cm([CYX + 130, 14, -120, CYX + 100, 10, -170, 52], [CYX + 128, 14, -126, CYX + 100, 10, -170, 50], L.k); badge('tag', '🏠 SO GROSS', W / 2, H * .14, clamp((L.lt - .5) / .3)); }, [[.1, 'metal_creak', .8]]);
// 134 «voller Muscheln und grüner Algen.» primer plano: mejillones y algas sobre el óxido
shot(175.47, 'F', null, L => { cyn({ clear: 1, c: cyp(95, 0, -120) }); SPOT.intensity = 3000; SPOT.position.set(CYX + 110, 22, -112); SPOT.target.position.set(CYX + 102, 16, -120); feed('ROBOTER · KAMERA 1', { noise: .02 }); cm([CYX + 112, 20, lerp(-110, -116, L.k), CYX + 103, 15, -120, 36], [CYX + 111, 19.5, lerp(-112, -118, L.k), CYX + 103, 15, -120, 34], L.k); }, [[.1, 'squelch', .6]]);
// 135 «Dann umgekippte Stützpfeiler, schief wie alte Strommasten.» los pilares caídos bajo el foco
shot(176.90, 'W', null, L => { cyn({ c: cyp(60, 0, -250), fog: .005 }); robo(L, CYX + 30, 14, lerp(-215, -225, L.k), PI / 2 + .6, { light: 4500 }); feed('ROBOTER · KAMERA 1', { noise: .03 }); cm([CYX + 24, 16, -200, CYX + 60, 8, -250, 50], [CYX + 26, 16, -204, CYX + 62, 8, -250, 48], L.k); }, [[.1, 'metal_creak', .7]]);
// 136 «Dann riesige Felshaufen, wo die Klippe eingestürzt war.» el montón de rocas delante de la estación
shot(179.42, 'S', null, L => { cyn({ c: cyp(55, 0, -290), fog: .005 }); robo(L, CYX + 30, 16, -282, PI / 2, { light: 5000 }); feed('ROBOTER · KAMERA 1', { noise: .03 }); cm([CYX + 18, 24, -276, CYX + 56, 8, -290, 50], [CYX + 20, 23, -280, CYX + 56, 8, -290, 48], L.k); }, [[.1, 'rocks_settle', .7]]);
// 137 «Und unter den Felsen:» el foco baja entre las rocas…
shot(181.62, 'Z', null, L => { cyn({ c: cyp(60, 0, -290), fog: .005 }); robo(L, CYX + 36, lerp(18, 13, L.k), -290, PI / 2, { light: 6000 }); feed('ROBOTER · KAMERA 1', { noise: .03 }); cm([CYX + 30, 20, -288, CYX + 62, lerp(14, 12, L.k), -290, 44], [CYX + 34, 16, -289, CYX + 66, 12, -290, 40], L.k); }, [[.1, 'tension_riser', .6]]);
// 138 «das Tor.» la compuerta redonda y oxidada (TOR 1), medio enterrada (golpe de zoom)
shot(182.40, 'C', 'punch', L => { cyn({ c: cyp(65, 0, -290), fog: .004 }); robo(L, CYX + 40, 13, -290, PI / 2, { light: 7000 }); feed('ROBOTER · KAMERA 1', { noise: .02 }); cm([CYX + 42, 15, -291, CYX + 70, 12, -290, 46], [CYX + 44, 14.6, -291, CYX + 70, 12, -290, 44], L.k); }, [[.05, 'impact_soft', .8]]);
// 139 «„Da“, sagte Doktor Brandt.» Brandt señala la pantalla gigante con el esquema de la compuerta
shot(183.22, 'F', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('g0', (c, w, h) => gateDraw(c, w, h)); airPanels(78); put(brandt, CRX - 4, 0, -16, PI - .5); actuar(brandt, 0, [[0, { ...GEST.point, aRx: 2.1 }]], { T: L.T }); say(brandt, L, 183.22, 183.9, 'determined');
  cm([CRX + 4, 8, 4, CRX - 2, 10, -22, 50], [CRX + 3.6, 8, 2, CRX - 2, 10, -22, 48], L.k); }, [[.05, 'click_set', .6]]);
// 140 «„Der Tormotor sitzt komplett fest.“» el motor del tejado: el engranaje oxidado no se mueve aunque el robot empuja
shot(184.73, 'S', null, L => { cyn({ c: cyp(109, 30, -290), fog: .004 }); robo(L, CYX + 109 + Math.sin(L.T * 10) * .2, 36, -276, PI, { light: 5000 }); CY.gear.rotation.z = Math.sin(L.T * 20) * .01; feed('ROBOTER · KAMERA 1', { noise: .02 }); cm([CYX + 116, 40, -266, CYX + 109, 37, -285, 42], [CYX + 115, 39.6, -268, CYX + 109, 37, -285, 40], L.k); badge('red', 'FEST', W / 2, H * .14, clamp((L.lt - .6) / .3)); }, [[.1, 'metal_strain', .9], [.6, 'error_beep', .7]]);
// 141 «Der Roboter testete das Wasser, das vorbeiströmte.» el robot saca la sonda y mide; burbujitas
shot(186.33, 'W', null, L => { cyn({ clear: 1, c: cyp(130, 0, -290) }); robo(L, CYX + 128, 14, -276, PI, { light: 3000 }); bubbles(cyp(128, 12, -280), L.T, 20, { r: 2, h: 6 }); fishBy(L, cyp(132, 16, -290), 60, { r: 8, speed: 1 }); cm([CYX + 136, 16, -268, CYX + 128, 14, -278, 40], [CYX + 135, 16, -270, CYX + 128, 14, -278, 38], L.k); }, [[.1, 'probe_beep', .8]]);
// 142 «Es war eiskalt und viel sauberer als unseres.» pantalla: valores del agua; Jonas y Mira lo leen
shot(188.43, 'Z', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('v1', (c, w, h) => valDraw(c, w, h, [['TEMPERATUR', '2,1 °C', '#9ae8ff'], ['SAUBER', '98 %', '#3aff8a'], ['UNSERES', '31 %', '#ff3a2a']], 'WASSER · STATION KALTSTROM'));
  put(jonas, CRX - 1.6, 0, -15, PI - .1); actuar(jonas, 0, [[0, { headX: -.2 }]], { T: L.T }); cara(jonas, L.T, { expr: 'gasp' }); put(mira, CRX + 1.6, 0, -15.4, PI + .1); actuar(mira, 0, [[0, GEST.point_l]], { T: L.T }); cara(mira, L.T, { expr: 'happy' });
  cm([CRX, 9, 2, CRX, 11, -24, 50], [CRX, 9.4, -2, CRX, 11.4, -24, 48], L.k); }, [[.1, 'confirm_beep', .8]]);
// 143 «„Dann machen wir es einfach auf“, sagte ich.» Jonas, entusiasmado, se gira hacia Brandt
shot(190.66, 'C', null, L => { ctrl({ T: L.T, alarm: 1 }); put(jonas, CRX, 0, -12, 0); actuar(jonas, L.lt, [[0, { aLx: .8, aRx: .8, aLe: 1.2, aRe: 1.2, aLz: .3, aRz: .3 }], [.4, { aRx: 2.0, aRz: .2, aRe: .3 }]], { T: L.T }); say(jonas, L, 190.66, 192.0, 'happy'); onFace(jonas, 5.6, 0, .6, 40, L.k, 5); }, [[.1, 'whoosh_soft', .3]]);
// 144 «„Der Roboter soll es aufdrücken.“» el robot diminuto empuja con el morro la compuerta gigante; no se mueve
shot(192.35, 'S', null, L => { cyn({ c: cyp(65, 0, -290), fog: .004 }); const p = Math.max(0, Math.sin(L.T * 6)) * .6; robo(L, CYX + 67 + p, 12, -290, PI / 2, { light: 3000 }); feed('ROBOTER · KAMERA 2', { noise: .02 }); cm([CYX + 50, 16, -278, CYX + 68, 12, -290, 44], [CYX + 51, 16, -280, CYX + 68, 12, -290, 42], L.k); }, [[.1, 'bonk', .8], [.5, 'bonk', .7]]);
// 145 «„Jonas, der Roboter ist so stark wie ein Staubsauger.» Brandt, seca, con una ceja levantada
shot(193.55, 'Z', null, L => { ctrl({ T: L.T, alarm: 1 }); put(brandt, CRX + 2, 0, -14, -.3); actuar(brandt, 0, [[0, GEST.cross]], { T: L.T }); say(brandt, L, 193.55, 195.4, 'smug'); onFace(brandt, 5.4, 0, -.5, 40, L.k, 4.8); badge('tag', 'STAUBSAUGER 🤏', W / 2, H * .14, clamp((L.lt - .8) / .3)); }, [[.1, 'vacuum', .6]]);
// 146 «Dafür brauchen wir ein Reparatur-U-Boot,» el Reparatur-U-Boot naranja en el hangar
shot(195.63, 'F', null, L => { hang(); show(REP, HGX, 2, -4, -.4 + L.lt * .1); REP.arm(.2, 0, 0); cm([HGX + 16, 10, 22, HGX, 3, -4, 46], [HGX + 14, 9, 20, HGX, 3, -4, 44], L.k); }, [[.1, 'sub_hum', .8]]);
// 147 «eine Crew» la tripulación de Hollmann se pone los cascos
shot(197.35, 'S', null, L => { hang(); for (let i = 0; i < 3; i++) { const c = put(CREW[i], HGX + 18 + i * 3, 0, 10, -.4 + i * .1); actuar(c, 0, [[0, i === 1 ? { aRx: 2.8, aRz: .3, aLx: 2.8, aLz: .3, aLe: .6, aRe: .6 } : { aRx: .5, headY: .3 }]], { T: L.T }); cara(c, L.T + i, { expr: 'determined' }); }
  put(hollmann, HGX + 15, 0, 12, .3); actuar(hollmann, 0, [[0, { aRx: 2.6, aRz: .5, aRe: .4 }]], { T: L.T }); cara(hollmann, L.T, { expr: 'smile' }); cm([HGX + 18, 6.6, 26, HGX + 19, 5, 10, 46], [HGX + 18, 6.4, 24, HGX + 19, 5, 10, 44], L.k); }, [[.1, 'helmet_click', .8]]);
// 148 «und den schweren Greifarm.“» el brazo de acero se despliega y abre los dedos
shot(197.81, 'C', null, L => { hang(); show(REP, HGX, 2, -4, -.4); REP.arm(clamp(L.k * 1.4), .2, Math.sin(L.T * 4) * .5 + .5); cm([HGX + 10, 4, 12, HGX + 4, 0, 6, 42], [HGX + 9, 3.6, 11, HGX + 4, 0, 6, 40], L.k); }, [[.1, 'hydraulic', .9]]);
// 149 «Die Lösung war direkt da, und wir konnten sie nicht anfassen.» Jonas apoya la mano en la pantalla gigante, sobre la compuerta
shot(199.03, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('g0', (c, w, h) => gateDraw(c, w, h)); put(jonas, CRX - 1, 0, -23, PI + .3); actuar(jonas, 0, [[0, { aRx: 1.9, aRz: -.3, aRe: .2, headX: .1 }]], { T: L.T }); cara(jonas, L.T, { expr: 'sad' });
  cm([CRX + 6, 6, -16, CRX - 2, 7, -24, 44], [CRX + 5.4, 6, -17, CRX - 2, 7, -24, 42], L.k); }, [[.1, 'glass_tap', .6], [.4, 'sad_pad', .6]]);
// 150 «Der Luftzähler fiel auf zweiundsiebzig Minuten.» el contador baja: 73… 72
shot(201.57, 'Z', 'punch', L => { ctrl({ T: L.T, alarm: 1 }); const n = L.lt < .7 ? 73 : 72; airPanels(n); CR.BIG.draw('n' + n, (c, w, h) => bigNum(c, w, h, n, 'MINUTEN NOTLUFT', '#ff3a2a')); cm([CRX, 12, 4, CRX, 13, -25, 46], [CRX, 12.6, -2, CRX, 13, -25, 44], L.k); }, [[.65, 'counter_tick', 1], [.7, 'impact_soft', .6]]);
// ---- la pista de Lotte ----
// 151 «Im Hangar belud die Crew schon das Reparatur-U-Boot.» la grúa sube una caja; la tripulación carga
shot(203.63, 'W', null, L => { hang(); show(REP, HGX, 2, -4, -.4); const k = L.k; const cr = show(RUCK[0], HGX - 6, lerp(3, 9, k), 6); cr.scale.setScalar(2); for (let i = 0; i < 3; i++) { const c = put(CREW[i], HGX - 12 + i * 4 + L.lt * 2, 0, 10 - i, PI / 2); actuar(c, 0, [[0, { ...walkP(L.T, i), aLx: 1.2, aRx: 1.2, aLe: .5, aRe: .5 }]], { T: L.T }); cara(c, L.T + i, { expr: 'determined' }); }
  cm([HGX - 20, 12, 30, HGX - 4, 4, 2, 50], [HGX - 18, 12, 28, HGX - 4, 4, 2, 48], L.k); }, [[.1, 'forklift', .7], [.5, 'crate_drop', .7]]);
// 152 «Lotte schaute mir über die Schulter auf die Roboterbilder.» Jonas en una consola; Lotte se asoma por encima de su hombro
shot(205.97, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); sit(jonas, CRX + 9, 2.95, 13.6, PI, L, typing(jonas, L)); cara(jonas, L.T, { expr: 'determined' }); put(lotte, CRX + 10.6, 0, 15.6, PI - .3); actuar(lotte, 0, [[0, { lean: .2, headX: .1, aLx: .6, aLe: .9 }]], { T: L.T }); cara(lotte, L.T, { expr: 'happy' });
  cm([CRX + 16, 6.6, 8.6, CRX + 9.8, 4.4, 14.6, 42], [CRX + 15.4, 6.4, 9, CRX + 9.8, 4.4, 14.6, 40], L.k); }, [[.1, 'keyboard', .7]]);
// 153 «„Jonas!» Lotte da un salto y señala el monitor
shot(208.15, 'C', 'punch', L => { ctrl({ T: L.T, alarm: 1 }); sit(jonas, CRX + 9, 2.95, 13.6, PI, L, typing(jonas, L)); cara(jonas, L.T, { expr: 'bored' }); const j = Math.sin(clamp(L.lt / .3) * PI) * .5; put(lotte, CRX + 10.6, j, 15.6, PI - .3); actuar(lotte, 0, [[0, { ...GEST.point, aRx: 1.8 }]], { T: L.T }); say(lotte, L, 208.15, 208.7, 'joy');
  onFace(lotte, 4.4, 0, -1.2, 40, L.k, 4); }, [[.05, 'gasp_kid', .8]]);
// 154 «Leuchtquallen, da beim Walfelsen!“» imagen del robot: a lo lejos, medusas brillan junto al Walfelsen
shot(208.72, 'Z', null, L => { cyn({ clear: 1, c: cyp(210, 0, -290) }); feed('ROBOTER · KAMERA 2', { noise: .03 }); for (let i = 0; i < 8; i++) { const q = show(QUAL[i], CYX + 196 + (i % 3) * 4, 12 + (i * 5) % 12, -290 + Math.floor(i / 3) * 4 - 4); q.pulse(L.T, i); }
  cm([CYX + 160, 20, -250, CYX + 200, 15, -290, 44], [CYX + 166, 19, -256, CYX + 200, 15, -290, 36], L.k); }, [[.1, 'magic_chime', .7]]);
// 155 «„Lotte, nicht jetzt.» Jonas la aparta con la mano sin mirarla
shot(211.05, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); sit(jonas, CRX + 9, 2.95, 13.6, PI - .4, L, { aRx: 1.1, aRe: 1.2, aLx: 1.4, aLz: .9, aLe: .4 + Math.sin(L.T * 8) * .3 }); say(jonas, L, 211.05, 212.0, 'bored'); put(lotte, CRX + 10.6, 0, 15.6, PI - .3); actuar(lotte, 0, [[0, { headX: .2 }]], { T: L.T }); cara(lotte, L.T, { expr: 'sad' });
  cm([CRX + 14, 6, 8, CRX + 9.6, 4.2, 14.4, 42], [CRX + 13.4, 5.8, 8.6, CRX + 9.6, 4.2, 14.4, 40], L.k); }, [[.1, 'sigh', .7]]);
// 156 «Wir retten gerade die Stadt.“» Jonas vuelve a teclear, con prisa
shot(212.09, 'C', null, L => { ctrl({ T: L.T, alarm: 1 }); sit(jonas, CRX + 9, 2.95, 13.6, PI, L, typing(jonas, L)); say(jonas, L, 212.09, 213.2, 'determined'); onFace(jonas, 4.6, 0, 1.8, 40, L.k, 4.2); }, [[.1, 'keyboard', .9]]);
// 157 «„Nein, hör doch zu!» Lotte da un pisotón, enfadada
shot(213.35, 'F', 'punch', L => { ctrl({ T: L.T, alarm: 1 }); const st = Math.max(0, Math.sin(L.lt * 10)) * .3; put(lotte, CRX + 4, 0, 14, PI / 2 + .4); actuar(lotte, 0, [[0, { ...GEST.fists, lLx: -st, lLk: st * 2 }]], { T: L.T }); say(lotte, L, 213.35, 214.1, 'angry'); onBody(lotte, 8, 0, .1, 42, L.k, 7, null, 2.4); }, [[.1, 'stomp', 1]]);
// 158 «Die Quallen sind nur da, wo kaltes, klares Wasser aus Spalten kommt.» inserto: el cuaderno de Lotte con las medusas sobre la grieta
shot(214.28, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); put(lotte, CRX + 4, 0, 14, PI / 2 + .4); actuar(lotte, 0, [[0, { aLx: 1.5, aRx: 1.5, aLe: .6, aRe: .6 }]], { T: L.T }); say(lotte, L, 214.28, 216.6, 'determined'); onBody(lotte, 8, 0, .1, 42, L.k, 7, null, 2.4); bookUI(L); }, [[.1, 'paper', .8]]);
// 159 «Immer!“» Lotte, puños apretados, muy seria
shot(216.94, 'Z', null, L => { ctrl({ T: L.T, alarm: 1 }); put(lotte, CRX + 4, 0, 14, PI / 2 + .4); actuar(lotte, 0, [[0, GEST.fists]], { T: L.T }); say(lotte, L, 216.94, 217.3, 'shout'); onFace(lotte, 3.4, 0, 0, 40, L.k, 3); }, [[.05, 'impact_soft', .6]]);
// 160 «Mira lachte nicht.» Mira, seria, mira a Lotte y asiente
shot(217.28, 'C', null, L => { ctrl({ T: L.T, alarm: 1 }); put(mira, CRX + 6, 0, 10.4, -.5); actuar(mira, 0, [[0, { headY: .4, headX: Math.max(0, Math.sin(L.lt * 6)) * .2 }]], { T: L.T }); cara(mira, L.T, { expr: 'determined' }); onFace(mira, 5, 0, .5, 40, L.k, 4.4); }, [[.1, 'hmm', .5]]);
// 161 «Sie zoomte heran und öffnete eine alte Karte von vor dem Felssturz.» la pantalla grande: zoom y el mapa viejo de 1986
shot(218.20, 'Z', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('k0', (c, w, h) => karte(c, w, h, { screen: 1, title: 'ARCHIV · VERMESSUNG 1986' })); put(mira, CRX + 1, 0, -12, PI); actuar(mira, 0, [[0, { aRx: 2.0, aRe: .2, aRz: Math.sin(L.T * 3) * .2 }]], { T: L.T }); cm([CRX + 2, 10, 4, CRX, 12, -25, 50], [CRX + 1, 11, -4, CRX, 12.4, -25, 46], L.k); }, [[.1, 'zoom_in', .8], [.5, 'paper', .5]]);
// 162 «„Der Walfelsen ist auf dieser Karte.» el Walfelsen dibujado se ilumina en la pantalla
shot(220.87, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('k1', (c, w, h) => { karte(c, w, h, { screen: 1, title: 'ARCHIV · VERMESSUNG 1986' }); c.strokeStyle = '#ffd23f'; c.lineWidth = 10; c.beginPath(); c.ellipse(w * .83, h * .33 * w / h * .62, w * .12, w * .06, 0, 0, 7); c.stroke(); });
  cm([CRX + 10, 13, -14, CRX + 10, 14, -25, 40], [CRX + 10, 13, -16, CRX + 10, 14, -25, 38], L.k); }, [[.1, 'highlight', .8]]);
// 163 «Da läuft eine Spalte quer durch den Felsenkamm.“» la grieta se dibuja en rojo, del Walfelsen a la estación
shot(222.35, 'Z', null, L => { ctrl({ T: L.T, alarm: 1 }); const k = clamp(L.k * 1.3); CR.BIG.draw('c' + Math.round(k * 10), (c, w, h) => karte(c, w, h, { screen: 1, crack: k, title: 'ARCHIV · VERMESSUNG 1986' })); cm([CRX + 7, 14, -16, CRX + 6, 14, -25, 42], [CRX + 6.6, 14, -18, CRX + 6, 14, -25, 40], L.k); }, [[.05, 'draw_line', .9]]);
// 164 «Doktor Brandt glaubte Lotte nicht einfach so.» Brandt, brazos cruzados, mira a Lotte desde arriba; Lotte le sostiene la mirada
shot(224.44, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); put(brandt, CRX - 2, 0, 6, .9); actuar(brandt, 0, [[0, { ...GEST.cross, headX: .3 }]], { T: L.T }); cara(brandt, L.T, { expr: 'sus' }); put(lotte, CRX + 2, 0, 7, -1.3); actuar(lotte, 0, [[0, { headX: -.4, aLx: .3, aRx: .3 }]], { T: L.T }); cara(lotte, L.T, { expr: 'determined' });
  cm([CRX, 6, 16, CRX, 4.4, 6.4, 46], [CRX, 5.8, 14.6, CRX, 4.4, 6.4, 44], L.k); }, [[.1, 'hmm', .6]]);
// 165 «Sie schickte eine Wassersonde zum Walfelsen.» la sonda amarilla sale disparada hacia el Walfelsen
shot(226.38, 'W', null, L => { cyn({ clear: 1, c: cyp(200, 0, -280) }); show(SONDE, CYX + lerp(240, 205, L.k), 14, lerp(-240, -282, L.k), PI + .7); bubbles(cyp(lerp(244, 209, L.k), 13, lerp(-236, -278, L.k)), L.T, 30, { r: 1.5, h: 4, v: 1.4 });
  cm([CYX + 252, 18, -226, CYX + 215, 13, -285, 44], [CYX + 248, 17, -234, CYX + 210, 13, -287, 42], L.k); }, [[.05, 'torpedo', .9]]);
// 166 «Die Werte kamen zurück:» la sonda brilla junto a la grieta; las medusas alrededor
shot(228.12, 'S', null, L => { cyn({ clear: 1, c: cyp(196, 0, -290) }); show(SONDE, CYX + 202, 13, -288, -PI / 2); for (let i = 0; i < 6; i++) { const q = show(QUAL[i], CYX + 198 + (i % 3) * 4, 16 + (i * 5) % 9, -292 + Math.floor(i / 3) * 6); q.pulse(L.T, i); }
  cm([CYX + 214, 18, -270, CYX + 202, 14, -289, 42], [CYX + 213, 17.6, -272, CYX + 202, 14, -289, 40], L.k); }, [[.1, 'probe_beep', .9]]);
// 167 «kälter, sauberer, und es strömte von hinter dem Kamm.» pantalla: tres valores en verde
shot(229.31, 'Z', null, L => { ctrl({ T: L.T, alarm: 1 }); const n = Math.min(3, 1 + Math.floor(L.k * 3)); CR.BIG.draw('vv' + n, (c, w, h) => valDraw(c, w, h, [['KÄLTER', '1,8 °C', '#9ae8ff'], ['SAUBERER', '99 %', '#3aff8a'], ['STRÖMUNG', 'HINTER DEM KAMM'.slice(0, 99), '#ffd23f']].slice(0, n), 'WASSERSONDE · WALFELSEN'));
  cm([CRX, 11, -6, CRX, 12.6, -25, 46], [CRX, 11.6, -10, CRX, 12.8, -25, 44], L.k); }, [[.1, 'confirm_beep', .8], [.45, 'confirm_beep', .8], [.8, 'confirm_beep', .8]]);
// 168 «Lotte hatte recht.» Lotte sonríe orgullosa, manos en la cintura
shot(231.63, 'C', null, L => { ctrl({ T: L.T, alarm: 1 }); put(lotte, CRX, 0, 8, 0); actuar(lotte, 0, [[0, { aLx: .3, aRx: .3, aLz: .9, aRz: .9, aLe: 1.6, aRe: 1.6, headX: -.15 }]], { T: L.T }); cara(lotte, L.T, { expr: 'grin' }); onFace(lotte, 3.8, 0, 0, 40, L.k, 3.4); }, [[.1, 'ding', .8]]);
// 169 «Und ich hatte sie jahrelang ignoriert.» Jonas, avergonzado, baja la mirada (recuerdos de Lotte señalando)
shot(232.19, 'B', null, L => { ctrl({ T: L.T, alarm: 1 }); put(jonas, CRX + 1, 0, 9, -.2); actuar(jonas, 0, [[0, { headX: .45, aLx: .2, aRx: .2, lean: .08 }]], { T: L.T }); cara(jonas, L.T, { expr: 'sad' }); onFace(jonas, 5, .3, -.4, 40, L.k, 4.4); }, [[.1, 'sad_pad', .7]]);
// 170 «„Tut mir leid, Lotte“, sagte ich.» Jonas se agacha a la altura de Lotte
shot(233.90, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); put(jonas, CRX + 1.6, 0, 9, -PI / 2 + .3); actuar(jonas, 0, [[0, { crouch: .6, lLx: .9, lRx: .2, lLk: 1.4, lRk: .9, lean: .2, aRx: 1, aRe: .4 }]], { T: L.T }); say(jonas, L, 233.9, 235.0, 'sad'); put(lotte, CRX - 1.6, 0, 9, PI / 2 - .3); actuar(lotte, 0, [[0, {}]], { T: L.T }); cara(lotte, L.T, { expr: 'smile' });
  cm([CRX, 4.4, 18, CRX, 3.6, 9, 42], [CRX, 4.3, 16.6, CRX, 3.6, 9, 40], L.k); }, [[.1, 'cloth', .5]]);
// 171 «„Du hast es zuerst gesehen.“» chocan los cinco; Lotte sonríe de oreja a oreja
shot(235.18, 'C', null, L => { ctrl({ T: L.T, alarm: 1 }); const k = clamp((L.lt - .3) / .3); put(jonas, CRX + 1.6, 0, 9, -PI / 2 + .3); actuar(jonas, 0, [[0, { crouch: .6, lLx: .9, lRx: .2, lLk: 1.4, lRk: .9, aRx: 2.4, aRe: .2 }]], { T: L.T }); say(jonas, L, 235.18, 236.1, 'happy');
  put(lotte, CRX - 1.6, 0, 9, PI / 2 - .3); actuar(lotte, 0, [[0, { aRx: 2.6 + k * .2, aRe: .2 }]], { T: L.T }); cara(lotte, L.T, { expr: 'joy' }); cm([CRX, 4.6, 16, CRX, 4, 9, 42], [CRX, 4.5, 15, CRX, 4, 9, 40], L.k); }, [[.4, 'high_five', 1]]);
