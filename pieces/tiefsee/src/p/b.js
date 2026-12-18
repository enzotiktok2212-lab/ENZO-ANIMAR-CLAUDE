// ===== B: Mira, el pozo, la marea negra y la sala de control (45 – 108.6 s) =====
// Mira sostiene la tablet delante del pecho (pantalla hacia ella); devuelve la posición de la tablet
function holdTab(c, L, key, fn, o = {}) { actuar(c, 0, [[0, { aLx: 1.05, aRx: 1.05, aLz: -.3, aRz: -.3, aLe: 1.25, aRe: 1.25, headX: .28, ...(o.pose || {}) }]], { T: L.T }); TAB.draw(key, fn);
  POST.push(() => { const a = handW(c, 'L').lerp(handW(c, 'R'), .5), ry = c.root.rotation.y; show(TAB, a.x + Math.sin(ry) * .35, a.y + .5, a.z + Math.cos(ry) * .35, ry + PI); TAB.rotation.order = 'YXZ'; TAB.rotation.x = -.55; }); }
const tabFace = (c, L, d = 5.4, k = 0) => onFace(c, d, -.3, .6, 40, k, d * .88);
// cámara por encima del hombro mirando la pantalla de la tablet
function overTab(c, L, near = 2.4) { POST.push(() => { const p = TAB.position, ry = c.root.rotation.y; cam([p.x - Math.sin(ry) * near + Math.cos(ry) * .4, p.y + 1.9, p.z - Math.cos(ry) * near - Math.sin(ry) * .4], [p.x, p.y, p.z], 34); }); }
// Mira junto a su estación de medida en el túnel (de cara al túnel)
const MX = -20, MZ = 67.4;
// 42 «Meine beste Freundin Mira» Mira en su estación del túnel, sonríe y saluda con la tablet; nombre
shot(45.03, 'Z', null, L => { tun({ c: V(MX, 0, 70) }); put(mira, MX, TY, MZ, .1); holdTab(mira, L, 'temp', (c, w, h) => tempDraw(c, w, h, 0), { pose: L.lt > .3 ? { aRx: 2.5, aRz: .4, aRe: .4 } : {} }); cara(mira, L.T, { expr: 'happy', mouth: 'open_smile' });
  fishBy(L, V(MX, 8, 54), 60, { r: 10 }); badge('tag', 'MIRA', W / 2, H * .14, clamp((L.lt - .3) / .3)); cm([MX + .6, 6, MZ + 9.6, MX, 5.4, MZ, 42], [MX + .4, 5.9, MZ + 8.2, MX, 5.4, MZ, 40], L.k); }, [[.2, 'tablet_beep', .6], [.5, 'pop', .5]]);
// 43 «hat für ihr Physik-Referat» por encima del hombro: la tablet muestra la curva de temperatura
shot(46.11, 'S', null, L => { tun({ c: V(MX, 0, 70) }); put(mira, MX, TY, MZ, PI); holdTab(mira, L, 'temp' + Math.floor(L.T * 6), (c, w, h) => tempDraw(c, w, h, L.T)); cara(mira, L.T, { expr: 'smile' }); overTab(mira, L, 2.6); }, [[.1, 'tablet_tap', .8], [.6, 'tablet_beep', .5]]);
// 44 «die Wassertemperatur gemessen.» fuera del cristal: la sonda con su luz roja parpadea en el agua; 4,2 °C
shot(47.19, 'F', null, L => { tun({ c: V(MX, 0, 60) }); put(mira, MX, TY, MZ, PI); actuar(mira, 0, [[0, { aRx: 1.3, aRe: 1.2, headX: .2 }]], { T: L.T }); cara(mira, L.T, { expr: 'smile' });
  fishBy(L, V(MX, 7, 50), 40, { r: 8 }); badge('cyan', '4,2 °C', W / 2, H * .14, clamp((L.lt - .2) / .3)); cm([MX + 3, 6.4, 44, MX, 6, 58, 40], [MX + 2.4, 6.3, 46, MX, 6, 58, 38], L.k); }, [[.2, 'sonar_ping', .6], [.5, 'bubbles', .5]]);
// 45 «Unsere ganze Stadt trinkt» en el túnel: una niña bebe en la fuente de agua potable
shot(48.24, 'C', null, L => { tun({ c: V(24, 0, 70) }); const c = put(KIDS[1], 24.6, TY, 68.6, PI + .1); actuar(c, 0, [[0, { lean: .45, headX: .3, aRx: .9, aRe: 1.1, aLx: .4, crouch: .1 }]], { T: L.T }); cara(c, L.T, { expr: 'happy', eyes: 'closed', mouth: 'o' });
  tunWalk(L, 3, 5, { x: 10, gap: 7 }); cm([28, 5.4, 77, 24.4, 4.4, 67.2, 42], [27, 5.2, 75.6, 24.4, 4.4, 67.2, 40], L.k); }, [[.2, 'water_drink', .9]]);
// 46 «und atmet» un niño respira hondo bajo la rejilla LUFT, las cintas ondean
shot(49.36, 'W', null, L => { tun({ c: V(36, 0, 70) }); const c = put(KIDS[3], 36, TY, 70, .2); const b = Math.sin(L.lt * 4) * .5 + .5; actuar(c, 0, [[0, { aLx: .6 + b * .3, aRx: .6 + b * .3, aLz: .5, aRz: .5, headX: -.35, lean: -.1 }]], { T: L.T }); cara(c, L.T, { expr: 'relief' }); ventOn(L.T);
  cm([36.6, 7.4, 80, 36, 9, 70, 46], [36.4, 7.2, 78.4, 36, 9.4, 70, 44], L.k); }, [[.1, 'breath_in', .9], [.4, 'air_vent', .6]]);
// 47 «durch einen einzigen, riesigen Ansaugschacht.» la boca enorme del Hauptschacht, con el ventilador girando
shot(49.66, 'Z', null, L => { stadt({ c: V(0, 0, -215), s: 80 }); suck(V(0, 22, -229), L.T, 90, { r: 26, len: 50 }); fishBy(L, V(0, 30, -250), 60, { r: 14 });
  cm([8, 16, -300, 0, 24, -215, 50], [6, 18, -286, 0, 24, -215, 48], L.k); }, [[.1, 'intake_hum', .9], [.5, 'water_rush', .6]]);
// 48 «Er saugt Meerwasser an,» primer plano de la rejilla: el agua y las burbujas entran en espiral
shot(51.64, 'R', null, L => { stadt({ c: V(0, 0, -215), s: 60 }); suck(V(0, 22, -229), L.T, 110, { r: 18, len: 30, v: .9 }); cm([0, 22, -258, 0, 22, -228, 46], [0, 22, -250, 0, 22, -228, 46], L.k); }, [[.05, 'water_suck', 1]]);
// 49 «reinigt es,» el Wasserwerk con sus tubos; burbujas limpias suben por las tuberías
shot(52.81, 'S', null, L => { stadt({ c: V(-60, 0, -200), s: 50 }); bubbles(V(-50, 2, -204), L.T, 70, { r: 5, h: 26, v: .7 }); cm([-40, 14, -160, -60, 12, -200, 46], [-44, 13, -164, -60, 12, -200, 44], L.k);
  badge('tag', 'FILTER ✓', W / 2, H * .14, clamp((L.lt - .2) / .3)); }, [[.1, 'filter_hum', .8], [.4, 'bubbles', .6]]);
// 50 «und Maschinen machen aus dem sauberen Wasser Sauerstoff.» el Sauerstoffwerk: tanques con burbujas, técnico revisa
shot(53.39, 'I', null, L => { o2w(L.T); const c = put(CREW[1], SAX - 6, 0, 4, -.5); actuar(c, 0, [[0, { aRx: 1.6, aRe: .8, headY: .3 }]], { T: L.T }); cara(c, L.T, { expr: 'smile' }); cm([SAX - 2, 8, 30, SAX - 6, 8, -4, 46], [SAX - 1, 8.5, 26, SAX - 6, 9, -4, 44], L.k); }, [[.1, 'machine_hum', .8], [.5, 'bubbles', .7]]);
// 51 «Sauerstoff.» primer plano: un tanque O₂ lleno de burbujas
shot(54.75, 'F', null, L => { o2w(L.T); cm([SAX - 26, 6, -3, SAX - 26, 7, -12, 46], [SAX - 26, 7, -4.5, SAX - 26, 8.5, -12, 44], L.k); badge('cyan', 'O₂', W / 2, H * .14, clamp((L.lt - .1) / .25)); }, [[.05, 'bubbles', .9]]);
// 52 «Kein sauberes Wasser,» en la fuente del túnel: el grifo gotea y se seca; Jonas mira su vaso vacío
shot(55.69, 'C', null, L => { tun({ c: V(24, 0, 70) }); put(jonas, 24.8, TY, 68.8, PI - .2); actuar(jonas, 0, [[0, { aRx: 1.4, aRe: 1.5, headX: .35 }]], { T: L.T }); cara(jonas, L.T, { expr: 'worried' }); attach(KAKAO, jonas.aR.hand, [0, -.7, .4], [PI, 0, 0], .9);
  TRWAS.visible = L.k < .3; badge('red', '💧✖', W / 2, H * .14, clamp((L.lt - .2) / .3)); cm([28, 5.6, 78, 24.6, 5, 68, 40], [27.4, 5.5, 76.4, 24.6, 5, 68, 38], L.k); }, [[.1, 'drip', .9], [.5, 'hmm', .5]]);
// 53 «keine Luft.» Jonas aguanta la respiración: mofletes hinchados, se pone rojo
shot(56.69, 'Z', 'punch', L => { tun(); put(jonas, -2, TY, 70, .1); actuar(jonas, 0, [[0, { aLx: .3, aRx: .3, aLz: .2, aRz: .2, headX: -.1, lean: -.05 }]], { T: L.T }); cara(jonas, L.T, { eyes: 'closed', mouth: 'o', noBlink: true }); jonas.root.scale.setScalar(.9 * (1 + Math.sin(L.lt * 6) * .01));
  TINT = `rgba(255,40,40,${(clamp(L.k) * .12).toFixed(3)})`; onFace(jonas, 4.6, 0, 0, 40, L.k, 4.2); }, [[.05, 'gulp', .8], [.5, 'heartbeat', .7]]);
// 54 «„Komisch“, sagte Mira.» Mira frunce el ceño mirando la tablet
shot(57.35, 'S', null, L => { tun({ c: V(MX, 0, 70) }); put(mira, MX, TY, MZ, .1); holdTab(mira, L, 'temp2', (c, w, h) => tempDraw(c, w, h, 1.2)); say(mira, L, 57.35, 58.6, 'confused'); tabFace(mira, L, 5.2, L.k); }, [[.2, 'hmm', .7]]);
// 55 «„Am Küstencanyon» la cámara baja por el cañón: el agua empieza a enturbiarse
shot(58.64, 'W', null, L => { cyn({ clear: 1, c: cyp(0, 0, -60) }); MUD2.set(cyp(0, 3, -90), 26, .4 + L.k * .4, L.T, { sy: .3, roll: .3 }); show(SCHILD[0], CYX - 6, 8, -30, PI / 2); SCHILD[0].swim(L.T);
  cm([CYX + 4, 24, 40, CYX, 10, -100, 54], [CYX + 3, 20, 20, CYX, 8, -100, 52], L.k); }, [[.1, 'deep_rumble', .5]]);
// 56 «wird das Wasser plötzlich trüb.“» primer plano: nubes de lodo suben del fondo del cañón
shot(59.48, 'C', null, L => { cyn({ clear: 1, c: cyp(0, 0, -70) }); MUD2.set(cyp(0, 2, -70), 16, .6 + L.k * .4, L.T * 1.5, { sy: .8, roll: .6 }); fishBy(L, cyp(0, 10, -60), 60, { r: 10, flee: V(0, 0, 1), fk: L.k * 10 });
  cm([CYX + 2, 8, -40, CYX, 6, -70, 46], [CYX + 1.5, 7, -46, CYX, 6, -70, 44], L.k); badge('tag', 'TRÜB', W / 2, H * .14, clamp((L.lt - .4) / .3)); }, [[.1, 'mud_bubble', .8]]);
// 57 «Dann blinkte eine Warnung auf ihrem Tablet.» primer plano de la tablet: WARNUNG amarilla parpadea
shot(61.19, 'F', 'punch', L => { tun({ c: V(MX, 0, 70) }); put(mira, MX, TY, MZ, PI); const b = Math.floor(L.T * 4) % 2; holdTab(mira, L, 'warn' + b, (c, w, h) => warnDraw(c, w, h, 'WASSER TRÜB', 'KÜSTENCANYON', '#ffd23f', b)); cara(mira, L.T, { expr: 'shock' }); overTab(mira, L, 2.2); }, [[.05, 'alert_beep', 1], [.5, 'alert_beep', .8]]);
// ---- la marea negra ----
// 58 «Oben an der Küste hatte ein Vulkan» el volcán ruge en la costa, la pluma de ceniza sube
shot(63.03, 'Z', null, L => { surf(L.T, { c: sfp(320, 0, -760), s: 300 }); cm([SFX + 140, 30, -200, SFX + 320, 160, -760, 50], [SFX + 150, 34, -230, SFX + 320, 180, -760, 48], L.k); }, [[.05, 'volcano_boom', 1], [.4, 'rumble', .8]]);
// 59 «die ganze Nacht Asche gespuckt.» de noche: la ceniza cae sobre las ruinas
shot(64.35, 'S', null, L => { surf(L.T, { c: sfp(0, 0, -400) }); renderer.toneMappingExposure = .7; setSky([.12, .1, .1], [.26, .2, .18], [.5, .3, .2]); scene.fog.color.setRGB(.28, .22, .2); PART = 'ceniza';
  cm([SFX - 10, 20, -260, SFX + 20, 40, -460, 50], [SFX - 6, 18, -280, SFX + 20, 38, -460, 48], L.k); }, [[.1, 'ash_fall', .8]]);
// 60 «Der Regen hat tonnenweise Gift» lluvia sobre la costa gris; charcos verdes que brillan
shot(65.61, 'W', null, L => { surf(L.T, { c: sfp(0, 0, -360), rain: 1 }); cm([SFX + 20, 10, -300, SFX - 10, 2, -370, 50], [SFX + 16, 9, -306, SFX - 10, 2, -370, 48], L.k); badge('red', 'TONNEN GIFT', W / 2, H * .14, clamp((L.lt - .4) / .3)); }, [[.05, 'rain_heavy', 1]]);
// 61 «vom Land ins Meer gespült.» desde la orilla: el agua verde corre por la arena hacia el mar
shot(66.89, 'C', null, L => { surf(L.T, { c: sfp(0, 0, -320), rain: 1 }); MUD2.set(sfp(0, .2, -300), 30, .5 + L.k * .3, L.T, { sy: .05, roll: .2 }); cm([SFX + 10, 8, -250, SFX, 0, -320, 48], [SFX + 8, 7, -262, SFX, 0, -320, 46], L.k); }, [[.1, 'water_stream', .9]]);
// 62 «Und das ganze Gift ist gesunken.» bajo la superficie: columnas negras se hunden hacia el fondo
shot(68.19, 'R', null, L => { cyn({ clear: 1, c: cyp(0, 0, 60) }); MUD.set(cyp(0, lerp(110, 60, L.k), 60), 30, .7, L.T, { sy: 1.6, roll: .3 }); fishBy(L, cyp(0, 40, 60), 80, { r: 20, flee: V(1, 0, 0), fk: L.k * 12 });
  cm([CYX + 40, 40, 140, CYX, 70, 60, 54], [CYX + 36, 36, 132, CYX, 60, 60, 52], L.k); }, [[.1, 'sink_whoosh', .8]]);
// 63 «Es wurde zu einem Fluss aus schwarzem Wasser,» sobre la repisa: el río negro avanza por el fondo
shot(69.76, 'S', null, L => { cyn({ clear: 1, c: cyp(0, 70, -300) }); cm([CYX + 30, 90, -230, CYX, 70, -340, 50], [CYX + 26, 88, -240, CYX, 70, -330, 48], L.k); }, [[.1, 'dark_flow', .9]]);
// 64 «schwerer als das Meer drumherum.» de lado y a ras: la capa negra pegada al suelo, agua clara encima con peces
shot(71.65, 'F', null, L => { cyn({ clear: 1, c: cyp(0, 70, -280) }); fishBy(L, cyp(0, 84, -280), 60, { r: 10 }); cm([CYX + 46, 74, -280, CYX, 71, -280, 40], [CYX + 42, 74, -282, CYX, 71, -280, 38], L.k); badge('tag', 'SCHWERER ⬇', W / 2, H * .14, clamp((L.lt - .2) / .3)); }, [[.1, 'heavy_flow', .9]]);
// 65 «Er rollte den Canyon hinunter.» siguiendo el río hacia el borde
shot(72.95, 'W', null, L => { cyn({ clear: 1, c: cyp(0, 70, -200) }); cm([CYX, 82, -280, CYX, 70, -170, 52], [CYX, 80, -230, CYX, 66, -150, 50], L.k); }, [[.1, 'dark_flow', .9]]);
// 66 «Und dann stürzte er:» desde el borde: el río negro cae hacia el vacío
shot(74.31, 'Z', 'punch', L => { cyn({ clear: 1, c: cyp(0, 40, -166) }); cm([CYX + 8, 86, -196, CYX, 30, -150, 56], [CYX + 6, 84, -190, CYX, 20, -140, 56], L.k); }, [[.05, 'waterfall_roar', 1]]);
// 67 «ein schwarzer Wasserfall,» desde abajo: la cascada negra entera, la nube de lodo en la base
shot(74.98, 'B', 'slow', L => { cyn({ clear: 1, c: cyp(0, 0, -150) }); MUD.set(cyp(0, 6, -150), 34, .7, L.T, { sy: .5, roll: .5 }); SPOT.intensity = 3000; SPOT.position.set(CYX, 120, -100); SPOT.target.position.set(CYX, 50, -166); SPOT.angle = .45;
  cm([CYX + 4, 14, -30, CYX, 40, -166, 58], [CYX + 3, 18, -60, CYX, 42, -166, 54], L.k, easeIn); }, [[.1, 'waterfall_roar', .9]]);
// 68 «dreimal so hoch wie unser Rathaus,» tres Rathäuser fantasma se apilan junto a la cascada
shot(76.23, 'I', null, L => { cyn({ clear: 1, c: cyp(0, 0, -150) }); for (let i = 0; i < 3; i++) { const k = clamp((L.lt - i * .3) / .25); if (k > 0) { const g = show(RHG[i], CYX + 70, i * 24, -166, 0, .68 * spring(k)); } }
  cm([CYX + 34, 30, -40, CYX + 36, 36, -166, 56], [CYX + 34, 32, -50, CYX + 36, 38, -166, 54], L.k); badge('gold', '3×', W / 2, H * .14, clamp((L.lt - .9) / .25)); }, [[.1, 'pop', .7], [.4, 'pop', .7], [.7, 'pop', .8]]);
// 69 «der in Zeitlupe über die Klippe floss.» primer plano del borde: el agua negra cae despacio
shot(77.71, 'S', null, L => { cyn({ clear: 1, c: cyp(0, 70, -166) }); cm([CYX + 14, 74, -150, CYX, 68, -168, 40], [CYX + 12, 73, -152, CYX, 66, -168, 38], L.k); }, [[.1, 'slow_pour', .9]]);
// 70 «Jede Schildkröte am Riff drehte sich um und floh.» las tortugas del arrecife dan la vuelta y huyen hacia cámara
shot(79.40, 'W', null, L => { cyn({ clear: 1, c: cyp(0, 0, 0) }); for (let i = 0; i < 4; i++) { const k = clamp((L.lt - i * .15) / .5), ry = lerp(PI, 0, easeInOut(k)); show(SCHILD[i], CYX - 9 + i * 6, 6 + i * 2, -20 + k * 10 + L.lt * 4, ry); SCHILD[i].swim(L.T * 2); }
  fishBy(L, cyp(0, 12, -10), 120, { r: 14, flee: V(0, 0, 1), fk: L.k * 14 }); MUD2.set(cyp(0, 4, -70), 22, .6, L.T, { sy: .5 }); cm([CYX + 2, 12, 30, CYX, 9, -14, 50], [CYX + 1.5, 11, 24, CYX, 9, -14, 48], L.k); }, [[.1, 'flee_whoosh', .9], [.5, 'bubbles', .6]]);
// 71 «„Jonas, schau dir das an“, flüsterte Mira.» en el túnel: Mira tira de la manga de Jonas y le enseña la tablet
shot(81.89, 'C', null, L => { tun({ c: V(MX, 0, 70) }); put(mira, MX - 1.2, TY, MZ + .6, .5); holdTab(mira, L, 'map0', (c, w, h) => karte(c, w, h, { screen: 1, tide: .3, title: 'SENSOREN · KÜSTENCANYON' })); say(mira, L, 81.89, 83.4, 'worried');
  put(jonas, MX + 2.2, TY, MZ + 1.4, -.6); actuar(jonas, 0, [[0, { lean: .15, headX: .25, headY: .3 }]], { T: L.T }); cara(jonas, L.T, { expr: 'worried' });
  cm([MX + .6, 6, MZ + 11, MX + .4, 5.2, MZ + 1, 42], [MX + .5, 5.8, MZ + 9.6, MX + .4, 5.2, MZ + 1, 40], L.k); }, [[.1, 'whisper', .7]]);
// 72 «„Das ist kein Schlamm.» pantalla de la tablet: la mancha negra crece en el mapa
shot(83.93, 'F', null, L => { tun({ c: V(MX, 0, 70) }); put(mira, MX, TY, MZ, PI); const t = .3 + L.k * .4; holdTab(mira, L, 'map' + Math.round(t * 20), (c, w, h) => karte(c, w, h, { screen: 1, tide: t, title: 'KEIN SCHLAMM' })); cara(mira, L.T, { expr: 'worried' }); overTab(mira, L, 2.3); }, [[.1, 'alert_beep', .6]]);
// 73 «Das kommt direkt auf unseren Schacht zu.“» la ola negra avanza por el cañón hacia la cámara (hacia el pozo)
shot(84.85, 'Z', null, L => { cyn({ clear: 1, c: cyp(0, 0, 40) }); MUD.set(cyp(0, 8, lerp(-60, 10, L.k)), 40, .9, L.T, { sy: .6, roll: .8 }); fishBy(L, cyp(0, 10, 50), 100, { r: 16, flee: V(0, 0, 1), fk: 10 + L.k * 10 });
  cm([CYX + 4, 14, 90, CYX, 12, 0, 54], [CYX + 3, 13, 84, CYX, 12, 0, 52], L.k); }, [[.1, 'deep_rumble', 1], [.5, 'tension_hit', .7]]);
// ---- sala de control ----
// 74 «Auf dem großen Bildschirm» la sala de control: la pantalla gigante con el mapa, técnicos tecleando
shot(86.53, 'W', null, L => { ctrl({ T: L.T }); CR.BIG.draw('m1', (c, w, h) => karte(c, w, h, { screen: 1, tide: .7, title: 'WASSERWERKE · LAGE' })); airPanels('--', '#2ad8ff'); put(brandt, CRX, 0, -15, 0); actuar(brandt, 0, [[0, { aRx: 1.2, aRz: .1, aRe: .6, headY: .4 }]], { T: L.T }); cara(brandt, L.T, { expr: 'determined' });
  cm([CRX + 2, 10, 36, CRX, 11, -14, 52], [CRX + 1.5, 9.5, 30, CRX, 10.5, -14, 50], L.k); }, [[.1, 'computer_room', .8], [.4, 'keyboard', .6]]);
// 75 «gab Doktor Brandt, die Chefin der Wasserwerke, schon Befehle.» Brandt, delante de la pantalla, da órdenes con el auricular
shot(87.47, 'C', null, L => { ctrl({ T: L.T }); CR.BIG.draw('m1', (c, w, h) => karte(c, w, h, { screen: 1, tide: .7, title: 'WASSERWERKE · LAGE' })); put(brandt, CRX, 0, -15, 0); actuar(brandt, L.lt, [[0, { aRx: 1.9, aRz: -.3, aRe: 2.2, headX: .05 }], [.6, GEST.point]], { T: L.T }); say(brandt, L, 87.47, 89.9, 'determined');
  badge('tag', 'DR. BRANDT', W / 2, H * .14, clamp((L.lt - .4) / .3)); onBody(brandt, 13, 0, .05, 40, L.k, 11, null, 3.6); }, [[.2, 'radio_click', .7]]);
// 76 «„Äußere Filter schließen!» Brandt grita al micro
shot(90.29, 'Z', 'punch', L => { ctrl({ T: L.T }); put(brandt, CRX, 0, -15, 0); actuar(brandt, 0, [[0, { aRx: 1.9, aRz: -.3, aRe: 2.2, lean: .12, headX: .05 }]], { T: L.T }); say(brandt, L, 90.29, 91.3, 'shout'); onFace(brandt, 5, 0, .5, 40, L.k, 4.4); }, [[.05, 'radio_click', .8]]);
// 77 rejillas exteriores del pozo bajan; técnicos pulsan botones
shot(90.85, 'S', null, L => { ctrl({ T: L.T }); const c = TECH[2]; CR.BIG.draw('f1', (c_, w, h) => warnDraw(c_, w, h, 'FILTER SCHLIESSEN', 'AUSSENFILTER 1 – 6', '#2ad8ff', 0)); cm([CRX + 9, 6.6, 3.5, CRX + 9, 4.4, -1, 40], [CRX + 9, 6.4, 3, CRX + 9, 4.4, -1, 38], L.k); }, [[.1, 'button_press', .9], [.4, 'machine_clunk', .7]]);
// 78 «Alle Teams auf ihre Posten!“» en el hangar: la tripulación corre a sus puestos con los cascos
shot(91.40, 'W', null, L => { hang(); for (let i = 0; i < 6; i++) { const c = CREW[i]; put(c, HGX - 30 + i * 6 + L.lt * 9, Math.abs(Math.sin(L.T * 13 + i)) * .35, 14 - (i % 2) * 5, PI / 2 - .3); actuar(c, 0, [[0, runP(L.T, i)]], { T: L.T }); cara(c, L.T + i, { expr: 'determined', mouth: 'o' }); }
  cm([HGX + 10, 8, 34, HGX - 6, 5, 10, 50], [HGX + 12, 8, 32, HGX - 2, 5, 10, 48], L.k); }, [[.05, 'alarm_short', .7], [.2, 'footsteps_run', .9]]);
// 79 «Dann wurde die Warnung rot.» la pantalla gigante se pone roja, giran las alarmas
shot(92.67, 'F', 'punch', L => { ctrl({ T: L.T, alarm: 1, mood: 'shock' }); const b = Math.floor(L.T * 4) % 2; CR.BIG.draw('r' + b, (c, w, h) => warnDraw(c, w, h, 'SCHWARZE FLUT', 'KONTAMINATION · HAUPTSCHACHT', '#ff2a1a', b)); TINT = `rgba(255,0,0,${(.08 + b * .05).toFixed(2)})`;
  cm([CRX, 10, 30, CRX, 12, -20, 54], [CRX, 10.5, 24, CRX, 12.5, -20, 52], L.k); }, [[.0, 'alarm', 1]]);
// 80 «Zwölf Minuten später» reloj: 12 MINUTEN SPÄTER; el pozo en silencio, la nube negra al fondo
shot(93.94, 'I', null, L => { stadt({ c: V(0, 0, -215), s: 80 }); MUD.set(V(0, 20, lerp(-330, -300, L.k)), 40, 1, L.T, { sy: .6 }); cm([30, 30, -170, 0, 24, -260, 52], [28, 30, -176, 0, 24, -260, 50], L.k); badge('gold', '12 MINUTEN SPÄTER', W / 2, H * .14, clamp((L.lt - .05) / .25)); }, [[.05, 'clock_tick', .9]]);
// 81 «traf die schwarze Flut unseren Hauptschacht.» la nube negra golpea la boca del pozo; la cámara tiembla
shot(94.62, 'C', 'punch', L => { stadt({ c: V(0, 0, -215), s: 80 }); MUD.set(V(0, 22, lerp(-280, -236, easeOut(clamp(L.lt / .6)))), 34, 1, L.T * 2, { sy: .8, roll: 1.2 }); SHAKE = clamp(1 - L.lt / 1.2);
  cm([10, 20, -175, 0, 22, -235, 50], [8, 20, -180, 0, 22, -235, 48], L.k); }, [[.3, 'impact_big', 1], [.35, 'rumble', .8]]);
// 82 «Das Sicherheitssystem funktionierte:» pantalla verde SICHERHEITSSYSTEM AKTIV; Brandt asiente
shot(96.54, 'S', null, L => { ctrl({ T: L.T, alarm: 1 }); CR.BIG.draw('ok', (c, w, h) => { ui(c, w, h, 'SICHERHEITSSYSTEM', '#3aff8a', '#021208'); c.fillStyle = '#3aff8a'; c.font = `700 ${h * .22}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('AKTIV ✓', w / 2, h * .55); });
  put(brandt, CRX, 0, -15, 0); actuar(brandt, 0, [[0, { headX: Math.max(0, Math.sin(L.lt * 9)) * .25, aLx: .4, aRx: .4 }]], { T: L.T }); cara(brandt, L.T, { expr: 'determined' }); onBody(brandt, 12, -.15, .08, 42, L.k, 10.5, null, 3.6); }, [[.1, 'confirm_beep', .9]]);
// 83 «Die Tore knallten zu.» las compuertas amarillas se cierran de golpe sobre la boca del pozo
shot(98.05, 'Z', 'punch', L => { stadt({ c: V(0, 0, -215), s: 80 }); const k = clamp((L.lt - .1) / .3); KO.setGate(easeIn(k)); MUD.set(V(0, 22, -250), 30, 1, L.T, { sy: .8 }); SHAKE = k >= 1 ? clamp(1 - (L.lt - .4) / .5) : 0;
  cm([0, 22, -276, 0, 22, -229, 50], [0, 22, -270, 0, 22, -229, 50], L.k); }, [[.38, 'gate_slam', 1], [.4, 'impact_big', .9]]);
// 84 «Und dann wurde alles still.» la sala de control se apaga a media luz; todos quietos, mirando arriba (zoom lento)
shot(99.01, 'B', 'slow', L => { ctrl({ T: 0, mood: 'scared' }); CR.lights(lerp(1, .25, L.k)); hemi.intensity *= lerp(1, .5, L.k); CR.BIG.draw('blank', (c, w, h) => { ui(c, w, h, null); });
  put(brandt, CRX, 0, -15, 0); actuar(brandt, 0, [[0, { headX: -.2, aLx: .2, aRx: .2 }]], { T: 0 }); cara(brandt, L.T, { expr: 'worried' }); cm([CRX, 9, 30, CRX, 9, -14, 52], [CRX, 8.6, 22, CRX, 8, -14, 50], L.k, easeIn); }, [[.1, 'power_down', 1]]);
// 85 «Die Pumpen blieben stehen,» el ventilador del pozo se frena hasta pararse
shot(100.28, 'S', null, L => { stadt({ c: V(0, 0, -215), s: 60 }); KO.setGate(1); KO.FAN.userData.speed = lerp(3, 0, clamp(L.k * 1.4)); KO.FAN.rotation.z = 0; cm([0, 30, -170, 0, 22, -214, 46], [0, 29, -176, 0, 22, -214, 44], L.k); }, [[.05, 'pump_stop', 1]]);
// 86 «die Wasserreiniger blieben stehen,» las ventanas del Wasserwerk se apagan una a una
shot(101.50, 'W', null, L => { stadt({ c: V(-60, 0, -200), s: 50 }); wwLights(clamp(1 - L.k * 1.6)); cm([-44, 14, -160, -60, 12, -200, 44], [-46, 13, -166, -60, 12, -200, 42], L.k); }, [[.05, 'machine_stop', 1]]);
// 87 «und auch die Maschinen, die unseren Sauerstoff machen.» en el Sauerstoffwerk: las burbujas se paran, luces rojas
shot(102.66, 'C', null, L => { o2w(L.T); SA.run(clamp(1 - L.k * 1.5)); SA.lights(lerp(1, .3, L.k)); const c = put(CREW[1], SAX - 6, 0, 4, PI - .4); actuar(c, 0, [[0, GEST.hands_head]], { T: L.T }); cara(c, L.T, { expr: 'shock' });
  cm([SAX - 2, 8, 30, SAX - 6, 8, -4, 46], [SAX - 2, 8.5, 26, SAX - 6, 9, -4, 44], L.k); }, [[.05, 'machine_stop', 1], [.4, 'gasp', .6]]);
// 88 «Auf jedem Bildschirm der Stadt» la pantalla pública del túnel se enciende; la gente se para a mirarla
shot(104.94, 'R', null, L => { tun({ c: V(-40, 0, 70) }); tScreen('n90', (c, w, h) => bigNum(c, w, h, 90, 'MINUTEN NOTLUFT', '#ff3a2a', { size: .5 })); for (let i = 0; i < 5; i++) { const c = BG[i + 2]; put(c, -46 + i * 3, TY, 72 + (i % 2) * 2, PI + (i - 2) * .1); actuar(c, 0, [[0, i % 2 ? GEST.shock : { headX: -.2 }]], { T: L.T }); cara(c, L.T + i, { expr: 'shock' }); }
  cm([-40, 6, 76, -40, 9, 65, 50], [-40, 6.5, 79, -40, 9, 65, 50], L.k); }, [[.1, 'screen_on', .9], [.5, 'crowd_gasp', .7]]);
// 89 «eine einzige Zahl:» en la cocina, la tablet de casa también muestra el número; Lotte la mira
shot(106.44, 'S', null, L => { kueche(); sit(lotte, HX + 8, 2.75, HZ + 6.2, PI, L, { aRx: .9, aLx: .9, aLe: 1.3, aRe: 1.3, headX: .3 }); cara(lotte, L.T, { expr: 'scared' }); show(TAB, HX + 8, 4.7, HZ + 3.6, PI); TAB.rotation.x = -1.1; TAB.draw('n90', (c, w, h) => bigNum(c, w, h, 90, 'MIN NOTLUFT', '#ff3a2a'));
  cm([HX + 8.2, 7.6, HZ - 1.8, HX + 8, 4.6, HZ + 4, 38], [HX + 8.2, 7.2, HZ - .8, HX + 8, 4.6, HZ + 4, 36], L.k); }, [[.1, 'alert_beep', .8]]);
// 90 «Neunzig Minuten Notluft.» zoom lento a la pantalla gigante: 90
shot(107.04, 'B', 'slow', L => { ctrl({ T: L.T, alarm: 1, mood: 'scared' }); CR.BIG.draw('n90', (c, w, h) => bigNum(c, w, h, 90, 'MINUTEN NOTLUFT', '#ff3a2a')); airPanels(90); cm([CRX, 12, 20, CRX, 13, -25, 52], [CRX, 13, 0, CRX, 13, -25, 46], L.k, easeIn); }, [[.05, 'heartbeat', .8]]);
