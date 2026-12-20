// ===== D: la hermana, el 2 %, las tres paredes, el director, 5 % – 10 % – 50 %, la torre (126,8 – 189,7 s) =====
const SA = 1.2, SIS = V(ARX + Math.cos(SA) * 36.6, 8.6, Math.sin(SA) * 36.6), PROT = V(ARX + Math.cos(SA) * 35.2, 8.9, Math.sin(SA) * 35.2), DRY = Math.atan2(SIS.x - DRAP.x, SIS.z - DRAP.z);
const DIRP = V(ARX, 1.2, -6);
function sisAt(L, o = {}) { put(schw, SIS.x, SIS.y, SIS.z, SA + PI + Math.PI * 0 - Math.PI / 2 * 0 + (o.ry ?? 0)); schw.root.rotation.y = Math.atan2(-Math.cos(SA), -Math.sin(SA)); actuar(schw, 0, [[0, o.pose ?? { aLx: 2.6, aRx: 2.6, aLz: .15, aRz: .15, aLe: .3, aRe: .3 }]], { T: L.T });
  if (o.sign !== false) { show(SIGN, SIS.x - Math.cos(SA) * .6, SIS.y + 7.4, SIS.z - Math.sin(SA) * .6, schw.root.rotation.y, .55); SIGN.userData.mode('taped'); } }
// 113 «Also drehte er sich um» Falk se da la vuelta despacio con una sonrisa fea; el dragón gira el cuello
shot(126.77, 'W', null, L => { arSet({ c: V(ARX, 0, -6) }); put(falk, FALKP.x, FALKP.y, FALKP.z, lerp(0, DRY, easeInOut(L.k))); actuar(falk, 0, [[0, { aLx: .3, aRx: .3 }]], { T: L.T }); grin(falk, L.T); dra(DRAP.x, DRAP.y, DRAP.z, lerp(0, DRY, easeInOut(L.k)), L, { s: .55, jaw: .2, pitch: -.1 });
  cm([ARX - 8, 5, 6, ARX, 7, -10, 50], [ARX - 7, 5, 5, ARX, 7, -10, 48], L.k); }, [[.1, 'dragon_growl', .7], [.4, 'tension', .6]]);
// 114 «und richtete den Drachen auf die Tribüne.» las fauces apuntan a la grada; el público huye en pánico
shot(127.91, 'F', null, L => { arSet({ c: V(ARX, 0, 10) }); dra(DRAP.x, DRAP.y, DRAP.z, DRY, L, { s: .55, jaw: .7, pitch: .25 }); put(falk, FALKP.x, FALKP.y, FALKP.z, DRY); actuar(falk, 0, [[0, { aRx: 1.7, aRe: .05 }]], { T: L.T }); grin(falk, L.T); stands(L, { mode: 'shock', n: 30, rows: 4, clear: [SIS, 4.2] }); AR.cr.set(L.T, 'shock');
  cm([DRAP.x - Math.sin(DRY) * 12, 21, DRAP.z - Math.cos(DRY) * 12, SIS.x, 10, SIS.z, 56], [DRAP.x - Math.sin(DRY) * 11, 20.5, DRAP.z - Math.cos(DRY) * 11, SIS.x, 10, SIS.z, 54], L.k); }, [[.1, 'crowd_scream', .7], [.3, 'dragon_inhale', .8]]);
// 115 «Auf meine Schwester.» ella en la primera fila con su cartel; la luz roja del dragón le da en la cara
shot(129.36, 'C', 'punch', L => { arSet({ c: SIS }); sisAt(L, { pose: { aLx: 2.4, aRx: 2.4, aLe: .5, aRe: .5, headX: -.05 } }); cara(schw, L.T, { expr: 'shock', mouth: 'o' }); TL.color.setRGB(1, .4, .15); TL.intensity = 50; TL.position.copy(SIS).add(V(-Math.cos(SA) * 6, 4, -Math.sin(SA) * 6));
  stands(L, { mode: 'shock', n: 16, rows: 3, clear: [SIS, 4.2] }); const d = V(-Math.cos(SA), 0, -Math.sin(SA)); cam([SIS.x + d.x * 9, SIS.y + 4.4, SIS.z + d.z * 9], [SIS.x, SIS.y + 3.2, SIS.z], 44); }, [[0, 'impact', .7], [.1, 'heartbeat', .8]]);
// 116 «Jetzt wusste ich, was sie in der Nacht gemacht hatte.» recuerdo: de noche, ella en el suelo de su cuarto pegando los trozos con celo
shot(130.22, 'B', null, L => { ziSet(); TINT = 'rgba(40,60,140,.18)'; put(schw, ZIX + 2.4, 0, -1.2, 0); actuar(schw, 0, [[0, { crouch: .55, lean: .5, aRx: 1.4, aLx: 1.4, aRz: Math.sin(L.T * 6) * .2, aRe: .6, aLe: .6, headX: .35 }]], { T: L.T }); cara(schw, L.T, { expr: 'determined', mouth: 'flat' });
  show(SIGN, ZIX + 2, .2, 2, 0); SIGN.rotation.set(-PI / 2, 0, 0); SIGN.scale.setScalar(.8); SIGN.userData.mode('taped'); TL.color.setRGB(1, .8, .5); TL.intensity = 22; TL.position.set(ZIX + 5, 4, 2);
  cm([ZIX + 6, 7, 9, ZIX + 2, 1.5, .5, 46], [ZIX + 5.4, 6.6, 8.2, ZIX + 2, 1.5, .5, 44], L.k); }, [[.1, 'tape_rip', .7], [.6, 'tape_rip', .5]]);
// 117 «Sie hielt das Plakat, das Falk zerrissen hatte.» en la grada, ella lo levanta con las dos manos, valiente
shot(132.06, 'S', null, L => { arSet({ c: SIS }); sisAt(L); cara(schw, L.T, { expr: 'determined', mouth: 'smile' }); stands(L, { mode: 'shock', n: 16, rows: 3, clear: [SIS, 4.2] }); const d = V(-Math.cos(SA), 0, -Math.sin(SA));
  cm([SIS.x + d.x * 13, SIS.y + 4, SIS.z + d.z * 13 + 3, SIS.x, SIS.y + 4.4, SIS.z, 46], [SIS.x + d.x * 12, SIS.y + 4, SIS.z + d.z * 12 + 2.6, SIS.x, SIS.y + 4.4, SIS.z, 44], L.k); }, [[.1, 'paper_rustle', .6]]);
// 118 «Mit Klebeband wieder zusammengeklebt.» el cartel de cerca: la raja pegada con trozos de celo
shot(134.17, 'Z', null, L => { arSet({ c: SIS }); sisAt(L); cara(schw, L.T, { expr: 'determined' }); const s = SIGN.position, d = V(-Math.cos(SA), 0, -Math.sin(SA)); cm([s.x + d.x * 4.4, s.y + .2, s.z + d.z * 4.4, s.x, s.y, s.z, 42], [s.x + d.x * 3.8, s.y + .2, s.z + d.z * 3.8, s.x, s.y, s.z, 40], L.k); }, [[.1, 'tape_soft', .6]]);
// 119 «Ich benutzte 2 %.» mis ojos se abren; estalla el aura dorada a mi alrededor. 2 %
shot(135.75, 'C', 'punch', L => { arSet({ c: HERO }); put(ich, HERO.x, HERO.y, HERO.z, PI + DRY); actuar(ich, 0, [[0, { aLx: .3, aRx: .3, aLz: .4, aRz: .4, aLe: .4, aRe: .4, crouch: .06 }]], { T: L.T }); cara(ich, L.T, { expr: 'determined', mouth: 'flat' });
  onFace(ich, 5.6, .2, .5, 44, L.k, 5); AURA.userData.set(HERO, L.T, clamp(L.lt / .15), { cam: camera.position }); TL.color.setRGB(1, .8, .4); TL.intensity = 18; TL.position.copy(hp(ich)).add(V(2, 3, 3)); pct('2 %', (L.T - 136.21) / .2, H * .14); }, [[0, 'power_up', 1], [.4, 'whoosh_up', .6]]);
// 120 «Ich war bei ihr,» una estela dorada cruza la arena hasta la grada
shot(136.93, 'W', null, L => { arSet(); const k = easeInOut(clamp(L.lt / .45)); const p = HERO.clone().lerp(PROT, k); put(ich, p.x, p.y + Math.sin(k * PI) * 4, p.z, Math.atan2(SIS.x - HERO.x, SIS.z - HERO.z)); actuar(ich, 0, [[0, runP(L.T, 0)]], { T: L.T }); cara(ich, L.T, { expr: 'determined' });
  AURA.userData.set(p, L.T, .6, { s: .7 }); for (let i = 0; i < 12; i++) { const q = HERO.clone().lerp(PROT, k * i / 12); sparks(q.add(V(0, 3, 0)), L, 0, 3, .4); } sisAt(L); cara(schw, L.T, { expr: 'shock', mouth: 'o' });
  const hq = ich.root.position; cam([ARX - 8, 12, -6], [hq.x, hq.y + 3, hq.z], 58); }, [[0, 'dash', 1]]);
// 121 «bevor das Feuer…» yo delante de ella con la mano levantada; el chorro de fuego llega
shot(137.85, 'C', null, L => { arSet({ c: PROT }); const ry = Math.atan2(DRAP.x - PROT.x, DRAP.z - PROT.z); put(ich, PROT.x, PROT.y, PROT.z, ry); actuar(ich, 0, [[0, { aRx: 1.7, aRe: .1, aLx: .3, aLz: .5 }]], { T: L.T }); cara(ich, L.T, { expr: 'determined' }); sisAt(L); cara(schw, L.T, { expr: 'shock', eyes: 'closed', mouth: 'grimace' });
  dra(DRAP.x, DRAP.y, DRAP.z, DRY, L, { s: .55, jaw: 1, pitch: .25 }); fireAt(L, -.2, PROT.clone().add(V(0, 4, 0)).add(V(Math.sin(ry) * 3, 0, Math.cos(ry) * 3)), { spread: .14, size: 1.1, n: 240 });
  cam([ARX - 6, 11, 2], [PROT.x, PROT.y + 4, PROT.z], 48); }, [[0, 'fire_breath', .9]]);
// 122 «Ich pustete den Drachen aus» soplo: el fuego retrocede hacia la boca del dragón y se apaga
shot(138.73, 'Z', null, L => { arSet({ c: V(ARX, 0, 0) }); const k = clamp(L.lt / .9); dra(DRAP.x, DRAP.y, DRAP.z, DRY, L, { s: .55 * (1 - k * .15), jaw: .6, pitch: .2, glow: 1.6 * (1 - k), light: 60 * (1 - k) });
  if (k < .9) POST.push(() => { const m = DRA.userData.mouth(), to = PROT.clone().add(V(0, 4, 0)); FIRE.userData.stream(m, to.clone().sub(m).normalize(), 1, { reach: m.distanceTo(to) * (1 - k), spread: .12, size: 1, n: 160 }); });
  put(ich, PROT.x, PROT.y, PROT.z, Math.atan2(DRAP.x - PROT.x, DRAP.z - PROT.z)); actuar(ich, 0, [[0, { aLx: .2, aRx: .2, headX: .1 }]], { T: L.T }); cara(ich, L.T, { expr: 'tired', mouth: 'o' }); cm([ARX + 26, 9, -16, ARX + 4, 10, 4, 60], [ARX + 25, 9, -17, ARX + 4, 10, 4, 58], L.k); }, [[0, 'blow', 1], [.4, 'fire_out', .9]]);
// 123 «wie eine Geburtstagskerze.» el dragón se deshace en un hilo de humo, como una vela apagada
shot(139.88, 'R', null, L => { arSet({ c: V(ARX, 0, -10) }); const k = clamp(L.lt / 1); if (k < .7) dra(DRAP.x, DRAP.y, DRAP.z, DRY, L, { s: .55 * (1 - k), jaw: .2, glow: .2, light: 0 }); SMOKE.userData.set(V(DRAP.x, 1.2, DRAP.z), .3 + k * .5, L.T, { r: 4, h: 18, s: .6, a: .8 });
  put(falk, FALKP.x, FALKP.y, FALKP.z, 0); actuar(falk, 0, [[0, GEST.shock]], { T: L.T }); cara(falk, L.T, { expr: 'shock', mouth: 'o' }); cm([ARX + 6, 5, 10, ARX, 9, -14, 50], [ARX + 5, 5, 9, ARX, 10, -14, 48], L.k); }, [[.1, 'fizzle', .9], [.5, 'crowd_gasp', .6]]);
// 124 «Dann schnipste ich Falk.» le doy un toquecito en la frente
shot(141.08, 'C', 'punch', L => { arSet({ c: FALKP }); put(falk, FALKP.x, FALKP.y, FALKP.z, 0); actuar(falk, 0, [[0, GEST.shock]], { T: L.T }); cara(falk, L.T, { expr: 'shock', mouth: 'o' }); put(ich, FALKP.x, FALKP.y, FALKP.z + 3.6, PI); const k = clamp((L.lt - .35) / .1);
  actuar(ich, L.lt, [[0, { ...flickP(0), aRx: 2 }], [.4, { ...flickP(1), aRx: 2.2 }]], { T: L.T }); sleepy(ich, L.T); if (k >= 1) sparks(hp(falk).add(V(0, .6, .8)), L, .45, 40, .6); cm([FALKP.x + 7, 6, FALKP.z + 1.6, FALKP.x, 6, FALKP.z + 1.6, 44], [FALKP.x + 6.4, 6, FALKP.z + 1.6, FALKP.x, 6, FALKP.z + 1.6, 42], L.k); }, [[.45, 'flick', 1], [.5, 'boom_deep', .8]]);
// 125 «Er flog durch die Wand der Arena.» atraviesa la primera pared: ladrillos por el aire
shot(142.05, 'W', null, L => { wbSet(); const t = L.lt; put(falk, WBX - 16 + t * 30, 6 - t * 1.5, 0, PI / 2); falk.root.rotation.z = -1.3; actuar(falk, 0, [[0, { aLx: 2.8, aRx: 2.8, lLx: .3, lRx: -.3 }]], { T: L.T }); cara(falk, L.T, { expr: 'shock', mouth: 'grimace' });
  WB.g.userData.set([{ z: 0, y: 6, t: t - .5 }], L.T); cam([WBX - 26, 7, 9], [WBX, 6, 0], 54); }, [[.5, 'wall_crash', 1], [.6, 'rubble', .8]]);
// 126 «Dann durch die nächste.» la segunda
shot(143.44, 'C', 'punch', L => { wbSet(); const t = L.lt; put(falk, WBX + 22 + t * 30, 5.5, 0, PI / 2); falk.root.rotation.z = -1.3; actuar(falk, 0, [[0, { aLx: 2.8, aRx: 2.8 }]], { T: L.T }); cara(falk, L.T, { expr: 'shock', mouth: 'grimace' });
  WB.g.userData.set([{ z: 0, y: 6, t: 1.4 + t }, { z: 0, y: 5.5, t: t - .35 }], L.T); cam([WBX + 28, 9, 30], [WBX + 34, 6, 0], 54); }, [[.35, 'wall_crash', 1]]);
// 127 «Und durch die nächste.» la tercera, y se pierde a lo lejos
shot(144.38, 'F', null, L => { wbSet(); const t = L.lt; put(falk, WBX + 56 + t * 36, 5.5 + t * 2, 0, PI / 2); falk.root.rotation.z = -1.3; actuar(falk, 0, [[0, { aLx: 2.8, aRx: 2.8 }]], { T: L.T }); cara(falk, L.T, { expr: 'shock', mouth: 'grimace' });
  WB.g.userData.set([{ z: 0, y: 6, t: 2.4 + t }, { z: 0, y: 5.5, t: 1.4 + t }, { z: 0, y: 5.5, t: t - .3 }], L.T); cam([WBX - 30, 7, 0], [WBX + 80, 6, 0], 46); }, [[.3, 'wall_crash', 1], [.6, 'whoosh_far', .6]]);
// 128 «Ich warf ihm meine Tasche durch das Loch hinterher.» lanzo mi mochila por el agujero
shot(145.16, 'W', null, L => { wbSet(); put(ich, WBX - 12, 0, 2, PI / 2); actuar(ich, L.lt, [[0, { aRx: 2.6, aRe: 1.4 }], [.4, { aRx: 2.2, aRe: .1, lean: .15 }]], { T: L.T }); sleepy(ich, L.T); const t = Math.max(0, L.lt - .45);
  show(BAG, WBX - 10 + t * 22, 5 + t * 4 - t * t * 3, 1, 0); BAG.rotation.set(t * 5, 0, t * 3); WB.g.userData.set([{ z: 0, y: 6, t: 3 }, { z: 0, y: 5.5, t: 3 }, { z: 0, y: 5.5, t: 3 }], L.T); cam([WBX - 22, 6, 12], [WBX + 4, 5, 0], 50); }, [[.45, 'throw', .8]]);
// 129 «„Heb sie auf, Falk.“» yo de cerca, sin expresión
shot(146.97, 'C', null, L => { wbSet(); put(ich, WBX - 12, 0, 2, PI / 2); actuar(ich, 0, [[0, lazyP]], { T: L.T }); talk(ich, L.T, L.t0, L.t1, 'tired'); WB.g.userData.set([{ z: 0, y: 6, t: 3 }], L.T); onFace(ich, 4.4, .1, -.4, 42, L.k, 4); bubble(ich, 'HEB SIE AUF, FALK.', (L.lt - .1) / .2, 1.6); }, [[.05, 'whoosh_soft', .4]]);
// 130 «3000 Schüler, und keiner sagte ein Wort.» la arena entera en silencio, el humo que se va
shot(147.95, 'B', 'slow', L => { arSet(); AR.cr.set(L.T, 'shock'); stands(L, { mode: 'shock', n: 30, rows: 3 }); SMOKE.userData.set(V(DRAP.x, 1.2, DRAP.z), .6, L.T, { r: 6, h: 14, s: .5, a: .3 }); cm([ARX, 16, 30, ARX, 12, -30, 60], [ARX, 18, 26, ARX, 12, -30, 56], L.k); pct('3000', (L.T - 147.95) / .25, H * .15); }, [[.1, 'silence_wind', .7]]);
// 131 «Dann klatschte jemand.» un aplauso solo: dos manitas que se juntan
shot(150.11, 'C', null, L => { arSet({ c: SIS }); sisAt(L, { sign: false, pose: { aLx: 1.5, aRx: 1.5, aLz: -.3 - Math.max(0, Math.sin(L.T * 9)) * .3, aRz: -.3 - Math.max(0, Math.sin(L.T * 9)) * .3, aLe: 1.2, aRe: 1.2 } }); cara(schw, L.T, { expr: 'happy', mouth: 'smile' });
  stands(L, { mode: 'shock', n: 10, rows: 3, clear: [SIS, 4.2] }); const h = handW(schw, 'R'), d = V(-Math.cos(SA), 0, -Math.sin(SA)); cam([h.x + d.x * 5, h.y + 1.4, h.z + d.z * 5], [h.x, h.y + .4, h.z], 42); }, [[.1, 'clap_single', 1], [.6, 'clap_single', .9]]);
// 132 «Meine Schwester.» ella aplaudiendo con una sonrisa enorme, el cartel pegado a sus pies
shot(151.21, 'S', null, L => { arSet({ c: SIS }); sisAt(L, { sign: false, pose: { aLx: 1.5, aRx: 1.5, aLz: -.3 - Math.max(0, Math.sin(L.T * 9)) * .3, aRz: -.3 - Math.max(0, Math.sin(L.T * 9)) * .3, aLe: 1.2, aRe: 1.2 } }); grin(schw, L.T); stands(L, { mode: 'shock', n: 16, rows: 3, clear: [SIS, 4.2] });
  const d = V(-Math.cos(SA), 0, -Math.sin(SA)); cm([SIS.x + d.x * 10, SIS.y + 3.4, SIS.z + d.z * 10, SIS.x, SIS.y + 2.8, SIS.z, 44], [SIS.x + d.x * 9, SIS.y + 3.4, SIS.z + d.z * 9, SIS.x, SIS.y + 2.8, SIS.z, 42], L.k); }, [[.1, 'clap_single', .9], [.5, 'clap_single', .8]]);
// 133 «Keiner sagte mehr Glückspilz.» toda la grada se pone en pie y aplaude; yo de espaldas, mirando arriba
shot(151.94, 'R', null, L => { arSet(); stands(L, { mode: 'cheer', n: 40, rows: 5 }); AR.cr.set(L.T, 'cheer'); put(ich, ARX + 2, 1.2, 14, Math.atan2(0, 1)); actuar(ich, 0, [[0, { aLx: .2, aRx: .2, headX: -.3 }]], { T: L.T }); confetti(V(ARX, 12, 24), L.t0, L.T, 60, 1);
  cm([ARX + 1, 4, 4, ARX + 2, 12, 34, 54], [ARX + 1, 4.4, 3, ARX + 2, 12, 34, 52], L.k); }, [[0, 'crowd_cheer', .8], [.3, 'applause', .7]]);
// 134 «Aber der gefährlichste Mensch in der Arena war nicht Falk.» el cielo se oscurece, se encienden los focos; zoom lento al palco
shot(153.24, 'B', 'slow', L => { arSet({ dusk: true }); const p = AR.VIPP; put(dir, p.x, p.y - .6, p.z + 2, 0); actuar(dir, 0, [[0, { aLx: 1.2, aRx: 1.2, aLz: -.5, aRz: -.5, aLe: 1.8, aRe: 1.8 }]], { T: L.T }); cara(dir, L.T, { expr: 'neutral' }); AR.cr.set(L.T, 'sit');
  cm([ARX, 6, 20, p.x, p.y + 4, p.z, 52], [ARX, 10, 2, p.x, p.y + 4.5, p.z, 44], L.k, easeIn); }, [[.1, 'thunder_far', .7], [.6, 'floodlights_on', .8]]);
// 135 «In der VIP-Loge stand der Direktor auf.» el director se levanta del trono; el palco cruje
shot(155.43, 'C', null, L => { arSet({ dusk: true }); const p = AR.VIPP; const k = clamp(L.lt / .8); put(dir, p.x, p.y - .6 - (1 - k) * 1.4, p.z, 0); actuar(dir, 0, [[0, { lLx: (1 - k) * 1.5, lRx: (1 - k) * 1.5, lLk: (1 - k) * 1.5, lRk: (1 - k) * 1.5, aLx: .3, aRx: .3, aLz: .2, aRz: .2 }]], { T: L.T }); cara(dir, L.T, { expr: 'angry', mouth: 'flat' });
  cm([p.x + 3, p.y + 3, p.z + 15, p.x, p.y + 4.6, p.z, 44], [p.x + 2.6, p.y + 3.2, p.z + 13.5, p.x, p.y + 4.8, p.z, 42], L.k); }, [[.2, 'wood_creak', .8], [.5, 'low_drone', .6]]);
// 136 «Niemand an der Akademie hatte je seine Kraft gesehen.» alumnos susurrando entre ellos en la grada, mirando al palco
shot(157.35, 'S', null, L => { arSet({ dusk: true }); stands(L, { mode: k => k % 2 ? 'stand' : 'sit', n: 24, rows: 3, expr: 'worried' }); cm([ARX - 6, 9.6, -14, ARX - 22, 12, -32, 46], [ARX - 6.5, 9.6, -15, ARX - 22, 12, -32, 44], L.k); }, [[.1, 'whisper', .7]]);
// 137 «Und wer sie gesehen hatte, war nicht mehr hier.» el patio de noche, vacío: una gorra de la academia tirada, el viento
shot(159.29, 'B', null, L => { hoSet({ night: true, c: V(HOX, 0, 16) }); show(ROLLE, HOX + 2, .3, 18, .5, 1); const c = SCH[51]; c.root.visible = false; cm([HOX + 6, 3, 30, HOX, 4, 10, 48], [HOX + 5, 3.4, 28, HOX, 4, 10, 46], L.k); }, [[.1, 'wind_dark', .8], [.5, 'owl', .4]]);
// 138 «Er sah seinen Sohn nicht an.» Falk vuelve arrastrándose por el agujero de la pared, magullado; el director ni lo mira
shot(161.11, 'W', null, L => { arSet({ dusk: true }); const p = AR.VIPP; put(dir, p.x, p.y - .6, p.z + 2, 0); actuar(dir, 0, [[0, { aLx: .3, aRx: .3 }]], { T: L.T }); cara(dir, L.T, { expr: 'angry' }); put(falk, ARX + 24, 1.2, -14, -1.9); actuar(falk, 0, [[0, { aRx: 1.6, aLx: .4, headX: -.4, crouch: .2, lean: .2 }]], { T: L.T }); cara(falk, L.T, { expr: 'sad', mouth: 'flat' });
  cm([ARX + 30, 6, 0, ARX + 6, 14, -40, 56], [ARX + 29, 6, -1, ARX + 6, 14, -40, 54], L.k); }, [[.1, 'groan', .6]]);
// 139 «Er sah mich an.» sus ojos fríos de cerca: zoom lento
shot(162.24, 'Z', 'slow', L => { arSet({ dusk: true }); const p = AR.VIPP; put(dir, p.x, p.y - .6, p.z + 2, 0); actuar(dir, 0, [[0, { aLx: .3, aRx: .3, headX: .15 }]], { T: L.T }); cara(dir, L.T, { expr: 'angry', eyes: 'squint', mouth: 'flat' }); onFace(dir, 4.6, -.2, 0, 40, L.k, 3.4); }, [[.1, 'heartbeat', .8]]);
// 140 «Er sprang herunter,» salta del palco: el abrigo ondea en el aire
shot(162.98, 'W', null, L => { arSet({ dusk: true }); const p = AR.VIPP, k = clamp(L.lt / .84); put(dir, lerp(p.x, DIRP.x, k), p.y - .6 + 4 * Math.sin(k * PI) - k * (p.y - .6 - DIRP.y), lerp(p.z + 3, DIRP.z, k), 0); actuar(dir, 0, [[0, { aLx: 1.9, aRx: 1.9, aLz: .7, aRz: .7, lLx: .8, lLk: 1.2, lRx: -.2 }]], { T: L.T }); cara(dir, L.T, { expr: 'angry' });
  stands(L, { mode: 'shock', n: 20, rows: 3 }); const q = dir.root.position; cam([q.x + 18, q.y + 3, q.z + 10], [q.x, q.y + 3, q.z], 54); }, [[0, 'whoosh_big', .9], [.3, 'cloth_flap', .6]]);
// 141 «und der Boden zerbrach unter ihm.» aterriza: el ring se raja, onda de polvo, todo tiembla
shot(163.82, 'C', 'punch', L => { arSet({ dusk: true, c: DIRP }); put(dir, DIRP.x, DIRP.y, DIRP.z, 0); actuar(dir, L.lt, [[0, { crouch: .45, aRx: .2, aLx: .2, aLz: .9, aRz: .9, lean: .2 }], [.6, { crouch: .05, aLz: .3, aRz: .3 }]], { T: L.T }); cara(dir, L.T, { expr: 'angry' }); SHAKE = .6;
  dust(V(DIRP.x + 3, 1.4, DIRP.z + 2), L.t0, L.T, 5, .4); AURA.userData.set(V(DIRP.x, 1.25, DIRP.z), L.T * .4, .4, { wave: 10, cam: camera.position }); cm([DIRP.x + 9, 3, DIRP.z + 16, DIRP.x, 4, DIRP.z, 54], [DIRP.x + 9.5, 3, DIRP.z + 17, DIRP.x, 4, DIRP.z, 56], L.k); }, [[0, 'ground_crack', 1], [.1, 'boom_deep', .9]]);
// 142 «Der stärkste Mann der Stadt.» contrapicado del director entre los focos: enorme
shot(165.24, 'S', 'slow', L => { arSet({ dusk: true, c: DIRP }); put(dir, DIRP.x, DIRP.y, DIRP.z, 0); actuar(dir, 0, [[0, { aLx: .2, aRx: .2, aLz: .25, aRz: .25 }]], { T: L.T }); cara(dir, L.T, { expr: 'angry', mouth: 'flat' }); const h = hp(dir); cm([h.x + 3, 2, h.z + 9, h.x, h.y + 1, h.z, 58], [h.x + 2.6, 2.2, h.z + 8, h.x, h.y + 1.2, h.z, 54], L.k, easeIn); }, [[.1, 'choir_dark', .7]]);
// 143 «„Du hast meine Familie schwach aussehen lassen.» el director de cerca, hablando con rabia contenida
shot(166.48, 'C', null, L => { arSet({ dusk: true, c: DIRP }); put(dir, DIRP.x, DIRP.y, DIRP.z, 0); actuar(dir, 0, [[0, { aRx: .9, aRe: 1.2, aLx: .2 }]], { T: L.T }); talk(dir, L.T, L.t0, L.t1, 'angry'); onFace(dir, 5, .3, .4, 42, L.k, 4.6); }, [[.1, 'low_drone', .5]]);
// 144 «Die Wette gilt nicht.» corta el aire con la mano: no
shot(168.37, 'F', null, L => { arSet({ dusk: true, c: DIRP }); put(dir, DIRP.x, DIRP.y, DIRP.z, 0); actuar(dir, L.lt, [[0, { aRx: 1.6, aRz: -.8, aRe: .3 }], [.25, { aRx: 1.6, aRz: .9, aRe: .3 }]], { T: L.T }); talk(dir, L.T, L.t0, L.t1, 'angry'); onBody(dir, 14, -.3, .1, 44, L.k, 12.5); badge('tag', 'DIE WETTE GILT NICHT', W / 2, H * .15, (L.lt - .1) / .2); }, [[.25, 'whoosh_soft', .7]]);
// 145 «Du fliegst von der Schule.“» me señala; yo enfrente con las manos en los bolsillos
shot(169.51, 'W', null, L => { arSet({ dusk: true }); put(dir, DIRP.x, DIRP.y, DIRP.z, 0); actuar(dir, 0, [[0, { aRx: 1.65, aRe: .05 }]], { T: L.T }); talk(dir, L.T, L.t0, L.t1, 'angry'); put(ich, HERO.x, HERO.y, HERO.z, PI); actuar(ich, 0, [[0, lazyP]], { T: L.T }); sleepy(ich, L.T);
  cm([ARX + 34, 7, 1, ARX, 5.4, 0, 50], [ARX + 33, 7, .5, ARX, 5.4, 0, 48], L.k); bubble(dir, 'RAUS!', (L.lt - .1) / .2, 2.2); }, [[.1, 'gavel', .6]]);
// 146 «Dann schlug er zu.» el puñetazo del director: onda expansiva
shot(170.63, 'C', 'punch', L => { arSet({ dusk: true }); put(dir, DIRP.x, DIRP.y, DIRP.z + 6.6, 0); actuar(dir, L.lt, [[0, { aRx: 1.2, aRe: 1.6, lean: -.1 }], [.18, { aRx: 1.6, aRe: .05, lean: .25 }]], { T: L.T }); cara(dir, L.T, { expr: 'angry', mouth: 'shout' }); put(ich, HERO.x, HERO.y, HERO.z, PI); actuar(ich, 0, [[0, { aLx: 1.2, aRx: 1.2, aLe: 1.6, aRe: 1.6, lean: -.2 }]], { T: L.T }); cara(ich, L.T, { expr: 'shock', mouth: 'grimace' });
  if (L.lt > .18) { AURA.userData.set(V(ARX, 5, 3), L.T, .5, { s: .6, wave: 6, cam: camera.position }); sparks(V(ARX, 5.5, 4.4), L, .18, 40, .8); } cm([ARX + 22, 6.5, 3.3, ARX, 5.6, 3.3, 46], [ARX + 21, 6.5, 3.3, ARX, 5.6, 3.3, 44], L.k); }, [[.18, 'punch_heavy', 1], [.2, 'boom_deep', .9]]);
// 147 «Ich rutschte quer durch die ganze Arena.» resbalo hacia atrás por todo el ring abriendo un surco de polvo
shot(171.45, 'W', null, L => { arSet({ dusk: true }); const k = easeOut(clamp(L.lt / 1.2)); put(ich, ARX, 1.2, HERO.z + k * 22, PI); actuar(ich, 0, [[0, { aLx: .5, aRx: .5, aLz: .4, aRz: .4, crouch: .25, lean: .2, lLx: -.3 }]], { T: L.T }); cara(ich, L.T, { expr: 'shock', mouth: 'grimace' });
  for (let i = 0; i < 4; i++) dust(V(ARX, 1.3, HERO.z + k * 22 * i / 4), L.t0 + i * .2, L.T, 4, .7); const p = ich.root.position; cam([p.x + 11, 5.5, p.z - 2], [p.x, 4.4, p.z - 1], 52); stands(L, { mode: 'shock', n: 16, rows: 3, clear: [SIS, 4.2] }); }, [[0, 'slide_gravel', 1], [.6, 'crowd_gasp', .6]]);
// 148 «Noch nie hatte mich jemand bewegt.» yo mirando mis pies y el surco: primera vez; zoom lento
shot(173.07, 'Z', 'slow', L => { arSet({ dusk: true }); put(ich, ARX, 1.2, HERO.z + 22, PI); actuar(ich, 0, [[0, { aLx: .3, aRx: .3, headX: .45 }]], { T: L.T }); cara(ich, L.T, { expr: 'shock', eyes: 'down', mouth: 'o' }); onFace(ich, 5, .2, .6, 42, L.k, 3.8); }, [[.1, 'heartbeat', .8]]);
// 149 «Ich schnipste ihn.» vuelvo y le doy un toque con el dedo
shot(174.43, 'C', null, L => { arSet({ dusk: true }); put(dir, ARX, 1.2, -2, 0); actuar(dir, 0, [[0, { aLx: .2, aRx: .2 }]], { T: L.T }); cara(dir, L.T, { expr: 'smug' }); put(ich, ARX, 1.2, 2.4, PI); actuar(ich, L.lt, [[0, flickP(0)], [.3, flickP(1)]], { T: L.T }); cara(ich, L.T, { expr: 'determined' });
  cm([ARX + 17, 6.4, .2, ARX, 5.6, .2, 46], [ARX + 16, 6.4, .2, ARX, 5.6, .2, 44], L.k); }, [[.3, 'flick', 1]]);
// 150 «5 %.» chispazo dorado en el impacto. 5 %
shot(175.34, 'F', 'punch', L => { arSet({ dusk: true }); put(dir, ARX, 1.2, -2, 0); actuar(dir, 0, [[0, { aLx: .2, aRx: .2, lean: -.04 }]], { T: L.T }); cara(dir, L.T, { expr: 'smug' }); put(ich, ARX, 1.2, 2.4, PI); actuar(ich, 0, [[0, flickP(1)]], { T: L.T }); cara(ich, L.T, { expr: 'determined' }); AURA.userData.set(V(ARX, 1.2, 2.4), L.T, .5, { s: .7, cam: camera.position });
  sparks(V(ARX, 5.6, 0), L, 0, 50, .7); cm([ARX + 15, 6.4, 3, ARX, 5.6, .2, 46], [ARX + 14, 6.4, 2.6, ARX, 5.6, .2, 44], L.k); pct('5 %', L.lt / .15, H * .14); }, [[0, 'impact', 1]]);
// 151 «Er fing meinen Finger mit zwei von seinen.» primer plano: dos dedos enormes atrapan mi índice
shot(175.74, 'C', null, L => { arSet({ dusk: true }); put(dir, ARX, 1.2, -2, 0); actuar(dir, 0, [[0, { aRx: 1.5, aRe: .4, aRz: -.1 }]], { T: L.T }); cara(dir, L.T, { expr: 'smug', mouth: 'smile' }); put(ich, ARX, 1.2, 2.4, PI); actuar(ich, 0, [[0, flickP(1)]], { T: L.T }); cara(ich, L.T, { expr: 'shock' });
  cm([ARX + 11, 7, 1, ARX, 5.8, .4, 42], [ARX + 10, 7, 1, ARX, 5.8, .4, 40], L.k); }, [[.2, 'grab', .9]]);
// 152 «Ich traf ihn mit 10 %.» golpe de verdad: destello dorado. 10 %
shot(177.62, 'C', 'punch', L => { arSet({ dusk: true }); put(dir, ARX, 1.2, -2, 0); actuar(dir, 0, [[0, { aLx: .4, aRx: .4, lean: -.08 }]], { T: L.T }); cara(dir, L.T, { expr: 'smug' }); put(ich, ARX, 1.2, 2.2, PI); actuar(ich, L.lt, [[0, { aRx: 1.2, aRe: 1.6 }], [.2, { aRx: 1.6, aRe: .05, lean: .25 }]], { T: L.T }); cara(ich, L.T, { expr: 'angry', mouth: 'shout' });
  if (L.lt > .2) { grade.uniforms.flash.value = Math.max(0, .6 - (L.lt - .2) * 2); sparks(V(ARX, 5.4, -.4), L, .2, 70, 1); AURA.userData.set(V(ARX, 1.2, 2.2), L.T, .7, { s: .8, cam: camera.position }); } cm([ARX - 17, 6, .4, ARX, 5.4, .2, 46], [ARX - 16, 6, .4, ARX, 5.4, .2, 44], L.k); pct('10 %', (L.T - 178.26) / .2, H * .14); }, [[.2, 'punch_heavy', 1], [.22, 'boom_deep', .9]]);
// 153 «Er lachte.» el director se ríe sin un rasguño
shot(178.62, 'S', null, L => { arSet({ dusk: true }); put(dir, ARX, 1.2, -2, 0); actuar(dir, 0, [[0, { aLx: .6, aRx: .6, aLe: 1.5, aRe: 1.5, lean: -.1, headX: -.2 }]], { T: L.T }); laughF(dir, L.T); onBody(dir, 15, .2, .1, 44, L.k, 13.5); }, [[.1, 'laugh_deep', .9]]);
// 154 «„War das alles?“» de cerca, con desprecio
shot(179.53, 'C', null, L => { arSet({ dusk: true }); put(dir, ARX, 1.2, -2, 0); actuar(dir, 0, [[0, { aLx: .3, aRx: .3, headX: .1 }]], { T: L.T }); talk(dir, L.T, L.t0, L.t1, 'smug'); onFace(dir, 4.8, -.2, -.5, 42, L.k, 4.4); bubble(dir, 'WAR DAS ALLES?', (L.lt - .05) / .2, 1.8); }, [[.05, 'whoosh_soft', .4]]);
// 155 «Dann drehte er sich zu meiner Schwester um.» se gira despacio hacia la grada donde está ella
shot(180.38, 'W', null, L => { arSet({ dusk: true }); const ry = lerp(0, Math.atan2(SIS.x - ARX, SIS.z + 2), easeInOut(L.k)); put(dir, ARX, 1.2, -2, ry); actuar(dir, 0, [[0, { aLx: .2, aRx: .2 }]], { T: L.T }); cara(dir, L.T, { expr: 'smug' }); sisAt(L); cara(schw, L.T, { expr: 'shock', mouth: 'o' }); stands(L, { mode: 'shock', n: 16, rows: 3, clear: [SIS, 4.2] });
  cm([ARX - 10, 5, -14, SIS.x * .6, 7, SIS.z * .6, 54], [ARX - 9, 5, -14.5, SIS.x * .6, 7, SIS.z * .6, 52], L.k); }, [[.1, 'tension', .8]]);
// 156 «Sie hielt immer noch das Plakat hoch.» ella, temblando, sigue levantando su cartel pegado con celo
shot(181.94, 'S', null, L => { arSet({ dusk: true, c: SIS }); sisAt(L, { pose: { aLx: 2.6 + Math.sin(L.T * 25) * .05, aRx: 2.6, aLe: .3, aRe: .3 } }); cara(schw, L.T, { expr: 'worried', mouth: 'flat' }); stands(L, { mode: 'shock', n: 16, rows: 3, clear: [SIS, 4.2] });
  const d = V(-Math.cos(SA), 0, -Math.sin(SA)); cm([SIS.x + d.x * 13, SIS.y + 4, SIS.z + d.z * 13, SIS.x, SIS.y + 4.4, SIS.z, 46], [SIS.x + d.x * 11.5, SIS.y + 4, SIS.z + d.z * 11.5, SIS.x, SIS.y + 4.4, SIS.z, 44], L.k); }, [[.1, 'heartbeat', .7]]);
// 157 «So viel zum Abschluss, ohne etwas kaputt zu machen.» mi cara se endurece, me crujo los nudillos; los ojos brillan dorados
shot(183.24, 'Z', 'slow', L => { arSet({ dusk: true, c: HERO }); put(ich, ARX, 1.2, HERO.z + 10, PI); actuar(ich, 0, [[0, { aLx: 1.2, aRx: 1.2, aLz: -.5, aRz: -.5, aLe: 1.7, aRe: 1.7 }]], { T: L.T }); cara(ich, L.T, { expr: 'angry', mouth: 'flat' }); onFace(ich, 5, .1, .3, 42, L.k, 3.6);
  TL.color.setRGB(1, .8, .4); TL.intensity = 14 + L.k * 16; TL.position.copy(hp(ich)).add(V(0, 1, 3)); }, [[.1, 'knuckle_crack', .9], [.6, 'riser_dark', .6]]);
// 158 «5 %.» el aura vuelve, pequeña. 5 %
shot(184.8, 'F', null, L => { arSet({ dusk: true }); put(ich, ARX, 1.2, HERO.z + 10, PI); actuar(ich, 0, [[0, { aLx: .4, aRx: .4, aLz: .4, aRz: .4, crouch: .05 }]], { T: L.T }); cara(ich, L.T, { expr: 'angry' }); AURA.userData.set(V(ARX, 1.2, HERO.z + 10), L.T, .5, { cam: camera.position });
  onBody(ich, 16, 0, .1, 44, L.k, 14.5); pct('5 %', L.lt / .12, H * .15); }, [[0, 'power_up', .7]]);
// 159 «20 %.» más grande: la arena se levanta del suelo, piedras que flotan. 20 %
shot(185.38, 'C', 'punch', L => { arSet({ dusk: true }); put(ich, ARX, 1.2, HERO.z + 10, PI); actuar(ich, 0, [[0, { aLx: .4, aRx: .4, aLz: .6, aRz: .6, crouch: .12 }]], { T: L.T }); cara(ich, L.T, { expr: 'angry', mouth: 'shout' }); AURA.userData.set(V(ARX, 1.2, HERO.z + 10), L.T, 1, { s: 1.3, cam: camera.position }); SHAKE = .4;
  dust(V(ARX, 1.3, HERO.z + 10), L.t0, L.T, 12, 1.4); onBody(ich, 22, .4, .12, 50, L.k, 20); pct('20 %', L.lt / .12, H * .15); }, [[0, 'power_up', .9], [.1, 'rumble', .8]]);
// 160 «50 %.» columna de luz dorada hasta el cielo, la arena entera tiembla. 50 %
shot(186.22, 'F', 'punch', L => { arSet({ dusk: true }); put(ich, ARX, 1.2, HERO.z + 10, PI); actuar(ich, 0, [[0, { aLx: .4, aRx: .4, aLz: .9, aRz: .9, aLe: .2, aRe: .2, crouch: .15, headX: -.1 }]], { T: L.T }); cara(ich, L.T, { expr: 'angry', mouth: 'shout' });
  AURA.userData.set(V(ARX, 1.2, HERO.z + 10), L.T, 1, { s: 2.4, big: true, wave: 14, cam: camera.position }); SHAKE = 1; stands(L, { mode: 'cover', n: 20, rows: 3 }); cm([ARX - 8, 5, HERO.z - 3, ARX, 8.5, HERO.z + 10, 62], [ARX - 8.5, 5, HERO.z - 4.5, ARX, 9, HERO.z + 10, 64], L.k); pct('50 %', L.lt / .12, H * .15, 'red', 1.8); }, [[0, 'explosion_big', 1], [.1, 'earthquake', .9]]);
// 161 «Und draußen in der Stadt» la ciudad al anochecer: la luz dorada en el castillo a lo lejos, la torre torcida empieza a crujir
shot(186.88, 'W', null, L => { stSet({ dusk: true, c: V(STX - 46, 0, -58) }); SHAKE = .5; KIRCHE.userData.tilt(.12 + easeIn(clamp(L.lt / 1.5)) * .15); crowdAt(L, STX - 10, -30, 10, 6, 18, 12, { mode: 'shock', face: V(STX - 46, 30, -58) });
  cm([STX + 10, 6, -30, STX - 46, 40, -58, 58], [STX + 9, 6, -31, STX - 46, 40, -58, 56], L.k); }, [[0, 'rumble', .8], [.4, 'creak_big', 1]]);
// 162 «fiel der Kirchturm endgültig um.» la torre cae entera sobre la plaza vacía: polvo. FIN
shot(188.12, 'C', null, L => { stSet({ dusk: true, c: V(STX - 46, 0, -58) }); const k = easeIn(clamp(L.lt / 1.1)); KIRCHE.userData.tilt(.27 + k * 1.3); if (k >= 1) { dust(V(STX - 46, 2, -30), L.t0 + 1.1, L.T, 20, 3); SHAKE = .8; }
  cm([STX + 40, 12, -36, STX - 46, 28, -72, 64], [STX + 41, 12, -35, STX - 46, 26, -72, 66], L.k); }, [[.2, 'creak_big', .9], [1.1, 'tower_crash', 1], [1.2, 'rubble', .9]]);
