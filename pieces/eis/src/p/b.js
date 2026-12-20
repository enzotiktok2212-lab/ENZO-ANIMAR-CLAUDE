// ===== B: Mats, su amigo de abajo, la Schneekanone y «LICHT» (35,1 – 75,5 s) =====
// posiciones del cuarto de Mats (ZI) y del de abajo (ZU, y = −18)
const ZP = { x: ZIX + 2, z: 4 };   // donde juegan (vaho)
function matsBauch(L, o = {}) { put(mats, ZP.x + (o.dx ?? 0), .62, ZP.z + 3.4 + (o.dz ?? 0), PI); mats.root.rotation.order = 'YXZ'; mats.root.rotation.set(PI / 2, PI, 0); mats.blob.visible = false;
  actuar(mats, 0, [[0, { aLx: 1.7, aRx: 1.7, aLe: 2.2, aRe: 2.2, aLz: -.35, aRz: -.35, headX: -.75, ...(o.pose || {}) }]], { T: L.T }); }
function freundRuecken(L, o = {}) { lie(freund, ZP.x + (o.dx ?? 0), o.y ?? -2.1, ZP.z + 3.4 + (o.dz ?? 0), 0, L, { aLx: o.aL ?? 2.6, aRx: o.aR ?? 2.6, aLz: .3, aRz: .3, headX: -.2, ...(o.pose || {}) }); freund.blob.visible = false; }
// 27 «Ich heiße Mats.» Mats en la plaza, saluda a cámara con su gorro naranja; detrás la ciudad helada
shot(35.07, 'F', null, L => { stSet({ c: V(-10, 0, 26) }); put(mats, -10, 0, 26, .2); actuar(mats, L.lt, [[0, 'idle'], [.15, 'wave']], { T: L.T }); talk(mats, L.T, L.t0, L.t1, 'happy'); breath(mats, L);
  iceCrowd(L, -10, 10, 6, 10, 20, 12, { mode: 'walk' }); unterEis(L, -10, 22, 6, { sp: 6, cols: 3 }); onBody(mats, 13, .15, .08, 42, L.k, 11); badge('tag', 'MATS', W / 2, H * .17, clamp((L.lt - .1) / .25)); }, [[.1, 'whoosh_soft', .4], [.3, 'skate', .4]]);
// 28 «Und unter meinem Bett schwebt immer einer.» su cuarto: zoom lento bajo la cama, a través del suelo de hielo se ve un Geist flotando boca arriba
shot(35.89, 'Z', 'slow', L => { ziSet(); freundRuecken(L, { dx: -10, dz: -7.4, y: -2.3 }); cara(freund, L.T, {}); cm([ZIX + 6, 6, 12, ZIX - 8, 0, -4, 52], [ZIX - 1, 2.4, 6, ZIX - 8, -1.6, -4, 44], L.k, easeIn); }, [[.1, 'room_tone', .5], [.8, 'moan', .5]]);
// 29 «Er ist so alt wie ich.» cenital: la cara de Mats arriba y la del Geist abajo, alineadas como un espejo
shot(37.63, 'C', null, L => { ziSet(); matsBauch(L); cara(mats, L.T, { expr: 'happy', mouth: 'smile' }); freundRuecken(L); cara(freund, L.T, {}); cm([ZP.x + 3.2, 9, ZP.z + 8.6, ZP.x, 0, ZP.z + 6.2, 40], [ZP.x + 2.6, 8, ZP.z + 8, ZP.x, 0, ZP.z + 6.2, 38], L.k); }, [[.2, 'ice_creak', .4]]);
// 30 «Er liegt auf dem Rücken,» desde abajo (cuarto de abajo): el amigo tumbado boca arriba flotando bajo el hielo
shot(38.73, 'S', null, L => { zuSet(); freundRuecken(L); cara(freund, L.T, {}); matsBauch(L); cara(mats, L.T, { expr: 'happy' }); cm([ZP.x + 10, -9, ZP.z + 14, ZP.x, -2, ZP.z + 3, 46], [ZP.x + 9, -8, ZP.z + 12, ZP.x, -2, ZP.z + 3, 44], L.k); }, [[.1, 'whoosh_soft', .4]]);
// 31 «ich auf dem Bauch.» Mats boca abajo sobre el hielo, barbilla en las manos, los pies balanceándose
shot(39.58, 'W', null, L => { ziSet(); matsBauch(L, { pose: { lLk: .8 + Math.sin(L.T * 4) * .5, lRk: .8 - Math.sin(L.T * 4) * .5 } }); grin(mats, L.T); freundRuecken(L); cm([ZP.x + 9, 3, ZP.z + 7, ZP.x, 1, ZP.z + 4, 44], [ZP.x + 8, 2.6, ZP.z + 6.4, ZP.x, 1, ZP.z + 4, 42], L.k); }, [[.1, 'cloth', .5]]);
// 32 «Dann hauchen wir beide gegen das Eis» los dos soplan: el vaho blanco se extiende sobre el hielo
shot(40.29, 'Z', null, L => { ziSet(); matsBauch(L); cara(mats, L.T, { expr: 'neutral', mouth: 'o' }); freundRuecken(L); cara(freund, L.T, { mouth: 'o' }); FOGZ.set(easeOut(clamp(L.lt / 1.2)), 0); breath(mats, L);
  cm([ZP.x + 4, 6, ZP.z + 6, ZP.x, 0, ZP.z + 2, 42], [ZP.x + 3, 5, ZP.z + 5, ZP.x, 0, ZP.z + 2, 40], L.k); }, [[.1, 'breath_out', .9], [.6, 'breath_out', .7]]);
// 33 «und spielen im Beschlag Käsekästchen.» cenital sobre el vaho: los puntos y las rayas aparecen, dedos arriba y abajo
shot(41.95, 'F', null, L => { ziSet(); matsBauch(L, { pose: { aRx: 1.2, aRe: 1.2, aRz: .2 } }); cara(mats, L.T, { expr: 'determined' }); freundRuecken(L, { aR: 2.9 }); FOGZ.set(1, .15 + L.k * .45, 'kk'); badge('tag', 'KÄSEKÄSTCHEN', W / 2, H * .16, clamp((L.lt - .2) / .25), 1, .85);
  cm([ZP.x + .4, 8.6, ZP.z + .6, ZP.x, 0, ZP.z, 40], [ZP.x + .3, 7.6, ZP.z + .5, ZP.x, 0, ZP.z, 38], L.k); }, [[.1, 'squeak_glass', .9], [.5, 'squeak_glass', .7]]);
// 34 «Er gewinnt jedes Mal.» casi todas las casillas con su letra; el amigo enseña los dientes (sonrisa de monstruo); Mats se tapa la cara
shot(43.17, 'C', null, L => { ziSet(); matsBauch(L, { pose: { aRx: 2.3, aRz: -.45, aRe: 2.35 } }); cara(mats, L.T, { expr: 'sad', mouth: 'grimace' }); freundRuecken(L, { aL: 2.9, aR: 1.2 }); FOGZ.set(1, .7 + L.k * .3, 'kk');
  cm([ZP.x + 6, 7, ZP.z + 5, ZP.x, -.5, ZP.z + 2.5, 44], [ZP.x + 5.4, 6.4, ZP.z + 4.6, ZP.x, -.5, ZP.z + 2.5, 42], L.k); }, [[.1, 'giggle_low', .8]]);
// 35 «Denn er malt spiegelverkehrt» desde abajo: la garra del amigo dibuja rapidísima, letras al revés
shot(44.4, 'R', null, L => { ziSet(); freundRuecken(L, { aL: 2.9, aR: 3.0, pose: { aRz: Math.sin(L.T * 18) * .25 } }); FOGZ.set(1, .5, 'kk'); cm([ZP.x + 2.6, 6.5, ZP.z + 3.2, ZP.x, -1, ZP.z + 1, 42], [ZP.x + 2.2, 5.8, ZP.z + 2.8, ZP.x, -1, ZP.z + 1, 40], L.k); }, [[.05, 'scribble_fast', 1]]);
// 36 «schneller als ich normal.» Mats dibuja una raya lentísimo, con la lengua fuera; contador 1 contra 8
shot(45.5, 'W', null, L => { ziSet(); matsBauch(L, { pose: { aRx: 1.3, aRe: 1.0, aRz: .1 + L.k * .2 } }); cara(mats, L.T, { expr: 'determined', mouth: 'grimace' }); freundRuecken(L); FOGZ.set(1, .9, 'kk');
  cm([ZP.x - 4, 5, ZP.z + 9, ZP.x, 1.5, ZP.z + 4.5, 40], [ZP.x - 3.4, 4.6, ZP.z + 8.2, ZP.x, 1.5, ZP.z + 4.5, 38], L.k); badge('red', '1 : 8', W / 2, H * .18, clamp((L.lt - .2) / .25)); }, [[.1, 'squeak_glass', .5], [.5, 'fail_horn', .5]]);
// 37 «Einmal habe ich meine ganze Klasse mitgebracht,» la puerta del cuarto: entra media clase con gorros y mochilas
shot(46.51, 'S', null, L => { ziSet(); for (let i = 0; i < 7; i++) { const c = KIDS[i + 2]; put(c, ZIX - 6 + i * 2.2, 0, 11 - L.lt * 3 - (i % 2) * 2.4, PI + (i - 3) * .08); actuar(c, 0, [[0, walkP(L.T, i)]], { T: L.T }); cara(c, L.T + i, { expr: 'happy', mouth: 'open_smile' }); }
  put(mats, ZIX + 8, 0, 2, -PI / 2 - .4); actuar(mats, 0, [[0, { aRx: 1.6, aRz: -.3, aRe: .2, aLz: .1 }]], { T: L.T }); grin(mats, L.T); cm([ZIX + 2, 7, -6, ZIX, 4, 8, 50], [ZIX + 1, 7.2, -5, ZIX, 4, 8, 48], L.k); }, [[.1, 'footsteps_kids', .9], [.4, 'kids_chatter', .7]]);
// 38 «damit sie ihn kennenlernt.» los niños de rodillas en círculo alrededor del vaho, mirando abajo
shot(48.43, 'Z', null, L => { ziSet(); for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2 + .3, c = KIDS[i + 2]; put(c, ZP.x + Math.sin(a) * 5.4, 0, ZP.z + 3 + Math.cos(a) * 5.4, a + PI); actuar(c, 0, [[0, { crouch: .55, lean: .6, headX: .7, aLx: .8, aRx: .8, lLx: 1.1, lRx: 1.1, lLk: 1.6, lRk: 1.6 }]], { T: L.T }); cara(c, L.T + i, { expr: 'happy', mouth: 'o' }); }
  freundRuecken(L, { aL: .4, aR: .4 }); cara(freund, L.T, {}); cm([ZP.x + 2, 13, ZP.z + 9, ZP.x, 0, ZP.z + 3, 48], [ZP.x + 1.6, 12, ZP.z + 8, ZP.x, 0, ZP.z + 3, 46], L.k); }, [[.2, 'kids_whisper', .8]]);
// 39 «Aber als er sie sah,» desde abajo: el amigo ve un círculo de caras encima y se encoge
shot(49.45, 'F', null, L => { zuSet(); for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2 + .3, c = KIDS[i + 2]; put(c, ZP.x + Math.sin(a) * 5.4, 0, ZP.z + 3 + Math.cos(a) * 5.4, a + PI); actuar(c, 0, [[0, { crouch: .55, lean: .6, headX: .7, aLx: .8, aRx: .8, lLx: 1.1, lRx: 1.1, lLk: 1.6, lRk: 1.6 }]], { T: L.T }); cara(c, L.T + i, { expr: 'happy' }); }
  freundRuecken(L, { aL: 1.6, aR: 1.6, pose: { aLe: 2, aRe: 2 } }); cm([ZP.x + 4, -9, ZP.z + 6, ZP.x, 1, ZP.z + 3, 52], [ZP.x + 3.4, -8, ZP.z + 5.4, ZP.x, 1, ZP.z + 3, 50], L.k); }, [[.1, 'heartbeat', .6]]);
// 40 «drückte er nur die Hände ans Eis und stöhnte.» manos con garras golpean el hielo desde abajo; los niños saltan hacia atrás gritando
shot(50.37, 'C', 'punch', L => { ziSet(); const k = easeOut(clamp(L.lt / .35)); for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2 + .3, c = KIDS[i + 2], r = 5.4 + k * 2.6; put(c, ZP.x + Math.sin(a) * r, 0, ZP.z + 3 + Math.cos(a) * r, a + PI); actuar(c, 0, [[0, 'recoil']], { T: L.T }); cara(c, L.T + i, { expr: 'scream' }); }
  freundRuecken(L, { y: -1.4, aL: 3.0, aR: 3.0, pose: { aLz: .5, aRz: .5 } }); cara(freund, L.T, {}); SHAKE = .5; cm([ZP.x + 2.4, 11, ZP.z + 10, ZP.x, 0, ZP.z + 3, 50], [ZP.x + 2, 12, ZP.z + 11, ZP.x, 0, ZP.z + 3, 52], L.k); }, [[0, 'hand_slam_ice', 1], [.1, 'moan_deep', .9], [.25, 'kids_scream', .8]]);
// 41 «Seitdem nennen sie mich Geisterjunge.» en el pasillo del cole los niños lo señalan y se ríen; cartel pegado a su espalda
shot(52.09, 'W', null, L => { klSet(); put(mats, KLX, 0, 6, PI); actuar(mats, 0, [[0, 'slump']], { T: L.T }); cara(mats, L.T, { expr: 'sad' }); for (let i = 0; i < 5; i++) { const c = KIDS[i + 3]; put(c, KLX - 8 + i * 4, 0, 14 + (i % 2) * 2, PI); actuar(c, 0, [[0, i % 2 ? 'point' : 'point_l']], { T: L.T }); laughF(c, L.T + i); }
  cm([KLX + 3, 7, -6, KLX, 4, 8, 50], [KLX + 2.5, 7, -5, KLX, 4, 8, 48], L.k); badge('cyan', 'GEISTERJUNGE', W / 2, H * .2, clamp((L.lt - .2) / .25)); }, [[.1, 'kids_laugh', .9], [.6, 'kids_laugh', .6]]);
// 42 «Und genau deshalb kaufte» el alcalde de chistera en la plaza, furioso, señala a los Geister del hielo
shot(53.55, 'R', null, L => { stSet({ c: V(0, 0, 10) }); put(mayor, 0, 0, 10, .3); actuar(mayor, 0, [[0, { aRx: 1.2, aRz: -.4, aRe: .2, lean: .2, headX: .4 }]], { T: L.T }); talk(mayor, L.T, L.t0, L.t1, 'angry'); unterEis(L, -1, 15, 4, { sp: 5, cols: 2, expr: 'angry' });
  onBody(mayor, 15, .5, .16, 44, L.k, 13); }, [[.1, 'grumble', .7]]);
// 43 «der Bürgermeister die größte» firma un contrato enorme sobre un barril; detrás tapan con una lona algo gigantesco
shot(54.73, 'I', null, L => { stSet({ c: V(0, 0, -20) }); put(mayor, -6, 0, -14, .6); actuar(mayor, 0, [[0, { aRx: 1.1, aRe: 1.4, aRz: -.2, lean: .2, headX: .4 }]], { T: L.T }); cara(mayor, L.T, { expr: 'smug', mouth: 'smirk' }); KANONE.g.visible = true;
  cm([-18, 8, 6, -2, 10, -36, 50], [-16, 9, 4, -2, 14, -36, 52], L.k); }, [[.1, 'pen_sign', .9], [.5, 'crowd_murmur', .5]]);
// 44 «Schneekanone der Welt.» grúa por la torre amarilla de la Schneekanone hasta la boca del cañón
shot(55.97, 'Z', 'slow', L => { stSet({ c: V(0, 0, -40) }); KANONE.g.visible = true; iceCrowd(L, 0, -20, 10, 6, 14, 3, { mode: 'shock', face: V(0, 20, -40) }); cm([8, 4, -6, 0, 6, -40, 54], [10, 30, -2, 0, 38, -40, 54], L.k, easeInOut); }, [[.1, 'metal_creak', .8], [.6, 'crowd_ooh', .6]]);
// 45 «Zwölf Meter hoch.» contrapicado: la máquina tapa el cielo; 12 METER
shot(57.1, 'F', 'punch', L => { stSet({ c: V(0, 0, -40) }); KANONE.g.visible = true; put(mayor, 2, 0, -26, PI * .9); cara(mayor, L.T, { expr: 'smug' }); cm([4, 1.6, -14, 0, 30, -40, 60], [4.4, 1.4, -15, 0, 32, -40, 58], L.k); badge('gold', '12 METER', W / 2, H * .62, clamp((L.lt - .05) / .2)); }, [[0, 'impact', .7], [.2, 'metal_hum', .6]]);
// 46 «Genug Schnee für jede Straße der Stadt.» prueba: un chorro de nieve sale disparado sobre los tejados
shot(57.99, 'S', null, L => { stSet({ c: V(0, 0, -10) }); KANONE.g.visible = true; KANONE.spray(L.T, clamp(L.lt / .4), 1.4); iceCrowd(L, 10, 0, 10, 6, 18, 6, { mode: 'shock', face: V(0, 30, 0) }); cm([34, 12, 30, 0, 18, -20, 56], [30, 14, 26, 0, 20, -20, 56], L.k); }, [[.0, 'machine_start', 1], [.3, 'snow_blast', 1]]);
// 47 «Endlich Ruhe, sagte er.» el alcalde al micrófono, brazos abiertos; algunos aplauden
shot(59.71, 'C', null, L => { stSet({ c: V(0, 0, -16) }); KANONE.g.visible = true; put(mayor, 0, 0, -18, 0); actuar(mayor, 0, [[0, { aLx: .9, aRx: .9, aLz: .9, aRz: .9, aLe: .2, aRe: .2, headX: -.15 }]], { T: L.T }); talk(mayor, L.T, L.t0, L.t1, 'happy');
  iceCrowd(L, 0, -6, 10, 6, 14, 7, { mode: 'clap', face: V(0, 0, -18) }); bubble(mayor, 'Endlich Ruhe!', clamp((L.lt - .1) / .25), 1.3); onBody(mayor, 16, 0, .12, 44, L.k, 14); }, [[.1, 'mic_feedback', .4], [.4, 'clap_small', .7]]);
// 48 «Sagt der Mann,» noche: su dormitorio a oscuras, solo brilla algo amarillo junto a la cama
shot(60.95, 'B', null, L => { mbSet(); lie(mayorPJ, MBX - 8, 4.4, -2.5, 0, L, { aLx: 1.2, aRx: 1.2, aLe: 1.6, aRe: 1.6, aLz: -.6, aRz: -.6 }); sleepF(mayorPJ, L.T); cm([MBX + 6, 10, 10, MBX - 9, 3, -5, 48], [MBX + 4, 9, 8, MBX - 9, 3, -5, 46], L.k); }, [[.1, 'snore', .8], [.6, 'clock_tick', .5]]);
// 49 «der mit einem Entchen-Nachtlicht schläft.» zoom al patito luminoso; el alcalde con gorro de dormir abraza un patito de peluche
shot(61.93, 'Z', 'punch', L => { mbSet(); lie(mayorPJ, MBX - 8, 4.4, -2.5, 0, L, { aLx: 1.2, aRx: 1.2, aLe: 1.6, aRe: 1.6, aLz: -.6, aRz: -.6 }); sleepF(mayorPJ, L.T); const h = hp(mayorPJ);
  cm([MBX - 11, 6.5, -2, MBX - 13, 4, -8, 44], [MBX - 11.6, 6, -3.4, MBX - 13.4, 4.2, -8.6, 40], L.k); badge3('q', 'Z', h.clone().add(V(1, 2 + (L.T % 1) * 2, 0)), 1, .6); }, [[0, 'squeak_toy', 1], [.3, 'snore', .6]]);
// 50 «Aber an dem Abend wollte mein Freund nicht spielen.» noche en su cuarto: Mats espera con el vaho listo; abajo el amigo, de lado, le da la espalda
shot(63.17, 'W', null, L => { ziSet({ night: true }); matsBauch(L); cara(mats, L.T, { expr: 'worried' }); lie(freund, ZP.x + 1.5, -2.4, ZP.z + 3.4, 0, L, { aLx: 1.4, aRx: 1.4, aLe: 2.2, aRe: 2.2, lLx: 1.2, lRx: 1.2, lLk: 1.6, lRk: 1.6 }, PI / 2); freund.blob.visible = false; FOGZ.set(.6, 0);
  cm([ZP.x + 8, 7, ZP.z + 10, ZP.x, -.5, ZP.z + 3.4, 46], [ZP.x + 7, 6.4, ZP.z + 9, ZP.x, -.5, ZP.z + 3.4, 44], L.k); }, [[.1, 'clock_tick', .6], [.7, 'sigh', .5]]);
// 51 «Stattdessen hauchte er von unten gegen das Eis» desde abajo: la cara de monstruo pegada al hielo, su aliento lo empaña
shot(65.2, 'Z', null, L => { ziSet({ night: true }); freundRuecken(L, { y: -1.3, aL: .5, aR: .5 }); FOGZ.set(.45 * easeOut(clamp(L.lt / 1)), 0); FOGZ.visible = false; const h = hp(freund); cm([h.x + .8, 4.6, h.z + 1.6, h.x, h.y, h.z, 42], [h.x + .7, 4, h.z + 1.4, h.x, h.y, h.z, 40], L.k); breath(freund, L); }, [[.1, 'breath_out', 1], [.6, 'ice_creak', .5]]);
// 52 «und schrieb ein einziges Wort.» una garra escribe en el vaho, letra a letra
shot(66.86, 'S', null, L => { ziSet({ night: true }); freundRuecken(L, { aL: .5, aR: 3.0, pose: { aRz: Math.sin(L.T * 10) * .2 } }); FOGZ.set(1, L.k * .8, 'licht', false); cm([ZP.x + .5, 8, ZP.z + 1.4, ZP.x, 0, ZP.z, 40], [ZP.x + .4, 7.2, ZP.z + 1.2, ZP.x, 0, ZP.z, 38], L.k); }, [[.1, 'scribble_slow', 1]]);
// 53 «Spiegelverkehrt,» desde abajo se ve al revés (THCIL)
shot(67.94, 'R', null, L => { ziSet({ night: true }); freundRuecken(L, { aL: .5, aR: 2.2 }); FOGZ.set(1, 1, 'licht', true); cm([ZP.x + .4, 7, ZP.z + 1, ZP.x, 0, ZP.z, 40], [ZP.x + .3, 6.4, ZP.z + .9, ZP.x, 0, ZP.z, 38], L.k); badge('tag', 'SPIEGELVERKEHRT', W / 2, H * .17, clamp((L.lt - .2) / .25), 1, .85); }, [[.1, 'whoosh_soft', .4]]);
// 54 «damit ich es lesen konnte.» Mats, linterna en mano, se acerca con los ojos muy abiertos
shot(68.98, 'C', null, L => { ziSet({ night: true }); matsBauch(L, { pose: { headX: -1.1 } }); cara(mats, L.T, { expr: 'gasp' }); FOGZ.set(1, 1, 'licht'); TL.intensity = 60; TL.position.copy(hp(mats)).add(V(0, 1, -2)); faceCamLying(mats, 3.2, -.2, L.k); }, [[.1, 'gasp', .7]]);
// 55 «Licht.» cenital: LICHT escrito en el vaho; golpe de zoom
shot(69.94, 'F', 'punch', L => { ziSet({ night: true }); FOGZ.set(1, 1, 'licht'); freundRuecken(L, { aL: .5, aR: .5 }); TL.intensity = 50; TL.position.set(ZP.x, 4, ZP.z + 2); cm([ZP.x, 6.4, ZP.z + .4, ZP.x, 0, ZP.z, 40], [ZP.x, 6.0, ZP.z + .3, ZP.x, 0, ZP.z, 38], L.k); badge('gold', 'LICHT', W / 2, H * .2, clamp((L.lt - .05) / .2)); }, [[0, 'hit_dark', .9]]);
// 56 «Denn sobald der Schnee kam,» de noche, la Schneekanone con sus focos; operarios cargando
shot(70.32, 'I', null, L => { stSet({ night: true, c: V(0, 0, -40) }); KANONE.g.visible = true; for (let i = 0; i < 3; i++) walk(ELT[6 + i], L, -8 + i * 7, -24, PI * (i % 2 ? .8 : 1.2), 1.6, i, 'neutral'); TL.intensity = 400; TL.position.set(0, 20, -26);
  cm([24, 6, 8, 0, 16, -40, 52], [22, 7, 5, 0, 18, -40, 50], L.k); }, [[.1, 'machine_hum', .8], [.6, 'metal_clank', .6]]);
// 57 «würde es da unten für immer dunkel werden.» la ciudad de abajo: la luz gris se apaga, los Geister miran arriba
shot(71.53, 'S', 'slow', L => { utSet({ fd: .004 }); for (let i = 0; i < 6; i++) geistStand(GEIST[i], -10 + i * 4, UY, 14 + (i % 2) * 4, PI + (i - 3) * .1, L, i, { up: .6, headX: -.6 }); DARK = .65 * easeIn(L.k);
  cm([0, UY + 6, 34, 0, UY + 8, 10, 50], [0, UY + 4, 30, 0, UY + 10, 10, 48], L.k); }, [[.1, 'moan_crowd', .8], [.8, 'wind_cold', .6]]);
// 58 «Also musste ich ihn rausholen.» Mats se pone el gorro, coge la linterna: decidido
shot(73.12, 'C', null, L => { ziSet({ night: true }); put(mats, ZIX + 6, 0, 0, -.4); actuar(mats, L.lt, [[0, { aLx: 2.6, aRx: 2.6, aLe: 1.6, aRe: 1.6 }], [.6, { aRx: 1.2, aRe: .4, aLx: .3 }]], { T: L.T }); cara(mats, L.T, { expr: 'determined' }); inHand(LAMPE, mats, 'R', [0, -.4, .4], 1.2);
  TL.intensity = 40; TL.position.copy(hp(mats)).add(V(0, 2, 3)); onBody(mats, 10, -.2, .06, 42, L.k, 8.5); }, [[.2, 'cloth', .7], [.9, 'flashlight_click', 1]]);
// 59 «Noch in dieser Nacht.» corre por la plaza helada de noche; bajo el hielo brillan los ojos de los Geister
shot(74.57, 'W', null, L => { stSet({ night: true, fill: 0, c: V(10, 0, 0) }); put(mats, 14 - L.lt * 10, Math.abs(Math.sin(L.T * 13)) * .35, 4 - L.lt * 4, -PI / 2 - .3); actuar(mats, 0, [[0, runP(L.T, 0)]], { T: L.T }); cara(mats, L.T, { expr: 'determined', mouth: 'o' }); inHand(LAMPE, mats, 'R', [0, -.4, .4], 1.2);
  unterEis(L, 8, 2, 10, { sp: 6, cols: 4 }); ULAMP.intensity = 400; ULAMP.position.set(8, -10, 2); cm([18, 5, 16, 6, 2, 2, 46], [10, 5, 14, 2, 2, 0, 46], L.k); }, [[.0, 'run_snow', 1], [.4, 'moan', .4]]);
