// ---------- c: patios, vías, tranvía y el hombre de enfrente (47,76 – 67,16 s) ----------
function hoodOn(ch) { ch.props.hood.visible = true; ch.props.muetze.visible = false; }
const sneakP = (T, i = 0) => { const p = Math.sin(T * 7 + i); return { crouch: .35, lean: .35, aLx: .6 + p * .3, aRx: .6 - p * .3, aLe: 1.1, aRe: 1.1, lLx: -p * .5, lRx: p * .5, lLk: .6 + Math.max(0, p) * .6, lRk: .6 + Math.max(0, -p) * .6, headX: -.1 }; };
function sneak(ch, L, x, z, ry, sp = 1.6, o = {}) { const d = sp * L.lt; put(ch, x + Math.sin(ry) * d, o.y ?? 0, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...sneakP(L.T), headY: Math.sin(L.T * 2.2) * .5, ...(o.pose || {}) }]], { T: L.T }); cara(ch, L.T, { expr: o.expr || 'worried', mouth: 'flat' }); return ch; }
// tranvía: Greta sentada (BAX - 3.4, z = -2.6, mira a +z) y el hombre enfrente (z = +2.6, mira a -z)
const GS = [BAX - 3.4, 2.3, -1.69], MS = [BAX - 3.4, 2.3, 1.69];
function gretaSitzt(L, p = {}, expr = 'worried', ex = {}) { sit(gretaM, GS[0], GS[1], GS[2], 0, L, { aLx: .9, aRx: .9, aLe: .9, aRe: .9, aLz: .15, aRz: -.15, ...p }); hoodOn(gretaM); cara(gretaM, L.T, { expr, ...ex }); }
function mannSitzt(L, p = {}, expr = 'sus', ex = {}) { sit(mann, MS[0], MS[1], MS[2], PI, L, { aLx: .7, aRx: .7, aLe: 1, aRe: 1, ...p }); cara(mann, L.T, { expr, ...ex }); }
function pasajeros(L) { const seats = [[BAX + 3.4, 12.6, PI], [BAX + 3.4, 5.46, 0], [BAX - 3.4, 8.84, PI], [BAX + 3.4, -15.99, 0]]; seats.forEach(([x, z, ry], i) => { sit(NB[20 + i], x, 2.3, z, ry, L, { headX: .3, aLx: .8, aRx: .8, aLe: 1.2, aRe: 1.2 }); cara(NB[20 + i], L.T, { expr: i % 2 ? 'tired' : 'neutral', eyes: i % 2 ? 'closed' : undefined }); }); }

// 40 «Also meidet Greta die Straßen.»: en la acera, Greta ve una patrulla al fondo, da media vuelta y se mete en un portal oscuro
shot(47.76, 'W', null, L => { strasse(L, 'dusk'); const k = clamp(L.lt / .7); const c = walk(gretaM, L, 4, 15.5, lerp(PI / 2, -PI / 2 + .6, k), k < 1 ? 0 : 2.6, 0, { y: SW, expr: 'worried' }); hoodOn(gretaM);
  for (let i = 0; i < 2; i++) pose(WA[i], 30 + i * 4, SW, 15 + i, -PI / 2, L, { aRx: .5 }, 'sus'); show(CARS[0], 36, 0, 8, -.2); CARS[0].userData.set(L.T);
  const gp = gretaM.root.position; cm([gp.x + 11, 5.4, gp.z - 8, gp.x, 3, gp.z, 46], [gp.x + 9.5, 5.2, gp.z - 7.4, gp.x, 3, gp.z, 44], L.k); }, [[0, 'footsteps_fast', .7], [.3, 'siren_far', .5]]);
// 41 «Sie schleicht durch Hinterhöfe»: patio trasero de noche: se agacha entre cubos de basura y ropa tendida, charcos
shot(49.36, 'S', null, L => { hinterhof(L, 'night'); sneak(gretaM, L, HX - 2, 12, PI, 2.4); hoodOn(gretaM); lp(0, HX + 8, 14, 0, 70, 0xffc880, 50); lp(1, HX - 8, 14, -20, 50, 0xa8c8ff, 50);
  const p = gretaM.root.position; cm([p.x + 6, 4, p.z - 9, p.x, 2.6, p.z, 46], [p.x + 5, 3.6, p.z - 8, p.x, 2.6, p.z, 44], L.k); }, [[0, 'sneak_steps', .8], [.4, 'cat_meow', .4]]);
// 42 «bis zu den Gleisen,»: llega a la valla; detrás, las vías del tren; se cuela por un hueco
shot(50.58, 'Z', null, L => { hinterhof(L, 'night'); const k = clamp(L.lt / 1); sneak(gretaM, { ...L, lt: k * .9 }, HX + 2, -80, PI, 6); hoodOn(gretaM); lp(0, HX, 10, -92, 80, 0xa8c8ff, 60);
  cm([HX - 6, 5, -66, HX + 2, 2.6, -90, 46], [HX - 5, 4.6, -70, HX + 2, 2.6, -92, 44], L.k); badge('tag', 'GLEISE', W / 2, H * .16, (L.lt - .3) * 4, 1, .8); }, [[0, 'fence_rattle', .8], [.5, 'gravel_steps', .6]]);
// 43 «weit weg von allen Menschen,»: plano aéreo: una figurita diminuta camina sola entre las vías; la ciudad iluminada a lo lejos
shot(51.64, 'W', null, L => { hinterhof(L, 'night'); walk(gretaM, L, HX - 40, -104, PI / 2, 3, 0, { expr: 'sad' }); hoodOn(gretaM); lp(0, HX - 30, 20, -104, 120, 0xa8c8ff, 90);
  cm([HX - 70, 50, -60, HX - 34, 0, -104, 44], [HX - 60, 46, -66, HX - 30, 0, -104, 42], L.k); }, [[0, 'wind_night', .7]]);
// 44 «und steigt in die Straßenbahn.»: la parada: el tranvía amarillo llega; Greta sube por la puerta iluminada
shot(53.16, 'C', null, L => { strasse(L, 'night'); show(BAHN_X, lerp(80, 66, easeOut(clamp(L.lt / .6))), 0, -3, -PI / 2, 1.6); const k = clamp((L.lt - .2) / .8); walk(gretaM, { ...L, lt: k * .9 }, 56, -13.5, 0, 3, 0, { expr: 'worried', y: SW }); hoodOn(gretaM);
  cm([42, 5.4, -17.5, 58, 3.5, -8, 46], [43, 5.2, -17, 58, 3.5, -8, 44], L.k); }, [[0, 'tram_bell', .9], [.3, 'tram_door', .7]]);
// 45 «Doch der Mann gegenüber»: dentro del tranvía: Greta sentada; frente a ella, el hombre de abrigo gris la mira
shot(54.34, 'W', null, L => { bahnS(L); pasajeros(L); gretaSitzt(L, { headX: .3 }); mannSitzt(L, { headX: .15 }, 'sus', { mouth: 'flat' });
  cm([BAX + 4.7, 3.9, 1, BAX - 3.4, 3.3, 0, 52], [BAX + 4.5, 3.8, .6, BAX - 3.4, 3.3, 0, 50], L.k); }, [[0, 'tram_rumble', .8]]);
// 46 «starrt viel zu lange»: primer plano del hombre: no parpadea; zoom lento
shot(55.38, 'I', 'slow', L => { bahnS(L); gretaSitzt(L); mannSitzt(L, { headX: .25 }, 'sus', { eyes: 'squint', mouth: 'flat', noBlink: true }); const h = hp(mann);
  cm([BAX + 1.8, 4, -1.6, h.x, h.y, h.z, 48], [BAX + 1, 3.9, -1, h.x, h.y, h.z, 42], L.k); }, []);
// 47 «auf ihre Hände.»: sus manos sobre las rodillas (finas, con las uñas cuidadas), vistas por encima del hombro de él
shot(56.38, 'S', null, L => { bahnS(L); gretaSitzt(L, { aLx: .95, aRx: .95, aLe: 1.1, aRe: 1.1, aLz: .05, aRz: -.05 }); mannSitzt(L, { headX: .45 }, 'sus');
  const h = wpos(gretaM.aL.hand).lerp(wpos(gretaM.aR.hand), .5); cm([BAX + .8, 4.6, 1.4, h.x, h.y, h.z, 46], [BAX + .5, 4.4, 1.2, h.x, h.y, h.z, 42], L.k); DOF = .4; }, [[0, 'heartbeat', .6]]);
// 48 «Auf ihre zarten Handgelenke.»: primerísimo plano de las muñecas delgadas; latido en rojo
shot(57.29, 'Z', 'slow', L => { bahnS(L); gretaSitzt(L, { aLx: .95, aRx: .95, aLe: 1.1, aRe: 1.1, aLz: .05, aRz: -.05 }); mannSitzt(L, { headX: .45 }, 'sus');
  const h = wpos(gretaM.aR.hand); cm([BAX + .6, 4.4, 1.4, h.x, h.y, h.z, 46], [BAX + .3, 4.2, 1.2, h.x, h.y, h.z, 42], L.k); DOF = .5; pulse(L.T, .45); }, [[0, 'heartbeat', .9]]);
// 49 «Ganz langsam zieht sie die Ärmel darüber»: las mangas de la parka bajan despacio hasta tapar las manos
shot(58.78, 'F', null, L => { bahnS(L); gretaSitzt(L, { aLx: .95, aRx: .95, aLe: 1.1, aRe: 1.1, aLz: .05, aRz: -.05 }, 'worried'); mannSitzt(L, { headX: .45 }, 'sus'); const k = easeInOut(clamp(L.lt / 2));
  for (const cf of [gretaM.props.cuffsL, gretaM.props.cuffsR]) { cf.visible = true; cf.position.y = lerp(1.4, .35, k); }
  const h = wpos(gretaM.aL.hand).lerp(wpos(gretaM.aR.hand), .5); cm([BAX + .4, 4.4, 1.3, h.x, h.y, h.z, 44], [BAX + .1, 4.2, 1.1, h.x, h.y, h.z, 40], L.k); DOF = .4; }, [[0, 'cloth_slide', .8]]);
// 50 «und dreht den Kopf zum Fenster.»: plano de frente: gira la cabeza hacia la ventana; las luces de la ciudad pasan
shot(61.15, 'R', null, L => { bahnS(L); pasajeros(L); const k = easeInOut(clamp(L.lt / .8)); gretaSitzt(L, { headY: lerp(0, -1.0, k), headX: .1 }, 'worried'); for (const cf of [gretaM.props.cuffsL, gretaM.props.cuffsR]) cf.visible = true; mannSitzt(L, { headX: .3 }, 'sus');
  const h = hp(gretaM); cm([BAX + 4.6, 4, -2.8, h.x, h.y - .3, h.z, 44], [BAX + 4.4, 3.9, -2.4, h.x, h.y - .3, h.z, 40], L.k); }, [[0, 'tram_rumble', .7]]);
// 51 «Nächste Haltestelle.»: la pantalla del tranvía: NÄCHSTE HALTESTELLE (naranja); gong
shot(62.84, 'C', 'punch', L => { bahnS(L); pasajeros(L); gretaSitzt(L, { headY: -1 }); mannSitzt(L); cm([BAX, 4.2, -9.6, BAX, 5.5, -19.3, 50], [BAX, 4.3, -10.6, BAX, 5.5, -19.3, 48], L.k); }, [[0, 'gong', .9]]);
// 52 «Er steht auf…»: el hombre se levanta despacio, sin dejar de mirarla (plano desde abajo, desde ella)
shot(63.77, 'S', 'slow', L => { bahnS(L); gretaSitzt(L, { headY: -.6, headX: -.2 }, 'scared', { mouth: 'flat' }); const k = easeInOut(clamp(L.lt / .5));
  put(mann, MS[0], lerp(sitY(mann, MS[1]), 0, k), MS[2] + k * .6, PI); actuar(mann, 0, [[0, { lLx: lerp(1.5, 0, k), lRx: lerp(1.5, 0, k), lLk: lerp(1.5, 0, k), lRk: lerp(1.5, 0, k), headX: .35, aLx: .3, aRx: .3 }]], { T: L.T, weight: false }); cara(mann, L.T, { expr: 'sus', eyes: 'squint', mouth: 'flat' });
  const h = hp(mann); cm([BAX + 2, 2.8, -1.6, h.x, h.y - .4, h.z, 52], [BAX + 1.8, 2.8, -1.4, h.x, h.y - .2, h.z, 50], L.k); }, [[0, 'seat_creak', .8]]);
// 53 «und steigt aus.»: exterior: el tranvía en la parada; el hombre baja y se queda en el andén mirando; el tranvía arranca
shot(64.33, 'W', null, L => { strasse(L, 'night'); show(BAHN_X, lerp(66, 54, easeIn(clamp((L.lt - .3) / .8))), 0, -3, -PI / 2, 1.6); walk(mann, L, 58, -7.4, PI, 2.4, 0, { expr: 'sus' });
  cm([46, 5, -17.5, 58, 3.5, -9, 44], [47, 5, -17, 58, 3.5, -9, 42], L.k); }, [[0, 'tram_door', .8], [.5, 'tram_leave', .7]]);
// 54 «Ihr Herz hämmert bis zum Hals.»: primer plano de Greta: sudor, respiración agitada; latido rojo
shot(65.45, 'Z', 'slow', L => { bahnS(L); gretaSitzt(L, { headX: .05 }, 'scared', { mouth: Math.sin(L.T * 10) > 0 ? 'o' : 'flat' }); sweat(gretaM, L.T, 2); const h = hp(gretaM); cm([BAX + 1.4, 3.9, 1.4, h.x, h.y, h.z, 46], [BAX + .6, 3.8, .8, h.x, h.y, h.z, 40], L.k); pulse(L.T, .6); }, [[0, 'heartbeat_fast', 1]]);
