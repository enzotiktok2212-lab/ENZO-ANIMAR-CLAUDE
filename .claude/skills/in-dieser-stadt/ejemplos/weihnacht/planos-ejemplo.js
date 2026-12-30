// Extracto de pieces/weihnacht/src/p/a.js (primeros planos: gancho). Código real del canal.
// ===== A: gancho y mundo (0 – 66 s) =====
// 1 «In dieser Stadt hört Weihnachten erst auf,» golpe de zoom sobre el Marktplatz al atardecer: el gran árbol lleno de bolas envueltas, niños colgando las suyas, nieve
shot(0, 'Z', null, L => { stSet(); BAUM.set('wrapped'); hanger(KIDS[0], -.35, L, 0, { t0: .1, ball: GESCH[0], bs: .5 }); hanger(KIDS[1], .3, L, 1, { t0: .35, ball: GESCH[1], bs: .5 }); hanger(lotta, .05, L, 2, { t0: .55, ball: GESCH[2], bs: .45, r: 14 });
  treeCrowd(L, 12, 4, { mode: i => ['wave', 'talk', 'idle', 'cheer'][i % 4] }); cm([0, 14, 58, 0, 12, 0, 52], [0, 11, 46, 0, 10, 0, 48], L.k, easeOut); }, [[.05, 'bells_sleigh', .8], [.4, 'crowd_murmur', .5]]);
// 2 «wenn jedes Kind bereit ist» fila de niños con sus bolas envueltas en la mano, impacientes, dando saltitos
shot(1.25, 'W', null, L => { stSet({ c: V(9, 0, 30) }); for (let i = 0; i < 7; i++) { const c = KIDS[5 + i]; const z = 22 + i * 3.4, x = 9 + Math.sin(i * 1.7) * .9; put(c, x, Math.abs(Math.sin(L.T * 7 + i)) * .3, z, PI + Math.sin(i) * .25); actuar(c, 0, [[0, { aRx: 1.2, aRe: 1.2, aLx: .3, headY: Math.sin(L.T + i) * .3 }]], { T: L.T }); cara(c, L.T + i, { expr: 'happy', mouth: 'open_smile' }); inHand(GESCH[3 + (i % 6)], c, 'R', [0, -.2, .3], .45); }
  cm([16, 6, 14, 9, 4, 32, 40], [14, 6, 12, 9, 4, 32, 38], L.k); }, [[.1, 'footsteps_snow', .7], [.5, 'kids_chatter', .5]]);
// 3 «für das neue Jahr.» el reloj del Rathaus casi a medianoche y fuegos artificiales soñados encima (badge NEUES JAHR)
shot(2.4, 'F', null, L => { stSet({ night: true }); ST.RH.setClock(11, 59 + L.k, .9); fw(L, [[.05, -20, 110, -90, 1.1, 0], [.35, 25, 120, -95, 1, 2], [.6, 0, 100, -85, .9, 1]]);
  cm([30, 26, -30, 0, 58, -80, 50], [28, 26, -34, 0, 60, -80, 46], L.k); badge('gold', 'NEUES JAHR', W / 2, H * .2, clamp((L.lt - .2) / .3)); }, [[.05, 'firework_launch', .7], [.4, 'firework_boom', .8]]);
// 4 «An Heiligabend hängt nämlich jedes Kind» primer plano: manoplas que cuelgan una bola envuelta en una rama
shot(3.72, 'S', null, L => { stSet({ night: true, fill: 30 }); BAUM.set('wrapped'); const c = KIDS[12]; hanger(c, .55, L, 0, { t0: 0, hi: 1.9, ball: GESCH[4], bs: .5 }); const a2 = .55 + .75; cm([Math.sin(a2) * 22, 5, Math.cos(a2) * 22, Math.sin(.55) * 13, 3.8, Math.cos(.55) * 13, 42], [Math.sin(a2) * 20, 5, Math.cos(a2) * 20, Math.sin(.55) * 13, 3.8, Math.cos(.55) * 13, 40], L.k); }, [[.3, 'rustle_branch', .8], [.6, 'bell_tiny', .6]]);
// 5 «eine Kugel an den großen Baum» grúa por el gran árbol hasta la estrella
shot(5.29, 'R', null, L => { stSet({ night: true }); BAUM.set('wrapped'); treeCrowd(L, 10, 13, { mode: 'idle' }); cm([0, 6, 46, 0, 8, 0, 52], [0, 30, 50, 0, 34, 0, 50], L.k); }, [[.1, 'whoosh_up', .6], [.6, 'chime', .6]]);
// 6 «auf dem Marktplatz, eingepackt in Geschenkpapier.» la plaza entera con el árbol lleno de paquetitos; zoom a uno envuelto
shot(6.55, 'Z', null, L => { stSet({ night: true }); BAUM.set('wrapped'); treeCrowd(L, 16, 0, { mode: i => ['walk', 'talk', 'idle', 'wave'][i % 4] }); const b = wpos(BAUM.BALLS[7].g);
  cm([-30, 22, 54, 0, 12, 0, 50], [b.x + 3, b.y + 1, b.z + 7, b.x, b.y, b.z, 40], L.k, easeInOut); }, [[.2, 'paper_rustle', .8], [.8, 'crowd_murmur', .5]]);
// 7 «Grün heißt bereit.» Lotta enseña una bola verde brillante a cámara: BEREIT
shot(8.93, 'C', null, L => { stSet({ night: true, c: V(0, 0, 20) }); BAUM.set('wrapped'); put(lotta, 4, 0, 22, -.2); actuar(lotta, 0, [[0, { aRx: 1.5, aRe: .4, aLx: .3 }]], { T: L.T }); grin(lotta, L.T); inHand(KUG[0], lotta, 'R', [.4, -.1, .6], .9);
  onBody(lotta, 13, .25, .08, 40, L.k, 11.5, null, 2.6); badge('green', 'BEREIT', W / 2, H * .2, clamp((L.lt - .1) / .25)); }, [[.1, 'sparkle', .8], [.3, 'ding_good', .6]]);
// 8 «Rot heißt nicht bereit.» un niño enseña una bola roja: NICHT BEREIT
shot(9.95, 'F', null, L => { stSet({ night: true, c: V(0, 0, 20) }); BAUM.set('wrapped'); const c = KIDS[6]; put(c, -4, 0, 22, .25); actuar(c, 0, [[0, { aRx: 1.5, aRe: .4, aLx: .3, headZ: .15 }]], { T: L.T }); cara(c, L.T, { expr: 'sus', mouth: 'flat' }); inHand(KUG[1], c, 'R', [.4, -.1, .6], .9);
  onBody(c, 12, -.25, .08, 40, L.k, 10.5, null, 3.4); badge('red', 'NICHT BEREIT', W / 2, H * .2, clamp((L.lt - .1) / .25)); }, [[.1, 'buzzer_no', .5], [.3, 'hit_dark', .5]]);
// 9 «Um Mitternacht packt der Bürgermeister» el alcalde con su chistera rompe el papel de una bola bajo el árbol
shot(10.94, 'W', null, L => { stSet({ night: true }); BAUM.set('wrapped', { wrapFrom: 1 }); put(mayor, -2, 0, 14, PI - .3); actuar(mayor, 0, [[0, { aRx: 1.9, aRe: .6, aLx: 1.6, aLe: .9, headX: -.3 }], [.4, { aRx: 1.6, aRz: -.4, aRe: .8, aLx: 1.9, aLe: .5, headX: -.3 }]], { T: L.T }); cara(mayor, L.T, { expr: 'determined' });
  treeCrowd(L, 10, 2, { mode: 'idle', expr: 'worried' }); onBody(mayor, 12, -.6, .2, 42, L.k, 10); }, [[.3, 'paper_tear', 1], [.7, 'paper_rustle', .6]]);
// 10 «alle aus.» el reloj marca las doce; papel volando
shot(12.18, 'I', null, L => { stSet({ night: true }); ST.RH.setClock(0, 0, 1); confetti(V(0, 4, 12), L.t0, L.T, 50, .6); cm([0, 34, -30, 0, 46, -76, 44], [0, 36, -34, 0, 46, -76, 40], L.k); }, [[.05, 'clock_bell', 1], [.4, 'clock_bell', .7]]);
// 11 «Nur wenn jede Kugel grün ist,» el árbol entero verde: zoom lento hacia arriba
shot(13.02, 'S', null, L => { stSet({ night: true }); BAUM.set('green'); treeCrowd(L, 14, 0, { mode: 'cheer' }); cm([10, 4, 40, 0, 14, 0, 50], [8, 6, 34, 0, 16, 0, 48], L.k); badge('green', 'ALLE GRÜN', W / 2, H * .18, clamp((L.lt - .3) / .3)); }, [[.2, 'chime', .7], [.6, 'kids_cheer', .5]]);
// 12 «kommt Silvester.» fuegos artificiales sobre los tejados nevados
shot(14.35, 'Z', null, L => { stSet({ night: true }); BAUM.set('green'); fw(L, [[0, -30, 70, -40, 1, 3], [.25, 30, 80, -50, 1.1, 0], [.5, 0, 95, -60, 1.2, 4]]); treeCrowd(L, 10, 4, { mode: 'cheer' }); cm([0, 8, 50, 0, 40, -20, 54], [0, 8, 46, 0, 46, -20, 52], L.k); badge('gold', 'SILVESTER', W / 2, H * .62, clamp((L.lt - .3) / .3)); }, [[0, 'firework_boom', 1], [.4, 'firework_crackle', .8]]);
// 13 «Aber jedes Jahr hängt da eine» zoom lento hacia la rama más baja del árbol (bolas desenvueltas)
shot(15.19, 'C', 'slow', L => { stSet({ night: true }); BAUM.set('old'); const b = LOWP(); cm([b.x + 4, b.y + 6, b.z + 22, b.x, b.y + 1, b.z, 46], [b.x + 1.5, b.y + 1, b.z + 7, b.x, b.y + .2, b.z, 40], L.k, easeIn); }, [[.1, 'wind_soft', .6]]);
// 14 «rote.» golpe: la bola roja brilla sola entre las verdes; los niños se giran
shot(16.37, 'F', 'punch', L => { stSet({ night: true }); BAUM.set('old'); const b = LOWP(); cm([b.x + 1, b.y + .6, b.z + 5, b.x, b.y, b.z, 38], [b.x + .8, b.y + .5, b.z + 4.4, b.x, b.y, b.z, 36], L.k); }, [[0, 'impact', .8], [.15, 'crowd_gasp', .6]]);
// 15 «Deshalb ist hier seit vier Jahren» la plaza nevada al atardecer, guirnaldas, un cartel con la cuenta de días
shot(16.88, 'W', null, L => { stSet(); BAUM.set('old'); crowdAt(L, 0, 26, 10, 6, 20, 4, { mode: 'walk' }); cm([8, 12, 56, 0, 10, 0, 50], [4, 11, 52, 0, 10, 0, 48], L.k); badge('gold', '4 JAHRE', W / 2, H * .2, clamp((L.lt - .2) / .3)); }, [[.1, 'wind_soft', .6], [.5, 'bells_sleigh', .5]]);
// 16 «jeden Tag Heiligabend.» la cocina: la familia abre regalos otra vez; el calendario de Adviento lleno de «Immer noch»
shot(18.07, 'R', null, L => { kuSet(); put(mama, KUX - 2, 0, 0, .2); actuar(mama, 0, [[0, { aLx: 1.2, aRx: 1.2, aLe: 1, aRe: 1, headX: .2 }]], { T: L.T }); cara(mama, L.T, { expr: 'tired' }); show(GESCH[0], KUX - 1.5, 0, 2.2, .3, 1.1).LID.rotation.x = -L.k * 1.6;
  put(oma, KUX - 7, 0, -1, .6); cara(oma, L.T, { expr: 'tired' }); actuar(oma, 0, [[0, { aRx: 1.1, aRe: 1.2 }]], { T: L.T }); cm([KUX - 13, 9, 6, KUX - 16.5, 9.4, -3, 40], [KUX - 12, 8, 4, KUX - 16.5, 9.4, -3, 38], L.k); badge('tag', 'HEILIGABEND · TAG 1460', W / 2, H * .62, clamp((L.lt - .3) / .3)); }, [[.2, 'paper_tear', .8], [.6, 'sigh', .6]]);
// 17 «Das klingt erst mal toll.» Theo y los niños rompen papeles de regalo dando saltos (confeti de papel)
shot(19.34, 'Z', null, L => { kuSet(); [theo, KIDS[2], lotta].forEach((c, i) => { const x = KUX - 4 + i * 4; put(c, x, Math.abs(Math.sin(L.T * 8 + i)) * .5, 2, -.1 + i * .1); actuar(c, 0, [[0, GEST.cheer]], { T: L.T }); laughF(c, L.T + i); });
  confetti(V(KUX, 2, 3), L.t0, L.T, 60, .7); cm([KUX, 6, 11.5, KUX, 4.6, 2, 46], [KUX, 6, 11, KUX, 4.6, 2, 44], L.k); }, [[.05, 'paper_tear', .9], [.3, 'kids_cheer', .7]]);
// 18 «Jeden Abend Geschenke.» lluvia de regalos que rebotan en la puerta de casa
