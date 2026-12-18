// ===== B: el sueño del colegio, el plan y el Sprungturm (59,4 – 122,5 s) =====
// sueño: tinte cálido suave y brillos
const dreamy = () => { grade.uniforms.lift.value = .04; grade.uniforms.sat.value = 1.1; TINT = 'rgba(255,240,200,.10)'; };
// 49 «Angeblich gibt es dort dreißig Stühle,» aula soñada, barrido sobre las sillas, 30
shot(59.41, 'I', null, L => { use('KL'); inside(1.05, 50, 'school'); dreamy(); cam([KLX + lerp(-14, 6, easeInOut(L.k)), 7.5, 12], [KLX + lerp(-10, 6, easeInOut(L.k)), 3, -6], 46); lbl('30', clamp((L.lt - .3) / .3), 'num', .2); }, [[.2, 'sparkle', .7]]);
// 50 «die alle in dieselbe Richtung schauen.» fila de sillas en perspectiva, todas hacia la pizarra
shot(60.8, 'W', null, L => { use('KL'); inside(1.05, 50, 'school'); dreamy(); cam([KLX - 21, 3.2, lerp(12, 8, L.k)], [KLX + 6, 2.6, -10], 44); }, [[.2, 'chair_roll', .6]]);
// 51 «Einen Tisch mit deinem eigenen Namen drauf.» tarjeta EMIL sobre la mesa
shot(62.33, 'Z', null, L => { use('KL'); inside(1.05, 50, 'school'); dreamy(); cam([KLX - 3, lerp(6.4, 5.6, L.k), -2.2 + lerp(4.4, 3.4, L.k)], [KLX - 3, 3.9, -2.2], 36); }, [[.3, 'ding_soft', .8]]);
// 52 «Und etwas, das „Pause“ heißt.» patio del colegio: niños jugando a la rayuela y al pilla-pilla; timbre
shot(64.2, 'F', null, L => { sgSet(0, 0); dreamy(); SG.gate.visible = false; SG.tb.visible = false; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + L.T * .6, c = KIDS[i * 4 % 34]; kid(c, SGX - 10 + Math.cos(a) * 6, -20 + Math.sin(a) * 4, L, i, i % 3 ? 'run' : 'cheer', { ry: a + PI / 2, speed: 0 }); }
  const h = KIDS[3]; put(h, SGX - 16, Math.abs(Math.sin(L.T * 8)) * .9, -22 + (L.lt * 3) % 8, 0); pose(h, L, { lLx: 1.4, lLk: 1.6, aLz: .6, aRz: .6 }); laughF(h, L.T);
  orb(L.k, sgp(-12, 3, -20), null, [13, .35, .3, 48], [11, .45, .26, 46]); lbl('PAUSE', clamp((L.lt - .2) / .3), 'gold', .17); }, [[.05, 'bell_big', .8], [.3, 'kids_laugh', .8]]);
// 53 «Wie Sommer, nur kurz.» reloj del colegio dando la vuelta rápida
shot(65.83, 'R', null, L => { sgSet(0, 0); dreamy(); cam([SGX + .6, 18, -16], [SGX, 18, -28.7], 32); lbl('NUR KURZ', clamp((L.lt - .3) / .3), 'tag', .2); }, [[.1, 'clock_spin', .9]]);
// 54 «Deshalb will man sie sogar.» Emil soñando despierto, brillos alrededor
shot(67.22, 'C', null, L => { fbSet({ c: fbp(20, 0, 16) }); sit(emil, FBX + 20, 1.5, 16.4, PI, L, { aLx: 1.1, aRx: 1.1, aLe: 1.6, aRe: 1.6, headX: -.2 }); cara(emil, L.T, { expr: 'happy', eyes: 'happy', mouth: 'smile' }); dreamy();
  face(emil, 6.6, L); confetti(hp(emil).add(V(0, -2, 0)), L.t0, L.T, 20, .3); }, [[.2, 'sparkle', .9]]);
// 55 «Jeden ersten September packe ich ein Pausenbrot ein» Emil en su cuarto metiendo el bocadillo en la fiambrera
shot(68.22, 'S', null, L => { use('ZI'); inside(1, 50); put(emil, ZIX + 8, 0, -6.2, PI); pose(emil, L, { aLx: 1.3, aRx: 1.3, aLe: .6, aRe: .6, headX: .35 }); emo(emil, L, 'happy', 'smile');
  show(BROT, ZIX + 8, 4.45, -8.6, 0, 1); cam([ZIX + 13.5, 6.6, -4.4], [ZIX + 8, 3.8, -7.6], 44); lbl('1. SEPTEMBER', clamp((L.lt - .2) / .3), 'gold', .17); }, [[.4, 'zip', .8]]);
// 56 «und stehe als Erster in der Schlange.» Emil el primero en la cola, sonriendo
shot(69.8, 'C', null, L => { sgSet(.15, .5); put(emil, SGX - .6, 0, -.6, PI + .15); pose(emil, L, { aLx: .25, aRx: .25 }); emo(emil, L, 'happy', 'open_smile'); queue(L, 7, 2.4, 10, { x: -.6 });
  orb(L.k, sgp(-.6, 3.0, -.6), null, [9, -1.35, .1, 42], [8, -1.25, .08, 40]); lbl('ERSTER', clamp((L.lt - .2) / .3), 'gold', .17); }, [[.2, 'pop', .6]]);
// 57 plano general de la cola larguísima con Emil delante
shot(70.9, 'W', null, L => { sgSet(.15, .5); put(emil, SGX - .6, 0, -.6, PI); pose(emil, L, {}); emo(emil, L, 'happy', 'smile'); queue(L, 16, 2.4, 0, { x: -.6, gap: 2.4 });
  orb(L.k, sgp(-.6, 3, 10), null, [30, -1.0, .32, 46], [28, -1.1, .28, 46]); }, [[.1, 'kids_chatter', .6]]);
// 58 «Ich stimme mit Bereit.» la mano de Emil suelta la piedra (no se ve la etiqueta)
shot(72.06, 'C', null, L => { sgSet(.15, .5); put(emil, SGX - 2.3, 0, -1.0, PI); actuar(emil, 0, [[0, { aRx: 2.4, aRz: .1, aRe: .2, headX: -.3 }]], { T: L.T }); emo(emil, L, 'happy', 'smile');
  POST.push(() => fallStone(0, handW(emil), sgp(-2.6, 4.0, -4), L, .45, .4)); cam([SGX - 2.5, 8.8, -7.0], [SGX - 2.6, 4.4, -4.0], 40); lbl('BEREIT ✓', clamp((L.lt - .6) / .3), 'green', .2); }, [[.6, 'pebble_drop', 1]]);
// 59 «Und dann esse ich das Brot auf dem Heimweg.» Emil volviendo a casa, comiendo el bocadillo, cabizbajo
shot(73.38, 'S', null, L => { stSet({ c: stp(20, 0, 20) }); walk(emil, L, STX + 26, 22, -2.3, 1.6, 0, 'sad'); pose(emil, L, { ...walkP(L.T, 0), aRx: 1.9, aRe: 1.6, headX: .2 }); cara(emil, L.T, { expr: 'sad', mouth: Math.sin(L.T * 9) > 0 ? 'o' : 'flat' });
  POST.push(() => { const h = handW(emil); show(BROT, h.x, h.y + .3, h.z, 0, .45); }); orb(L.k, stp(24, 2.6, 21), null, [12, -2.1, .06, 42], [10.5, -1.9, .05, 40]); }, [[.2, 'chew', .9]]);
// 60 «Dieses Jahr war die Abstimmung in sechs Tagen.» pizarra: NOCH 6 TAGE
shot(74.99, 'I', null, L => { sgSet(.15, .5); SG.PZ.write('NOCH', '6 TAGE'); cam([SGX - 7.6, 5.6, lerp(1.2, 0, L.k)], [SGX - 9.4, 5.2, -6.2], 38); lbl('6 TAGE', clamp((L.lt - .3) / .3), 'red', .17); }, [[.2, 'chalk', 1]]);
// 61 «Wenn ich das eine Kind finde, das nicht bereit ist,» Emil, detective, mira a los niños de la piscina uno a uno
shot(76.84, 'C', null, L => { fbSet({ c: fbp(-10, 0, 20) }); put(emil, FBX - 10, 0, 22, PI + Math.sin(L.T * 2) * .5); pose(emil, L, { aRx: 1.5, aRe: 1.6, headY: Math.sin(L.T * 2) * .4, headX: .05 }); cara(emil, L.T, { expr: 'sus', mouth: 'flat' }); poolLife(L, 8, 3, { edge: 0 });
  orb(L.k, fbp(-10, 3.2, 22), null, [11, PI + .4, .1, 42], [9.6, PI + .3, .08, 40]); }, [[.2, 'hmm', .7]]);
// 62 «und es umstimme, fängt die Schule an.» lo imagina: tarro BEREIT lleno, puerta que se abre, confeti
shot(78.6, 'F', null, L => { sgSet(0, 1); dreamy(); SG.gate.visible = false; for (let i = 0; i < 6; i++) kid(KIDS[i + 6], SGX - 5 + i * 2, -10 - L.lt * 5 - (i % 2) * 2, L, i, 'run', { ry: PI, speed: 0 });
  confetti(sgp(0, 6, -10), L.t0, L.T, 60); orb(L.k, sgp(0, 4.6, -7), null, [18, .0, .14, 46], [15, .1, .12, 44]); }, [[.1, 'cheer', .8]]);
// 63 «Und es gab nur einen Verdächtigen.» zoom lento hacia Leon, de espaldas, con la corona brillando
shot(80.34, 'Z', 'slow', L => { fbSet({ c: fbp(0, 0, 16) }); put(leon, FBX, 0, 15.6, .3); pose(leon, L, { aLz: .3, aRz: .3, aLe: 1.9, aRe: 1.9, headY: -.4 }); smug(leon, L.T); poolLife(L, 6, 12, { edge: 0 });
  orb(L.k, fbp(0, 4.2, 15.6), null, [20, .2, .08, 46], [9, .2, .04, 40], easeIn); DOF = 0; });
// 64 «Den, der am meisten zu verlieren hatte.» Leon en su trono: niños le traen helados y le abanican
shot(81.79, 'R', null, L => { fbSet({ c: fbp(34, 0, 6) }); sit(leon, FBX + 34, 8.4, 6.2, -PI / 2, L, { aLz: .5, aRz: .2, aRx: 1.3, aRe: 1.3, aLx: .2 }); grin(leon, L.T); POST.push(() => { const h = handW(leon); show(EIS[0], h.x, h.y + .6, h.z, 0, .8); });
  for (let i = 0; i < 4; i++) kid(KIDS[i + 21], FBX + 30 - (i % 2) * 2.4, 2 + i * 2.6, L, i, ['wave', 'clap', 'cheer', 'wave'][i], { ry: PI / 2 });
  orb(L.k, fbp(33, 7, 6), null, [22, -PI / 2 + .35, .05, 46], [20, -PI / 2 + .2, .04, 44]); }, [[.2, 'kids_chatter', .6]]);
// 65 «Der Eismann bekommt keinen Stein.» Kühne extiende la mano ante los tarros y un niño le dice que no
shot(83.4, 'C', null, L => { sgSet(.15, .5); put(kuehne, SGX - 3.4, 0, -.8, PI + .3); pose(kuehne, L, { aRx: 1.5, aRe: .3, aRz: -.1 }); cara(kuehne, L.T, { expr: 'sad', mouth: 'o' });
  const c = KIDS[18]; put(c, SGX + 2.2, 0, -.2, -.8); pose(c, L, { aRx: 1.6, aRe: .1, headY: Math.sin(L.T * 9) * .3 }); cara(c, L.T, { expr: 'smug', mouth: 'smile' });
  orb(L.k, sgp(-.8, 4.2, -.6), null, [15, -.55, .1, 44], [13, -.45, .08, 42]); lbl('KEIN STEIN', clamp((L.lt - .3) / .3), 'red', .17); }, [[.3, 'buzzer', .7]]);
// 66 «Ich habe gefragt.» Emil preguntando en la ventanilla del camión de helados
shot(84.71, 'S', null, L => { stSet({ c: stp(-20, 0, 26) }); show(EISWAGEN, STX - 24, 0, 22, PI / 2 - .2); put(kuehne, STX - 20.6, 2.2, 24.6, PI / 2 + 1.2); pose(kuehne, L, { aLx: .4, aRx: .4 }); cara(kuehne, L.T, { expr: 'happy', mouth: 'talk' });
  put(emil, STX - 17.4, 0, 27, -PI / 2 - .9); pose(emil, L, { aRx: 1.4, aRe: .6, headX: -.2 }); talk(emil, L.T, 84.7, 85.3, 'talk'); orb(L.k, stp(-19, 3.8, 25.8), null, [12, 2.7, .1, 42], [10.6, 2.6, .08, 40]); }, [[.1, 'shop_bell', .7]]);
// 67 «Also musste es das einzige Kind der Stadt» panorámica de niños en la plaza: ninguno lleva corona
shot(85.5, 'W', null, L => { stSet(); crowdAt(L, STX + 4, 14, 14, 3, 13, 5, { mode: i => ['walk', 'talk', 'idle', 'wave'][i % 4], speed: 1.2 }); orb(L.k, stp(4, 4, 14), null, [26, -.5, .22, 48], [26, .1, .2, 48]); }, [[.1, 'city_amb', .6]]);
// 68 «mit einer Krone sein.» primer plano de la corona de Leon con destello
shot(86.9, 'C', 'punch', L => { fbSet({ c: fbp(0, 0, 16) }); put(leon, FBX, 0, 15.6, 0); pose(leon, L, { headX: -.1 }); smug(leon, L.T); face(leon, 4.4, L, { dy: 1.4 }); confetti(hp(leon).add(V(0, 1, 0)), L.t0, L.T, 14, .2); }, [[0, 'sparkle', 1]]);
// 69 «Aber unser Freibad hat ein Gesetz:» panorámica del Freibad con el Sprungturm; cartel GESETZ
shot(88.21, 'I', null, L => { fbSet(); poolLife(L, 10, 0, { edge: 5 }); orb(L.k, fbp(0, 8, -6), null, [52, .1, .16, 48], [46, .0, .14, 46]); lbl('GESETZ', clamp((L.lt - .4) / .3), 'red', .17); }, [[.2, 'gavel', .9]]);
// 70 «Nur wer vom Sprungturm gesprungen ist,» un niño salta desde arriba
shot(89.7, 'Z', null, L => { fbSet({ c: fbp(0, 0, -10) }); const c = KIDS[11]; const k = clamp((L.lt - .2) / 1.0); put(c, FBX, 16.3 + Math.sin(k * PI) * 2 - k * k * 16, -9 + k * 2.5, 0); pose(c, L, { aLx: 2.8, aRx: 2.8, lLx: .3, lRx: .3 }); cara(c, L.T, { expr: 'shock', mouth: 'o' });
  cam([FBX + 14, 6, 6], [FBX, lerp(15, 6, L.k), -8], 46); }, [[.25, 'whoosh_down', .5], [1.1, 'splash', .9]]);
// 71 «darf mit dem König sprechen.» el niño mojado habla con Leon, que escucha desde su trono
shot(91.0, 'C', null, L => { fbSet({ c: fbp(34, 0, 6) }); sit(leon, FBX + 34, 8.4, 6.2, -PI / 2 - .4, L, { aLz: .4, aRz: .4, headX: .25 }); cara(leon, L.T, { expr: 'smug', mouth: 'smile' });
  const c = KIDS[11]; put(c, FBX + 29.5, 0, 4, -PI / 2 + 1.4); pose(c, L, { aRx: 1.9, aRe: .4, aLx: .3, headX: -.35 }); cara(c, L.T, { expr: 'happy', mouth: Math.sin(L.T * 10) > 0 ? 'talk' : 'smile' }); splash(hp(c), L, -1.2, 6, .4);
  orb(L.k, fbp(32, 6.4, 5), null, [24, -.35, .05, 46], [21, -.25, .05, 44]); }, [[.2, 'drip', .6]]);
// 72 «Der Sprungturm hat siebenundzwanzig Sprossen.» la escalera desde abajo, la cámara sube peldaño a peldaño
shot(92.41, 'W', null, L => { fbSet({ c: fbp(0, 0, -20) }); const y = lerp(1, 12, easeInOut(L.k)); cam([FBX + 2.2, y, -27.2], [FBX, y + 2.2, -22.4], 46); lbl('27', clamp((L.lt - .3) / .3), 'num', .2, .5, 1.2); }, [[.2, 'metal_creak', .6]]);
// 73 «Ich schaffte eine.» el pie de Emil en el primer peldaño: 1
shot(94.3, 'C', null, L => { fbSet({ c: fbp(0, 0, -20) }); put(emil, FBX, .55, -23.3, 0); pose(emil, L, { aLx: 2.6, aRx: 2.5, aLe: .3, aRe: .3, lLx: 1.1, lLk: 1.2, headX: -.3 }); fear(emil, L.T); shiver(emil, L.T, .6);
  cam([FBX + 3.6, 3.6, -30], [FBX, 3.4, -23], 44); lbl('1', clamp((L.lt - .2) / .3), 'num', .2); }, [[.15, 'metal_step', .9]]);
// 74 «Dann zwei.» segundo peldaño: 2
shot(95.19, 'C', null, L => { fbSet({ c: fbp(0, 0, -20) }); put(emil, FBX, 1.11, -23.3, 0); pose(emil, L, { aLx: 2.7, aRx: 2.5, aLe: .3, aRe: .3, lRx: 1.1, lRk: 1.2, headX: .2 }); fear(emil, L.T); shiver(emil, L.T, 1);
  cam([FBX - 3.2, 4.2, -30], [FBX, 3.8, -23], 44); lbl('2', clamp((L.lt - .1) / .25), 'num', .2); }, [[.1, 'metal_step', .9]]);
// 75 «Dann kletterte ich wieder runter.» baja rapidísimo; niños en el borde se ríen
shot(95.84, 'S', null, L => { fbSet({ c: fbp(0, 0, -20) }); const k = easeOut(clamp(L.lt / .6)); put(emil, FBX + 1.4 * k, lerp(1.11, 0, k), lerp(-23.3, -24.8, k), lerp(0, PI, k)); pose(emil, L, { aLx: .3, aRx: .3 }); cara(emil, L.T, { expr: 'worried', mouth: 'grimace' });
  for (let i = 0; i < 3; i++) kid(KIDS[i + 26], FBX - 4 + i * 3.6, -30, L, i, 'laugh', { face: emil.root.position }); orb(L.k, fbp(.8, 3.0, -25), null, [14, PI + .3, .1, 44], [12, PI + .2, .08, 42]); }, [[.1, 'metal_step', .7], [.4, 'kids_laugh', .8]]);
// 76 «„Entschuldigung, Eure Majestät.“» Emil hace una reverencia ante el trono
shot(97.05, 'C', null, L => { fbSet({ c: fbp(34, 0, 6) }); sit(leon, FBX + 34, 8.4, 6.2, -PI / 2, L, { aLz: .5, aRz: .5 }); cara(leon, L.T, { expr: 'smug', mouth: 'flat' });
  put(emil, FBX + 29.4, 0, 6.2, PI / 2); pose(emil, L, { lean: .55, aLx: .2, aRx: .2, headX: .3 }); talk(emil, L.T, 97.0, 98.2, 'happy');
  orb(L.k, fbp(32, 6.0, 6), null, [22, PI - .8, .04, 46], [20, PI - .7, .04, 44]); }, [[.1, 'cloth', .5]]);
// 77 «Leon schaute über meinen Sonnenhut hinweg.» desde detrás del sombrero de Emil: Leon mira por encima, al horizonte
shot(98.28, 'R', null, L => { fbSet({ c: fbp(34, 0, 6) }); sit(leon, FBX + 34, 8.4, 6.2, -PI / 2, L, { aLz: .5, aRz: .5, headX: -.2, headY: .3 }); cara(leon, L.T, { expr: 'smug', eyes: 'side_l', mouth: 'flat' });
  put(emil, FBX + 30.4, 0, 6.2, PI / 2); pose(emil, L, { headX: -.4 }); cam([FBX + 26.6, 3.2, 6.6], [FBX + 34, 9.6, 6.2], 44); }, [[.2, 'whistle_inno', .5]]);
// 78 «„Könige diskutieren nicht.“» Leon dice que no con el dedo
shot(99.98, 'C', null, L => { fbSet({ c: fbp(34, 0, 6) }); sit(leon, FBX + 34, 8.4, 6.2, -PI / 2, L, { aRx: 1.7, aRe: .2, aRz: Math.sin(L.T * 12) * .2, aLz: .5 }); talk(leon, L.T, 99.98, 101.2, 'smug'); face(leon, 5.6, L, { dy: -.4 }); }, [[.2, 'tsk', .6]]);
// 79 «Dann schubste mich jemand ins tiefe Becken.» un niño empuja a Emil que cae al agua
shot(101.36, 'W', null, L => { fbSet({ c: fbp(-10, 0, 13) }); const k = clamp((L.lt - .35) / .7); const c = KIDS[30]; put(c, FBX - 10, 0, 17.2, PI); pose(c, L, { aLx: lerp(.6, 1.7, clamp(L.lt / .35)), aRx: lerp(.6, 1.7, clamp(L.lt / .35)), lean: .2 }); laughF(c, L.T);
  put(emil, FBX - 10, k < .5 ? 0 + Math.sin(k * PI) * 1.5 : lerp(1.5, -3.8, (k - .5) * 2), lerp(15.4, 11.8, k), PI); emil.root.rotation.x = lerp(0, -.8, k); pose(emil, L, { aLx: 2.6, aRx: 2.6, aLz: .6, aRz: .6 }); fear(emil, L.T, { mouth: 'o' });
  splash(fbp(-10, -.4, 11.8), L, 1.05, 50, 1); orb(L.k, fbp(-10, 3, 14.5), null, [15, -.9, .12, 44], [14, -.8, .1, 44]); }, [[.3, 'push', .8], [1.05, 'splash', 1]]);
// 80 «Ich ging nicht unter.» Emil sale a flote de golpe, recto
shot(103.04, 'C', 'punch', L => { fbSet({ c: fbp(-10, 0, 10) }); const s = emil.spec.scale; put(emil, FBX - 10, -.45 - 2.8 * s + Math.max(0, .5 - L.lt) * -2 + Math.sin(L.T * 4) * .15, 10, 0); pose(emil, L, { aLz: .5, aRz: .5 }); emil.blob.visible = false; cara(emil, L.T, { expr: 'shock', mouth: 'o' });
  splash(fbp(-10, -.3, 10), L, 0, 20, .5); face(emil, 6, L, { dy: -.6 }); }, [[0, 'water_bloop', 1]]);
// 81 «Ich trieb einfach senkrecht im Wasser,» plano general: Emil flotando recto como un corcho
shot(103.93, 'S', null, L => { fbSet({ c: fbp(-10, 0, 10) }); const s = emil.spec.scale; put(emil, FBX - 10, -.45 - 2.7 * s + Math.sin(L.T * 3) * .25, 10, .2 + Math.sin(L.T) * .3); pose(emil, L, { aLz: .55, aRz: .55, aLx: .2, aRx: .2 }); emil.blob.visible = false; cara(emil, L.T, { expr: 'worried', mouth: 'flat' });
  orb(L.k, fbp(-10, 1, 10), null, [15, .3, .2, 44], [13, .2, .16, 42]); }, [[.2, 'water_slosh', .7]]);
// 82 «wie ein Korken mit Sonnenhut,» primer plano: el sombrero y los manguitos subiendo y bajando
shot(105.6, 'C', null, L => { fbSet({ c: fbp(-10, 0, 10) }); const s = emil.spec.scale; put(emil, FBX - 10, -.45 - 2.7 * s + Math.sin(L.T * 3.4) * .35, 10, 0); pose(emil, L, { aLz: .55, aRz: .55 }); emil.blob.visible = false; cara(emil, L.T, { expr: 'tired', mouth: 'flat' });
  cam([FBX - 9.4, 1.4, 15.6], [FBX - 10, 1.2, 10], 40); lbl('KORKEN', clamp((L.lt - .3) / .3), 'tag', .17); }, [[.2, 'cork_pop', .9]]);
// 83 «während hundertachtzig Kinder riefen:» niños alrededor de la piscina señalando: 180
shot(106.8, 'Z', null, L => { fbSet(); const s = emil.spec.scale; put(emil, FBX - 10, -.45 - 2.7 * s + Math.sin(L.T * 3) * .25, 10, 0); emil.blob.visible = false; cara(emil, L.T, { expr: 'sad', mouth: 'flat' });
  for (let i = 0; i < 24; i++) { const side = i % 3, x = side === 2 ? FBX - 30 - (i % 2) * 2.5 : FBX - 26 + (i >> 1) * 4.2, z = side === 2 ? -10 + (i >> 1) * 2 : (side ? 15.4 : -15.4) + (i % 2) * 2; kid(KIDS[i], x, z, L, i, i % 2 ? 'point' : 'laugh', { face: V(FBX - 10, 0, 10) }); } orb(L.k, fbp(-10, 2, 10), null, [40, .4, .5, 50], [36, .5, .45, 48]); lbl('180', clamp((L.lt - .3) / .3), 'num', .17); }, [[.2, 'kids_laugh', 1]]);
// 84 «„Stubenhocker! Stubenhocker!“» primeros planos de niños gritando; bocadillos
shot(108.26, 'C', null, L => { fbSet({ c: fbp(-10, 0, 17) }); for (let i = 0; i < 3; i++) { const c = KIDS[i + 3]; put(c, FBX - 12 + i * 2.4, 0, 17 + Math.abs(i - 1) * .8, PI); pose(c, L, { aRx: 1.6, aLx: 2.4, aLz: .3, lean: .1 }); cara(c, L.T + i, { expr: 'shout', mouth: 'laugh' }); }
  orb(L.k, fbp(-9.6, 3, 17), null, [9, PI, .08, 42], [8, PI + .1, .06, 40]); lbl('STUBENHOCKER!', clamp(L.lt / .2), 'red', .17); lbl('STUBENHOCKER!', clamp((L.lt - .4) / .2), 'red', .27, .5, .9); }, [[0, 'shout_crowd', 1]]);
// 85 «Also versuchte ich es anders.» Emil sale del agua por la escalerilla, decidido
shot(109.27, 'W', null, L => { fbSet({ c: fbp(-18, 0, 13) }); const k = clamp(L.lt / 1.2); put(emil, FBX - 18, lerp(-2.2, 0, k), lerp(12, 14.6, k), 0); pose(emil, L, { aLx: 2.2 - k, aRx: 2.2 - k, lLx: Math.sin(L.T * 8) * .6 }); cara(emil, L.T, { expr: 'determined', mouth: 'flat' }); splash(hp(emil), L, -1, 8, .3);
  orb(L.k, fbp(-18, 2.8, 14), null, [11, .2, .08, 42], [9.6, .3, .06, 40]); }, [[.2, 'drip', .8]]);
// 86 «Ich folgte ihm, um ihn zu erwischen.» Emil, escondido tras una sombrilla, espía a Leon
shot(110.69, 'S', null, L => { fbSet({ c: fbp(-10, 0, 28) }); put(emil, FBX - 10 + Math.sin(L.T * 2) * .3, 0, 31.5, -PI * .85); pose(emil, L, { crouch: .25, lean: .3, aLx: .7, aRx: .7, aLe: 1.4, aRe: 1.4 }); cara(emil, L.T, { expr: 'sus', mouth: 'flat' });
  walk(leon, L, FBX - 2, 22, -1.6, 2.4, 0, 'happy'); orb(L.k, fbp(-8, 2.8, 28), null, [12, -.5, .1, 44], [10.5, -.4, .08, 42]); }, [[.2, 'sneak', .8]]);
// 87 «Den ganzen Tag war er der König.» desfile: Leon camina y los niños le siguen aplaudiendo
shot(112.33, 'W', null, L => { fbSet({ c: fbp(0, 0, 18) }); walk(leon, L, FBX - 10, 17, PI / 2, 2.2, 0, 'happy'); grin(leon, L.T); for (let i = 0; i < 6; i++) { const c = KIDS[i + 8]; walk(c, L, FBX - 13.5 - i * 2.2, 17 + (i % 2 ? 1.2 : -1.2), PI / 2, 2.2, i, 'happy'); pose(c, L, { ...walkP(L.T, i), aLx: 2.6, aRx: 2.6, aLz: .3, aRz: .3 }); }
  orb(L.k, fbp(-8, 3, 17), null, [20, .4, .1, 46], [18, .55, .08, 44]); lbl('KÖNIG', clamp((L.lt - .2) / .3), 'gold', .16); }, [[.1, 'cheer', .8]]);
// 88 «Saltos,» Leon en el aire con la corona puesta
shot(113.87, 'Z', null, L => { fbSet({ c: fbp(0, 0, -10) }); const k = clamp(L.lt / .63); put(leon, FBX, 16.4 + Math.sin(k * PI) * 2.6, -8.6 + k * 2, 0); leon.root.rotation.x = -k * PI * 2; pose(leon, L, { aLx: 2.5, aRx: 2.5, lLx: 2, lRx: 2, lLk: 2, lRk: 2 }); laughF(leon, L.T);
  cam([FBX + 9, 19, 4], [FBX, 17.6, -8], 40); lbl('SALTO', clamp(L.lt / .2), 'tag', .17); }, [[0, 'whoosh_up', .5]]);
// 89 «Winken,» Leon saluda a la multitud desde el trampolín
shot(114.5, 'C', null, L => { fbSet({ c: fbp(0, 0, -10) }); put(leon, FBX, 16.1, -10, 0); actuar(leon, L.lt, [[0, 'wave']], { T: L.T }); grin(leon, L.T); cam([FBX + 1.6, 17.6, -2.8], [FBX, 18.6, -10], 40); }, [[0, 'cheer', .6]]);
// 90 «vier Wassereis.» Leon con cuatro polos de hielo: 4
shot(115.1, 'C', 'punch', L => { fbSet({ c: fbp(-36, 0, 20) }); put(leon, FBX - 32, 0, 24, -1.2); pose(leon, L, { aLx: 1.4, aRx: 1.4, aLe: 1.2, aRe: 1.2, aLz: -.2, aRz: -.2 }); grin(leon, L.T);
  POST.push(() => { const a = handW(leon, 'L'), b = handW(leon, 'R'); [[a, -.3], [a, .3], [b, -.3], [b, .3]].forEach(([h, d], i) => show(EIS[i], h.x + d * .6, h.y + .7, h.z, d, .75)); });
  face(leon, 5.6, L, { dy: -1.6 }); lbl('4', clamp(L.lt / .2), 'num', .2); }, [[0, 'pop', .7]]);
// 91 «Aber in der Dämmerung, als alle nach Hause gingen,» atardecer naranja, la piscina se vacía
shot(115.72, 'B', null, L => { fbSet({ dusk: true }); for (let i = 0; i < 8; i++) { const c = KIDS[i * 3 % 34]; walk(c, L, FBX - 20 + i * 5, 24 + (i % 3), PI + (i % 2 ? .2 : -.2), 1.8, i, 'tired'); }
  orb(L.k, fbp(0, 6, 4), null, [44, .2, .14, 48], [40, .1, .12, 46]); }, [[.2, 'crickets', .6], [.1, 'steps', .5]]);
// 92 «ging der König nicht.» Leon solo junto a la piscina vacía, contraluz naranja
shot(117.0, 'S', null, L => { fbSet({ dusk: true, c: fbp(20, 0, 14) }); put(leon, FBX + 22, 0, 15, -2.4); pose(leon, L, { headX: .1 }); cara(leon, L.T, { expr: 'neutral', mouth: 'flat' }); orb(L.k, fbp(22, 3.4, 15), null, [16, -2.0, .06, 44], [14, -1.9, .05, 42]); }, [[.2, 'water_slosh', .4]]);
// 93 «Er schaute nach links und nach rechts.» Leon gira la cabeza a un lado y a otro
shot(118.41, 'C', null, L => { fbSet({ dusk: true, c: fbp(30, 0, 8) }); put(leon, FBX + 30, 0, 8, -.6); pose(leon, L, { headY: L.lt < .7 ? .8 : -.8, crouch: .1 }); cara(leon, L.T, { expr: 'sus', eyes: L.lt < .7 ? 'side_r' : 'side_l', mouth: 'flat' }); face(leon, 6.2, L); }, [[.1, 'swipe', .4], [.7, 'swipe', .4]]);
// 94 «Er nahm seine Krone ab.» las manos levantan la corona
shot(119.93, 'C', null, L => { fbSet({ dusk: true, c: fbp(30, 0, 8) }); put(leon, FBX + 30, 0, 8, -.6); leon.props.crown.visible = false; const k = clamp(L.lt / .6); pose(leon, L, { aLx: 2.6, aRx: 2.6, aLz: -.2, aRz: -.2, aLe: .7, aRe: .7 });
  POST.push(() => { const h = hp(leon); show(KRONE, h.x, h.y + 1.4 + k * 1.2, h.z, -.6, 1); }); cara(leon, L.T, { expr: 'neutral', mouth: 'flat' }); face(leon, 5.4, L, { dy: .6 }); }, [[.1, 'metal_hit', .4]]);
// 95 «Und er kroch unter den Bademeisterstuhl.» Leon a gatas se mete bajo la silla del socorrista
shot(120.83, 'W', null, L => { fbSet({ dusk: true, c: fbp(34, 0, 6) }); const k = clamp(L.lt / 1.4); put(leon, FBX + 34 - 6 + k * 5.5, .9, 6, PI / 2); leon.props.crown.visible = false; pose(leon, L, { lean: 1.3, aLx: 1.6 + Math.sin(L.T * 8) * .4, aRx: 1.6 - Math.sin(L.T * 8) * .4, lLx: -1.1, lRx: -1.1, lLk: 1.6, lRk: 1.6, headX: -.9 }); leon.blob.visible = false;
  show(KRONE, FBX + 35.8, .32, 8.4, .4, 1); orb(L.k, fbp(32, 2.2, 6), null, [14, -.8, .06, 44], [12, -.7, .05, 42]); }, [[.1, 'crawl', .9]]);
