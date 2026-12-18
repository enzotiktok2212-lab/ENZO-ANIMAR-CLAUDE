// ===== F: la grieta, el motor, la tubería sucia y las muestras (308.8 – 374.4 s) =====
// válvula de la ciudad (rueda roja gigante) en el Sauerstoffwerk, sobre una tubería
const VENTIL = new THREE.Group(); SA.add(VENTIL); VENTIL.position.set(24, 7, -18); { const p = cyl(1.6, 1.6, 30, mat(0xd8e0e4, { metalness: .5, roughness: .3 }), 16, VENTIL, 0, 0, -2); p.rotation.z = PI / 2; cyl(2.4, 2.4, 3, mat(0x8a9aa8, { metalness: .6 }), 16, VENTIL, 0, 0, 0).rotation.x = PI / 2;
  const wh = new THREE.Group(); wh.position.set(0, 0, 3); VENTIL.add(wh); const r = new THREE.Mesh(new THREE.TorusGeometry(3, .35, 10, 32), mat(0xd8202a, { roughness: .4 })); wh.add(r); for (let i = 0; i < 4; i++) { const s = box(.4, 6, .4, mat(0xd8202a), .1, wh, 0, 0, 0); s.rotation.z = i * PI / 4; } VENTIL.wh = wh;
  const l = label(8, 1.6, 'STADTVENTIL', { bg: '#3a0a0a', fg: '#ffffff', border: '#ff3a2a', glow: .8 }); l.position.set(0, 5, 3); VENTIL.add(l); }
const mud2 = hex => MUD2.material.color.setHex(hex);
// pantalla de proveniencia del agua: dos números (dentro limpia, fuera sucia)
const twoDraw = (c, w, h, a, b, col = '#ff3a2a') => { ui(c, w, h, 'LEITUNG · REIN / RAUS', '#2ad8ff'); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `700 ${h * .07}px ${FONT}`; c.fillStyle = '#9ae8ff'; c.fillText('REIN', w * .27, h * .26); c.fillText('RAUS', w * .73, h * .26);
  c.font = `700 ${h * .26}px ${FONT}`; c.fillStyle = '#3aff8a'; c.fillText(a, w * .27, h * .58); c.fillStyle = col; c.fillText(b, w * .73, h * .58); c.font = `700 ${h * .06}px ${FONT}`; c.fillStyle = '#ffffff'; c.fillText('SAUBER', w * .27, h * .85); c.fillText('DRECKIG', w * .73, h * .85); };
const PROBE = n => [['PROBE 1', n >= 1 ? 'DURCHGEFALLEN' : '…', '#ff3a2a'], ['PROBE 2', n >= 2 ? 'BESSER · NICHT SICHER' : '…', '#ffd23f'], ['PROBE 3', n >= 3 ? 'BESTANDEN ✓' : '…', '#3aff8a']];
// 215 «Diesmal glitt das U-Boot am Walfelsen vorbei in die Spalte,» el submarino pasa junto al Walfelsen y entra en la grieta
shot(308.76, 'W', null, L => { cyn({ clear: 1, c: cyp(190, 0, -290) }); const x = lerp(250, 168, L.k); rep(L, CYX + x, 14, lerp(-260, -290, clamp(L.k * 1.6)), -PI / 2 - lerp(.6, 0, clamp(L.k * 1.6)), { pilot: false }); for (let i = 0; i < 4; i++) { const q = show(QUAL[i], CYX + 200 + i * 4, 20 + (i % 2) * 4, -280 - i * 3); q.pulse(L.T, i); }
  cm([CYX + 260, 24, -236, CYX + x - 6, 14, -288, 50], [CYX + 250, 22, -246, CYX + x - 10, 14, -290, 48], L.k); }, [[.05, 'sub_engine', .9], [.4, 'magic_chime', .6]]);
// 216 «und das Wasser wurde wieder blau.» dentro de la grieta, el agua se aclara: azul brillante
shot(311.04, 'Z', null, L => { cyn({ clear: 1, c: cyp(150, 0, -290) }); rep(L, CYX + lerp(160, 140, L.k), 14, -290, -PI / 2, { pilot: false }); TINT = `rgba(0,0,0,${(.4 * (1 - L.k)).toFixed(2)})`; fishBy(L, cyp(150, 16, -290), 60, { r: 8 });
  cm([CYX + 175, 18, -284, CYX + 150, 14, -290, 46], [CYX + 170, 17, -286, CYX + 146, 14, -290, 44], L.k); }, [[.1, 'shimmer', .8]]);
// 217 «Die Leuchtquallen schwebten direkt daneben.» las medusas acompañan al submarino, junto a la cabina
shot(312.45, 'S', null, L => { cyn({ clear: 1, c: cyp(140, 0, -290) }); rep(L, CYX + 138 - L.lt * 2, 14, -290, -PI / 2, { pilot: true, expr: 'happy' }); for (let i = 0; i < 6; i++) { const q = show(QUAL[i], CYX + 128 - L.lt * 2 + (i % 3) * 3, 12 + (i * 5) % 10, -284 - (i % 2) * 12); q.pulse(L.T, i); }
  cm([CYX + 122, 16, -270, CYX + 130, 14, -290, 44], [CYX + 122, 16, -272, CYX + 128, 14, -290, 42], L.k); }, [[.1, 'magic_chime', .8]]);
// 218 «Noch neunzehn Minuten Luft.» el contador en el panel lateral: 19
shot(314.15, 'Z', 'punch', L => { ctrl({ T: L.T, alarm: 1 }); airPanels(19); cm([CRX - 26, 15, -6, CRX - 41, 15, -6, 40], [CRX - 30, 15, -6, CRX - 41, 15, -6, 40], L.k); }, [[.05, 'heartbeat', 1]]);
// 219 «Der Greifarm erreichte den festsitzenden Tormotor,» detrás de la estación: el brazo llega al engranaje del tejado
shot(315.39, 'S', null, L => { cyn({ clear: 1, c: cyp(112, 30, -280) }); rep(L, CYX + 109, 37, -262, PI, { reach: clamp(L.k * 1.2), grip: 0, pilot: false }); cm([CYX + 124, 44, -262, CYX + 110, 37, -280, 44], [CYX + 123, 43, -264, CYX + 110, 37, -280, 42], L.k); }, [[.1, 'hydraulic', .9]]);
// 220 «und seine Stahlfinger schlossen sich darum.» primer plano: los tres dedos de acero agarran el engranaje
shot(317.49, 'C', null, L => { cyn({ clear: 1, c: cyp(109, 36, -284) }); rep(L, CYX + 109, 37, -262, PI, { reach: 1, grip: clamp(L.k * 1.5), pilot: false }); cm([CYX + 115, 40, -274, CYX + 109, 37.4, -283, 36], [CYX + 114, 39.6, -275, CYX + 109, 37.4, -283, 34], L.k); }, [[.3, 'metal_grip', 1]]);
// 221 «Kapitän Hollmann zog.» en la cabina, Hollmann tira de la palanca con todas sus fuerzas
shot(319.16, 'Z', null, L => { cyn({ clear: 1, c: cyp(109, 36, -270) }); rep(L, CYX + 109, 37, -262, PI, { reach: 1, grip: 1, pilot: true }); pilot(L, 'angry', { aLx: .6, aRx: .6, aLe: 1.6, aRe: 1.6, lean: -.2 }); sweat(hollmann, L.T); cm([CYX + 102, 36.4, -251, CYX + 107, 33.8, -258, 34], [CYX + 102.4, 36.4, -251.6, CYX + 107, 33.8, -258, 32], L.k); }, [[.1, 'strain_grunt', .9], [.2, 'metal_strain', .8]]);
// 222 «Nichts.» el engranaje no se mueve; silencio
shot(320.44, 'S', null, L => { cyn({ clear: 1, c: cyp(109, 36, -284) }); rep(L, CYX + 109, 37, -262, PI, { reach: 1, grip: 1, pilot: false }); CY.gear.rotation.z = Math.sin(L.T * 30) * .005; cm([CYX + 115, 40, -274, CYX + 109, 37.4, -283, 36], [CYX + 115, 40, -274, CYX + 109, 37.4, -283, 35], L.k); }, [[.1, 'silence_tone', .5]]);
// 223 «Er zog noch mal.» otra vez: el submarino se inclina hacia atrás, burbujas por todas partes
shot(320.95, 'C', 'punch', L => { cyn({ clear: 1, c: cyp(109, 36, -270) }); rep(L, CYX + 109, 37, -262 + Math.sin(L.T * 20) * .3, PI, { reach: 1, grip: 1, pilot: false }); REP.rotation.x = -.12; bubbles(cyp(109, 34, -255), L.T, 70, { r: 6, h: 10, v: 1.4 }); SHAKE = .3; cm([CYX + 124, 42, -250, CYX + 109, 37, -270, 46], [CYX + 123, 42, -252, CYX + 109, 37, -270, 44], L.k); }, [[.05, 'strain_grunt', .9], [.1, 'engine_rev', 1]]);
// 224 «Der Motor ächzte, und eine Wolke aus Rost und Muscheln schoss heraus.» el engranaje cruje y escupe óxido y mejillones
shot(321.90, 'W', null, L => { cyn({ clear: 1, c: cyp(109, 36, -284) }); rep(L, CYX + 109, 37, -262, PI, { reach: 1, grip: 1, pilot: false }); CY.gear.rotation.z = -clamp(L.k) * .4; dust(cyp(109, 37, -283), L.t0 + .3, L.T, 20, 1.6); FROCKS.slice(0, 5).forEach((r, i) => { const t = clamp(L.lt - .4 - i * .05); show(r, CYX + 109 + (i - 2) * t * 6, 37 + t * 4 - t * t * 3, -282 + t * 5, 0, .5); r.rotation.set(L.T * 4, i, 0); });
  cm([CYX + 118, 42, -270, CYX + 109, 37, -283, 42], [CYX + 117, 41, -272, CYX + 109, 37, -283, 40], L.k); }, [[.1, 'metal_groan', 1], [.5, 'rust_burst', .9]]);
// 225 «Dann, mit einem Knall,» ¡BANG! destello y sacudida
shot(325.05, 'F', 'punch', L => { cyn({ clear: 1, c: cyp(70, 12, -290) }); grade.uniforms.flash.value = clamp(1 - L.lt * 3) * .8; SHAKE = clamp(1 - L.lt * 2); cm([CYX + 40, 14, -296, CYX + 70, 12, -290, 50], [CYX + 42, 14, -296, CYX + 70, 12, -290, 50], L.k); }, [[.05, 'bang_big', 1]]);
// 226 «schwang das Tor auf.» la compuerta redonda gira y se abre entre las rocas
shot(325.84, 'Z', null, L => { cyn({ clear: 1, c: cyp(70, 12, -290) }); const k = easeOut(clamp(L.k * 1.3)); CY.door.rotation.y = -k * 1.35; CY.door.position.z = k * 4; cm([CYX + 42, 14, -294, CYX + 70, 12, -290, 46], [CYX + 44, 14, -294, CYX + 70, 12, -290, 44], L.k); }, [[.05, 'gate_swing', 1]]);
// 227 «Eiskaltes, tiefes Wasser rauschte in die alte Station.» el agua azul entra a borbotones por la compuerta
shot(326.76, 'W', null, L => { cyn({ clear: 1, c: cyp(70, 12, -290) }); CY.door.rotation.y = -1.35; CY.door.position.z = 4; suck(cyp(70, 12, -290), L.T, 110, { r: 14, len: 30, v: 1.2, dir: V(0, 0, 1) }); fishBy(L, cyp(60, 14, -290), 60, { r: 10, speed: 1.4 });
  cm([CYX + 46, 16, -270, CYX + 70, 12, -290, 50], [CYX + 48, 16, -272, CYX + 70, 12, -290, 48], L.k); badge('cyan', '❄ EISKALT', W / 2, H * .14, clamp((L.lt - .3) / .3)); }, [[.05, 'water_rush', 1]]);
// 228 «Der Kontrollraum explodierte vor Jubel.» todos de pie gritando, brazos arriba, confeti de papeles
shot(329.34, 'C', null, L => { ctrl({ T: L.T, techs: false }); CR.BIG.draw('open', (c, w, h) => { ui(c, w, h, 'TOR 1', '#3aff8a', '#021208'); c.fillStyle = '#3aff8a'; c.font = `700 ${h * .24}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('OFFEN ✓', w / 2, h * .56); });
  TECH.forEach((c, i) => crowdGuy(c, CRX + [-23, -9, 9, 23][i % 4], [-4.4, 4.6][i >> 2] + 1, L, i, { mode: 'cheer', ry: PI + (i % 2 ? .3 : -.3) })); confetti(crp(0, 14, 0), L.t0, L.T, 80, 1.4); cm([CRX, 10, 22, CRX, 7, -4, 52], [CRX, 9.6, 18, CRX, 7, -4, 50], L.k); }, [[.05, 'crowd_cheer', 1], [.3, 'applause', .8]]);
// 229 «Ich packte Lotte und wirbelte sie herum.» Jonas levanta a Lotte y gira con ella
shot(331.06, 'R', null, L => { ctrl({ T: L.T, techs: false }); const a = L.lt * 6; put(jonas, CRX, 0, 8, a); actuar(jonas, 0, [[0, { aLx: 1.6, aRx: 1.6, aLe: .5, aRe: .5, lean: -.1 }]], { T: L.T }); laughF(jonas, L.T);
  put(lotte, CRX + Math.sin(a) * 1.6, 2.2, 8 + Math.cos(a) * 1.6, a + PI); actuar(lotte, 0, [[0, { aLx: 2.6, aRx: 2.6, aLz: .5, aRz: .5, lLx: -.6, lRx: -.4 }]], { T: L.T }); laughF(lotte, L.T); lotte.blob.visible = false;
  cm([CRX, 6, 17, CRX, 5, 8, 44], [CRX, 6, 16, CRX, 5, 8, 42], L.k); }, [[.05, 'whoosh_soft', .5], [.2, 'kids_laugh', .9]]);
// 230 «„Wir haben es geschafft!» Jonas grita de alegría con los puños arriba
shot(332.76, 'Z', 'punch', L => { ctrl({ T: L.T, techs: false }); put(jonas, CRX, Math.abs(Math.sin(L.T * 7)) * .4, 8, 0); actuar(jonas, 0, [[0, GEST.cheer]], { T: L.T }); say(jonas, L, 332.76, 333.7, 'joy'); confetti(crp(0, 12, 8), L.t0 - .5, L.T, 50); onFace(jonas, 5, .4, 0, 42, L.k, 4.4); }, [[.05, 'cheer', .9]]);
// 231 «Wir haben die Stadt gerettet!“» Mira, Jonas y Lotte abrazados, saltando
shot(333.76, 'S', null, L => { ctrl({ T: L.T, techs: false }); for (const [c, x, i] of [[mira, -2, 0], [jonas, 0, 1], [lotte, 2, 2]]) { const j = Math.abs(Math.sin(L.T * 7 + i)) * .5; put(c, CRX + x, j, 8, 0); actuar(c, 0, [[0, { aLx: 2.8, aRx: 2.8, aLz: .5, aRz: .5, aLe: .3, aRe: .3 }]], { T: L.T }); laughF(c, L.T + i); }
  confetti(crp(0, 12, 8), L.t0 - 1, L.T, 60); cm([CRX, 5.4, 18, CRX, 4.2, 8, 44], [CRX, 5.2, 16.6, CRX, 4.2, 8, 42], L.k); }, [[.05, 'crowd_cheer', .9]]);
// 232 «Dann ging ein Alarm los.» la alarma roja vuelve; todos se giran hacia la pantalla
shot(334.94, 'F', 'punch', L => { ctrl({ T: L.T, alarm: 1, mood: 'shock' }); const b = Math.floor(L.T * 4) % 2; CR.BIG.draw('al' + b, (c, w, h) => warnDraw(c, w, h, 'ALARM', 'LEITUNG · SENSOR 4', '#ff2a1a', b)); TINT = `rgba(255,0,0,${(.06 + b * .06).toFixed(2)})`;
  for (const [c, x] of [[mira, -2], [jonas, 0], [lotte, 2]]) { put(c, CRX + x, 0, 8, PI + (x * .1)); actuar(c, 0, [[0, GEST.shock]], { T: L.T }); cara(c, L.T + x, { expr: 'shock' }); } cm([CRX, 6, 0, CRX, 4.6, 8, 46], [CRX, 6, 1.4, CRX, 4.6, 8, 44], L.k); }, [[.0, 'alarm', 1]]);
// ---- la tubería sucia ----
// 233 «„Der Sensor an der Leitung“, sagte Mira.» Mira en una consola señala el monitor
shot(335.81, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); put(mira, CRX + 9, 0, 13.4, PI - .5); actuar(mira, 0, [[0, { ...GEST.point, aRx: 1.3 }]], { T: L.T }); say(mira, L, 335.81, 337.3, 'worried'); onFace(mira, 5, 0, 1.2, 40, L.k, 4.4); }, [[.1, 'alert_beep', .8]]);
// 234 «„Das Wasser darin ist dreckig.“» la pantalla: agua marrón en la tubería
shot(337.88, 'Z', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('dirty', (c, w, h) => { ui(c, w, h, 'LEITUNG · SENSOR 4', '#ff7a1a'); const g = c.createLinearGradient(0, h * .2, 0, h); g.addColorStop(0, '#5a3a1a'); g.addColorStop(1, '#2a1a0a'); c.fillStyle = g; c.fillRect(w * .1, h * .25, w * .8, h * .55); c.fillStyle = '#ffffff'; c.font = `700 ${h * .14}px ${FONT}`; c.textAlign = 'center'; c.fillText('DRECKIG', w / 2, h * .55); });
  cm([CRX, 12, -4, CRX, 13, -25, 46], [CRX, 12.4, -8, CRX, 13, -25, 44], L.k); }, [[.1, 'error_beep', .9]]);
// 235 «Die Leitung war vierzig Jahre lang zu gewesen, voller fauligem Wasser und altem Schlamm.» dentro de la tubería: lodo viejo y agua podrida
shot(339.04, 'B', null, L => { cyn({ c: cyp(95, 9, -100) }); TINT = 'rgba(70,60,20,.4)'; mud2(0x3a2a14); MUD2.set(cyp(95, 7, -110), 12, .8, L.T * .4, { sy: .6, roll: .2 }); cm([CYX + 95, 10, -60, CYX + 95, 9, -140, 60], [CYX + 95, 10, -76, CYX + 95, 9, -140, 58], L.k); badge('gold', '40 JAHRE', W / 2, H * .14, clamp((L.lt - .2) / .3)); }, [[.1, 'drip_echo', .9], [.5, 'squelch', .6]]);
// 236 «Das neue Wasser war sauber.» el agua nueva, azul y brillante, entra por la compuerta abierta
shot(342.27, 'S', null, L => { cyn({ clear: 1, c: cyp(70, 12, -290) }); CY.door.rotation.y = -1.35; CY.door.position.z = 4; suck(cyp(70, 12, -290), L.T, 90, { r: 12, len: 26, v: 1, dir: V(0, 0, 1) }); cm([CYX + 50, 14, -276, CYX + 70, 12, -290, 44], [CYX + 51, 14, -277, CYX + 70, 12, -290, 42], L.k); }, [[.1, 'water_rush', .8]]);
// 237 «Aber die Leitung nicht.» un chorro marrón sale por el otro extremo de la tubería
shot(343.36, 'C', null, L => { cyn({ clear: 1, c: cyp(95, 9, 40) }); mud2(0x4a3018); MUD2.set(cyp(95, 9, 50 + L.lt * 6), 10, .8, L.T * 2, { sz: 1.6, roll: 1 }); cm([CYX + 112, 14, 70, CYX + 95, 9, 44, 46], [CYX + 110, 14, 68, CYX + 95, 9, 44, 44], L.k); }, [[.1, 'mud_gush', .9]]);
// 238 «„Stadtventil bleibt zu“, befahl Doktor Brandt.» la tripulación sujeta la gran válvula roja cerrada
shot(344.06, 'S', null, L => { o2w(L.T); SA.run(0); SA.lights(.4); for (let i = 0; i < 2; i++) { const c = put(CREW[i], SAX + 22.4 + i * 3.2, 0, -12.6, PI); actuar(c, 0, [[0, { aLx: 2.0, aRx: 2.0, aLe: .4, aRe: .4, lean: -.1 }]], { T: L.T }); cara(c, L.T + i, { expr: 'determined' }); }
  cm([SAX + 24, 8, 4, SAX + 24, 7, -15, 46], [SAX + 24, 8, 2, SAX + 24, 7, -15, 44], L.k); badge('red', 'ZU!', W / 2, H * .14, clamp((L.lt - .5) / .3)); }, [[.1, 'radio_click', .7], [.4, 'valve_lock', .9]]);
// 239 «„Erst spülen wir die Leitung.“» Brandt, por radio, firme
shot(346.25, 'C', null, L => { ctrl({ T: L.T, alarm: 1 }); put(brandt, CRX, 0, -12, 0); actuar(brandt, 0, [[0, { aRx: 2.3, aRz: -.5, aRe: 2.4 }]], { T: L.T }); attach(FUNK, brandt.aR.hand, [0, -.5, .3], [0, 0, 0], 1); say(brandt, L, 346.25, 347.3, 'determined'); onFace(brandt, 5, 0, -.5, 40, L.k, 4.4); }, [[.05, 'radio_click', .8]]);
// 240 «Die Crew drückte das ganze alte Wasser in den Abfalltank der Station.» el agua sucia entra a chorro en el Abfalltank
shot(347.44, 'W', null, L => { cyn({ clear: 1, c: cyp(120, 0, -345) }); mud2(0x3a2a14); MUD2.set(cyp(lerp(100, 116, L.k), 18, -340), 8, 1, L.T * 2, { roll: 1.4 }); cm([CYX + 150, 22, -310, CYX + 120, 12, -345, 48], [CYX + 148, 22, -312, CYX + 120, 12, -345, 46], L.k); }, [[.1, 'pump_start', .9], [.4, 'mud_gush', .8]]);
// 241 «Schwarz,» el chorro sale negro
shot(350.16, 'F', null, L => { cyn({ clear: 1, c: cyp(110, 18, -340) }); mud2(0x0a0b0d); MUD2.set(cyp(110, 18, -340), 7, 1, L.T * 2, { roll: 1.6 }); cm([CYX + 124, 22, -326, CYX + 110, 18, -340, 40], [CYX + 123, 22, -327, CYX + 110, 18, -340, 38], L.k); badge('tag', 'SCHWARZ', W / 2, H * .14, clamp(L.lt / .2)); }, [[.05, 'mud_gush', .8]]);
// 242 «dann braun,» marrón
shot(350.60, 'F', null, L => { cyn({ clear: 1, c: cyp(110, 18, -340) }); mud2(0x6a4a24); MUD2.set(cyp(110, 18, -340), 7, 1, L.T * 2, { roll: 1.6 }); cm([CYX + 124, 22, -326, CYX + 110, 18, -340, 40], [CYX + 123, 22, -327, CYX + 110, 18, -340, 38], L.k); badge('tag', 'BRAUN', W / 2, H * .14, clamp(L.lt / .2)); }, [[.05, 'mud_gush', .7]]);
// 243 «dann trüb.» turbio, casi claro
shot(351.12, 'F', null, L => { cyn({ clear: 1, c: cyp(110, 18, -340) }); mud2(0x8a9a8a); MUD2.material.opacity = .6; MUD2.set(cyp(110, 18, -340), 7, .8, L.T * 2, { roll: 1.6 }); cm([CYX + 124, 22, -326, CYX + 110, 18, -340, 40], [CYX + 123, 22, -327, CYX + 110, 18, -340, 38], L.k); badge('tag', 'TRÜB', W / 2, H * .14, clamp(L.lt / .2)); }, [[.05, 'water_stream', .7]]);
// 244 «Erste Probe:» la pantalla de muestras: PROBE 1 …
shot(351.60, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); MUD2.material.opacity = .93; CR.BIG.draw('p0', (c, w, h) => probeDraw(c, w, h, PROBE(0))); cm([CRX, 12, -4, CRX, 13, -25, 46], [CRX, 12.2, -6, CRX, 13, -25, 44], L.k); }, [[.1, 'scan', .8]]);
// 245 «durchgefallen.» PROBE 1: DURCHGEFALLEN (rojo)
shot(352.39, 'F', 'punch', L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('p1', (c, w, h) => probeDraw(c, w, h, PROBE(1))); TINT = 'rgba(255,0,0,.08)'; cm([CRX - 6, 15, -12, CRX - 6, 16, -25, 40], [CRX - 6, 15, -14, CRX - 6, 16, -25, 38], L.k); }, [[.05, 'fail_buzz', 1]]);
// 246 «Dreizehn Minuten Luft.» 13
shot(352.83, 'Z', null, L => { ctrl({ T: L.T, alarm: 1 }); airPanels(13); cm([CRX - 26, 15, -6, CRX - 41, 15, -6, 40], [CRX - 30, 15, -6, CRX - 41, 15, -6, 40], L.k); }, [[.05, 'heartbeat', 1]]);
// 247 «Zweite Probe:» Mira y Jonas, inclinados hacia la pantalla, conteniendo la respiración
shot(353.84, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('p1', (c, w, h) => probeDraw(c, w, h, PROBE(1))); for (const [c, x] of [[mira, -1.6], [jonas, 1.6]]) { put(c, CRX + x, 0, -14, PI + x * .05); actuar(c, 0, [[0, { lean: .2, headX: -.1, aLx: .5, aRx: .5, aLe: 1.2, aRe: 1.2 }]], { T: L.T }); cara(c, L.T + x, { expr: 'worried' }); }
  cm([CRX + 6, 7, -4, CRX, 8, -18, 46], [CRX + 5.6, 7, -5, CRX, 8, -18, 44], L.k); }, [[.1, 'scan', .8]]);
// 248 «besser.» PROBE 2: BESSER (amarillo)
shot(354.51, 'F', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('p2', (c, w, h) => probeDraw(c, w, h, PROBE(2))); cm([CRX - 6, 15, -12, CRX - 2, 14, -25, 40], [CRX - 6, 15, -14, CRX - 2, 14, -25, 38], L.k); }, [[.05, 'ding_soft', .9]]);
// 249 «Aber noch nicht sicher.» Brandt niega con la cabeza
shot(355.09, 'C', null, L => { ctrl({ T: L.T, alarm: 1 }); put(brandt, CRX, 0, -12, 0); actuar(brandt, 0, [[0, { ...GEST.cross, headY: Math.sin(L.lt * 10) * .3 }]], { T: L.T }); cara(brandt, L.T, { expr: 'worried' }); onFace(brandt, 5, 0, .4, 40, L.k, 4.6); }, [[.1, 'hmm', .6]]);
// 250 «Neun Minuten.» 9
shot(355.86, 'Z', 'punch', L => { ctrl({ T: L.T, alarm: 1 }); airPanels(9); cm([CRX + 26, 15, -6, CRX + 41, 15, -6, 40], [CRX + 30, 15, -6, CRX + 41, 15, -6, 40], L.k); }, [[.05, 'heartbeat', 1]]);
// 251 «Ich starrte auf die zwei Zahlen auf dem Bildschirm.» Jonas mira fijamente las dos cifras
shot(356.72, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('two', (c, w, h) => twoDraw(c, w, h, '99 %', '41 %')); put(jonas, CRX, 0, -15, PI); actuar(jonas, 0, [[0, { headX: -.15 }]], { T: L.T }); cara(jonas, L.T, { expr: 'confused' }); cm([CRX + 2, 6.4, -4, CRX, 10, -25, 48], [CRX + 1.6, 6.6, -6, CRX, 10, -25, 46], L.k); }, [[.1, 'hmm', .6]]);
// 252 «Sauberes Wasser rein, dreckiges Wasser raus.» las dos cifras: verde dentro, roja fuera
shot(358.66, 'Z', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('two', (c, w, h) => twoDraw(c, w, h, '99 %', '41 %')); cm([CRX, 13, -8, CRX, 13, -25, 44], [CRX, 13, -12, CRX, 13, -25, 42], L.k); }, [[.1, 'whoosh_soft', .4]]);
// 253 «Das Tor war nie das ganze Problem gewesen.» Jonas comprende (zoom lento a su cara)
shot(360.69, 'B', 'slow', L => { ctrl({ T: L.T, alarm: 1 }); put(jonas, CRX, 0, -15, 0); actuar(jonas, 0, [[0, { headX: .1 }]], { T: L.T }); cara(jonas, L.T, { expr: 'gasp', noBlink: true }); onFace(jonas, 5, 0, 0, 40, L.k, 3.6); }, [[.1, 'realize', .8]]);
// 254 «Lotte beobachtete die Spielplatz-Kuppel auf der Kamera.» Lotte, en una consola, mira la imagen del parque
shot(362.31, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); put(lotte, CRX - 9, 0, 14, PI); actuar(lotte, 0, [[0, { aLx: 1.0, aRx: 1.0, aLe: 1.4, aRe: 1.4, headX: -.1 }]], { T: L.T }); cara(lotte, L.T, { expr: 'worried' }); cm([CRX - 15, 6, 8.4, CRX - 9.6, 4, 14.2, 42], [CRX - 14.4, 5.8, 8.8, CRX - 9.6, 4, 14.2, 40], L.k); }, [[.1, 'keyboard', .5]]);
// 255 «Die schwarze Flut rollte wie die Nacht am Glas vorbei…» imagen de cámara: la nube negra pasa rozando la cúpula del parque
shot(364.75, 'W', null, L => { stadt({ c: V(75, 0, 105) }); MUD.set(V(lerp(110, 60, L.k), 14, 128), 22, 1, L.T, { roll: 1, sz: .7 }); renderer.toneMappingExposure = .7; feed('KAMERA SPIELPLATZ', { noise: .04 }); cm([75, 14, 160, 75, 10, 106, 50], [76, 14, 158, 75, 10, 106, 48], L.k); }, [[.05, 'deep_rumble', 1], [.5, 'glass_creak', .8]]);
// 256 «aber die Kuppel hielt.» dentro: los columpios quietos; el cristal resiste, intacto
shot(366.86, 'S', null, L => { stadt({ c: V(75, 0, 105) }); MUD.set(V(40, 14, 128), 22, 1, L.T, { roll: 1 }); feed('KAMERA SPIELPLATZ', { noise: .03 }); cm([80, 6, 92, 75, 9, 112, 50], [80, 6.4, 93, 75, 9.4, 112, 48], L.k); badge('green', 'HÄLT ✓', W / 2, H * .14, clamp((L.lt - .2) / .3)); }, [[.1, 'relief_sigh', .7]]);
// 257 «Vier Minuten.» 4
shot(367.66, 'Z', 'punch', L => { tun({ c: V(-40, 0, 70) }); setLamps(false); renderer.toneMappingExposure = .7; tScreen('n4', (c, w, h) => bigNum(c, w, h, 4, 'MINUTEN NOTLUFT', '#ff3a2a', { size: .5 })); cm([-40, 8.4, 73, -40, 8.4, 65, 38], [-40, 8.4, 71.6, -40, 8.4, 65, 36], L.k); }, [[.05, 'heartbeat', 1]]);
// 258 «Dritte Probe.» PROBE 3 … parpadea
shot(368.29, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('p2b' + (Math.floor(L.T * 3) % 2), (c, w, h) => { probeDraw(c, w, h, PROBE(2)); if (Math.floor(L.T * 3) % 2) { c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(w * .05, h * .58, w * .9, h * .16); } }); cm([CRX, 12, -6, CRX, 12, -25, 44], [CRX, 12, -9, CRX, 12, -25, 42], L.k); }, [[.1, 'scan', .9]]);
// 259 «Keiner sagte ein Wort.» caras en silencio: Mira, Jonas, Lotte, Brandt (zoom lento)
shot(369.28, 'B', 'slow', L => { ctrl({ T: L.T, alarm: 1, mood: 'worried' }); for (const [c, x, z] of [[mira, -3, -14], [jonas, -1, -13.4], [lotte, 1, -13], [brandt, 3.2, -14]]) { put(c, CRX + x, 0, z, 0); actuar(c, 0, [[0, { headX: -.05 }]], { T: L.T, breathe: false }); cara(c, L.T + x, { expr: 'worried', noBlink: true }); }
  cm([CRX, 5.6, -2, CRX, 4.4, -13.6, 44], [CRX, 5.4, -5, CRX, 4.4, -13.6, 42], L.k, easeIn); }, [[.1, 'heartbeat', .8]]);
// 260 «Dann wurde der Bildschirm grün.» ¡verde! PROBE 3: BESTANDEN
shot(370.31, 'F', 'punch', L => { ctrl({ T: L.T }); CR.BIG.draw('p3', (c, w, h) => probeDraw(c, w, h, PROBE(3))); TINT = 'rgba(40,255,120,.12)'; cm([CRX, 12, -2, CRX, 13, -25, 48], [CRX, 12.4, -6, CRX, 13, -25, 46], L.k); }, [[.05, 'success_chime', 1]]);
// 261 «„Bestanden“, sagte Doktor Brandt leise.» Brandt, con los ojos húmedos, sonríe un poco
shot(371.58, 'C', null, L => { ctrl({ T: L.T }); put(brandt, CRX, 0, -13, 0); actuar(brandt, 0, [[0, { headX: .1, aLx: .2, aRx: .2 }]], { T: L.T }); say(brandt, L, 371.58, 372.4, 'smile'); onFace(brandt, 4.6, 0, .3, 40, L.k, 4.2); }, [[.1, 'soft_pad', .7]]);
// 262 «„Stadtventil öffnen.“» la tripulación gira la gran rueda roja: la válvula se abre
shot(373.20, 'R', null, L => { o2w(L.T); SA.run(0); SA.lights(.6); VENTIL.wh.rotation.z = -L.lt * 4; for (let i = 0; i < 2; i++) { const c = put(CREW[i], SAX + 22.4 + i * 3.2, 0, -12.6, PI); actuar(c, 0, [[0, { aLx: 2.0 + Math.sin(L.T * 6 + i) * .3, aRx: 2.0 - Math.sin(L.T * 6 + i) * .3, aLe: .4, aRe: .4, lean: -.1 }]], { T: L.T }); cara(c, L.T + i, { expr: 'joy' }); }
  cm([SAX + 24, 8, 4, SAX + 24, 7, -15, 46], [SAX + 24, 8, 2, SAX + 24, 7, -15, 44], L.k); }, [[.05, 'valve_turn', 1]]);
