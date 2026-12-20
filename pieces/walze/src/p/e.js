// ===== E: la confesión, la votación, Silvester y el epílogo (349 – 481,6 s) =====
// la gente al pie del Rodelberg mirando hacia la Schanze
const hillCrowd = (L, n = 24, o = {}) => crowdAt(L, RBX, 44, n, 6, 22, o.seed ?? 5, { list: [...KIDS, ...ELT], mode: o.mode ?? 'idle', expr: o.expr, face: V(RBX, 40, -50), full: true, avoid: o.avoid ?? [] });
const STEP = i => RB.STEPS[Math.max(0, Math.min(30, i - 1))];
const climb = (L, i, o = {}) => { const s = STEP(i); put(theo, s.x, s.y, s.z, PI); const p = Math.sin(L.T * 7); actuar(theo, 0, [[0, { aLx: 1.6 + p * .3, aRx: 1.2 - p * .3, aLz: .5, aLe: .4, lLx: p * .6, lRx: -p * .6, lLk: .4 + Math.max(0, p) * .6, lRk: .4 + Math.max(0, -p) * .6, lean: .15 }]], { T: L.T, extra: o.shiver ? shiver(L.T, 1.4) : {} }); cara(theo, L.T, { expr: o.expr ?? 'determined', mouth: o.mouth }); breath(theo, L); return s; };
// 318 «Am Morgen war die ganze Stadt» amanece: el Rodelberg lleno de gente
shot(349.22, 'W', null, L => { rbSet(); hillCrowd(L, 28, { mode: i => ['idle', 'talk', 'idle', 'wave'][i % 4] }); cm([RBX + 30, 18, 90, RBX, 10, 20, 52], [RBX + 26, 18, 86, RBX, 10, 20, 50], L.k); }, [[.1, 'crowd_murmur', .8], [.5, 'church_bell', .6]]);
// 319 «am Rodelberg, um den König zu» Jonte con su maleta junto al tío, en medio de la gente
shot(350.3, 'S', null, L => { rbSet({ c: JP }); put(jonte, JP.x, 0, JP.z, PI * .1); actuar(jonte, 0, [[0, GEST.slump]], { T: L.T }); cara(jonte, L.T, { expr: 'sad' }); show(KOFFER, JP.x + 1.6, 0, JP.z + .6, 0, 1); put(onkel, JP.x + 4, 0, JP.z - 1, -.4); cara(onkel, L.T, { expr: 'happy' }); actuar(onkel, 0, [[0, { aRx: .4, aRz: .3 }]], { T: L.T });
  onBody(jonte, 15, .2, .12, 42, L.k, 13); }, [[.1, 'crowd_murmur', .6]]);
// 320 «verabschieden.» la gente le dice adiós con pena
shot(351.8, 'C', null, L => { rbSet({ c: JP }); crowdAt(L, JP.x, JP.z, 10, 5, 10, 6, { mode: 'wave', face: V(JP.x, 3, JP.z), full: true, avoid: [[JP.x, JP.z]] }); put(jonte, JP.x, 0, JP.z, 0); cara(jonte, L.T, { expr: 'sad' }); cm([JP.x - 6, 9, JP.z + 16, JP.x, 3, JP.z, 46], [JP.x - 5, 9, JP.z + 14, JP.x, 3, JP.z, 44], L.k); }, [[.1, 'sad_pad', .6]]);
// 321 «Einem Kind mit rosa Fahrradhelm hört» Theo intenta hablar con un adulto: nadie le hace caso
shot(352.44, 'W', null, L => { rbSet({ c: V(RBX + 6, 0, 50) }); put(theo, RBX + 6, 0, 52, PI * .8); actuar(theo, 0, [[0, { aRx: 2.4, aRz: .3, aRe: .4 }]], { T: L.T }); talk(theo, L.T, L.t0, L.t0 + 1, 'worried'); for (let i = 0; i < 3; i++) { const c = ELT[i]; put(c, RBX + 3 + i * 3, 0, 48 - (i % 2), PI); cara(c, L.T + i, { expr: 'neutral' }); actuar(c, 0, [[0, {}]], { T: L.T }); }
  cm([RBX + 1, 5, 42, RBX + 5, 4, 50, 44], [RBX + 1.5, 5, 43, RBX + 5, 4, 50, 42], L.k); }, [[.1, 'crowd_murmur', .7]]);
// 322 «keiner zu.» todos le dan la espalda; Theo baja la mano
shot(353.9, 'C', null, L => { rbSet({ c: V(RBX + 6, 0, 50) }); put(theo, RBX + 6, 0, 52, PI); actuar(theo, 0, [[0, GEST.slump]], { T: L.T }); cara(theo, L.T, { expr: 'sad' }); onFace(theo, 6, 0, 0, 40, L.k); }, [[.1, 'sigh', .6]]);
// 323 «Also ging ich an den einzigen» Theo mira hacia la Schanze, decidido
shot(354.48, 'Z', null, L => { rbSet(); put(theo, RBX - 14, RB.hgt(32), 32, PI); actuar(theo, 0, [[0, { headX: -.4, ...GEST.fists }]], { T: L.T }); cara(theo, L.T, { expr: 'determined' }); cm([RBX - 12, RB.hgt(32) + 3.4, 37, RBX - 14, 30, -50, 50], [RBX - 12.4, RB.hgt(32) + 3.4, 36, RBX - 14, 32, -50, 48], L.k); }, [[.1, 'whoosh_up', .6]]);
// 324 «Ort, auf den alle schauen.» la Schanze, arriba, contra el cielo
shot(355.6, 'R', null, L => { rbSet(); cm([RBX + 8, RB.hgt(-30) + 4, -30, RBX, RB.hgt(-58) + 6, -58, 48], [RBX + 7, RB.hgt(-34) + 5, -34, RBX, RB.hgt(-58) + 6, -58, 46], L.k); }, [[.1, 'wind_howl', .7]]);
// 325 «Einunddreißig Stufen aus Eis.» Theo pone el pie en el primer escalón; la gente se gira
shot(356.52, 'W', 'slow', L => { rbSet(); climb(L, 1); hillCrowd(L, 16, { mode: 'point' }); const s = STEP(1); cm([s.x + 10, s.y + 6, s.z + 16, s.x, s.y + 3, s.z - 6, 48], [s.x + 6, s.y + 4, s.z + 10, s.x, s.y + 3, s.z - 6, 44], L.k, easeIn); badge('cyan', '31', W * .78, H * .26, clamp((L.lt - .3) / .3)); }, [[.1, 'crowd_gasp', .7]]);
// 326 «Eins, zwei, drei.» sube rápido: 1, 2, 3
shot(358.15, 'S', null, L => { rbSet(); const n = 1 + Math.floor(clamp(L.k) * 2.99); const s = climb(L, n); onBody(theo, 10, -.5, .12, 42, L.k, 9); badge('cyan', String(n), W * .78, H * .3, 1); }, [[.05, 'step_ice', .8], [.4, 'step_ice', .8], [.75, 'step_ice', .8]]);
// 327 «Persönlicher Rekord.» Theo se para, sorprendido de sí mismo, sonríe
shot(359.29, 'C', null, L => { rbSet(); climb(L, 3, { expr: 'happy', mouth: 'open_smile' }); onFace(theo, 5.6, .3, 0, 40, L.k); badge('gold', 'REKORD!', W / 2, H * .2, clamp(L.lt / .3)); }, [[.1, 'ding_good', .7]]);
// 328 «Vier.»
shot(360.27, 'F', null, L => { rbSet(); climb(L, 4); onBody(theo, 10, -.4, .12, 42, L.k, 9); badge('cyan', '4', W * .78, H * .3, 1); }, [[.05, 'step_ice', .9]]);
// 329 «Bei elf fiel ein Eiszapfen direkt» en el escalón 11 un carámbano se suelta de la barandilla y cae
shot(360.51, 'W', null, L => { rbSet(); const s = climb(L, 11, { expr: 'worried', shiver: 1 }); const k = clamp((L.lt - .6) / .5); show(ICIC[0], s.x + .2, lerp(s.y + 12, s.y + 5.2, easeIn(k)), s.z, 0, 1.3); cm([s.x + 9, s.y + 5, s.z + 8, s.x, s.y + 5, s.z, 44], [s.x + 8, s.y + 5, s.z + 7, s.x, s.y + 5, s.z, 42], L.k); badge('cyan', '11', W * .78, H * .3, 1); }, [[.5, 'ice_crack', 1]]);
// 330 «auf meinen Kopf.» ¡CLONC! el carámbano se rompe sobre el casco rosa
shot(362.2, 'F', 'punch', L => { rbSet(); const s = climb(L, 11, { expr: 'shock', mouth: 'o' }); dust(hp(theo).add(V(0, 1.4, 0)), L.t0, L.T, 10, .6); onFace(theo, 5, .2, .6, 40, L.k); badge('cyan', 'KLONK!', W / 2, H * .2, clamp(L.lt / .15)); }, [[0, 'helmet_bonk', 1], [.05, 'ice_shatter', .9]]);
// 331 «Zum ersten Mal hat mein Helm» Theo se toca el casco, intacto, y sonríe
shot(363.08, 'C', null, L => { rbSet(); const s = STEP(11); put(theo, s.x, s.y, s.z, PI * .2); actuar(theo, 0, [[0, { aRx: 2.6, aRe: 2.2, aRz: -.4 }]], { T: L.T }); grin(theo, L.T); onFace(theo, 5.4, 0, 0, 40, L.k); }, [[.1, 'knock_helmet', .8]]);
// 332 «etwas getan.» ✔
shot(363.86, 'Z', null, L => { rbSet(); const s = STEP(11); put(theo, s.x, s.y, s.z, PI * .2); actuar(theo, 0, [[0, { aRx: 1.6, aRe: 1.9, aRz: -.2 }]], { T: L.T }); grin(theo, L.T); onFace(theo, 5, 0, .4, 40, L.k); badge('green', '✔ HELM', W / 2, H * .2, clamp(L.lt / .2)); }, [[.05, 'ding_good', .7]]);
// 333 «Einunddreißig.» Theo llega arriba, jadeando, junto a la bandera
shot(364.4, 'R', null, L => { rbSet(); const p = TOP(); put(theo, p.x - 2, p.y, p.z + 4, 0); actuar(theo, 0, [[0, { lean: .25, headX: -.1, aLx: .4, aRx: .4, crouch: .1 }]], { T: L.T }); cara(theo, L.T, { expr: 'tired', mouth: 'o' }); breath(theo, L); onBody(theo, 12, .4, .1, 44, L.k, 10); badge('cyan', '31', W * .78, H * .26, 1); }, [[.1, 'pant', .9]]);
// 334 «Von oben sieht man alles.» desde la Schanze: el pueblo entero, nevado, al fondo
shot(365.41, 'W', null, L => { rbSet(); const p = TOP(); cm([p.x - 2, p.y + 4, p.z + 6, p.x, p.y - 20, p.z + 120, 56], [p.x - 2, p.y + 5, p.z + 8, p.x, p.y - 20, p.z + 120, 54], L.k); }, [[.1, 'wind_howl', .8]]);
// 335 «Die schiefen Tannen, den Traktor mit» abajo, los abetos torcidos y el tractor con el trineo
shot(366.62, 'S', null, L => { stSet({ day: true }); show(TRAKTOR, -6, 0, 38, PI / 2); cm([-30, 90, 70, -20, 4, 20, 50], [-28, 88, 66, -16, 4, 20, 48], L.k); }, [[.1, 'tractor', .5]]);
// 336 «dem Schlitten, den großen Baum.» el gran árbol visto desde arriba
shot(367.92, 'Z', null, L => { stSet({ day: true }); cm([24, 70, 50, 0, 14, 0, 50], [22, 68, 46, 0, 14, 0, 48], L.k); }, [[.1, 'chime', .5]]);
// 337 «Und die ganze Stadt, die zu» la multitud desde arriba, mirando hacia él
shot(369.01, 'C', null, L => { rbSet(); hillCrowd(L, 30, { mode: 'idle' }); const p = TOP(); cm([p.x, p.y + 8, p.z + 6, RBX, 0, 44, 50], [p.x, p.y + 7, p.z + 8, RBX, 0, 44, 46], L.k); }, [[.1, 'crowd_murmur', .6]]);
// 338 «mir hochschaut.» primeros planos de caras mirando arriba
shot(370.1, 'F', null, L => { rbSet({ c: V(RBX, 0, 44) }); [KIDS[3], lotta, mama, ELT[2]].forEach((c, i) => { put(c, RBX - 5 + i * 3.4, 0, 46 + (i % 2), PI); actuar(c, 0, [[0, { headX: -.6 }]], { T: L.T }); cara(c, L.T + i, { expr: 'shock', mouth: 'o' }); }); cm([RBX, 4.4, 33, RBX, 4, 46, 50], [RBX, 4.4, 34, RBX, 4, 46, 48], L.k); }, [[.1, 'crowd_gasp', .6]]);
// 339 «Ganz unten stand schon Jontes Onkel» el tío, con camisa hawaiana y la maleta, mirando el reloj
shot(370.75, 'W', null, L => { rbSet({ c: JP }); put(onkel, JP.x + 2, 0, JP.z, -.3); actuar(onkel, 0, [[0, { aLx: 1.4, aLe: 1.9, aLz: -.3, headX: .4 }]], { T: L.T }); cara(onkel, L.T, { expr: 'neutral' }); show(KOFFER, JP.x + 4, 0, JP.z + .6, 0, 1); breath(onkel, L); onBody(onkel, 12, 0, .12, 42, L.k, 10); }, [[.1, 'watch_tick', .8]]);
// 340 «mit dem Koffer.» la maleta y el billete «ABFAHRT 8:00»
shot(372.5, 'C', null, L => { rbSet({ c: JP }); show(KOFFER, JP.x + 4, 0, JP.z + .6, 0, 1.2); show(TICKET, JP.x + 4, 3.4, JP.z + 1.3, 0, .6); cm([JP.x + 4.4, 3.8, JP.z + 6, JP.x + 4, 2.6, JP.z + .6, 40], [JP.x + 4.4, 3.6, JP.z + 5.4, JP.x + 4, 2.6, JP.z + .6, 38], L.k); }, [[.1, 'clock_tick', .8]]);
// 341 «„Es war nicht Jonte.» Theo grita desde la Schanze, las manos en la boca
const shout = (L, ex = {}) => { const p = TOP(); put(theo, p.x - 1, p.y, p.z + 5, 0); actuar(theo, 0, [[0, { aLx: 2.2, aRx: 2.2, aLe: 2.2, aRe: 2.2, aLz: -.3, aRz: -.3, lean: .2, ...ex }]], { T: L.T }); talk(theo, L.T, L.t0, L.t1, 'shout'); breath(theo, L); };
shot(373.24, 'Z', 'punch', L => { rbSet(); shout(L); onBody(theo, 11, 0, .1, 42, L.k, 9); }, [[0, 'impact', .6], [.1, 'echo_shout', .5]]);
// 342 «Ich war's.» Theo se señala el pecho
shot(374.21, 'C', null, L => { rbSet(); shout(L, { aLx: .4, aLe: .4, aLz: .1, aRx: 1.3, aRz: -.5, aRe: 1.9 }); onFace(theo, 5.4, 0, 0, 40, L.k); }, [[.1, 'tap_chest', .8]]);
// 343 «Ich habe die rote Kugel aufgehängt.» abajo, Jonte levanta la cabeza
shot(374.82, 'W', null, L => { rbSet({ c: JP }); put(jonte, JP.x, 0, JP.z, PI * .9); actuar(jonte, 0, [[0, { headX: -.5 }]], { T: L.T }); cara(jonte, L.T, { expr: 'shock', mouth: 'o' }); hillCrowd(L, 12, { mode: 'idle', avoid: [[JP.x, JP.z]] }); cm([JP.x + 3, 3, JP.z - 7, JP.x, 4.6, JP.z, 44], [JP.x + 2.6, 3, JP.z - 6, JP.x, 4.6, JP.z, 42], L.k); }, [[.1, 'crowd_gasp', .8]]);
// 344 «Ich kann Rot und Grün nicht» Theo levanta dos bolas, una en cada mano
shot(376.23, 'S', null, L => { rbSet(); shout(L, { aLx: 2.4, aLz: .5, aLe: .2, aRx: 2.4, aRz: .5, aRe: .2 }); inHand(KUG[1], theo, 'L', [0, .3, 0], 1); inHand(KUG[0], theo, 'R', [0, .3, 0], 1); onBody(theo, 10, 0, .1, 42, L.k, 8.6, null, 4); }, [[.1, 'glass_clink', .7]]);
// 345 «unterscheiden.» la misma imagen en la vista de Theo: dos bolas iguales
shot(377.3, 'F', null, L => { rbSet(); pov(); shout(L, { aLx: 2.4, aLz: .5, aLe: .2, aRx: 2.4, aRz: .5, aRe: .2 }); inHand(KUG[1], theo, 'L', [0, .3, 0], 1); inHand(KUG[0], theo, 'R', [0, .3, 0], 1); onBody(theo, 9, 0, .1, 42, L.k, 8, null, 4.4); }, [[.05, 'tension_low', .6]]);
// 346 «Ich wusste es nicht.“» la gente murmura, mamá se tapa la boca
shot(377.99, 'C', null, L => { rbSet({ c: V(RBX, 0, 46) }); put(mama, RBX, 0, 46, PI); actuar(mama, 0, [[0, GEST.hands_face]], { T: L.T }); cara(mama, L.T, { expr: 'shock' }); hillCrowd(L, 10, { mode: 'shock', avoid: [[RBX, 46]] }); onFace(mama, 6, 0, 0, 40, L.k); }, [[.1, 'crowd_gasp', .8]]);
// 347 «Von der Schanze läuft man nicht» Theo mira la rampa empinada
shot(378.92, 'Z', 'slow', L => { rbSet(); const p = TOP(); put(theo, p.x, p.y, p.z + 4, 0); actuar(theo, 0, [[0, { headX: .5 }]], { T: L.T, extra: shiver(L.T, 2) }); cara(theo, L.T, { expr: 'worried', mouth: 'grimace' }); cm([p.x, p.y + 7, p.z - 2, p.x, 0, p.z + 60, 50], [p.x, p.y + 5, p.z + 2, p.x, 0, p.z + 60, 42], L.k, easeIn); }, [[.1, 'gulp', .8]]);
// 348 «runter.»
shot(379.92, 'C', null, L => { rbSet(); cm([RBX + 3, RB.hgt(-48) + 7, -48, RBX, 0, 50, 52], [RBX + 3, RB.hgt(-46) + 7, -46, RBX, 0, 50, 50], L.k); }, [[.1, 'wind_howl', .7]]);
// 349 «So ist das Gesetz.» el pergamino del GESETZ
shot(380.42, 'F', null, L => { rbSet({ c: V(RBX + 10, 0, 40) }); show(GESETZ, RBX + 10, 5, 40, -.2); cm([RBX + 11.4, 5, 47, RBX + 10, 5, 40, 40], [RBX + 11.2, 5, 46, RBX + 10, 5, 40, 38], L.k); }, [[.1, 'paper_unroll', .7]]);
// 350 «Also setzte ich mich auf den» Theo se sienta en el trineo, al borde de la rampa
shot(381.41, 'W', null, L => { rbSet(); const p = TOP(); put(theo, p.x, p.y - .9, p.z + 8, 0); actuar(theo, 0, [[0, { ...sitPose(), aLx: 1.2, aRx: 1.2, aLe: .4, aRe: .4 }]], { T: L.T, weight: false }); cara(theo, L.T, { expr: 'worried' }); show(SLED, p.x, p.y - .6, p.z + 8, 0, 1); onBody(theo, 15, .3, .15, 44, L.k, 13, null, 1.8); }, [[.2, 'sled_creak', .8]]);
// 351 «Schlitten, kniff die Augen zu und» ojos apretados
shot(382.5, 'C', null, L => { rbSet(); const p = TOP(); put(theo, p.x, p.y - .9, p.z + 8, 0); actuar(theo, 0, [[0, { ...sitPose(), aLx: 1.2, aRx: 1.2 }]], { T: L.T, weight: false }); cara(theo, L.T, { eyes: 'closed', mouth: 'grimace', noBlink: true }); onFace(theo, 5, 0, 0, 40, L.k); }, [[.1, 'inhale', .8]]);
// 352 «fuhr los.» el trineo empieza a deslizarse
shot(383.6, 'S', null, L => { rbSet(); const p = TOP(); const z = p.z + 8 + L.lt * L.lt * 2; put(theo, p.x, p.y - .9, z, 0); actuar(theo, 0, [[0, { ...sitPose(), aLx: 2.6, aRx: 2.6 }]], { T: L.T, weight: false }); cara(theo, L.T, { expr: 'shock', mouth: 'o' }); show(SLED, p.x, p.y - .6, z, 0); cm([p.x + 6, p.y + 2, z + 8, p.x, p.y, z, 44], [p.x + 6, p.y + 2, z + 9, p.x, p.y, z, 42], L.k); }, [[.1, 'sled_slide', 1], [.3, 'crowd_gasp', .6]]);
// 353 «Es war die kürzeste Fahrt in» el trineo baja medio metro... y se clava
const shortRide = (L, k) => { const p = TOP(), z = p.z + 8 + 2 * clamp(k); put(theo, p.x, RB.hgt(z) + 2.4 - clamp(k) * 1.6, z, 0); show(SLED, p.x, RB.hgt(z) + 2.6 - clamp(k) * 1.6, z, 0); actuar(theo, 0, [[0, { ...sitPose(), aLx: 2.6, aRx: 2.6 }]], { T: L.T, weight: false }); return V(p.x, RB.hgt(z) + 2, z); };
shot(384.19, 'W', null, L => { rbSet(); const q = shortRide(L, L.lt / .6); cara(theo, L.T, { expr: 'shock', mouth: 'o' }); if (L.lt > .6) dust(q, L.t0 + .6, L.T, 10, .9); cm([q.x + 14, q.y + 4, q.z + 10, q.x, q.y, q.z, 46], [q.x + 13, q.y + 4, q.z + 9, q.x, q.y, q.z, 44], L.k); }, [[.55, 'snow_poof', 1]]);
// 354 «der Geschichte des Rodelbergs.» badge: 2 METER
shot(385.39, 'C', null, L => { rbSet(); const q = shortRide(L, 1); cara(theo, L.T, { expr: 'tired' }); cm([q.x + 6, q.y + 3, q.z + 6, q.x, q.y, q.z, 42], [q.x + 5.6, q.y + 3, q.z + 5.6, q.x, q.y, q.z, 40], L.k); badge('gold', '2 METER', W / 2, H * .2, clamp((L.lt - .2) / .3)); }, [[.2, 'trombone_fail', .7]]);
// 355 «Nach zwei Metern steckte ich wieder» Theo clavado en la nieve, el trineo de punta
shot(386.5, 'Z', null, L => { rbSet(); const p = TOP(), z = p.z + 10; put(theo, p.x, RB.hgt(z) - .6, z, 0); actuar(theo, 0, [[0, { aLx: .1, aRx: .1 }]], { T: L.T }); cara(theo, L.T, { expr: 'tired' }); show(SLED, p.x + 1.4, RB.hgt(z) + .4, z + 1, 0).rotation.x = -1; dust(V(p.x, RB.hgt(z), z), L.t0 - .5, L.T, 8, 1); cm([p.x + 3, RB.hgt(z) + 4, z + 9, p.x, RB.hgt(z) + 2.6, z, 42], [p.x + 2.6, RB.hgt(z) + 4, z + 8, p.x, RB.hgt(z) + 2.6, z, 40], L.k); }, [[.1, 'snow_crunch', .8]]);
// 356 «im Schnee.»
shot(387.8, 'C', null, L => { rbSet(); const p = TOP(), z = p.z + 10; put(theo, p.x, RB.hgt(z) - .6, z, 0); cara(theo, L.T, { expr: 'tired' }); onFace(theo, 5.4, 0, 0, 40, L.k); }, [[.1, 'snow_settle', .6]]);
// 357 «Wie eine Karotte.» la zanahoria clavada al lado
shot(388.26, 'F', null, L => { rbSet(); const p = TOP(), z = p.z + 10; put(theo, p.x, RB.hgt(z) - .6, z, 0); cara(theo, L.T, { expr: 'tired' }); show(KAROTTE, p.x + 2.2, RB.hgt(z) + 1.6, z + .6, 0, 1); cm([p.x + 1.2, RB.hgt(z) + 3, z + 7, p.x + 1, RB.hgt(z) + 2.6, z, 40], [p.x + 1.2, RB.hgt(z) + 3, z + 6.4, p.x + 1, RB.hgt(z) + 2.6, z, 38], L.k); }, [[.1, 'boing', .6]]);
// 358 «Mit rosa Helm.» el casco rosa brillando al sol
shot(389.24, 'Z', null, L => { rbSet(); const p = TOP(), z = p.z + 10; put(theo, p.x, RB.hgt(z) - .6, z, 0); cara(theo, L.T, { expr: 'smile' }); const h = hp(theo); cm([h.x, h.y + 3, h.z + 4, h.x, h.y + 1.2, h.z, 38], [h.x, h.y + 2.8, h.z + 3.6, h.x, h.y + 1.2, h.z, 36], L.k); }, [[.1, 'sparkle', .6]]);
// 359 «Keiner sagte etwas.» silencio: la multitud inmóvil, la nieve cayendo
shot(390.05, 'W', 'slow', L => { rbSet(); hillCrowd(L, 30, { mode: 'idle', expr: 'neutral' }); cm([RBX, 10, 80, RBX, 4, 40, 50], [RBX, 8, 70, RBX, 4, 40, 44], L.k, easeIn); }, [[.1, 'silence_wind', .8]]);
// 360 «Dann jubelte die Hälfte der Kinder.» la mitad de los niños salta y aplaude
shot(391.08, 'F', 'punch', L => { rbSet(); hillCrowd(L, 30, { mode: i => i % 2 ? 'cheer' : 'idle' }); cm([RBX + 10, 8, 70, RBX, 4, 44, 48], [RBX + 9, 8, 68, RBX, 4, 44, 46], L.k); confetti(V(RBX, 6, 44), L.t0, L.T, 60, 1); }, [[0, 'crowd_cheer', 1]]);
// 361 «Und dann verstanden sie, was jetzt» las caras cambian: se quedan serios
shot(392.53, 'C', null, L => { rbSet({ c: V(RBX, 0, 44) }); [KIDS[1], KIDS[4], KIDS[9]].forEach((c, i) => { put(c, RBX - 3.4 + i * 3.4, 0, 46, PI); actuar(c, 0, [[0, GEST.cheer], [.4, GEST.shock]], { T: L.T }); cara(c, L.T + i, { expr: L.lt < .4 ? 'joy' : 'shock' }); }); cm([RBX, 4, 36, RBX, 4, 46, 44], [RBX, 4, 37, RBX, 4, 46, 42], L.k); }, [[.4, 'record_scratch', .7]]);
// 362 «kommen würde.» un calendario mental: SCHULE? no: NEUJAHR — se acaba la Navidad: las caras tristes de los pequeños
shot(393.71, 'Z', null, L => { rbSet({ c: V(RBX, 0, 44) }); hillCrowd(L, 14, { mode: 'idle', expr: 'worried' }); cm([RBX + 4, 6, 66, RBX, 3, 44, 44], [RBX + 4, 6, 64, RBX, 3, 44, 42], L.k); badge('red', 'KEINE GESCHENKE MEHR', W / 2, H * .2, clamp((L.lt - .1) / .3), 1, .8); }, [[.1, 'sad_trombone', .5]]);
// 363 «Lotta ist fünf.» Lotta, con su mono amarillo, en primer plano
shot(394.37, 'W', null, L => { rbSet({ c: V(RBX, 0, 44) }); put(lotta, RBX + 2, 0, 46, PI); actuar(lotta, 0, [[0, { headX: -.4 }]], { T: L.T }); cara(lotta, L.T, { expr: 'worried' }); onBody(lotta, 9, 0, .15, 42, L.k, 8); badge('gold', '5', W * .78, H * .3, clamp(L.lt / .2)); }, [[.1, 'ding', .4]]);
// 364 «Sie hat noch nie eine Rakete» Lotta mira un dibujo de un cohete en su mano
const DIBUJO = P_(textPlane(2.6, 2, 260, 200, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.strokeStyle = '#ff6a1a'; c.lineWidth = 6; c.beginPath(); c.moveTo(130, 30); c.lineTo(160, 120); c.lineTo(100, 120); c.closePath(); c.stroke(); c.strokeStyle = '#ffd23f'; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(130, 150); c.lineTo(130 + Math.cos(i) * 50, 150 + Math.sin(i) * 30); c.stroke(); } txt(c, '?', 220, 50, 40, '#2a6ad8'); }));
shot(395.25, 'C', null, L => { rbSet({ c: V(RBX, 0, 44) }); put(lotta, RBX + 2, 0, 46, PI); actuar(lotta, 0, [[0, { aLx: 1.4, aRx: 1.4, aLe: 1, aRe: 1, headX: .3 }]], { T: L.T }); cara(lotta, L.T, { expr: 'confused' }); inHand(DIBUJO, lotta, 'R', [-.6, .3, .6], .8); onFace(lotta, 5, PI, 0, 40, L.k); }, [[.1, 'paper_rustle', .5]]);
// 365 «Sie rief:» Lotta coge aire
shot(396.61, 'S', null, L => { rbSet({ c: V(RBX, 0, 44) }); put(lotta, RBX + 2, 0, 46, PI); actuar(lotta, 0, [[0, { aLx: 2.2, aRx: 2.2, aLe: 2.2, aRe: 2.2, aLz: -.3, aRz: -.3, headX: -.4 }]], { T: L.T }); cara(lotta, L.T, { expr: 'shout', mouth: 'o' }); onFace(lotta, 4.6, PI, .4, 40, L.k); }, [[.05, 'inhale', .7]]);
// 366 «„Mach's nicht, Ofenhocker!“» Lotta grita hacia arriba
shot(397.07, 'F', 'punch', L => { rbSet({ c: V(RBX, 0, 44) }); put(lotta, RBX + 2, 0, 46, PI); actuar(lotta, 0, [[0, { aLx: 2.2, aRx: 2.2, aLe: 2.2, aRe: 2.2, aLz: -.3, aRz: -.3, headX: -.5 }]], { T: L.T }); talk(lotta, L.T, L.t0, L.t1, 'shout'); onFace(lotta, 5, PI, .3, 40, L.k); bubble(lotta, 'MACH\'S NICHT!', clamp(L.lt / .2)); }, [[0, 'kid_shout', 1]]);
// 367 «Meiner Mama fiel die erste Tasse» a mamá se le cae la taza de té de las manos
shot(397.89, 'W', null, L => { rbSet({ c: V(RBX, 0, 46) }); put(mama, RBX, 0, 46, PI); actuar(mama, 0, [[0, GEST.shock]], { T: L.T }); cara(mama, L.T, { expr: 'shock', mouth: 'o' }); const k = clamp((L.lt - .3) / .5); show(TASSE, RBX + .6 + k * .4, lerp(4.4, .3, k * k), 45.6, k * 4, 1); onBody(mama, 10, 0, .15, 42, L.k, 8.4, null, 2.6); }, [[.3, 'gasp', .7], [.75, 'mug_fall', .9]]);
// 368 «Tee runter, die sie je ausgetrunken» la taza cae a cámara lenta: el té, por fin terminado... salpica la nieve
shot(399.18, 'S', null, L => { rbSet({ c: V(RBX, 0, 46) }); const k = clamp(L.lt / 1.2); put(mama, RBX, 0, 46, PI); actuar(mama, 0, [[0, GEST.shock]], { T: L.T }); cara(mama, L.T, { expr: 'shock' }); show(TASSE2, RBX + 1, lerp(3, .3, k), 44.6, k * 3, 1.4); cm([RBX + 3, 2.4, 38, RBX + 1, 1.6, 44.6, 42], [RBX + 2.8, 2.2, 38.6, RBX + 1, 1.4, 44.6, 40], L.k); if (k >= 1) dust(V(RBX + 1, .3, 45.6), L.t0 + 1.2, L.T, 8, .5); }, [[.1, 'slowmo_whoosh', .7], [1.1, 'ceramic_thud', .9]]);
// 369 «hätte.» mamá sonríe por primera vez
shot(400.6, 'C', null, L => { rbSet({ c: V(RBX, 0, 46) }); put(mama, RBX, 0, 46, PI); cara(mama, L.T, { expr: 'happy', mouth: 'smile' }); actuar(mama, 0, [[0, GEST.hands_face]], { T: L.T }); onFace(mama, 5.6, PI, 0, 40, L.k); }, [[.1, 'warm_chime', .5]]);
// 370 «Und Jonte packte seinen Schal wieder» Jonte abre la maleta, saca la bufanda y se la pone
shot(400.96, 'W', null, L => { rbSet({ c: JP }); put(jonte, JP.x, 0, JP.z, 0); actuar(jonte, 0, [[0, { aLx: 2.2, aRx: 2.2, aLe: 1.6, aRe: 1.6, aLz: -.4, aRz: -.4 }]], { T: L.T }); cara(jonte, L.T, { expr: 'smile' }); show(KOFFER, JP.x + 1.6, 0, JP.z + .8, 0, 1); onBody(jonte, 11, .2, .12, 42, L.k, 9); }, [[.2, 'suitcase_open', .8], [.5, 'cloth', .7]]);
// 371 «aus.»
shot(402.2, 'C', null, L => { rbSet({ c: JP }); put(jonte, JP.x, 0, JP.z, 0); actuar(jonte, 0, [[0, {}]], { T: L.T }); cara(jonte, L.T, { expr: 'smile' }); onFace(jonte, 6, 0, 0, 40, L.k); }, [[.1, 'whoosh_soft', .4]]);
// 372 «Er schaute mich lange an.» Jonte sube la mirada hacia la colina; plano/contraplano
shot(402.69, 'Z', 'slow', L => { rbSet({ c: JP }); put(jonte, JP.x, 0, JP.z, PI * .9); actuar(jonte, 0, [[0, { headX: -.3 }]], { T: L.T }); cara(jonte, L.T, { expr: 'neutral' }); const h = hp(jonte); cm([h.x - 4, h.y + 1, h.z - 8, h.x, h.y, h.z, 42], [h.x - 2.4, h.y + .6, h.z - 5, h.x, h.y, h.z, 38], L.k, easeIn); }, [[.1, 'tension_low', .5]]);
// 373 «„Vier Jahre, Ofenhocker.“» Theo ha bajado: los dos frente a frente
const faceOff = (L, a = 'deadpan', b = 'sheepish') => { put(jonte, JP.x - 1.6, 0, JP.z, PI / 2); put(theo, JP.x + 1.8, 0, JP.z, -PI / 2); };
shot(403.83, 'W', null, L => { rbSet({ c: JP }); faceOff(L); actuar(jonte, 0, [[0, GEST.cross]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'neutral'); actuar(theo, 0, [[0, { headX: .2 }]], { T: L.T }); cara(theo, L.T, { expr: 'worried' }); cm([JP.x + 7, 5, JP.z + 9, JP.x - 1, 4, JP.z, 44], [JP.x + 6.4, 5, JP.z + 8.4, JP.x - 1, 4, JP.z, 42], L.k); }, [[.1, 'wind_soft', .5]]);
// 374 «„Ich weiß.“» Theo baja la cabeza
shot(405.08, 'C', null, L => { rbSet({ c: JP }); faceOff(L); actuar(theo, 0, [[0, { headX: .4, aLx: .2, aRx: .2 }]], { T: L.T }); talk(theo, L.T, L.t0, L.t1, 'sad'); const h = hp(theo); cm([h.x - 2.6, h.y + .6, h.z + 5.4, h.x, h.y - .2, h.z, 40], [h.x - 2.3, h.y + .6, h.z + 4.8, h.x, h.y - .2, h.z, 38], L.k); }, [[.1, 'sigh', .5]]);
// 375 «„Gut, dass ich die Rakete hatte.“» Jonte sonríe y le da un golpecito en el casco
shot(405.78, 'Z', null, L => { rbSet({ c: JP }); faceOff(L); actuar(jonte, 0, [[0, {}], [.6, { aRx: 2.2, aRe: .5, aRz: -.1 }]], { T: L.T }); talk(jonte, L.T, L.t0, L.t1, 'warm'); grin(theo, L.T); cm([JP.x, 5, JP.z + 12, JP.x, 4.2, JP.z, 46], [JP.x, 5, JP.z + 11, JP.x, 4.2, JP.z, 44], L.k); }, [[.7, 'knock_helmet', .8], [.8, 'warm_chime', .6]]);
// 376 «An Heiligabend stand ich als Erster» Nochebuena: Theo el primero ante las cajas
shot(407.09, 'W', null, L => { stSet({ c: V(9, 0, 15) }); put(theo, 8, 0, 21, PI); cara(theo, L.T, { expr: 'determined' }); breath(theo, L); cm([18, 6, 34, 8, 4, 20, 46], [16, 6, 32, 8, 4, 20, 44], L.k); badge('gold', 'HEILIGABEND', W / 2, H * .18, clamp((L.lt - .1) / .3)); }, [[.1, 'bells_church', .7]]);
// 377 «in der Schlange.»
shot(408.4, 'S', null, L => { stSet({ c: V(9, 0, 30) }); put(theo, 8, 0, 21, PI); put(jonte, 8.4, 0, 24.4, PI); cara(jonte, L.T, { expr: 'neutral' }); for (let i = 0; i < 12; i++) { const c = KIDS[i]; put(c, 8 + Math.sin(i * 1.7) * .8, 0, 27.8 + i * 3.2, PI); cara(c, L.T + i, { expr: 'neutral' }); actuar(c, 0, [[0, {}]], { T: L.T }); }
  cm([16, 10, 12, 8, 3, 36, 48], [18, 12, 10, 8, 3, 40, 46], L.k); }, [[.1, 'kids_chatter', .6]]);
// 378 «Jonte stand direkt hinter mir.» Jonte detrás, sin corona, manos en los bolsillos
shot(409.0, 'C', null, L => { stSet({ c: V(9, 0, 22) }); put(theo, 8, 0, 21, PI); put(jonte, 8.6, 0, 24.4, PI - .1); actuar(jonte, 0, [[0, { aLx: .2, aRx: .2, aLe: .6, aRe: .6 }]], { T: L.T }); cara(jonte, L.T, { expr: 'smile' }); onBody(jonte, 9, PI - .3, .12, 40, L.k, 7.8); }, [[.1, 'footsteps_snow', .6]]);
// 379 «Er sagte nichts.»
shot(410.39, 'F', null, L => { stSet({ c: V(9, 0, 22) }); put(jonte, 8.6, 0, 24.4, PI - .1); cara(jonte, L.T, { expr: 'neutral' }); onFace(jonte, 5.4, PI, 0, 40, L.k); }, [[.1, 'wind_soft', .4]]);
// 380 «Er nickte nur, als ich die» Theo alarga la mano a la caja; Jonte asiente
shot(411.24, 'W', null, L => { stSet({ c: V(9, 0, 15) }); put(theo, 11.6, 0, 18.4, PI); actuar(theo, 0, [[0, GEST.reach]], { T: L.T }); cara(theo, L.T, { expr: 'determined' }); put(jonte, 9, 0, 22, PI - .5); actuar(jonte, 0, [[0, { headX: Math.sin(L.T * 8) * .25 }]], { T: L.T }); cara(jonte, L.T, { expr: 'smile' });
  cm([18, 6, 28, 11, 3, 18, 44], [17, 6, 27, 11, 3, 18, 42], L.k); }, [[.3, 'glass_clink', .7]]);
// 381 «richtige Kugel nahm.» la bola VERDE en la mano de Theo
shot(412.29, 'C', null, L => { stSet({ c: V(9, 0, 15) }); put(theo, 11.6, 0, 18.4, PI - .6); actuar(theo, 0, [[0, { aRx: 1.7, aRe: .5 }]], { T: L.T }); grin(theo, L.T); inHand(KUG[0], theo, 'R', [0, .1, 0], 1); onFace(theo, 6, -.3, -.6, 40, L.k); badge('green', 'GRÜN', W / 2, H * .2, clamp((L.lt - .1) / .2)); }, [[.1, 'sparkle', .8]]);
// 382 «Ich hängte sie an den untersten» la cuelga (envuelta) en la rama más baja
shot(413.18, 'S', null, L => { stSet({ c: V(0, 0, 10) }); BAUM.set('none'); const p = LOWP(); put(theo, p.x + .4, 0, p.z + 2.4, PI); actuar(theo, 0, [[0, { aRx: 1.7, aRe: .2 }]], { T: L.T }); cara(theo, L.T, { expr: 'happy' }); BAUM.LOW.g.visible = L.lt > .4; BAUM.LOW.w.visible = true; BAUM.LOW.m.visible = false; if (L.lt <= .4) inHand(GESCH[2], theo, 'R', [0, -.4, 0], .5);
  cm([p.x - 7, 5, p.z + 7, p.x, 3.6, p.z + .8, 42], [p.x - 6.4, 5, p.z + 6.4, p.x, 3.6, p.z + .8, 40], L.k); }, [[.3, 'bell_tiny', .8]]);
// 383 «Ast.»
shot(414.3, 'C', null, L => { stSet({ c: V(0, 0, 10) }); BAUM.set('wrapped', { n: 1 }); const b = LOWP(); cm([b.x + 1.4, b.y + .6, b.z + 5, b.x, b.y, b.z, 38], [b.x + 1.2, b.y + .5, b.z + 4.6, b.x, b.y, b.z, 36], L.k); }, [[.05, 'bell_tiny', .5]]);
// 384 «Aber eine Frage blieb.» zoom lento hacia la caja ROJA
shot(414.67, 'Z', 'slow', L => { stSet({ c: V(9, 0, 15) }); cm([5.8, 8, 32, 5.8, 3, 15, 46], [5.8, 5, 21, 5.8, 3, 15, 40], L.k, easeIn); }, [[.1, 'tension_low', .8]]);
// 385 «Jetzt, wo jeder wusste, wie leicht» los niños de la fila miran la caja roja, dudando
shot(415.64, 'W', null, L => { stSet({ c: V(9, 0, 22) }); for (let i = 0; i < 6; i++) { const c = KIDS[i]; put(c, 4 + i * 2, 0, 24 + (i % 2) * 2, PI - .4 + i * .1); actuar(c, 0, [[0, { headY: -.4 }]], { T: L.T }); cara(c, L.T + i, { expr: 'sus' }); } cm([9, 6, 36, 8, 3, 18, 46], [9, 6, 34, 8, 3, 18, 44], L.k); }, [[.1, 'kids_murmur', .6]]);
// 386 «man das unbekannte Kind sein kann:» el muñeco sin cara al fondo, desenfocado
shot(417.2, 'S', null, L => { stSet({ c: V(-15, 0, 9) }); cm([-8, 6, 30, -15, 8, 9, 46], [-9, 6, 28, -15, 8, 9, 44], L.k); }, [[.1, 'wind_howl', .6]]);
// 387 «Würde wirklich jeder Grün nehmen?» primer plano de un niño con la mano entre las dos cajas
shot(418.54, 'C', null, L => { stSet({ c: V(9, 0, 15) }); const c = KIDS[7]; put(c, 9, 0, 18.6, PI); actuar(c, 0, [[0, { aRx: 1.4, aRe: .3, aRz: Math.sin(L.T * 3) * .3 }]], { T: L.T }); cara(c, L.T, { expr: 'worried' }); cm([9, 6, 25, 9, 3, 16, 42], [9, 6, 24, 9, 3, 16, 40], L.k); badge('q', '?', W * .5, H * .22, clamp((L.lt - .2) / .3)); }, [[.1, 'heartbeat', .7]]);
// 388 «Hundertneunundfünfzig Kinder kamen nach mir.» la fila interminable avanzando: 159
shot(419.65, 'R', null, L => { stSet({ c: V(9, 0, 30) }); for (let i = 0; i < 16; i++) { const c = KIDS[i]; put(c, 9 + Math.sin(i * 1.7) * .8, 0, 20 + i * 3.2 - L.lt * 2, PI); actuar(c, 0, [[0, walkP(L.T, i)]], { T: L.T }); cara(c, L.T + i, { expr: 'neutral' }); } cm([24, 14, 8, 9, 3, 40, 50], [22, 14, 6, 9, 3, 44, 48], L.k); badge('gold', '159', W / 2, H * .18, clamp((L.lt - .2) / .3)); }, [[.1, 'footsteps_crowd', .8]]);
// 389 «Und jedes einzelne blieb kurz vor» un niño se para delante de la caja roja...
shot(421.8, 'C', null, L => { stSet({ c: V(9, 0, 15) }); const c = KIDS[3]; put(c, 6.2, 0, 18.6, PI); actuar(c, 0, [[0, { aRx: 1.1, aRe: .4, headX: .3 }]], { T: L.T }); cara(c, L.T, { expr: 'sus' }); cm([.4, 5, 22, 6, 3, 17, 42], [.8, 5, 21.4, 6, 3, 17, 40], L.k); }, [[.1, 'tension_low', .7]]);
// 390 «der roten Kiste stehen.» ...y se va a la verde
shot(423.1, 'W', null, L => { stSet({ c: V(9, 0, 15) }); const c = KIDS[3]; const k = clamp(L.lt / .6); put(c, lerp(6.2, 12.2, easeInOut(k)), 0, 18.6, PI); actuar(c, 0, [[0, k < 1 ? walkP(L.T, 1) : GEST.reach]], { T: L.T }); cara(c, L.T, { expr: 'happy' }); cm([9, 6, 28, 9, 3, 16, 44], [9, 6, 27, 9, 3, 16, 42], L.k); }, [[.3, 'footsteps_snow', .6], [.7, 'glass_clink', .7]]);
// 391 «Um Mitternacht packte der Bürgermeister aus.» medianoche: el alcalde desenvuelve, la plaza en silencio
shot(424.1, 'Z', null, L => { stSet({ night: true }); BAUM.set('wrapped', { wrapFrom: 1 }); ST.RH.setClock(0, 0, 1); put(mayor, -2, 0, 14, PI - .3); actuar(mayor, 0, [[0, { aRx: 1.9, aRe: .6, aLx: 1.6, aLe: .9, headX: -.3 }]], { T: L.T }); cara(mayor, L.T, { expr: 'determined' }); treeCrowd(L, 16, 2, { r0: 22, r1: 34, mode: 'idle', expr: 'worried' });
  cm([8, 7, 34, -2, 4, 14, 46], [7, 7, 32, -2, 4, 14, 44], L.k); }, [[.05, 'clock_bell', 1], [.4, 'paper_tear', .8]]);
// 392 «Eine Kugel nach der anderen.» montaje: verde, verde, verde
shot(425.88, 'S', null, L => { stSet({ night: true }); const n = Math.floor(L.k * 4); BAUM.set('wrapped', { wrapFrom: 20 + n * 40 }); const y = [6, 12, 18, 24][Math.min(3, n)]; cm([6, y, 30 - y * .5, 0, y, 0, 40], [6, y, 28 - y * .5, 0, y, 0, 38], L.k); badge('green', '✔', W / 2, H * .22, 1); }, [[.1, 'paper_tear', .8], [.4, 'paper_tear', .7], [.7, 'paper_tear', .6]]);
// 393 «Keine war rot.» la rama más baja: la bola de Theo, verde
shot(426.96, 'F', 'punch', L => { stSet({ night: true }); BAUM.set('green'); const b = LOWP(); cm([b.x + 1, b.y + .6, b.z + 5, b.x, b.y, b.z, 38], [b.x + .8, b.y + .5, b.z + 4.4, b.x, b.y, b.z, 36], L.k); }, [[0, 'impact', .6], [.1, 'ding_good', .8]]);
// 394 «Alle wollten, dass es ein unbekanntes» los niños se miran entre ellos y sonríen
shot(427.61, 'W', null, L => { stSet({ night: true }); BAUM.set('green'); treeCrowd(L, 14, 0, { mode: 'talk', r0: 18, r1: 28 }); cm([10, 8, 46, 0, 6, 20, 46], [8, 8, 44, 0, 6, 20, 44], L.k); }, [[.1, 'kids_murmur', .6]]);
// 395 «Aber keiner wollte es sein.» el muñeco sin cara… y un niño le dibuja una sonrisa con una ramita
shot(429.55, 'C', null, L => { stSet({ night: true, c: V(-15, 0, 9) }); const c = KIDS[5]; put(c, -12, 0, 13, -PI / 2 - .6); actuar(c, 0, [[0, { aRx: 2.6, aRe: .4 }]], { T: L.T }); cara(c, L.T, { expr: 'happy' }); cm([-10, 9, 26, -14, 8, 9, 46], [-10.6, 9, 24, -14, 8, 9, 44], L.k); }, [[.1, 'snow_crunch', .6]]);
// 396 «Grün:»
shot(430.81, 'Z', null, L => { stSet({ night: true }); BAUM.set('green'); put(mayor, 0, 0, 16, 0); actuar(mayor, 0, [[0, { aRx: 2.4, aRe: .3, aRz: .2 }]], { T: L.T }); talk(mayor, L.T, L.t0, L.t1, 'happy'); inHand(KUG[0], mayor, 'R', [0, .3, 0], 1.3); onBody(mayor, 11, 0, .15, 42, L.k, 9.4, null, 4.6); }, [[.05, 'drum_roll_short', .7]]);
// 397 «hundertsechzig.» 160
shot(431.09, 'F', 'punch', L => { stSet({ night: true }); BAUM.set('green'); cm([0, 8, 52, 0, 14, 0, 50], [0, 8, 48, 0, 14, 0, 48], L.k); badge('green', 'GRÜN: 160', W / 2, H * .2, clamp(L.lt / .2)); }, [[0, 'impact', .7]]);
// 398 «Rot:»
shot(431.97, 'C', null, L => { stSet({ night: true }); put(mayor, 0, 0, 16, 0); actuar(mayor, 0, [[0, GEST.shrug]], { T: L.T }); talk(mayor, L.T, L.t0, L.t1, 'happy'); onFace(mayor, 6, 0, 0, 40, L.k); }, [[.05, 'drum_roll_short', .5]]);
// 399 «keine.» ROT: 0
shot(432.4, 'F', 'punch', L => { stSet({ night: true }); BAUM.set('green'); const b = LOWP(); cm([b.x + 3, b.y + 3, b.z + 10, b.x, b.y + 2, b.z, 44], [b.x + 2.6, b.y + 3, b.z + 9, b.x, b.y + 2, b.z, 42], L.k); badge('red', 'ROT: 0', W / 2, H * .2, clamp(L.lt / .2)); }, [[0, 'impact', .7]]);
// 400 «Dann rief der Bürgermeister einen neuen» el alcalde levanta los brazos, el reloj a las doce
shot(432.77, 'W', null, L => { stSet({ night: true }); BAUM.set('green'); put(mayor, 0, 0, 16, 0); actuar(mayor, 0, [[0, GEST.cheer]], { T: L.T }); talk(mayor, L.T, L.t0, L.t1, 'joy'); treeCrowd(L, 14, 2, { r0: 22, r1: 34, mode: 'idle', expr: 'happy' }); onBody(mayor, 15, 0, .2, 44, L.k, 12); }, [[.1, 'crowd_murmur', .6]]);
// 401 «„Frohes neues Jahr!“» ¡explosión de alegría! confeti y gorros al aire
shot(434.5, 'Z', 'punch', L => { stSet({ night: true }); BAUM.set('green'); treeCrowd(L, 20, 0, { mode: 'cheer', r0: 16, r1: 30 }); confetti(V(0, 6, 22), L.t0, L.T, 90, 1.4); cm([0, 10, 52, 0, 8, 10, 50], [0, 10, 48, 0, 8, 10, 48], L.k); badge('gold', 'FROHES NEUES JAHR!', W / 2, H * .2, clamp(L.lt / .2), 1, .8); }, [[0, 'crowd_cheer', 1], [.2, 'party_horn', .8]]);
// 402 «Und dann zündete Jonte die grüne» Jonte enciende la mecha VERDE del cohete en la plaza
shot(435.52, 'C', null, L => { stSet({ night: true, c: V(-24, 0, 28) }); const r = V(-26, 0, 26); show(RAKETE, r.x, 0, r.z, .4); put(jonte, -22, 0, 30, -2.2); actuar(jonte, 0, [[0, { ...GEST.reach, lean: .4 }]], { T: L.T }); cara(jonte, L.T, { expr: 'determined' }); put(theo, -19.6, 0, 29, -2); actuar(theo, 0, [[0, GEST.hands_face]], { T: L.T }); cara(theo, L.T, { expr: 'happy' });
  const sp = RAKETE.cords.g; sp.material.emissive = new THREE.Color(0xffa020); sp.material.emissiveIntensity = clamp((L.lt - .5) / .3) * 2; POST.push(() => { sp.material.emissiveIntensity = 0; }); cm([-16, 5, 40, -23, 3, 28, 44], [-17, 5, 39, -23, 3, 28, 42], L.k); }, [[.4, 'match_strike', 1], [.7, 'fuse_hiss', 1]]);
// 403 «Schnur.» la chispa corre por la mecha verde
shot(437.0, 'F', null, L => { stSet({ night: true, c: V(-24, 0, 28) }); show(RAKETE, -26, 0, 26, .4); const p = V(-24, .4, 29.4).lerp(V(-26, .6, 26.6), L.k); fw(L, [[0, p.x, p.y, p.z, .06, 0]]); TL.intensity = 6; TL.position.copy(p).add(V(0, 1, 0)); TL.color.setHex(0xffb040); cm([-21, 2, 33, -25, .6, 28, 40], [-21.4, 2, 32.4, -25, .6, 28, 38], L.k); }, [[.05, 'fuse_hiss', 1]]);
// 404 «Die erste Rakete seit vier Jahren» ¡el cohete despega! humo, fuego, la gente se cubre
shot(437.45, 'W', null, L => { stSet({ night: true, c: V(-26, 0, 26) }); const y = Math.max(0, (L.lt - .2) * (L.lt - .2) * 40); show(RAKETE, -26, y, 26, .4 + L.lt * 3); trail(L, V(-26, 0, 26), V(-26, 60, 26), .2, 1.2); dust(V(-26, 0, 26), L.t0 + .2, L.T, 16, 1.6); FWL.intensity = 300; FWL.position.set(-26, y + 1, 26); FWL.color.setHex(0xffa040);
  crowdAt(L, -26, 26, 10, 9, 16, 3, { mode: 'cheer', face: V(-26, y, 26), full: true }); cm([-14, 4, 50, -26, 10, 26, 50], [-15, 4, 48, -26, 14, 26, 52], L.k); }, [[.15, 'rocket_launch', 1], [.3, 'crowd_cheer', .9]]);
// 405 «schoss über den Marktplatz.» explota encima del árbol en mil colores
shot(438.8, 'Z', null, L => { stSet({ night: true }); BAUM.set('green'); fw(L, [[0, 0, 70, 0, 1.6, 0], [.25, -20, 80, -10, 1.3, 2], [.45, 24, 76, 4, 1.3, 1], [.7, 0, 90, -20, 1.4, 4]]); cm([0, 8, 56, 0, 40, 0, 58], [0, 8, 52, 0, 46, 0, 56], L.k); }, [[0, 'firework_boom', 1], [.3, 'firework_crackle', 1], [.7, 'firework_boom', .8]]);
// 406 «Jeder Tannenbaum in der Stadt ließ» todos los abetos sueltan sus bolas a la vez
shot(439.78, 'W', null, L => { stSet({ night: true }); BAUM.set('green'); BAUM.fall(clamp(L.lt / 1.4)); fw(L, [[0, -30, 90, -30, 1.2, 3]]); cm([16, 10, 40, 0, 10, 0, 50], [14, 10, 38, 0, 8, 0, 48], L.k); }, [[.1, 'glass_rain', 1]]);
// 407 «auf einmal seine Kugeln los.» las bolas rebotan por la nieve, los niños saltan entre ellas
shot(441.3, 'S', null, L => { stSet({ night: true }); BAUM.set('green'); BAUM.fall(1, L.T); treeCrowd(L, 10, 4, { mode: 'cheer' }); cm([10, 5, 26, 0, 1, 10, 46], [9, 5, 25, 0, 1, 10, 44], L.k); }, [[.1, 'glass_bounce', .9], [.4, 'kids_laugh', .8]]);
// 408 «Und der Weihnachtsmann wachte auf dem» Papá Noel abre los ojos en el balcón con los fuegos de fondo
shot(442.49, 'C', null, L => { stSet({ night: true }); put(santa, BALKP.x, BALKP.y, BALKP.z, .2); actuar(santa, 0, [[0, { crouch: .2, headX: .1 }], [.4, { aLx: 2.6, aRx: 2.6, aLz: .5, aRz: .5 }]], { T: L.T }); cara(santa, L.T, { expr: L.lt < .4 ? 'tired' : 'happy' }); fw(L, [[.1, -30, 60, -90, 1, 2]]);
  const h = hp(santa); cm([h.x + 3, h.y + 1, h.z + 9, h.x, h.y - 1, h.z, 42], [h.x + 2.6, h.y + 1, h.z + 8.4, h.x, h.y - 1, h.z, 40], L.k); }, [[.1, 'yawn', .8]]);
// 409 «Rathausdach auf, lächelte und packte seinen» Papá Noel sonríe
shot(443.5, 'Z', null, L => { stSet({ night: true }); put(santa, BALKP.x, BALKP.y, BALKP.z, .2); actuar(santa, 0, [[0, 'wave']], { T: L.T }); grin(santa, L.T); onFace(santa, 7, 0, 0, 40, L.k); }, [[.1, 'ho_ho', .8]]);
// 410 «Koffer.» Papá Noel cierra una maleta con una tabla de surf atada
const SURF = P_(new THREE.Group()); { const b = sphere(1, mat(0x2ad8c8, { roughness: .3 }), SURF, 0, 0, 0, 16, 10); b.scale.set(.6, 3.4, .15); box(.1, 6, .2, mat(0xffd23f), 0, SURF, 0, 0, .16); }
shot(445.3, 'W', null, L => { stSet({ night: true }); put(santa, BALKP.x - 2, BALKP.y, BALKP.z, .4); actuar(santa, 0, [[0, { aRx: 1.2, aRe: .4, lean: .3 }]], { T: L.T }); grin(santa, L.T); show(KOFFER2, BALKP.x + 1.4, BALKP.y, BALKP.z + .6, 0, 1.4); show(SURF, BALKP.x + 3.4, BALKP.y + 3, BALKP.z, 0, 1);
  cm([BALKP.x + 4, BALKP.y + 4, BALKP.z + 14, BALKP.x, BALKP.y + 2.4, BALKP.z, 44], [BALKP.x + 3.6, BALKP.y + 4, BALKP.z + 13, BALKP.x, BALKP.y + 2.4, BALKP.z, 42], L.k); }, [[.3, 'suitcase_close', .9]]);
// 411 «Ich habe mein erstes Feuerwerk gesehen.» Theo mira al cielo, los fuegos reflejados en su cara
shot(445.76, 'S', null, L => { stSet({ night: true, c: V(-10, 0, 30) }); put(theo, -10, 0, 30, .2); actuar(theo, 0, [[0, { headX: -.5 }]], { T: L.T }); cara(theo, L.T, { expr: 'happy', mouth: 'open_smile' }); fw(L, [[0, -10, 60, -20, 1.2, (Math.floor(L.T * 2) % 6)], [.6, 10, 70, -30, 1.2, 4]]); FILL.intensity = 40; FILL.color.setHSL((L.T * .4) % 1, .9, .6);
  onFace(theo, 5.6, 0, -.6, 40, L.k); }, [[.1, 'firework_boom', .8], [.6, 'firework_crackle', .7]]);
// 412 «Nicht in allen Farben.» la vista de Theo: los fuegos en tonos apagados... pero preciosos
shot(447.34, 'F', null, L => { stSet({ night: true }); pov(); fw(L, [[0, -20, 70, -40, 1.4, 0], [.3, 20, 80, -50, 1.4, 1], [.6, 0, 90, -45, 1.3, 2]]); cm([0, 8, 40, 0, 60, -40, 56], [0, 8, 38, 0, 62, -40, 54], L.k); }, [[0, 'firework_boom', .9]]);
// 413 «Aber es war das schönste auf» Theo y Jonte, uno al lado del otro, mirando arriba; mamá detrás con la taza vacía
shot(448.35, 'W', null, L => { stSet({ night: true, c: V(-10, 0, 30) }); put(theo, -10, 0, 30, PI); put(jonte, -7, 0, 30, PI); put(mama, -8.6, 0, 33, PI); for (const c of [theo, jonte, mama]) { actuar(c, 0, [[0, { headX: -.6 }]], { T: L.T }); cara(c, L.T, { expr: 'happy', mouth: 'open_smile' }); }
  fw(L, [[0, -8, 70, -30, 1.4, 3], [.5, 8, 80, -40, 1.3, 0]]); cm([-22, 3, 26, -8.4, 6, 31, 50], [-21, 3, 26.6, -8.4, 6.4, 31, 48], L.k); }, [[0, 'firework_boom', .8], [.5, 'warm_pad', .7]]);
// 414 «der Welt.» plano general del pueblo con fuegos, la nieve y las bolas por el suelo
shot(449.5, 'R', null, L => { stSet({ night: true }); BAUM.set('green'); BAUM.fall(1); fw(L, [[0, -30, 90, -30, 1.4, 0], [.2, 30, 100, -40, 1.4, 2]]); cm([50, 70, 100, 0, 20, 0, 56], [46, 68, 94, 0, 20, 0, 54], L.k); }, [[0, 'firework_boom', .9]]);
// 415 «Jonte brachte sein Buch selbst zur» la biblioteca abierta: Jonte mete el libro en el buzón RÜCKGABE
shot(450.05, 'W', null, L => { flSet(); put(jonte, FLX - 4, 0, -5.4, PI); actuar(jonte, 0, [[0, { aRx: 1.7, aRe: .3 }]], { T: L.T }); cara(jonte, L.T, { expr: 'happy' }); const k = clamp(L.lt / .8); show(BUCH, FLX - 4, 5.6, lerp(-6.4, -8.4, k), 0, 1).visible = k < 1; cm([FLX + 4, 7, 4, FLX - 4, 5, -7, 44], [FLX + 3, 7, 3, FLX - 4, 5, -7, 42], L.k); }, [[.6, 'book_slide', 1]]);
// 416 «Bibliothek.»
shot(451.4, 'C', null, L => { flSet(); put(biblio, FLX + 9, 0, -3, -.6); cara(biblio, L.T, { expr: 'shock' }); actuar(biblio, 0, [[0, GEST.shock]], { T: L.T }); onFace(biblio, 6, 0, 0, 40, L.k); }, [[.1, 'gasp', .6]]);
// 417 «Die Bibliothekarin rechnete die Strafe aus:» la bibliotecaria teclea en una calculadora gigante
shot(452.09, 'Z', null, L => { flSet(); put(biblio, FLX + 9, 0, -5.4, 0); actuar(biblio, 0, [[0, { aRx: 1.2 + Math.sin(L.T * 14) * .1, aRe: 1.3, aLx: 1.1, aLe: 1.3, headX: .3 }]], { T: L.T }); cara(biblio, L.T, { expr: 'determined' }); onBody(biblio, 10, 0, .35, 42, L.k, 8.6, null, 4.6); }, [[.1, 'calculator', 1]]);
// 418 «hundertdreiundvierzig Euro.» la carta de reclamación: 143 €
shot(453.87, 'F', 'punch', L => { flSet(); show(GELD, FLX + 9, 5.6, -1, 0, 1.6); cm([FLX + 9, 5.8, 3, FLX + 9, 5.6, -1, 40], [FLX + 9, 5.7, 2.4, FLX + 9, 5.6, -1, 38], L.k); badge('red', '143 €', W / 2, H * .22, clamp(L.lt / .2)); }, [[0, 'cash_register', 1]]);
// 419 «Dann musste sie sich hinlegen.» la bibliotecaria se tumba en el mostrador
shot(455.38, 'W', null, L => { flSet(); lie(biblio, FLX + 9, 4.4, -3, PI / 2, L, { aRx: 2.6, aRe: 1.6 }); cara(biblio, L.T, { eyes: 'closed', mouth: 'o', noBlink: true }); cm([FLX + 3, 7, 4, FLX + 9, 4.4, -3, 44], [FLX + 3.6, 7, 3.4, FLX + 9, 4.4, -3, 42], L.k); }, [[.3, 'thud_soft', .8], [.6, 'sigh', .7]]);
// 420 «Der Feuerwerksfabrikant hat bezahlt.» el fabricante pone un fajo de billetes en el mostrador
shot(456.49, 'C', null, L => { flSet(); put(fabrikant, FLX + 6, 0, 0, PI * .8); actuar(fabrikant, 0, [[0, { aRx: 1.6, aRe: .4 }]], { T: L.T }); grin(fabrikant, L.T); coins(L, 8, .2); onBody(fabrikant, 10, 0, .12, 42, L.k, 8.6); }, [[.2, 'cash_register', .9], [.5, 'coins', .8]]);
// 421 «Er hatte in einer Nacht vier» la fábrica vacía: ni una caja; cartel AUSVERKAUFT
const AUSV = P_(textPlane(14, 3, 700, 150, (c, w, h) => { c.fillStyle = '#2ab84a'; c.fillRect(0, 0, w, h); txt(c, 'AUSVERKAUFT!', w / 2, h / 2 + 4, 96, '#ffffff', '#0a4a1a', 8); }));
shot(457.87, 'W', null, L => { fwSet({ night: true }); FW.F.CR.visible = false; show(AUSV, FWX, 15, -19.6, 0, 1); cm([FWX - 10, 8, 30, FWX, 10, -20, 50], [FWX - 8, 8, 26, FWX, 10, -20, 48], L.k); }, [[.1, 'echo_empty', .8]]);
// 422 «Jahre Raketen verkauft.» lluvia de billetes sobre el fabricante feliz
shot(458.9, 'Z', null, L => { fwSet({ night: true }); FW.F.CR.visible = false; put(fabrikant, FWX, 0, -10, 0); actuar(fabrikant, 0, [[0, GEST.cheer]], { T: L.T }); laughF(fabrikant, L.T); coins(L, 12, 0); onBody(fabrikant, 12, 0, .12, 44, L.k, 10); badge('gold', '4 JAHRE IN 1 NACHT', W / 2, H * .62, clamp((L.lt - .2) / .3), 1, .8); }, [[.1, 'coins', 1], [.4, 'cash_register', .8]]);
// 423 «Er meinte, das sei das Mindeste.» el fabricante se encoge de hombros, modesto
shot(459.99, 'C', null, L => { flSet(); put(fabrikant, FLX + 6, 0, 0, PI * .8); actuar(fabrikant, 0, [[0, GEST.shrug]], { T: L.T }); talk(fabrikant, L.T, L.t0, L.t1, 'happy'); onFace(fabrikant, 6, 0, 0, 40, L.k); }, [[.1, 'chuckle', .7]]);
// 424 «Jonte bekam den zweiten Band:» la bibliotecaria (recuperada) le da el segundo libro
shot(461.4, 'W', null, L => { flSet(); put(biblio, FLX + 9, 0, -3, -PI / 2 + .3); actuar(biblio, 0, [[0, { aRx: 1.5, aRe: .3 }]], { T: L.T }); cara(biblio, L.T, { expr: 'happy' }); put(jonte, FLX + 4, 0, -1.4, PI / 2 - .3); actuar(jonte, 0, [[0, { aRx: 1.5, aRe: .3 }]], { T: L.T }); grin(jonte, L.T); show(BUCH2, FLX + 6.5, 4.6, -2.2, PI / 2, 1);
  cm([FLX + 6.5, 7, 7, FLX + 6.5, 4.4, -2, 44], [FLX + 6.5, 7, 6, FLX + 6.5, 4.4, -2, 42], L.k); }, [[.2, 'book_hug', .6]]);
// 425 «„Feuerwerk für Profis“.» la portada del segundo tomo; Jonte lo abraza
shot(462.88, 'Z', null, L => { flSet(); put(jonte, FLX + 4, 0, -1.4, 0); actuar(jonte, 0, [[0, GEST.hold]], { T: L.T }); grin(jonte, L.T); inHand(BUCH2, jonte, 'R', [-.4, .1, .7], .7); onBody(jonte, 10, 0, .12, 40, L.k, 8.6, null, 3.6); }, [[.1, 'magic_chime', .7]]);
// 426 «Und ich trage immer noch meinen» Theo, de día, con su casco rosa, caminando feliz por la plaza nevada
shot(464.32, 'W', null, L => { stSet({ day: true, c: V(0, 0, 30) }); walk(theo, L, -8, 32, PI / 2, 2, 0, 'happy'); BAUM.set('green'); onBody(theo, 13, .4, .12, 42, L.k, 11); }, [[.1, 'footsteps_snow', .7], [.5, 'whistle', .6]]);
// 427 «rosa Helm.» se toca el casco y guiña
shot(465.4, 'C', null, L => { stSet({ day: true, c: V(0, 0, 30) }); put(theo, 0, 0, 32, 0); actuar(theo, 0, [[0, { aRx: 2.6, aRe: 2.2, aRz: -.4 }]], { T: L.T }); grin(theo, L.T); onFace(theo, 5.4, 0, 0, 40, L.k); }, [[.1, 'knock_helmet', .7]]);
// 428 «Man weiß ja nie.» un carámbano cae… y rebota en el casco; Theo ni se inmuta
shot(466.14, 'F', null, L => { stSet({ day: true, c: V(0, 0, 30) }); put(theo, 0, 0, 32, 0); cara(theo, L.T, { expr: 'smug', mouth: 'smile' }); const k = clamp(L.lt / .35); const h = hp(theo); show(ICIC[1], h.x + (k >= 1 ? (L.lt - .35) * 4 : 0), k < 1 ? lerp(h.y + 8, h.y + 1.4, k * k) : h.y + 1.4 - (L.lt - .35) * 8, h.z, k >= 1 ? L.lt * 9 : 0, 1); onFace(theo, 6, 0, .4, 40, L.k); }, [[.35, 'helmet_bonk', .9]]);
// 429 «Geh zurück zum allerersten Bild.» zoom lento: el gran árbol como al principio, rebobinado
shot(466.9, 'R', 'slow', L => { stSet(); BAUM.set('old'); TINT = 'rgba(255,255,255,.06)'; cm([0, 14, 58, 0, 12, 0, 52], [0, 11, 46, 0, 10, 0, 48], 1 - L.k, easeInOut); }, [[.05, 'rewind', 1]]);
// 430 «Schau auf den untersten Ast.» la rama más baja
shot(468.55, 'Z', null, L => { stSet({ night: true }); BAUM.set('old'); const b = LOWP(); cm([b.x + 3, b.y + 3, b.z + 12, b.x, b.y, b.z, 44], [b.x + 1.6, b.y + 1, b.z + 6, b.x, b.y, b.z, 40], L.k); }, [[.1, 'whoosh_soft', .5]]);
// 431 «Du konntest die rote Kugel sehen.» la bola roja, brillante
shot(469.55, 'C', null, L => { stSet({ night: true }); BAUM.set('old'); const b = LOWP(); cm([b.x + 1, b.y + .6, b.z + 5, b.x, b.y, b.z, 38], [b.x + .8, b.y + .5, b.z + 4.4, b.x, b.y, b.z, 36], L.k); badge('red', 'ROT', W / 2, H * .22, clamp((L.lt - .3) / .3)); }, [[.1, 'ding_reveal', .7]]);
// 432 «Ich nicht.» la misma bola en la vista de Theo
shot(470.91, 'F', null, L => { stSet({ night: true }); pov(); BAUM.set('old'); const b = LOWP(); cm([b.x + .8, b.y + .5, b.z + 4.4, b.x, b.y, b.z, 36], [b.x + .7, b.y + .5, b.z + 4.1, b.x, b.y, b.z, 34], L.k); }, [[.05, 'tension_low', .6]]);
// 433 «Jetzt ist Juli.» ¡verano! el Marktplatz con hierba, sol, árboles de hoja
shot(471.51, 'W', null, L => { summerSt(); crowdAt(L, 0, 30, 12, 6, 20, 3, { mode: 'walk' }); cm([0, 16, 58, 0, 8, 0, 52], [0, 14, 54, 0, 8, 0, 50], L.k); badge('gold', 'JULI ☀', W / 2, H * .18, clamp((L.lt - .1) / .3)); }, [[.05, 'summer_birds', .9], [.3, 'ice_cream_bell', .6]]);
// 434 «Und am Baum im Rathaus hängt» dentro del Rathaus, un abeto pequeño en una maceta
const POTT = P_(new THREE.Group()); cyl(1.6, 1.2, 2, mat(0xb8582a, { roughness: .7 }), 14, POTT, 0, 1, 0); tanne(POTT, 0, 0, .55, 9).position.y = 1.8;
shot(472.43, 'S', null, L => { summerSt({ c: V(10, 0, -60) }); show(POTT, 10, 0, -62); show(KUG[1], 12, 4.6, -61, 0, .7); cm([18, 6, -46, 10, 4, -62, 46], [16, 5.6, -48, 10, 4, -62, 42], L.k); }, [[.1, 'clock_tick', .6]]);
// 435 «schon wieder eine einzige rote Kugel.» zoom lento: una sola bola roja colgando
shot(473.5, 'Z', 'slow', L => { summerSt({ c: V(10, 0, -60) }); show(POTT, 10, 0, -62); show(KUG[1], 12, 4.6, -61, L.T * .3, .7); cm([14, 6, -52, 12, 4.6, -61, 42], [12.6, 4.8, -57.4, 12, 4.6, -61, 36], L.k, easeIn); }, [[.1, 'tension_low', .8]]);
// 436 «Meine ist es nicht.» Theo niega con la cabeza, manos arriba
shot(474.89, 'C', 'punch', L => { summerSt({ c: V(0, 0, 30) }); put(theo, 0, 0, 32, 0); actuar(theo, 0, [[0, { aLx: 1.2, aLz: .9, aRx: 1.2, aRz: .9, aLe: .4, aRe: .4, headY: Math.sin(L.T * 12) * .4 }]], { T: L.T }); cara(theo, L.T, { expr: 'shock', mouth: 'grimace' }); onFace(theo, 5.4, 0, 0, 40, L.k); }, [[0, 'impact', .5]]);
// 437 «Ich habe Jonte zweimal nachschauen lassen.» Jonte con lupa mira la bola y asiente dos veces
shot(475.82, 'W', null, L => { summerSt({ c: V(0, 0, 30) }); put(jonte, 2, 0, 32, -.4); put(theo, -1.6, 0, 32, .4); actuar(jonte, 0, [[0, { aRx: 1.6, aRe: 1.2, headX: Math.sin(L.T * 9) * .25 }]], { T: L.T }); cara(jonte, L.T, { expr: 'smug' }); cara(theo, L.T, { expr: 'happy' }); actuar(theo, 0, [[0, GEST.cross]], { T: L.T });
  cm([0, 6, 44, .2, 4.4, 32, 44], [0, 6, 42, .2, 4.4, 32, 42], L.k); badge('green', '✔ ✔', W / 2, H * .2, clamp((L.lt - .3) / .3)); }, [[.3, 'ding', .6], [.7, 'ding', .6]]);
// 438 «Aber auf dem Rathausdach liegt schon» zoom lento al balcón del Rathaus en verano
shot(477.54, 'Z', 'slow', L => { summerSt(); lie(santa2, BALKP.x, BALKP.y + .9, BALKP.z, PI / 2, L, { aLx: 2.8, aRx: 2.8, aLe: 1.8, aRe: 1.8 }); cara(santa2, L.T, { expr: 'happy', eyes: 'closed', noBlink: true, mouth: 'smile' });
  cm([0, 10, 30, BALKP.x, BALKP.y + 1, BALKP.z, 50], [BALKP.x + 6, BALKP.y + 4, BALKP.z + 14, BALKP.x, BALKP.y + 1, BALKP.z, 40], L.k, easeIn); }, [[.1, 'summer_birds', .7], [.4, 'tension_low', .6]]);
// 439 «wieder ein Mann mit weißem Bart.» la barba blanca, tomando el sol
shot(478.9, 'C', null, L => { summerSt(); lie(santa2, BALKP.x, BALKP.y + .9, BALKP.z, PI / 2, L, { aLx: 2.8, aRx: 2.8, aLe: 1.8, aRe: 1.8 }); cara(santa2, L.T, { expr: 'happy', eyes: 'closed', noBlink: true, mouth: 'smile' }); show(SURF, BALKP.x + 4, BALKP.y + 3, BALKP.z - 1, 0, 1);
  const h = hp(santa2); cm([h.x + 1, h.y + 5, h.z + 5, h.x, h.y, h.z, 40], [h.x + .9, h.y + 4.6, h.z + 4.6, h.x, h.y, h.z, 38], L.k); }, [[.1, 'sigh_happy', .7]]);
// 440 «Diesmal in Badehose.» ¡golpe! Papá Noel en bañador de flores, gafas de sol, con una sombrilla
const BADEHOSE = P_(new THREE.Group()); { const m = mat(0xffffff, { map: canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#ff4a8a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { c.fillStyle = ['#ffd23f', '#ffffff'][i % 2]; c.beginPath(); c.arc((i * 23) % w, (i * 37) % h, 6, 0, 7); c.fill(); } }), roughness: .6 }); box(2.7, 1.1, 1.9, m, .3, BADEHOSE, 0, 0, 0); }
shot(480.3, 'F', 'punch', L => { summerSt(); put(santa2, BALKP.x, BALKP.y, BALKP.z, .3); actuar(santa2, 0, [[0, 'wave']], { T: L.T }); grin(santa2, L.T); show(SURF, BALKP.x + 4, BALKP.y + 3, BALKP.z - 1, 0, 1);
  cm([BALKP.x + 3, BALKP.y + 4.4, BALKP.z + 17, BALKP.x, BALKP.y + 3.4, BALKP.z, 44], [BALKP.x + 2.6, BALKP.y + 4.2, BALKP.z + 15, BALKP.x, BALKP.y + 3.4, BALKP.z, 42], L.k); badge('gold', 'BADEHOSE', W / 2, H * .2, clamp(L.lt / .2)); }, [[0, 'impact', .7], [.2, 'ho_ho', .8], [.6, 'summer_birds', .5]]);
