// ---------- c: el viernes en la línea y la JBL (59 – 94 s) ----------
// JBL en mi mano derecha; los radiadores laten
function jblEnMano(T, on = 1, s = 1) { POST.push(() => { ich.root.updateMatrixWorld(true); attach(JBL, ich.aR.hand, [0, -.7, .5], [0, 0, 0], s); const p = 1 + on * Math.abs(Math.sin(T * 13)) * .35; JBL.userData.pas.forEach(m => m.scale.set(p, 1, p)); }); }
// 52 «Freitag.»: golpe de zoom: la calle por la mañana, todos llegan a la línea
shot(wt('Freitag', 1, 58), 'Z', 'punch', L => { strasse(L, { morning: true }); herds(L, { z0: 40, z1: -110, gap: 3 + 6 * (1 - L.k) });
  badge('gold', 'FREITAG', W * .5, H * .22, clamp(L.lt / .2), 1, 1);
  cm([0, 70, 70, 0, 0, -60, 46], [0, 62, 50, 0, 0, -70, 46], L.k); sh(V(0, 0, -40), 120); }, [[0, 'zoom_in', .4], [.2, 'murmur', .4]]);
// 53 «Alle standen an der Linie.»: a ras de suelo sobre la línea: conejos a la izquierda y patatas a la derecha, punta con punta
shot(wt('Alle', 1, 59.5), 'S', null, L => { strasse(L, { morning: true }); hasenAt(L, grid(10, -2.6, 0, -3.4, -5, 2, PI / 2, .3, 21), 'clasp'); kartsAt(L, grid(10, 2.6, 0, 3.6, -5, 2, -PI / 2, .3, 22), 'idle');
  cm([0, 2.2, 14, 0, 2, -20, 50], [0, 2.6, 8, 0, 2.2, -24, 50], L.k); sh(V(0, 0, -6), 30); }, [[0, 'steps', .4], [.3, 'cloth', .3]]);
// 54 «Zweitausend Hasen.»: la mitad izquierda desde arriba: un mar de conejos
shot(wt('Zweitausend'), 'W', null, L => { strasse(L, { morning: true }); herds(L, { z0: 40, z1: -110, gap: 3 });
  badge('gold', '2.000', W * .5, H * .25, clamp(L.lt / .2), 1, 1.3);
  cm([-30, 40, 30, -10, 0, -40, 48], [-26, 34, 10, -10, 0, -50, 48], L.k); sh(V(-10, 0, -30), 90); }, [[0, 'whoosh', .4], [.1, 'cash_reg', .35]]);
// 55 «Zweitausend Kartoffeln.»: la mitad derecha: un mar de patatas
shot(wt('Zweitausend', 2), 'R', null, L => { strasse(L, { morning: true }); herds(L, { z0: 40, z1: -110, gap: 3 });
  badge('red', '2.000', W * .5, H * .25, clamp(L.lt / .2), 1, 1.3);
  cm([30, 40, 30, 10, 0, -40, 48], [26, 34, 10, 10, 0, -50, 48], L.k); sh(V(10, 0, -30), 90); }, [[0, 'whoosh_soft', .4], [.1, 'cash_reg', .35]]);
// 56 «Petryk!» (audio original): Petryk grita a cámara, las orejas de los conejos se doblan
shot(wt('Petryk', 1, 64), 'C', 'punch', L => { strasse(L, { morning: true, noPF: true }); shoutRings(PET, shoutK(L.T));
  orb(L.k, V(-58, 54, -190), null, [46, .4, -.05, 48], [40, .42, -.08, 48]); sh(V(-58, 0, -190), 90); }, [[0, 'impact', .4]]);
// 57 «Petryk hat sich runtergebeugt.»: Petryk se inclina sobre los tejados; su cara gigante encima de la calle
shot(wt('Petryk', 1, 64.5), 'F', null, L => { strasse(L, { morning: true, noPF: true, petRy: PI / 2 - .2, petMode: 'lean', petPose: { k: easeInOut(clamp(L.lt / .9)) } }); herds(L, { z0: 40, z1: -110 });
  cm([12, 30, -48, -38, 38, -186, 44], [8, 28, -70, -38, 36, -186, 44], L.k); sh(V(-30, 0, -150), 100); }, [[0, 'creak', .4], [.3, 'whoosh_soft', .4]]);
// 58 «Papa Frita hat sich runtergebeugt.»: Papa Frita también se inclina desde la derecha
shot(wt('Papa', 1, 66.4), 'I', null, L => { strasse(L, { morning: true, noPet: true, pfRy: -PI / 2 + .2, pfMode: 'lean', pfPose: { k: easeInOut(clamp(L.lt / .9)) } }); herds(L, { z0: 40, z1: -110 });
  cm([-12, 30, -48, 38, 30, -186, 44], [-8, 28, -70, 38, 28, -186, 44], L.k); sh(V(30, 0, -150), 100); }, [[0, 'creak', .4], [.3, 'whoosh_soft', .4]]);
// 59 «Keiner hat einen Ton gesagt.»: silencio: travelling lento por la línea, todos quietos, los dos gigantes inclinados encima
shot(wt('Keiner'), 'S', null, L => { strasse(L, { morning: true, petRy: PI / 2 - .2, petMode: 'lean', petPose: { k: 1 }, pfRy: -PI / 2 + .2, pfMode: 'lean', pfPose: { k: 1 } }); herds(L, { z0: 40, z1: -110, hMode: 'still', kMode: 'still' });
  put(ich, 0, 0, -112, 0); actuar(ich, 0, [[0, 'neutral']], { T: L.T }); cara(ich, L.T, { expr: 'worried', mouth: 'flat' });
  cm([0, 30, -20, 0, 24, -160, 60], [0, 27, -40, 0, 24, -160, 60], L.k, x => x); sh(V(0, 0, -110), 100); }, [[0, 'crickets', .5], [.6, 'wind', .3]]);
// 60 «Dann sagte der Bürgermeister:»: el alcalde sube a un cajón junto a la línea
shot(wt('Dann', 1, 70.5), 'B', null, L => { strasse(L, { morning: true, noGiants: true }); show(KISTE, 5, 0, -114, .3, 1.2); put(wendt, 5, 1.95, -114, -.5); actuar(wendt, L.lt, [[0, 'cross']], { T: L.T }); talk(wendt, L.T, L.t0, L.t1, 'smug');
  hasenAt(L, [[-6, -104, .6], [-9, -108, .8]], 'clasp'); kartsAt(L, [[11, -104, -.4], [13, -109, -.6]], 'idle');
  orb(L.k, V(4, 5.5, -112), null, [24, -.35, .12, 44], [20, -.15, .1, 44]); sh(V(4, 0, -112), 30); }, [[0, 'whoosh', .4], [.2, 'steps_heavy', .3]]);
// 61 «„Entscheide dich.“»: zoom lento a su cara mientras me señala
shot(wt('Entscheide', 1, 72), 'Z', 'slow', L => { strasse(L, { morning: true, noGiants: true }); show(KISTE, 5, 0, -114, .3, 1.2); put(wendt, 5, 1.95, -114, -.5); actuar(wendt, L.lt, [[0, 'point']], { T: L.T }); talk(wendt, L.T, L.t0, L.t1, 'angry');
  onFace(wendt, 5.5, .1, 0, 40, L.k, 3.8); sh(V(5, 0, -114), 20); }, [[0, 'riser', .4], [.85, 'braam', .4]]);
// 62 «Ich habe den Mund aufgemacht»: primer plano: abro la boca...
shot(wt('Ich', 1, 73), 'W', null, L => { strasse(L, { morning: true, petRy: PI / 2 - .2, petMode: 'lean', petPose: { k: 1 }, pfRy: -PI / 2 + .2, pfMode: 'lean', pfPose: { k: 1 } }); put(ich, 0, 0, -112, 0); actuar(ich, L.lt, [[0, 'neutral']], { T: L.T }); cara(ich, L.T, { expr: 'worried', mouth: L.k > .4 ? 'o' : 'flat' });
  onFace(ich, 5, .1, .15, 40, L.k, 4.2); sh(V(0, 0, -112), 20); }, [[0, 'gulp_nervous', .5]]);
// 63 «… und nichts gesagt.»: la cámara se aleja: yo pequeñito en la línea, todos mirándome, grillos
shot(wt('und', 1, 74.4), 'C', null, L => { strasse(L, { morning: true, petRy: PI / 2 - .2, petMode: 'lean', petPose: { k: 1 }, pfRy: -PI / 2 + .2, pfMode: 'lean', pfPose: { k: 1 } }); herds(L, { z0: 40, z1: -100, hMode: 'still', kMode: 'still' });
  put(ich, 0, 0, -112, 0); actuar(ich, 0, [[0, 'neutral']], { T: L.T }); cara(ich, L.T, { expr: 'worried', mouth: 'o' });
  cm([0, 7, -100, 0, 4, -112, 44], [0, 26, -78, 0, 8, -116, 50], L.k); sh(V(0, 0, -110), 60); }, [[0, 'crickets', .5], [.5, 'cough', .2]]);
// 64 «Stattdessen habe ich meine JBL-Box rausgeholt,»: saco del bolsillo de la sudadera un altavoz naranja
shot(wt('Stattdessen'), 'S', null, L => { strasse(L, { morning: true, noGiants: true }); put(ich, 0, 0, -112, 0); const up = easeOut(clamp((L.T - wt('JBL')) / .5));
  actuar(ich, 0, [[0, { aRx: lerp(.3, 1.6, up), aRe: lerp(1.2, .3, up), aLz: .15 }]], { T: L.T }); cara(ich, L.T, { expr: 'smug', eyes: 'half', mouth: 'smirk' }); jblEnMano(L.T, 0, .45);
  onBody(ich, 13, .25, .1, 42, L.k, 10.5, .15, 3.4); sh(V(0, 0, -112), 20); }, [[0, 'zip', .4], [1.0, 'cloth', .4], [1.3, 'swipe', .3]]);
// 65 «klein,»: el altavoz de cerca en mi mano, diminuto al lado de los gigantes
shot(wt('klein'), 'I', null, L => { strasse(L, { morning: true, petRy: PI / 2 - .2, petMode: 'lean', petPose: { k: 1 }, pfRy: -PI / 2 + .2, pfMode: 'lean', pfPose: { k: 1 } }); put(ich, 0, 0, -112, 0); actuar(ich, 0, [[0, { aRx: 1.1, aRe: .5, aRz: .2 }]], { T: L.T }); cara(ich, L.T, { expr: 'smug' }); jblEnMano(L.T, 0, .45);
  badge('gold', 'KLEIN', W * .5, H * .22, clamp(L.lt / .15), 1, .8);
  POST.push(() => { const p = JBL.getWorldPosition(V(0, 0, 0)); cam([p.x + .6, p.y + .3, p.z + 6.2 - L.k * .8], [p.x - .4, p.y - 1.1, p.z], 44); }); sh(V(0, 0, -112), 20); }, [[0, 'pop', .5]]);
// 66 «aber unfassbar laut,»: subo la JBL, revienta: anillos de sonido, todos se tapan las orejas
shot(wt('aber', 1, 78.5), 'Z', 'punch', L => { strasse(L, { morning: true, noGiants: true }); put(ich, 0, 0, -112, 0); actuar(ich, 0, [[0, { aRx: 2.9, aRe: .1, aLz: .4 }]], { T: L.T }); cara(ich, L.T, { expr: 'grin', eyes: 'happy', mouth: 'grin' }); jblEnMano(L.T, 1, .5); SHAKE = .6;
  hasenAt(L, [[-6, -104, .7], [-8, -109, .9]], 'shock'); kartsAt(L, [[6, -104, -.6], [8, -109, -.9]], 'shock');
  POST.push(() => shoutRings({ head: JBL, spec: { scale: 2.6 } }, 1, 0));
  orb(L.k, V(0, 5.5, -110), null, [22, 0, -.05, 50], [18, 0, -.08, 50]); sh(V(0, 0, -110), 24); }, [[0, 'bass_drop', .5], [.05, 'impact', .4]]);
// 67 «und Papa Frita abgespielt.»: de la JBL salen notas; las patatas giran la cabeza
shot(wt('und', 1, 79.5), 'F', null, L => { strasse(L, { morning: true, noGiants: true }); put(ich, 0, 0, -112, 0); actuar(ich, 0, [[0, { aRx: 2.9, aRe: .1, aLz: .4 }]], { T: L.T }); grin(ich, L.T); jblEnMano(L.T, 1, .5);
  kartsAt(L, grid(6, 5, -102, 3.6, -5, 2, -PI / 2 - .5, .4, 24), 'dance');
  POST.push(() => notes(JBL.getWorldPosition(V(0, 0, 0)), L.T, 7, 1));
  orb(L.k, V(2, 5, -110), null, [22, -.25, .05, 48], [19, -.4, .05, 48]); sh(V(2, 0, -110), 24); }, [[0, 'music_box', .3], [.2, 'sparkle', .4]]);
// 68 «Papa Fritas,» (canción original): las patatas bailan sincronizadas
shot(wt('Papa', 1, 81), 'W', null, L => { strasse(L, { morning: true, noGiants: true }); kartsAt(L, grid(9, 4, -98, 3.4, -4.4, 3, -PI / 2 - .3, .3, 25), 'dance', { sync: true }); confRain(V(8, 0, -104), L.T, 40, 14, 14, 12);
  orb(L.k, V(8, 3, -103), null, [19, -.9, .2, 46], [16, -1.2, .15, 46]); sh(V(8, 0, -104), 24); }, [[0, 'whoosh', .3], [.2, 'crowd_cheer', .3]]);
// 69 «Papa Papa Fritas,»: Papa Frita gigante bailando
shot(wt('Papa', 1, 82.2), 'R', null, L => { strasse(L, { morning: true, noPet: true, pfMode: 'dance' }); herds(L, { z0: 40, z1: -110, kMode: 'dance' }); notes(V(58, 52, -190), L.T, 6, 1.2);
  cm([8, 64, -88, 56, 34, -190, 50], [16, 56, -104, 58, 36, -190, 50], L.k); sh(V(58, 0, -190), 90); }, [[0, 'thud', .4], [.5, 'thud', .4]]);
// 70 «una, dos!»: Luca baila con las patatas, lluvia de confeti
shot(wt('una'), 'B', null, L => { strasse(L, { morning: true, noGiants: true }); put(luca, 5, 0, -104, -.3); actuar(luca, 0, [[0, { aLx: 2.6 + Math.sin(L.T * 7) * .5, aRx: 2.6 - Math.sin(L.T * 7) * .5, aLz: .5, aRz: .5, crouch: Math.abs(Math.sin(L.T * 7)) * .15 }]], { T: L.T }); laughF(luca, L.T);
  kartsAt(L, [[9, -102, -.6], [1.5, -100, .3], [8, -108, -.4]], 'dance', { sync: true }); confetti(V(5, 6, -104), L.t0, L.T, 70, 1);
  orb(L.k, V(5, 4.2, -104), null, [17, -.1, .12, 44], [14, .1, .1, 44]); sh(V(5, 0, -104), 22); }, [[0, 'confetti', .5], [.1, 'party_horn', .4]]);
// 71 «Natürlich haben alle Kartoffeln getanzt.»: desde arriba, toda la mitad derecha bailando
shot(wt('Natürlich'), 'S', null, L => { strasse(L, { morning: true }); herds(L, { z0: 40, z1: -110, kMode: 'dance', hMode: 'still' }); notes(V(20, 10, -40), L.T, 5, 1);
  cm([24, 50, 40, 10, 0, -40, 48], [22, 44, 20, 10, 0, -50, 48], L.k); sh(V(10, 0, -30), 90); }, [[0, 'crowd_cheer', .4], [.3, 'steps', .3]]);
// 72 «Aber dann hat der Boden gewackelt.»: todo tiembla: farolas, banderines, yo me agarro
shot(wt('Aber', 1, 86.5), 'C', null, L => { strasse(L, { morning: true, noGiants: true }); SHAKE = 1; put(ich, 0, 0, -112, 0); actuar(ich, 0, [[0, { ...GEST.brace, lean: Math.sin(L.T * 14) * .15 }]], { T: L.T }); cara(ich, L.T, { expr: 'shock', mouth: 'scream' }); jblEnMano(L.T, 1, .5);
  hasenAt(L, [[-6, -104, .7], [-8, -109, .9]], 'shock'); kartsAt(L, [[6, -104, -.6], [8, -109, -.9]], 'shock');
  orb(L.k, V(0, 4.5, -108), null, [20, .2, .1, 46], [17, -.1, .08, 46]); sh(V(0, 0, -108), 24); }, [[0, 'rumble', .5], [.2, 'thud', .5], [.6, 'thud', .4]]);
// 73 «Petryk!» (original): Petryk gigante grita
shot(wt('Petryk', 1, 88), 'Z', 'punch', L => { strasse(L, { morning: true, noPF: true }); shoutRings(PET, shoutK(L.T));
  orb(L.k, V(-58, 50, -190), null, [52, .3, 0, 48], [46, .34, -.03, 48]); sh(V(-58, 0, -190), 90); }, [[0, 'impact', .4]]);
// 74 «Petryk hat auch getanzt.»: Petryk baila al ritmo, la tierra salta, los conejos boquiabiertos
shot(wt('Petryk', 1, 88.8), 'W', null, L => { strasse(L, { morning: true, noPF: true, petMode: 'dance' }); herds(L, { z0: 40, z1: -110, hMode: 'jump' }); SHAKE = .5; dust(V(-58, 0, -178), L.t0, L.T, 10, 3);
  cm([-8, 64, -88, -56, 40, -190, 50], [-16, 56, -104, -58, 44, -190, 50], L.k); sh(V(-58, 0, -190), 90); }, [[0, 'thud', .5], [.4, 'crowd_gasp', .4], [.7, 'thud', .5]]);
// 75 «Meine Oma hat vor Schreck»: mi abuela, sorprendida, las manos en la cara
shot(wt('Meine', 1, 90), 'I', null, L => { strasse(L, { morning: true, noGiants: true }); put(oma, -5, 0, -104, .5); actuar(oma, L.lt, [[0, 'shock']], { T: L.T }); cara(oma, L.T, { expr: 'shock', mouth: 'scream' });
  POST.push(() => { oma.root.updateMatrixWorld(true); attach(KAR, oma.aL.hand, [0, -.6, .3], [.3, 0, 0], .9); });
  hasenAt(L, [[-9, -102, .8], [-8, -109, .9]], 'shock');
  onBody(oma, 12, .5, .1, 42, L.k, 9.5, .35, 3.2); sh(V(-5, 0, -104), 20); }, [[0, 'gasp', .5], [.1, 'whoosh_soft', .3]]);
// 76 «ihre Karotte fallen lassen.»: cámara lenta: la zanahoria cae y rebota en la línea
shot(wt('ihre'), 'Z', 'slow', L => { strasse(L, { morning: true, noGiants: true }); put(oma, -5, 0, -104, .5); actuar(oma, 0, [[0, { aLx: .9, aLe: .2, aRx: .4 }]], { T: L.T }); cara(oma, L.T, { expr: 'shock', mouth: 'o' });
  const f = clamp(L.lt / (L.d * .8)), y = Math.max(.35, lerp(3.3, .35, f * f) + (f > .92 ? Math.sin((f - .92) * 40) * .2 : 0)); show(KAR, lerp(-4.2, -3.2, f), y, lerp(-103, -102.6, f), 0, 1.1); KAR.rotation.set(f * 3.5, 0, f * 1.4);
  cm([-1, 2, -96, -3.6, 1.8, -103, 44], [-1.5, 1.3, -97, -3.4, 1.2, -103, 44], L.k); sh(V(-4, 0, -103), 16); }, [[0, 'riser', .35], [.9, 'thud', .5]]);
// 77 «Petryk!» (original): un conejito pequeño grita «Petryk!»
shot(wt('Petryk', 1, 93), 'C', 'punch', L => { strasse(L, { morning: true, noGiants: true }); hasenAt(L, [[-4, -100, .4]], 'shout', { sync: true, from: 5, s: .6 }); shoutRings(HASEN[5], shoutK(L.T));
  orb(L.k, V(-4, 3.6, -100), null, [9, .4, .05, 44], [7.5, .45, .03, 44]); sh(V(-4, 0, -100), 14); }, [[0, 'pop', .4]]);
