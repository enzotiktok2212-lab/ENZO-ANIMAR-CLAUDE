// ---------- d: la noche más fuerte, los enanitos, mi decisión, el balón, la escalera y la puerta (63,74 – 90,4 s) ----------
// 51 «Letzte Nacht»: noche de tormenta lejana: plano alto de la calle; solo la casa rosa brilla
shot(63.74, 'W', null, L => { strasseS(L, 'night', { huss: .8 + .2 * Math.sin(L.T * 16) }); parked(0, L.T); cm([24, 30, 60, -23, 6, 24, 46], [20, 26, 52, -23, 7, 24, 44], L.k); hussWave(NH, L.T, .5); }, [[0, 'thunder_far', .6], [.3, 'night_wind', .5]]);
// 52 «war es lauter als je zuvor.»: zoom lento a la fachada rosa que vibra cada vez más
shot(64.76, 'Z', 'slow', L => { strasseS(L, 'night', { huss: 1 }); parked(0, L.T); quake(L, lerp(.2, .8, L.k)); zwergTanz(L.T, L.k * .6); cm([10, 5, 24, -23, 8.5, 24, 46], [0, 6.5, 24, -23, 9, 24, 42], L.k); hussWave(NH, L.T, .4 + .6 * L.k); }, [[0, 'rumble', .7]]);
// 53 «HUSS! HUSS! HUSS! HUSS!»: la casa rosa salta; ondas enormes; los coches parpadean
shot(66.55, 'F', 'punch', L => { strasseS(L, 'night', { huss: 1 }); parked(1, L.T); quake(L, 1.2); zwergTanz(L.T, 1); orb(L.k, V(-23, 8, 24), null, [30, PI / 2 + .25, .14, 46], [25, PI / 2 + .3, .12, 44]); hussWave(NH, L.T, 1); }, [[0, 'shake', .8], [.34, 'shake', .8], [.9, 'shake', .8], [1.32, 'shake', .8], [.2, 'alarm', .5]]);
// 54 «Immer wieder.»: en mi cama, reboto con cada sacudida; el despertador tiembla
shot(68.26, 'S', null, L => { kinderS(L, { clock: '03:12' }); const j = Math.abs(Math.sin(L.T * 9)); put(ich, KZX - 6.5, 2.6 + j * .5, -7.4, 0); ich.root.rotation.x = -PI / 2; ich.blob.visible = false;
  actuar(ich, 0, [[0, { aLz: .5, aRz: .5, aLx: 1.6, aRx: 1.6, aLe: 1.6, aRe: 1.6 }]], { T: L.T, weight: false }); cara(ich, L.T, { expr: 'shock', mouth: 'o', eyes: 'wide' }); FACES.push(ich); SHAKE = .5;
  cm([KZX - 6.5, 12.5, .5, KZX - 6.5, 2.6, -7.4, 44], [KZX - 6.5, 11.5, -.8, KZX - 6.5, 2.6, -7.4, 42], L.k); }, [[0, 'bed_creak', .8], [.4, 'bed_creak', .7], [.7, 'rumble', .5]]);
// 55 «Die ganze Straße hat gebebt.»: toda la calle tiembla: farolas, coches con alarma, polvo
shot(69.20, 'W', null, L => { strasseS(L, 'night', { huss: 1 }); parked(1, L.T); quake(L, 1); zwergTanz(L.T, .8); cm([6, 9, -20, -6, 3, 30, 46], [6, 10, -14, -6, 3, 30, 44], L.k); dust(V(-3, 0, 20), 69.25, L.T, 14, 2); }, [[0, 'rumble', .8], [.3, 'alarm_beep', .5], [.8, 'glass_rattle', .5]]);
// 56 «Sogar die Gartenzwerge haben getanzt.»: los enanitos bailan en el jardín; los buzones se balancean
shot(70.97, 'Z', null, L => { strasseS(L, 'night', { huss: 1 }); quake(L, .3); zwergTanz(L.T, 1.2); cm([-11, 3, 16.5, -20.3, 1.4, 15.5, 40], [-12.5, 2.8, 16.5, -20.3, 1.4, 15.5, 36], L.k);
  top('GARTENZWERGE', (L.lt - .4) * 4, 'gold', .14, .95); }, [[0, 'party_horn', .4], [.2, 'boing', .6], [.6, 'boing', .5], [1.0, 'boing', .6], [1.4, 'boing', .5]]);
// 57 «Da wusste ich es:»: me incorporo en la cama de golpe: idea
shot(72.89, 'I', null, L => { kinderS(L, { clock: '03:13' }); const k = easeOut(clamp(L.lt / .3)); put(ich, KZX - 6.5, 2.6, -7.4, 0); ich.root.rotation.x = -PI / 2 * (1 - k); ich.blob.visible = false;
  actuar(ich, 0, [[0, { aLx: .4, aRx: .4, lLx: 1.5 * k, lRx: 1.5 * k }]], { T: L.T, weight: false }); cara(ich, L.T, { expr: 'shock', mouth: 'o', eyes: 'wide' }); FACES.push(ich);
  cm([KZX - 4, 6, 3, KZX - 6.5, 4.4, -7.4, 42], [KZX - 4.5, 6, 1.6, KZX - 6.5, 4.6, -7.4, 40], L.k); badge3('q', '!', hp(ich).add(V(0, 2.4, 0)), (L.lt - .25) * 4); }, [[0, 'sheet_rustle', .7], [.3, 'ding_idea', .8]]);
// 58 «Die trainieren für etwas ganz Großes.»: primer plano decidido; zoom lento; ETWAS GANZ GROSSES
shot(73.94, 'C', 'slow', L => { kinderS(L, { clock: '03:13' }); put(ich, KZX - 6.5, 2.6, -7.4, 0); ich.blob.visible = false; actuar(ich, 0, [[0, { lLx: 1.5, lRx: 1.5, ...GEST.fists }]], { T: L.T, weight: false }); cara(ich, L.T, { expr: 'determined', mouth: 'smirk' }); FACES.push(ich);
  onFace(ich, 5.6, -.2, 0, 42, L.k, 4.6); top('ETWAS GANZ GROSSES', (L.lt - .9) * 4, 'gold', .13, .85); }, [[0, 'heartbeat', .6]]);
// 59 «Und in dieser Stadt hilft man seinen Nachbarn.»: de día, los vecinos se ayudan: llevan bolsas y una caja juntos; Oma recibe ayuda en la acera
shot(76.09, 'R', null, L => { strasseS(L, 'day'); parked(0, L.T); walk(EXS[0], L, 11.5, -6, PI, 1.6, 0, { expr: 'happy', mouth: 'smile', pose: { aLx: 1.3, aRx: 1.3, aLe: .4, aRe: .4 } }); walk(EXS[1], L, 11.5, -2, PI, 1.6, 1, { expr: 'happy', mouth: 'smile', pose: { aLx: 1.3, aRx: 1.3, aLe: .4, aRe: .4 } });
  walk(oma, L, 13.5, 4, PI, 1.4, 2, { expr: 'warm', mouth: 'smile' }); walk(EXS[2], L, 14.6, 4.3, PI, 1.4, 3, { expr: 'happy', mouth: 'smile', pose: { aLx: .9, aLz: -.6, aLe: .4 } });
  cm([2, 5, -16, 12.5, 3, 0, 46], [1, 5, -14, 12.5, 3, -1, 44], L.k); top('HILFE', (L.lt - .3) * 4, 'green', .13, .9); }, [[0, 'street_amb', .6], [.4, 'footsteps', .5], [1, 'chuckle', .4]]);
// 60 «seinen Nachbarn.»: yo en mis escalones, de noche, me ajusto la cinta, decidido
shot(77.53, 'S', null, L => { strasseS(L, 'night', { huss: 1 }); pose(ich, -20, 2.4, 0, PI / 2 + .3, L, { aRx: 2.6, aRz: -.2, aRe: 2.2, aLx: .3, headX: -.05 }, 'determined', { mouth: 'flat' });
  onBody(ich, 11, 0, .1, 44, L.k, 9.5, null, 2.9); }, [[0, 'cloth', .6]]);
// 61 «Also schnappte ich mir meinen Fußball»: cojo el balón del suelo de un manotazo
shot(78.40, 'C', 'punch', L => { kinderS(L, { clock: '03:14' }); const k = easeOut(clamp(L.lt / .45)); pose(ich, KZX + 1, 0, 0, -.2, L, { crouch: .4 * (1 - k), lean: .4 * (1 - k), aRx: lerp(1.2, 1.7, k), aRe: .3, aLx: lerp(1.2, 1.7, k), aLe: .3 }, 'determined', { mouth: 'smirk' });
  const h = handW(ich, 'R').add(handW(ich, 'L')).multiplyScalar(.5); show(BALL, h.x, Math.max(.62, h.y - .2), h.z + .6); onBody(ich, 11, -.1, .08, 44, L.k, 9.5, null, 2.7); }, [[0, 'grab', .7], [.3, 'ball_catch', .7]]);
// 62 «und ging rüber.»: cruzo el jardín de noche hacia la casa rosa con el balón bajo el brazo
shot(79.72, 'W', null, L => { strasseS(L, 'night', { huss: 1 }); walk(ich, L, -17, 8, 0, 4.2, 0, { expr: 'determined', mouth: 'flat', pose: { aRx: .5, aRe: 1.6, aRz: -.3 } }); show(BALL, 0, 0, 0); attach(BALL, ich.aR.hand, [0, -.4, .6], [0, 0, 0], 1);
  cm([-8, 5, 2, -18, 4, 18, 46], [-9, 5, 6, -18, 4, 20, 44], L.k); hussWave(NH, L.T, .5); }, [[0, 'footsteps_run', .6], [.3, 'night_crickets', .4]]);
// 63 «Die Haustür war offen.»: la puerta blanca de los vecinos se entreabre crujiendo; luz cálida dentro
shot(80.65, 'Z', null, L => { strasseS(L, 'night', { huss: 1 }); pose(ich, -18.6, 0, 24, -PI / 2, L, { aRx: .5, aRe: 1.6, aRz: -.3, headX: -.05 }, 'shock', { mouth: 'o' }); show(BALL, 0, 0, 0); attach(BALL, ich.aR.hand, [0, -.4, .6], [0, 0, 0], 1);
  lp(0, -24, 3, 24, 60 * clamp(L.lt * 2), 0xffd8a0, 20); cm([-13, 5, 28, -21, 4, 24, 44], [-14, 4.8, 27, -21, 4, 24, 42], L.k); }, [[0, 'door_creak', .9]]);
// 64 «Ich ging die Treppe hoch.»: subo la escalera (desde arriba, de frente), cuadros de la boda en la pared
shot(81.75, 'S', null, L => { treppeS(L); const s = L.lt * 3.2; const [x, y, z] = stair(s); pose(ich, x, y, z, PI, L, { ...walkP(L.T, 0), aRx: .5, aRe: 1.6 }, 'determined', { mouth: 'flat' }); show(BALL, 0, 0, 0); attach(BALL, ich.aR.hand, [0, -.4, .6], [0, 0, 0], 1);
  cm([THX + 1.5, y + 9, z - 11, THX, y + 3, z, 46], [THX + 1.5, y + 9, z - 10, THX, y + 3, z, 44], L.k); }, [[0, 'footsteps_wood', .7], [.5, 'creak', .5]]);
// 65 «HUSS! HUSS! HUSS!»: todo tiembla: los cuadros se tuercen, yo me agarro a la barandilla
shot(82.87, 'F', 'punch', L => { treppeS(L); const [x, y, z] = stair(4.5); pose(ich, x + 1.5, y, z, PI, L, { aRx: 1.4, aRz: -.6, aRe: .4, aLx: .5, aLe: 1.5 }, 'shock', { mouth: 'o', eyes: 'wide' }); show(BALL, 0, 0, 0); attach(BALL, ich.aL.hand, [0, -.4, .6], [0, 0, 0], 1); SHAKE = .9;
  cm([THX - 3, y + 7, z - 9, THX + 1, y + 3.5, z, 46], [THX - 3, y + 7, z - 8, THX + 1, y + 3.5, z, 44], L.k); hussWave(V(THX, 18, -26), L.T, .8); }, [[0, 'shake', .7], [.4, 'shake', .7], [.8, 'shake', .7], [.2, 'glass_rattle', .5]]);
// 66 «Immer lauter.»: subo más deprisa hacia la puerta del fondo
shot(84.34, 'C', null, L => { treppeS(L); const s = 9 + L.lt * 4.5; const [x, y, z] = stair(s); pose(ich, x, y, z, PI, L, { ...walkP(L.T * 1.4, 0), aRx: .5, aRe: 1.6 }, 'determined', { mouth: 'grimace' }); show(BALL, 0, 0, 0); attach(BALL, ich.aR.hand, [0, -.4, .6], [0, 0, 0], 1); SHAKE = .4;
  cm([THX + 2, 10, 4, THX, y + 2, z, 46], [THX + 2, 12, 0, THX, y + 2.4, z, 44], L.k); hussWave(V(THX, 16, -26), L.T, .7); }, [[0, 'footsteps_wood', .8], [.6, 'heartbeat', .6]]);
// 67 «HUSS! HUSS! HUSS!»: la puerta del dormitorio tiembla en el marco; luz por las rendijas
shot(85.71, 'R', null, L => { treppeS(L); TH.DOOR.rotation.y = Math.sin(L.T * 40) * .02; TH.LP.intensity = 40; SHAKE = .7; cm([THX + .5, 16, -17, THX, 15.6, -26, 44], [THX + .5, 15.8, -19, THX, 15.6, -26, 42], L.k); hussWave(V(THX, 16, -26), L.T, 1); }, [[0, 'shake', .8], [.3, 'shake', .8], [.62, 'shake', .8], [.1, 'door', .5]]);
// 68 «Ich trat die Schlafzimmertür auf und rief:»: en el rellano, cojo carrerilla y doy una patada a la puerta (zoom lento)
shot(86.74, 'I', 'slow', L => { treppeS(L); const k = clamp((L.lt - .9) / .3); pose(ich, THX, 12, -22.5 + k * .4, PI, L, k > 0 ? { lRx: -1.6 * easeOut(k), lRk: .2, lean: -.2, aLx: .8, aLz: .4, aRx: .5, aRe: 1.6 } : { crouch: .15, aRx: .5, aRe: 1.6, aLx: .6 }, 'angry', { mouth: 'grimace' });
  show(BALL, 0, 0, 0); attach(BALL, ich.aR.hand, [0, -.4, .6], [0, 0, 0], 1); TH.DOOR.rotation.y = k > .6 ? .3 : 0; TH.LP.intensity = 30;
  cm([THX + 5, 17, -14, THX, 15, -24, 46], [THX + 4, 16.5, -16, THX, 15, -24, 44], L.k); }, [[0, 'breath_heavy', .6], [1.15, 'kick', .9]]);
// 69 la puerta revienta hacia dentro: luz blanca que lo inunda todo
shot(88.10, 'F', 'punch', L => { treppeS(L); TH.DOOR.rotation.y = lerp(.3, 1.9, easeOut(clamp(L.lt / .3))); TH.LP.intensity = 260; pose(ich, THX, 12, -22, PI, L, { lRx: -.6, aLx: .8, aLz: .4, aRx: .5, aRe: 1.6 }, 'shock', { mouth: 'o' });
  show(BALL, 0, 0, 0); attach(BALL, ich.aR.hand, [0, -.4, .6], [0, 0, 0], 1); cm([THX + 2, 16, -14, THX, 15.5, -25, 46], [THX + 1.6, 16, -15, THX, 15.5, -25, 44], L.k); grade.uniforms.lift.value = .06; }, [[0, 'door_crash', 1], [.1, 'swoosh_up', .6]]);
// 70 «„Darf ich mittrainieren?“»: yo, iluminado por la luz, ojos brillantes, balón en alto
shot(88.77, 'C', 'punch', L => { treppeS(L); TH.DOOR.rotation.y = 1.9; TH.LP.intensity = 260; pose(ich, THX, 12, -22.6, 0, L, { aRx: 2.7, aRz: .2, aRe: .3, aLx: .6, aLz: .2 }, 'happy', { mouth: 'open_smile', eyes: 'happy' });
  show(BALL, 0, 0, 0); attach(BALL, ich.aR.hand, [0, -.4, .6], [0, 0, 0], 1); onFace(ich, 6, -.2, 0, 42, L.k, 5.2); grade.uniforms.lift.value = .05; badge('gold', 'MITTRAINIEREN?', W / 2, H * .13, (L.lt - .35) * 4, 1, .95); }, [[0, 'shimmer', .7], [.35, 'ding_reveal', .7]]);
