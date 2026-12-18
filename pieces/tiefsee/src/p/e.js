// ===== E: primer intento, el parque infantil y la escotilla (236.3 – 308.8 s) =====
// Hollmann dentro de la cabina de cristal del Reparatur-U-Boot
function pilot(L, expr = 'determined', pose = {}) { REP.add(hollmann.root); hollmann.root.visible = true; hollmann.root.position.set(0, -3.4, 5.4); hollmann.root.rotation.set(0, 0, 0); hollmann.root.scale.setScalar(.8); actuar(hollmann, 0, [[0, { aLx: 1.1, aRx: 1.1, aLe: .8, aRe: .8, ...pose }]], { T: L.T }); cara(hollmann, L.T, { expr }); hollmann.blob.visible = false; }
function rep(L, x, y, z, ry, o = {}) { show(REP, x, y, z, ry); REP.arm(o.reach ?? 0, o.lift ?? 0, o.grip ?? 0); if (o.pilot !== false) pilot(L, o.expr); const fx = Math.sin(ry), fz = Math.cos(ry); SPOT.intensity = o.light ?? 3500; SPOT.angle = .45; SPOT.position.set(x + fx * 9, y + 2, z + fz * 9); SPOT.target.position.set(x + fx * 50, y - 6, z + fz * 50); }
// plano (Bauplan) azul de la estación: cuadradito casi tapado por una mancha de cacao
const bauplan = (c, w, h, o = {}) => { c.fillStyle = '#1a4a8a'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 1; for (let x = 0; x < w; x += 20) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } for (let y = 0; y < h; y += 20) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  const z = o.zoom ?? 1; c.save(); c.translate(w / 2, h / 2); c.scale(z, z); c.translate(-w * (o.cx ?? .5), -h * (o.cy ?? .5)); c.strokeStyle = '#e8f4ff'; c.lineWidth = 4; c.strokeRect(w * .2, h * .25, w * .5, h * .5); c.beginPath(); c.arc(w * .2, h * .5, h * .14, 0, 7); c.stroke();
  c.strokeRect(w * .55, h * .12, w * .12, h * .13); c.font = `700 ${h * .05}px ${FONT}`; c.fillStyle = '#e8f4ff'; c.textAlign = 'center'; c.fillText('STATION KALTSTROM · BAUPLAN', w * .45, h * .9); c.fillText('TOR', w * .2, h * .5); c.fillText('MOTOR', w * .61, h * .2);
  c.fillStyle = 'rgba(120,70,30,.85)'; c.beginPath(); c.ellipse(w * .72, h * .6, w * .07, h * .09, .4, 0, 7); c.fill(); c.strokeStyle = 'rgba(120,70,30,.9)'; c.lineWidth = 3; c.beginPath(); c.ellipse(w * .725, h * .595, w * .078, h * .1, .4, 0, 7); c.stroke();
  c.strokeStyle = '#e8f4ff'; c.lineWidth = 2; c.strokeRect(w * .7 - 5, h * .58 - 5, 10, 10); if (o.hatch) { c.strokeStyle = '#ffd23f'; c.lineWidth = 4 / z; c.beginPath(); c.arc(w * .7, h * .58, 26 / z, 0, 7); c.stroke(); c.font = `700 ${h * .05 / z}px ${FONT}`; c.fillStyle = '#ffd23f'; c.fillText('WARTUNGSLUKE', w * .7, h * .58 + 50 / z); } c.restore(); };
// 172 «Doktor Brandt griff zum Funkgerät.» Brandt coge la radio de la mesa
shot(236.28, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); put(brandt, CRX, 0, -12, 0); const k = clamp(L.lt / .5); actuar(brandt, 0, [[0, { aRx: lerp(.6, 2.3, k), aRz: lerp(0, -.5, k), aRe: lerp(.5, 2.4, k), headY: .2 }]], { T: L.T }); attach(FUNK, brandt.aR.hand, [0, -.5, .3], [0, 0, 0], 1); cara(brandt, L.T, { expr: 'determined' });
  onBody(brandt, 10, .2, .1, 42, L.k, 8.6, null, 3.8); }, [[.2, 'radio_grab', .8]]);
// 173 «„Kapitän Hollmann, Sie haben Starterlaubnis.“» en la cabina, Hollmann levanta el pulgar
shot(238.05, 'C', null, L => { hang(); rep(L, HGX, 2, -4, PI / 2, { light: 0 }); pilot(L, 'smile', { aRx: 2.2, aRz: .4, aRe: 1.6 }); cm([HGX + 16, 4, -2, HGX + 5.4, .6, -4, 34], [HGX + 14.6, 3.8, -2.4, HGX + 5.4, .6, -4, 32], L.k); }, [[.1, 'radio_click', .8], [.5, 'engine_start', .8]]);
// 174 «Das U-Boot nahm den kürzesten Weg, direkt den Canyon hinunter.» el submarino baja por el cañón con los focos
shot(239.97, 'W', null, L => { cyn({ c: cyp(20, 0, -150) }); const z = lerp(-80, -170, L.k); rep(L, CYX + 18, lerp(40, 24, L.k), z, PI - .25, { pilot: false }); bubbles(cyp(20, 24, z + 14), L.T, 40, { r: 3, h: 10, v: 1 }); cm([CYX + 30, 42, z + 30, CYX + 18, 26, z - 10, 50], [CYX + 30, 40, z + 26, CYX + 18, 24, z - 10, 48], L.k); }, [[.05, 'sub_engine', .9]]);
// 175 «Sein Greifarm klappte aus» el brazo se despliega delante de la compuerta tapada
shot(242.89, 'S', null, L => { cyn({ c: cyp(45, 0, -290) }); rep(L, CYX + 36, 12, -290, PI / 2, { reach: clamp(L.k * 1.4), grip: .2, pilot: false }); cm([CYX + 30, 18, -270, CYX + 46, 9, -290, 46], [CYX + 31, 18, -272, CYX + 46, 9, -290, 44], L.k); }, [[.1, 'hydraulic', 1]]);
// 176 «und hob die Felsen vom Tor, einen nach dem anderen.» la pinza levanta rocas y las aparta
shot(243.97, 'C', null, L => { cyn({ c: cyp(50, 0, -290) }); const ph = (L.lt * 1.4) % 1; rep(L, CYX + 36, 12, -290, PI / 2, { reach: 1, lift: Math.sin(ph * PI), grip: ph > .1 ? 1 : 0, pilot: false });
  POST.push(() => { REP.wr.updateMatrixWorld(true); const p = REP.wr.getWorldPosition(V(0, 0, 0)); show(FROCKS[0], p.x + 1.2, p.y, p.z, 0, 2.2); FROCKS[0].rotation.set(L.T, 0, 0); }); dust(cyp(55, 4, -290), L.t0, L.T, 10, 1);
  cm([CYX + 26, 20, -264, CYX + 50, 10, -290, 46], [CYX + 27, 19, -266, CYX + 50, 10, -290, 44], L.k); }, [[.1, 'rock_grind', .9], [.6, 'rock_drop', .8]]);
// 177 «„Tor zur Hälfte frei“, funkte Kapitän Hollmann.» la compuerta asoma a medias entre las rocas; Hollmann sonríe
shot(246.30, 'F', null, L => { cyn({ c: cyp(40, 0, -290) }); rep(L, CYX + 36, 12, -290, PI / 2, { reach: .6, pilot: true, expr: 'happy' }); say(hollmann, L, 246.3, 247.9, 'happy'); cm([CYX + 46, 13, -286, CYX + 41.4, 10.6, -290, 34], [CYX + 45, 12.8, -286.6, CYX + 41.4, 10.6, -290, 32], L.k); }, [[.1, 'radio_click', .7]]);
// 178 «Für einen Moment klappte es wirklich.» en la sala de control: sonrisas, Mira aprieta el puño
shot(248.30, 'S', null, L => { ctrl({ T: L.T, mood: 'happy' }); CR.BIG.draw('g1', (c, w, h) => gateDraw(c, w, h, { title: 'TOR · 50 % FREI' })); put(mira, CRX - 1.6, 0, 6, .3); actuar(mira, 0, [[0, GEST.fists]], { T: L.T }); cara(mira, L.T, { expr: 'joy' }); put(jonas, CRX + 1.6, 0, 6.6, -.3); actuar(jonas, 0, [[0, { aRx: 1.4, aRe: 1.5 }]], { T: L.T }); cara(jonas, L.T, { expr: 'happy' });
  cm([CRX, 5.8, 16, CRX, 4.6, 6, 42], [CRX, 5.6, 14.6, CRX, 4.6, 6, 40], L.k); }, [[.1, 'hope_chime', .7]]);
// 179 «Dann wurden die Bildschirme grau.» las pantallas se llenan de ruido gris
shot(249.92, 'Z', 'punch', L => { ctrl({ T: L.T, alarm: 1, mood: 'shock' }); CR.BIG.draw('nz' + Math.floor(L.T * 15), (c, w, h) => { const r = RNG(Math.floor(L.T * 15)); c.fillStyle = '#7a7a7a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 3000; i++) { const v = r() * 255; c.fillStyle = `rgb(${v},${v},${v})`; c.fillRect(r() * w, r() * h, 6, 3); } });
  cm([CRX, 10, 20, CRX, 12, -25, 52], [CRX, 10.4, 14, CRX, 12.4, -25, 50], L.k); }, [[.05, 'static', 1]]);
// 180 «Die schwarze Flut hatte sich durch eine enge Stelle im Canyon gequetscht» la marea negra se cuela, rápida, entre dos rocas
shot(251.17, 'W', null, L => { cyn({ c: cyp(0, 0, -240) }); MUD.set(cyp(lerp(-10, 30, L.k), 12, lerp(-320, -270, L.k)), 18, 1, L.T * 3, { sx: .5, sy: 1, roll: 2 }); cm([CYX + 10, 20, -200, CYX + 10, 12, -290, 50], [CYX + 12, 20, -206, CYX + 20, 12, -280, 48], L.k); badge('red', 'SCHNELLER!', W / 2, H * .14, clamp((L.lt - 2) / .3)); }, [[.05, 'rush_dark', 1]]);
// 181 «und war schneller geworden.» la nube negra corre hacia el submarino
shot(253.93, 'S', null, L => { cyn({ c: cyp(40, 0, -290) }); rep(L, CYX + 36, 12, -290, PI / 2, { reach: .6, pilot: false }); MUD.set(cyp(lerp(-10, 26, L.k), 12, -290), 22, 1, L.T * 3, { roll: 2 }); cm([CYX + 50, 22, -252, CYX + 26, 12, -290, 50], [CYX + 48, 22, -256, CYX + 30, 12, -290, 48], L.k); }, [[.05, 'rush_dark', .9]]);
// 182 «In Sekunden steckte das U-Boot mitten in einer Wolke aus schwarzem Schlamm.» la nube envuelve el submarino; los focos parpadean
shot(255.05, 'C', 'punch', L => { cyn({ c: cyp(36, 0, -290) }); rep(L, CYX + 36, 12, -290, PI / 2, { reach: .6, pilot: false, light: Math.sin(L.T * 30) > 0 ? 3000 : 400 }); MUD.set(cyp(36, 12, -290), 22, 1, L.T * 2, { roll: 2 }); SHAKE = .5; cm([CYX + 50, 18, -270, CYX + 36, 12, -290, 50], [CYX + 48, 18, -272, CYX + 36, 12, -290, 48], L.k); }, [[.05, 'impact_big', .9], [.3, 'metal_strain', .8]]);
// 183 «Die Kameras sahen nichts.» imagen de cámara: negro, con ruido
shot(258.20, 'F', null, L => { cyn({ c: cyp(36, 0, -290) }); feed('U-BOOT · KAMERA 1', { noise: .12 }); DARK = .92; cm([CYX + 36, 12, -280, CYX + 36, 12, -300, 50], [CYX + 36, 12, -281, CYX + 36, 12, -300, 50], L.k); }, [[.05, 'static', .9]]);
// 184 «Nur das Sonar piepte noch.» la pantalla del sonar: un punto verde que pita
shot(259.36, 'Z', null, L => { ctrl({ T: L.T, alarm: 1, mood: 'scared' }); CR.BIG.draw('s' + Math.floor(L.T * 20), (c, w, h) => sonarDraw(c, w, h, L.T, { ping: 1, txt: 'KORALLE 1' })); cm([CRX, 12, 0, CRX, 13, -25, 46], [CRX, 12.4, -6, CRX, 13, -25, 44], L.k); }, [[.1, 'sonar_ping', 1], [.55, 'sonar_ping', 1]]);
// 185 «„Abbrechen!“, rief Doktor Brandt.» Brandt grita al micro, golpe en la mesa
shot(260.70, 'C', 'punch', L => { ctrl({ T: L.T, alarm: 1 }); put(brandt, CRX, 0, -12, 0); actuar(brandt, 0, [[0, { aRx: 2.3, aRz: -.5, aRe: 2.4, lean: .15, aLx: .6, aLe: .4 }]], { T: L.T }); attach(FUNK, brandt.aR.hand, [0, -.5, .3], [0, 0, 0], 1); say(brandt, L, 260.7, 261.8, 'shout'); onFace(brandt, 4.6, 0, .4, 40, L.k, 4.2); }, [[.05, 'radio_click', .9]]);
// 186 «„Holt sie sofort zurück!“» los técnicos teclean a toda velocidad
shot(262.10, 'S', null, L => { ctrl({ T: L.T * 2, alarm: 1, mood: 'scared' }); put(brandt, CRX, 0, -12, 0); actuar(brandt, 0, [[0, GEST.point]], { T: L.T }); say(brandt, L, 262.1, 262.9, 'shout'); cm([CRX - 6, 8, 18, CRX, 5, -6, 48], [CRX - 5, 8, 16, CRX, 5, -6, 46], L.k); }, [[.05, 'keyboard_fast', 1]]);
// 187 «Das U-Boot fuhr blind rückwärts heraus.» el submarino sale marcha atrás de la nube, con los focos apagados
shot(263.27, 'W', null, L => { cyn({ c: cyp(30, 0, -270) }); rep(L, CYX + lerp(36, 20, L.k), 13, lerp(-290, -262, L.k), PI / 2 + .5, { pilot: false, light: 300 }); MUD.set(cyp(42, 12, -294), 22, 1, L.T, { roll: 1 }); bubbles(cyp(lerp(30, 14, L.k), 12, lerp(-284, -256, L.k)), L.T, 40, { r: 3, h: 8 });
  cm([CYX + 4, 22, -230, CYX + 24, 12, -270, 50], [CYX + 6, 22, -232, CYX + 22, 12, -268, 48], L.k); }, [[.05, 'reverse_beep', .9], [.3, 'sub_engine', .7]]);
// 188 «Unsere erste Rettung war gescheitert.» la sala de control en silencio; Mira se tapa la cara
shot(265.32, 'B', null, L => { ctrl({ T: 0, alarm: 1, mood: 'sad' }); put(mira, CRX - 1, 0, 6, .2); actuar(mira, 0, [[0, GEST.hands_face]], { T: L.T }); cara(mira, L.T, { expr: 'sad' }); put(jonas, CRX + 2, 0, 6.4, -.3); actuar(jonas, 0, [[0, GEST.slump]], { T: L.T }); cara(jonas, L.T, { expr: 'sad' });
  cm([CRX + .5, 5.8, 15, CRX + .5, 4.4, 6, 42], [CRX + .5, 5.6, 13.6, CRX + .5, 4.4, 6, 40], L.k); }, [[.1, 'fail_sting', .9]]);
// 189 «Und sie hatte uns zwanzig Minuten gekostet.» el contador cae de golpe: −20 MIN
shot(266.78, 'Z', 'punch', L => { ctrl({ T: L.T, alarm: 1 }); const n = Math.round(lerp(51, 31, clamp(L.lt / .8))); airPanels(n); CR.BIG.draw('n' + n, (c, w, h) => bigNum(c, w, h, n, 'MINUTEN NOTLUFT', '#ff3a2a')); badge('red', '−20 MIN', W / 2, H * .14, clamp((L.lt - .2) / .25)); cm([CRX, 12, 4, CRX, 13, -25, 46], [CRX, 12.4, -2, CRX, 13, -25, 44], L.k); }, [[.1, 'counter_fall', 1]]);
// 190 «Die Crew stellte sich neu auf,» en el hangar: Hollmann reúne a la tripulación delante de un mapa
shot(268.61, 'S', null, L => { hang(); show(REP, HGX, 2, -4, -.4); put(hollmann, HGX + 12, 0, 10, -.6); actuar(hollmann, 0, [[0, GEST.point]], { T: L.T }); say(hollmann, L, 268.6, 269.9, 'determined'); for (let i = 0; i < 4; i++) { const c = put(CREW[i], HGX + 6 + i * 2.6, 0, 16 + (i % 2), PI + .3); actuar(c, 0, [[0, { headY: .3 }]], { T: L.T }); cara(c, L.T + i, { expr: 'determined' }); }
  cm([HGX + 4, 7, 26, HGX + 10, 5, 12, 44], [HGX + 4.6, 7, 24.6, HGX + 10, 5, 12, 42], L.k); }, [[.1, 'crowd_murmur', .5]]);
// 191 «und die Stadt schaltete alles ab, was sie nicht brauchte.» las cúpulas se apagan por barrios
shot(269.95, 'W', null, L => { stadt({ c: V(0, 0, -20), s: 140 }); renderer.toneMappingExposure = lerp(1, .6, L.k); setLamps(false); cm([40, 50, 150, 0, 20, -40, 52], [36, 48, 144, 0, 20, -40, 50], L.k); }, [[.05, 'power_down', 1]]);
// 192 «Sogar die Straßenlaternen.» las farolas del túnel se apagan una tras otra
shot(272.33, 'S', null, L => { stadt({ c: V(0, 0, 56) }); const n = Math.floor(L.k * 16); LAMPS.slice(0, 14).forEach((b, i) => b.material.emissiveIntensity = i < n ? 0 : 2.4); renderer.toneMappingExposure = .8;
  cm([-130, 12, 40, 0, 9, 56, 48], [-128, 12, 42, 0, 9, 56, 46], L.k); }, [[.1, 'switch_click', .8], [.4, 'switch_click', .8], [.7, 'switch_click', .8]]);
// 193 «Noch einunddreißig Minuten Luft.» la pantalla del túnel: 31, a media luz
shot(273.79, 'Z', 'punch', L => { tun({ c: V(-40, 0, 70) }); setLamps(false); renderer.toneMappingExposure = .75; tScreen('n31', (c, w, h) => bigNum(c, w, h, 31, 'MINUTEN NOTLUFT', '#ff3a2a', { size: .5 })); cm([-40, 8.4, 76, -40, 8.4, 65, 42], [-40, 8.4, 73, -40, 8.4, 65, 38], L.k); }, [[.05, 'heartbeat', .9]]);
// ---- el parque infantil y la escotilla ----
// 194 «Dann sah ich die schwarze Wolke auf die Spielplatz-Kuppel zurollen.» la nube negra rueda hacia la cúpula del parque
shot(275.49, 'W', null, L => { stadt({ c: V(75, 0, 105), s: 80 }); MUD.set(V(lerp(150, 115, L.k), 14, 120), 26, 1, L.T, { roll: 1 }); renderer.toneMappingExposure = .85; cm([30, 18, 150, 90, 12, 108, 52], [34, 18, 148, 92, 12, 108, 50], L.k); }, [[.05, 'deep_rumble', 1]]);
// 195 «Lottes Lieblingsort.» recuerdo cálido: Lotte en el columpio, riendo
shot(278.23, 'R', null, L => { stadt({ c: V(81, 0, 101) }); const a = Math.sin(L.T * 3) * .7; sit(lotte, 77 + Math.sin(a) * 4, 4.6 - (1 - Math.cos(a)) * 4 * 0 + 0, 101 + Math.sin(a) * 3, 0, L, { aLx: 2.6, aRx: 2.6, aLe: .5, aRe: .5 }); lotte.root.position.set(83, 2.6 - 1.5 + (1 - Math.cos(a)) * 1.6, 101 + Math.sin(a) * 4); cara(lotte, L.T, { expr: 'joy' });
  grade.uniforms.sepia.value = .35; cm([83, 5, 116, 83, 4, 101, 44], [83, 5, 114, 83, 4, 101, 42], L.k); }, [[.05, 'kids_laugh', .9], [.4, 'swing_creak', .7]]);
// 196 «„Jonas, macht sie das Glas kaputt?“» Lotte, asustada, mira a Jonas desde abajo
shot(279.33, 'C', null, L => { ctrl({ T: L.T, alarm: 1 }); put(lotte, CRX, 0, 8, -.2); actuar(lotte, 0, [[0, { headX: -.35, aRx: 1.2, aRz: -.3, aRe: .3 }]], { T: L.T }); say(lotte, L, 279.33, 280.6, 'scared'); onFace(lotte, 3.8, .3, .4, 40, L.k, 3.4); }, [[.1, 'whimper', .5]]);
// 197 «Ich machte den Mund auf, und nichts kam raus.» Jonas abre la boca y no dice nada (zoom lento)
shot(280.73, 'B', 'slow', L => { ctrl({ T: L.T, alarm: 1 }); put(jonas, CRX + 1, 0, 9, -.2); actuar(jonas, 0, [[0, { headX: .2 }]], { T: L.T, breathe: false }); cara(jonas, L.T, { expr: 'sad', mouth: L.k > .3 ? 'o' : 'flat', noBlink: true }); onFace(jonas, 5, 0, 0, 40, L.k, 3.8); }, [[.1, 'silence_tone', .6]]);
// 198 «Hinter uns holte Mira die alte Karte wieder hoch.» Mira, detrás, pulsa y la pantalla gigante vuelve al mapa
shot(282.53, 'W', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('k0', (c, w, h) => karte(c, w, h, { screen: 1, title: 'ARCHIV · VERMESSUNG 1986' })); put(mira, CRX - 2, 0, -14, PI + .3); actuar(mira, 0, [[0, { aRx: 2.1, aRe: .2 }]], { T: L.T }); cara(mira, L.T, { expr: 'determined' });
  cm([CRX + 3, 9, 6, CRX - 1, 10, -24, 48], [CRX + 2.6, 9.4, 2, CRX - 1, 10.4, -24, 46], L.k); }, [[.1, 'screen_on', .8]]);
// 199 «Sie fuhr die Spalte vom Walfelsen nach.» el dedo de Mira sigue la grieta roja en la pantalla
shot(284.41, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); const k = clamp(L.k * 1.2); CR.BIG.draw('c2' + Math.round(k * 10), (c, w, h) => karte(c, w, h, { screen: 1, crack: k })); put(mira, CRX + 6, 0, -23.4, PI - .2); actuar(mira, 0, [[0, { aRx: 2.0, aRe: .1, aRz: lerp(.2, -.3, k) }]], { T: L.T }); cara(mira, L.T, { expr: 'determined' });
  cm([CRX + 11, 11, -14, CRX + 7, 12, -25, 44], [CRX + 10.6, 11.4, -16, CRX + 7, 12, -25, 42], L.k); }, [[.05, 'draw_line', .9]]);
// 200 «„Jonas, die geht durch den ganzen Kamm.» Mira se gira hacia Jonas, señalando la pantalla
shot(286.27, 'C', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('c210', (c, w, h) => karte(c, w, h, { screen: 1, crack: 1 })); put(mira, CRX + 2, 0, -20, -.4); actuar(mira, 0, [[0, GEST.point_l]], { T: L.T }); say(mira, L, 286.27, 287.6, 'happy'); onBody(mira, 9, 0, .08, 44, L.k, 8, null, 3.6); }, [[.1, 'gasp', .5]]);
// 201 «Direkt bis hinter die Station.“» en el cañón: la grieta atraviesa el Felsenkamm y sale detrás de la estación (vista aérea)
shot(287.86, 'Z', null, L => { cyn({ clear: 1, c: cyp(150, 0, -290), s: 120 }); cm([CYX + 150, 110, -200, CYX + 150, 10, -292, 50], [CYX + 150, 106, -212, CYX + 150, 10, -292, 48], L.k); badge('green', 'SPALTE → STATION', W / 2, H * .14, clamp((L.lt - .2) / .3)); }, [[.1, 'magic_hit', .7]]);
// 202 «Ich prüfte die Baupläne der Station, und da war es:» inserto: el plano azul de la estación
shot(289.12, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); sit(jonas, CRX + 9, 2.95, 13.6, PI, L, typing(jonas, L)); cara(jonas, L.T, { expr: 'determined' }); cm([CRX + 14, 6.4, 8.6, CRX + 9.6, 4.2, 14.2, 42], [CRX + 13.6, 6.2, 9, CRX + 9.6, 4.2, 14.2, 40], L.k);
  tabUI(L, 'bp1', (c, w, h) => bauplan(c, w, h, {})); }, [[.1, 'paper_unroll', .9]]);
// 203 «ein winziges Quadrat, fast versteckt unter einem Kakaofleck.» zoom al cuadradito bajo la mancha de cacao
shot(291.19, 'Z', null, L => { ctrl({ T: L.T, alarm: 1 }); sit(jonas, CRX + 9, 2.95, 13.6, PI, L, typing(jonas, L)); cm([CRX + 14, 6.4, 8.6, CRX + 9.6, 4.2, 14.2, 42], [CRX + 13.6, 6.2, 9, CRX + 9.6, 4.2, 14.2, 40], L.k); const z = lerp(1, 3.4, easeInOut(L.k));
  tabUI(L, 'bp' + z.toFixed(2), (c, w, h) => bauplan(c, w, h, { zoom: z, cx: lerp(.5, .7, L.k), cy: lerp(.5, .58, L.k) })); }, [[.1, 'zoom_in', .8]]);
// 204 «„Das ist eine Wartungsluke.» el cuadradito se marca en amarillo: WARTUNGSLUKE
shot(293.83, 'F', null, L => { ctrl({ T: L.T, alarm: 1 }); sit(jonas, CRX + 9, 2.95, 13.6, PI, L, typing(jonas, L)); cm([CRX + 14, 6.4, 8.6, CRX + 9.6, 4.2, 14.2, 42], [CRX + 13.6, 6.2, 9, CRX + 9.6, 4.2, 14.2, 40], L.k); tabUI(L, 'bph', (c, w, h) => bauplan(c, w, h, { zoom: 3.4, cx: .7, cy: .58, hatch: 1 })); }, [[.05, 'ding', 1]]);
// 205 «Die Arbeiter sind von hinten reingekommen!“» la escotilla real en la parte de atrás de la estación
shot(295.02, 'C', null, L => { cyn({ clear: 1, c: cyp(125, 0, -284) }); cm([CYX + 140, 10, -270, CYX + 120, 6, -284, 40], [CYX + 138, 9.6, -272, CYX + 120, 6, -284, 38], L.k); badge('gold', 'WARTUNG', W / 2, H * .14, clamp((L.lt - .3) / .3)); }, [[.1, 'metal_clank', .7]]);
// 206 «Vorne flutete die schwarze Flut den Canyon.» delante de la estación: todo negro, la nube cubre las rocas
shot(296.60, 'W', null, L => { cyn({ c: cyp(40, 0, -290) }); MUD.set(cyp(40, 14, -290), 30, 1, L.T, { roll: .8 }); cm([CYX + 20, 40, -220, CYX + 50, 10, -290, 52], [CYX + 22, 38, -224, CYX + 50, 10, -290, 50], L.k); }, [[.05, 'deep_rumble', 1]]);
// 207 «Aber die Rückseite war sicher, hinter dem Kamm.» detrás: agua azul y tranquila, medusas
shot(298.39, 'S', null, L => { cyn({ clear: 1, c: cyp(140, 0, -290) }); for (let i = 0; i < 5; i++) { const q = show(QUAL[i], CYX + 136 + i * 3, 14 + (i % 2) * 4, -282 - i * 2); q.pulse(L.T, i); } cm([CYX + 150, 16, -250, CYX + 130, 12, -290, 48], [CYX + 148, 16, -254, CYX + 130, 12, -290, 46], L.k); }, [[.1, 'calm_pad', .8]]);
// 208 «Doktor Brandt hetzte trotzdem nicht.» Brandt levanta la mano: calma
shot(300.29, 'C', null, L => { ctrl({ T: L.T, alarm: 1 }); put(brandt, CRX, 0, -12, 0); actuar(brandt, 0, [[0, { aRx: 1.6, aRz: .2, aRe: .2, headX: .1 }]], { T: L.T }); cara(brandt, L.T, { expr: 'determined' }); onBody(brandt, 9, 0, .1, 42, L.k, 8, null, 3.8); }, [[.1, 'breath_out', .6]]);
// 209 «Sie schickte zuerst das Sonar in die Spalte,» el sonar dibuja la grieta en la pantalla
shot(302.13, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('sp' + Math.floor(L.T * 20), (c, w, h) => sonarDraw(c, w, h, L.T, { ping: 1, title: 'SONAR · SPALTE', txt: 'BREITE: 14 M' })); cm([CRX, 11, 0, CRX, 13, -25, 46], [CRX, 11.4, -6, CRX, 13, -25, 44], L.k); }, [[.1, 'sonar_ping', 1], [.5, 'sonar_ping', .9]]);
// 210 «dann die Wassersonde.» la sonda entra en la grieta, con su luz azul
shot(303.76, 'W', null, L => { cyn({ clear: 1, c: cyp(160, 0, -290) }); show(SONDE, CYX + lerp(190, 150, L.k), 14, -290, -PI / 2); bubbles(cyp(lerp(194, 154, L.k), 13, -290), L.T, 25, { r: 1.5, h: 4, v: 1.4 }); cm([CYX + 196, 16, -276, CYX + 160, 14, -290, 44], [CYX + 190, 16, -278, CYX + 155, 14, -290, 42], L.k); }, [[.05, 'torpedo', .9]]);
// 211 «Breit genug für das U-Boot.» ✓ BREIT GENUG (la grieta, con la silueta del submarino)
shot(304.75, 'F', null, L => { cyn({ clear: 1, c: cyp(160, 0, -290) }); cm([CYX + 200, 20, -290, CYX + 158, 18, -290, 44], [CYX + 196, 20, -290, CYX + 158, 18, -290, 42], L.k); badge('green', '✓ BREIT GENUG', W / 2, H * .14, clamp(L.lt / .25)); }, [[.05, 'ding', 1]]);
// 212 «Sauberes Wasser.» ✓ SAUBER
shot(306.07, 'F', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('ok2', (c, w, h) => valDraw(c, w, h, [['SAUBER', '99 %', '#3aff8a']], 'WASSERSONDE · SPALTE')); cm([CRX, 12, -6, CRX, 13, -25, 44], [CRX, 12, -9, CRX, 13, -25, 42], L.k); badge('green', '✓ SAUBER', W / 2, H * .14, clamp(L.lt / .25)); }, [[.05, 'ding', 1]]);
// 213 «Keine Flut.» ✓ KEINE FLUT
shot(306.83, 'F', null, L => { cyn({ clear: 1, c: cyp(140, 0, -290) }); fishBy(L, cyp(140, 14, -290), 80, { r: 10 }); cm([CYX + 150, 16, -260, CYX + 136, 13, -290, 46], [CYX + 148, 16, -262, CYX + 136, 13, -290, 44], L.k); badge('green', '✓ KEINE FLUT', W / 2, H * .14, clamp(L.lt / .25)); }, [[.05, 'ding', 1]]);
// 214 «„Los“, sagte sie.» Brandt asiente; en la cabina, Hollmann empuja la palanca
shot(307.69, 'Z', 'punch', L => { ctrl({ T: L.T, alarm: 1 }); put(brandt, CRX, 0, -12, 0); actuar(brandt, 0, [[0, { aRx: 2.3, aRz: -.5, aRe: 2.4, headX: Math.max(0, Math.sin(L.lt * 8)) * .25 }]], { T: L.T }); attach(FUNK, brandt.aR.hand, [0, -.5, .3], [0, 0, 0], 1); say(brandt, L, 307.69, 308.3, 'determined'); onFace(brandt, 4.4, 0, 0, 40, L.k, 4); }, [[.05, 'radio_click', .9]]);
