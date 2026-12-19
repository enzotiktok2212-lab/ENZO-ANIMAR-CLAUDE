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
shot(20.39, 'C', null, L => { stSet({ c: V(0, 0, 50) }); giftRain(V(-30, 0, 50), L, 0, 10); put(KIDS[3], -27, 0, 54, -.4); actuar(KIDS[3], 0, [[0, GEST.cheer]], { T: L.T }); laughF(KIDS[3], L.T); cm([-22, 8, 30, -30, 4, 50, 46], [-23, 8, 32, -30, 4, 50, 44], L.k); }, [[.2, 'box_drop', .8], [.5, 'box_drop', .7]]);
// 19 «Aber nach vier Jahren wird es» un padre arrastra una montaña de regalos por la nieve, agotado
shot(21.29, 'W', null, L => { stSet({ c: V(0, 0, 40) }); const p = ELT[0]; put(p, -6 + L.lt * 1.2, 0, 40, PI / 2); actuar(p, 0, [[0, { ...GEST.push, lean: .5, headX: .3 }]], { T: L.T }); cara(p, L.T, { expr: 'tired', mouth: 'grimace' }); breath(p, L);
  GESCH.slice(0, 7).forEach((g, i) => show(g, -2 + L.lt * 1.2 + (i % 3) * 1.6, Math.floor(i / 3) * 1.5, 40 + (i % 2) - .5, i * .4, 1)); onBody(p, 18, -.9, .12, 40, L.k, 15); }, [[.1, 'drag_snow', .8], [.6, 'grunt', .6]]);
// 20 «zum Problem.» la montaña se derrumba encima del padre
shot(22.6, 'F', 'punch', L => { stSet({ c: V(0, 0, 40) }); const p = ELT[0]; put(p, -4, 0, 40, PI / 2); actuar(p, 0, [[0, GEST.cower]], { T: L.T }); cara(p, L.T, { expr: 'shock', mouth: 'o' }); giftRain(V(-4, 0, 40), L, -.25, 10); cm([4, 5, 52, -4, 3, 40, 42], [3, 5, 50, -4, 3, 40, 40], L.k); }, [[0, 'crash_boxes', .9], [.2, 'oof', .7]]);
// 21 «Der Weihnachtsmann kommt seit 1460 Nächten» Papá Noel cruza la plaza de noche arrastrando el saco, con ojeras
shot(23.16, 'S', null, L => { stSet({ night: true }); walk(santa, L, -18, 30, PI / 2 + .2, 1.4, 0, 'tired'); breath(santa, L); const sack = show(GESCH[9], santa.root.position.x - 2.4, 0, santa.root.position.z, 0, 1.5);
  onBody(santa, 18, -.6, .12, 42, L.k, 16); badge('gold', '1460 NÄCHTE', W / 2, H * .2, clamp((L.lt - .4) / .3)); }, [[.1, 'footsteps_snow', .8], [.5, 'sack_drag', .7]]);
// 22 «hintereinander.» Papá Noel bosteza, una pierna detrás de otra, casi se cae
shot(25.86, 'R', null, L => { stSet({ night: true }); put(santa, -6, 0, 32, .3); actuar(santa, 0, [[0, { ...GEST.slump, aRx: 2.4, aRe: 2.2 }]], { T: L.T }); cara(santa, L.T, { eyes: 'closed', mouth: 'o', noBlink: true }); onFace(santa, 7, 0, 0, 40, L.k); }, [[.1, 'yawn', .9]]);
// 23 «Er schläft jetzt auf dem Dach» Papá Noel dormido en el balcón del Rathaus, la nieve cayéndole encima
shot(26.64, 'Z', null, L => { stSet({ night: true }); santaSleep(L); const h = hp(santa); cm([h.x + 8, h.y + 6, h.z + 16, h.x, h.y, h.z, 40], [h.x + 7, h.y + 5, h.z + 14, h.x, h.y, h.z, 38], L.k); }, [[.1, 'snore', 1], [.7, 'snore', .7]]);
// 24 «vom Rathaus,» plano general: el Rathaus con su torre, Papá Noel tumbado en el balcón
shot(27.9, 'W', null, L => { stSet({ night: true }); santaSleep(L); cm([-8, 14, 0, -12, 30, -70, 50], [-9, 16, -6, -12, 32, -70, 48], L.k); }, [[.1, 'clock_tick', .6], [.5, 'snore', .6]]);
// 25 «weil er es nicht mehr nach Hause schafft.» se incorpora, mira el poste «NORDPOL 3000 km» y vuelve a caer dormido
shot(28.98, 'C', null, L => { stSet({ night: true }); const up = L.k < .55; if (up) { put(santa, BALKP.x, BALKP.y + .4, BALKP.z, .3); actuar(santa, 0, [[0, { ...GEST.slump, crouch: .4, aRx: 1.4 }]], { T: L.T }); cara(santa, L.T, { expr: 'tired' }); } else santaSleep(L);
  const h = hp(santa); cm([h.x + 3, h.y + 2, h.z + 9, h.x, h.y - .5, h.z, 40], [h.x + 2.5, h.y + 2, h.z + 8, h.x, h.y - .5, h.z, 38], L.k); badge('tag', 'NORDPOL 3000 km', W / 2, H * .2, clamp((L.lt - .1) / .3)); }, [[.2, 'groan', .7], [.75, 'thud_soft', .8]]);
// 26 «Seine Rentiere haben so viele Kekse» tres renos gordísimos comiendo galletas de platos en los portales
shot(30.29, 'S', null, L => { stSet({ c: V(-30, 0, 40) }); REN.forEach((r, i) => { show(r, -38 + i * 10, 0, 44 - i * 2, .3 - i * .2); r.HEAD.rotation.x = .5 + Math.sin(L.T * 6 + i) * .25; }); show(DOSE, -36, 0, 48, 0); show(DOSE2, -26, 0, 45, .5);
  cm([-16, 10, 56, -28, 4, 44, 48], [-17, 10, 54, -28, 4, 44, 46], L.k); }, [[.1, 'crunch', .9], [.5, 'munch', .8]]);
// 27 «gefressen, dass sie nicht mehr fliegen» un reno da saltitos con las patas, no despega
shot(31.82, 'Z', null, L => { stSet({ c: V(-30, 0, 40) }); const r = REN[1]; const j = Math.abs(Math.sin(L.lt * 7)) * 1.2; show(r, -30, j, 42, .4); r.HEAD.rotation.x = -.3; cm([-20, 8, 55, -30, 5, 42, 46], [-20.6, 8, 54, -30, 5, 42, 44], L.k); }, [[.1, 'boing', .6], [.5, 'thud_soft', .8]]);
// 28 «können.» el reno se desploma en la nieve (polvo de nieve)
shot(33.0, 'F', null, L => { stSet({ c: V(-30, 0, 40) }); const r = REN[1]; const k = clamp(L.lt / .3); show(r, -30, 0, 42, .4); r.rotation.z = lerp(0, 1.3, easeIn(k)); r.position.y = -k * 1.2; dust(V(-30, 0, 42), L.t0 + .25, L.T, 10, 1.4); cm([-22, 6, 54, -30, 3, 42, 44], [-22.4, 6, 53, -30, 3, 42, 42], L.k); }, [[.25, 'thud', 1], [.4, 'snow_poof', .8]]);
// 29 «Deshalb zieht jetzt ein Traktor» el tractor verde arrastra el trineo de Papá Noel por la plaza
shot(33.34, 'W', null, L => { stSet({ c: V(0, 0, 30) }); show(TRAKTOR, lerp(-26, 0, L.k), 0, 38, PI / 2); cm([10, 9, 54, -8, 4, 38, 48], [12, 9, 53, -2, 4, 38, 46], L.k); }, [[.05, 'tractor', 1], [.5, 'bells_sleigh', .6]]);
// 30 «den Schlitten.» de cerca: el trineo rojo y oro lleno de regalos, la cuerda tensa
shot(34.7, 'C', null, L => { stSet({ c: V(0, 0, 30) }); show(TRAKTOR, lerp(-4, 4, L.k), 0, 38, PI / 2); cm([-2, 7, 52, 0, 4, 38, 42], [2, 7, 51, 4, 4, 38, 40], L.k); }, [[.1, 'sled_slide', .8], [.4, 'tractor', .6]]);
// 31 «Nur der Lebkuchenbäcker ist reich geworden.» el panadero cuenta billetes en su puesto; lluvia de €
shot(35.15, 'Z', null, L => { stSet({ c: V(40, 0, 0) }); const p = V(40, 0, -2).add(V(-6, 0, -2)); put(baecker, 35.6, 0, -4.2, -PI / 2 - .2); actuar(baecker, 0, [[0, { aRx: 1.3, aRe: 1.4, aLx: 1.2, aLe: 1.3, headX: .25 }]], { T: L.T }); grin(baecker, L.T); coins(L, 9, .2);
  onBody(baecker, 10, 0, .1, 42, L.k, 8.5); }, [[.2, 'coins', .9], [.6, 'cash_register', .7]]);
// 32 «Er hat zwei Häuser» dos casas de entramado con un cartel BÄCKER y un «2»
shot(36.91, 'S', null, L => { stSet(); const hh = ST.H; cm([30, 10, 30, 62, 12, 10, 48], [28, 10, 26, 62, 12, 6, 46], L.k); badge('gold', '2 HÄUSER', W / 2, H * .2, clamp((L.lt - .2) / .3)); }, [[.2, 'ding_reveal', .7]]);
// 33 «und einen Pferdeschlitten.» el trineo azul con caballo blanco pasa deslizándose
shot(38.07, 'W', null, L => { stSet({ c: V(0, 0, 36) }); show(PSCHL, lerp(22, 6, L.k), 0, 36, -PI / 2); put(baecker, PSCHL.position.x, 3.2, 36, -PI / 2); actuar(baecker, 0, [[0, { ...sitPose(), aRx: 2.4, aRz: .3 }]], { T: L.T, weight: false }); grin(baecker, L.T); baecker.blob.visible = false;
  cm([18, 8, 53, 14, 4, 36, 46], [12, 8, 52, 8, 4, 36, 44], L.k); }, [[.05, 'bells_sleigh', 1], [.3, 'horse_trot', .7]]);
// 34 «Der Schlitten heißt „Danke“.» la placa DANKE; el panadero guiña
shot(38.86, 'C', null, L => { stSet({ c: V(0, 0, 36) }); show(PSCHL, 6, 0, 36, -PI / 2); const p = V(6 - 3.6, 2.4, 36); cm([p.x - 5, 3.2, p.z + 3, p.x, 2.4, p.z, 38], [p.x - 4.4, 3, p.z + 2.6, p.x, 2.4, p.z, 36], L.k); }, [[.2, 'ding_good', .6], [.5, 'bell_tiny', .5]]);
// 35 «Die Tannenbäume tragen seit vier Jahren» abetos de la plaza cargados de bolas, la nieve encima
shot(40.12, 'R', null, L => { stSet(); cm([-30, 9, 6, -50, 8, 0, 46], [-32, 9, 4, -50, 9, 0, 44], L.k); badge('gold', '4 JAHRE', W / 2, H * .2, clamp((L.lt - .4) / .3)); }, [[.1, 'wind_soft', .7], [.5, 'branch_creak', .7]]);
// 36 «ihren Schmuck.» primer plano de una rama vencida: una bola se suelta y cae
shot(41.8, 'Z', null, L => { stSet(); const k = clamp((L.lt - .2) / .5); show(KUG[2], -46.5, lerp(9, .6, easeIn(k)), 4, 0, 1.2); cm([-42, 8, 12, -47, 6, 2, 40], [-43, 7, 10, -47, 5, 2, 38], L.k); }, [[.2, 'branch_creak', .8], [.65, 'glass_clink', .7]]);
// 37 «Sie hängen schon ganz schief.» la fila de abetos torcidos; uno cruje y se inclina más
shot(42.53, 'S', null, L => { stSet(); SCHIEF[0].children[0].rotation.z = .16 + Math.sin(L.lt * 3) * .03 + L.k * .06; cm([-28, 8, -2, -50, 7, 0, 48], [-30, 8, -3, -50, 7, 0, 46], L.k); }, [[.3, 'wood_creak', .9]]);
// 38 «Im Radio läuft „Stille Nacht“» la radio de la cocina con notas que salen
shot(43.79, 'C', null, L => { kuSet(); notes(V(KUX + 9, 9, -10.5), L, 4); cm([KUX + 6, 9, -3, KUX + 9, 7.4, -11, 40], [KUX + 6.6, 8.6, -4.6, KUX + 9, 7.4, -11, 38], L.k); badge('tag', '♪ STILLE NACHT ♪', W / 2, H * .2, clamp((L.lt - .1) / .3)); }, [[.05, 'radio_music', .8]]);
// 39 «zum zehntausendsten Mal.» Theo se tapa las orejas con las manos bajo el casco: 10.000
shot(45.2, 'Z', 'punch', L => { kuSet(); put(theo, KUX + 6, 0, -5, .3); actuar(theo, 0, [[0, GEST.hands_head]], { T: L.T }); cara(theo, L.T, { expr: 'angry', mouth: 'grimace' }); notes(V(KUX + 9, 9, -10.5), L, 3); onFace(theo, 5, 0, 0, 40, L.k); badge('red', '10.000×', W / 2, H * .2, clamp(L.lt / .2)); }, [[0, 'impact', .6], [.2, 'radio_music', .6]]);
// 40 «Meine Oma summt es sogar» la Oma teje en su sillón, tarareando (notas)
shot(46.15, 'W', null, L => { kuSet(); sit(oma, KUX - 8, 2.6, 2, .5, L, { aLx: .9, aRx: .9, aLe: 1.4 + Math.sin(L.T * 8) * .1, aRe: 1.4 - Math.sin(L.T * 8) * .1, headZ: Math.sin(L.T * 2) * .1 }); cara(oma, L.T, { expr: 'happy', mouth: Math.sin(L.T * 4) > 0 ? 'o' : 'smile' }); notes(hp(oma).add(V(0, 1, 0)), L, 3); onFace(oma, 7, -.5, 0, 40, L.k); }, [[.1, 'humming', .9]]);
// 41 «im Schlaf.» la Oma dormida, cabeza caída, sigue tarareando
shot(47.39, 'C', null, L => { kuSet({ h: .7 }); sit(oma, KUX - 8, 2.6, 2, .5, L, { aLx: .6, aRx: .6, aLe: 1.2, aRe: 1.2, headX: .5, headZ: .2 }); sleepF(oma, L.T); notes(hp(oma).add(V(0, 1, 0)), L, 2); badge3('q', 'Z', hp(oma).add(V(1, 2.4, 0)), 1, .7); onFace(oma, 6, 0, .5, 40, L.k); }, [[.1, 'snore_soft', .8], [.4, 'humming', .6]]);
// 42 «Und weil nie Silvester war,» la Feuerwerksfabrik al atardecer, nieve en el tejado
shot(47.97, 'R', null, L => { fwSet(); cm([FWX - 30, 10, 50, FWX, 14, -20, 50], [FWX - 24, 10, 44, FWX, 14, -20, 48], L.k); }, [[.1, 'wind_howl', .6]]);
// 43 «hat die Feuerwerksfabrik seit vier Jahren keine» el fabricante sentado en una caja, triste, apoyando la barbilla
shot(49.15, 'Z', null, L => { fwSet(); sit(fabrikant, FWX + 3, 1.6, -17, 0, L, { ...GEST.think }); cara(fabrikant, L.T, { expr: 'sad' }); onBody(fabrikant, 14, .3, .1, 42, L.k, 12, null, 1.4); }, [[.2, 'sigh', .8]]);
// 44 «einzige Rakete verkauft.» cartel «SEIT 4 JAHREN: 0 VERKAUFT»; badge 0
shot(50.8, 'F', 'punch', L => { fwSet(); cm([FWX, 15, -8, FWX, 15, -20, 40], [FWX, 15, -9, FWX, 15, -20, 38], L.k); badge('red', '0', W / 2, H * .6, clamp(L.lt / .2)); }, [[0, 'impact', .6], [.2, 'cash_empty', .7]]);
// 45 «Die Kisten stapeln sich bis unters Dach.» grúa por las cajas de RAKETEN hasta el techo
shot(52.15, 'S', null, L => { fwSet(); cm([FWX + 2, 2, -6, FWX, 4, -21, 44], [FWX + 1, 14, -9, FWX, 13, -21, 46], L.k); }, [[.2, 'box_creak', .8], [.7, 'wood_creak', .6]]);
// 46 «Die Kleinen nehmen ihre Kugel einfach» una niña pequeña delante de las dos cajas, mirando a los mayores
shot(53.78, 'C', null, L => { stSet({ c: V(9, 0, 15) }); const c = KIDS[20]; put(c, 9, 0, 19.5, PI); heightTo(c, .7); actuar(c, 0, [[0, { headY: Math.sin(L.T * 2) * .6, aRx: .3 }]], { T: L.T }); cara(c, L.T, { expr: 'confused' }); cm([16, 4, 28, 9, 2.4, 16, 42], [15, 4, 26, 9, 2.4, 16, 40], L.k); }, [[.2, 'footsteps_snow', .6]]);
// 47 «aus der Kiste, aus der die» un niño mayor coge de la caja verde; la pequeña lo copia
shot(55.11, 'W', null, L => { stSet({ c: V(9, 0, 15) }); const big = KIDS[9], sm = KIDS[20]; put(big, 12.4, 0, 18.4, PI); actuar(big, 0, [[0, GEST.reach]], { T: L.T }); cara(big, L.T, { expr: 'happy' }); put(sm, 10.6, 0, 19.6, PI - .4); heightTo(sm, .7); actuar(sm, 0, [[0, { aRx: .3 }], [.5, GEST.reach]], { T: L.T }); cara(sm, L.T, { expr: 'happy' });
  cm([5, 5, 26, 11, 2.4, 16, 42], [6, 5, 24, 11, 2.4, 16, 40], L.k); }, [[.2, 'glass_clink', .6], [.6, 'glass_clink', .5]]);
// 48 «Großen nehmen.» los dos con la bola verde en alto, contentos
shot(56.18, 'C', null, L => { stSet({ c: V(9, 0, 15) }); const big = KIDS[9], sm = KIDS[20]; put(big, 11, 0, 22, .2); put(sm, 7.6, 0, 22.4, -.2); heightTo(sm, .7); [big, sm].forEach((c, i) => { actuar(c, 0, [[0, { aRx: 2.4, aRe: .3 }]], { T: L.T }); grin(c, L.T + i); inHand(KUG[i ? 2 : 0], c, 'R', [0, .3, 0], 1.1); });
  cm([9.4, 6, 36, 9.4, 3.6, 22, 44], [9.4, 6, 34, 9.4, 3.6, 22, 42], L.k); }, [[.1, 'sparkle', .6]]);
// 49 «Aber das Seltsamste steht direkt neben» zoom lento rodeando el árbol
shot(56.82, 'R', 'slow', L => { stSet({ night: true }); BAUM.set('old'); const a = lerp(.9, .2, L.k); cm([Math.sin(a) * 34, 8, Math.cos(a) * 34, -6, 7, 4, 46], [Math.sin(a) * 30, 7, Math.cos(a) * 30, -12, 7, 8, 44], L.k, easeIn); }, [[.1, 'wind_soft', .7]]);
// 50 «dem Baum.» aparece una figura blanca y alta detrás del árbol: el muñeco de nieve
shot(58.31, 'Z', 'punch', L => { stSet({ night: true }); cm([-10, 7, 30, -15, 7, 9, 44], [-11, 7, 27, -15, 7, 9, 42], L.k); }, [[0, 'impact', .7]]);
// 51 «Die Kinder haben einen Schneemann gebaut:» niños rodando bolas de nieve gigantes y apilándolas
shot(58.73, 'W', null, L => { stSet({ c: V(-15, 0, 9) }); for (let i = 0; i < 3; i++) { const c = KIDS[22 + i]; put(c, -20 + i * 5, 0, 18 + (i % 2) * 2, PI - .2 + i * .2); actuar(c, 0, [[0, { ...GEST.push, lean: .4 }]], { T: L.T }); cara(c, L.T + i, { expr: 'happy' }); }
  cm([-6, 9, 36, -15, 6, 9, 46], [-8, 9, 32, -15, 6, 9, 44], L.k); }, [[.1, 'snow_crunch', .9], [.5, 'kids_laugh', .6]]);
// 52 «das unbekannte Kind.» el cartel DAS UNBEKANNTE KIND al pie del muñeco
shot(60.43, 'C', null, L => { stSet({ night: true, c: V(-15, 0, 9) }); cm([-13, 5, 30, -15, 5, 11, 44], [-13.5, 5, 28, -15, 5, 11, 42], L.k); }, [[.2, 'ding_reveal', .7]]);
// 53 «Das Kind, das jedes Jahr die» desde abajo, el muñeco enorme y sin cara contra el cielo nocturno
shot(61.51, 'S', null, L => { stSet({ night: true, c: V(-15, 0, 9) }); cm([-12, 1, 22, -15, 9, 9, 50], [-13, 1, 20, -15, 10, 9, 48], L.k); }, [[.2, 'wind_howl', .6]]);
// 54 «rote Kugel aufhängt.» una mano enguantada (de alguien) cuelga una bola roja de la rama-brazo del muñeco
shot(62.7, 'Z', null, L => { stSet({ night: true, c: V(-15, 0, 9) }); const k = clamp(L.lt / .6); show(KUG[1], lerp(-12.2, -11.8, k), lerp(9.8, 8.4, easeOut(k)), 9.6, 0, 1.1); cm([-8, 9, 18, -12, 8.6, 9, 40], [-9, 9, 16, -12, 8.6, 9, 38], L.k); }, [[.3, 'glass_clink', .8], [.6, 'bell_tiny', .5]]);
// 55 «Keiner weiß, wer es ist.» niños alrededor del muñeco encogiéndose de hombros
shot(63.78, 'W', null, L => { stSet({ c: V(-15, 0, 9) }); crowdAt(L, -15, 9, 8, 8, 12, 9, { list: KIDS, from: 14, mode: 'idle', face: V(-15, 8, 9), full: false, gap: 1.6 }); POST.push(() => KIDS.forEach((c, i) => { if (c.root.visible) actuar(c, 0, [[0, GEST.shrug]], { T: L.T }); }));
  cm([-15, 9, 34, -15, 6, 9, 46], [-15, 9, 31, -15, 6, 9, 44], L.k); }, [[.2, 'hmm', .6], [.6, 'kids_murmur', .5]]);
// 56 «Deshalb hat er kein Gesicht.» zoom lento a la cabeza lisa y blanca del muñeco
shot(64.99, 'C', 'slow', L => { stSet({ night: true, c: V(-15, 0, 9) }); cm([-15, 11.4, 22, -15, 10.9, 9, 40], [-15, 11, 13.8, -15, 10.9, 9, 34], L.k, easeIn); }, [[.1, 'wind_howl', .6]]);
