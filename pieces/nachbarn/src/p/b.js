// ---------- b: gancho, la boda, cada noche, café, sábado, alarmas, terremoto, la familia (0 – 31,34 s) ----------
const stair = s => { s = clamp(s, 0, 16.5); return [THX, Math.min(12, .75 * (s + .6)), -s - .5]; };
const EARS = { aLx: 2.3, aRx: 2.3, aLz: -.25, aRz: -.25, aLe: 2.3, aRe: 2.3, headX: .1 };
// 1 «In dieser Stadt husst»: vista aérea de la ciudad que cae en picado sobre la casa rosa que tiembla; ondas HUSS
shot(0, 'C', 'hook', L => { strasseS(L, 'day', { huss: .4 }); parked(0, L.T); quake(L, .35); zwergTanz(L.T, .5);
  crowdBox(L, -13, -11, 10, 38, 6, 3, { mode: 'look', face: NH, expr: 'shock', mouth: 'o' });
  cm([60, 150, 110, -23, 4, 24, 50], [10, 16, 52, -23, 7, 24, 46], L.k, easeOut); hussWave(NH, L.T, .8); }, [[0, 'whoosh_down', .8], [.25, 'city_amb', .5], [.9, 'house_pop', .6]]);
// 2 «niemand lauter als unsere Nachbarn»: delante del jardín rosa, Papa, Oma y vecinos se tapan los oídos mirando la casa
shot(1.73, 'Z', null, L => { strasseS(L, 'day', { huss: .3 }); parked(0, L.T); quake(L, .2);
  pose(papa, -12.5, 0, 21, PI / 2 + .3, L, { ...EARS, headY: Math.sin(L.T * 3) * .15 }, 'angry', { mouth: 'grimace' }); pose(oma, -12, 0, 27, PI / 2 - .3, L, { ...EARS }, 'shock', { mouth: 'o' });
  crowdBox(L, -14, -12, 13, 35, 2, 5, { mode: 'shock', face: V(8, 4, 24), avoid: [[-12.5, 21], [-12, 27], [-13, 24]] });
  cm([10, 5, 24, -18, 6, 24, 46], [6, 5.5, 24, -18, 6.5, 24, 44], L.k); badge3('gold', 'UNSERE NACHBARN', V(-23, 14, 24), (L.lt - .9) * 4, .85); }, [[0, 'crowd_gasp', .6], [.6, 'groan', .5]]);
// 3 «HUSS! HUSS! HUSS!»: la casa rosa salta y tiembla; los enanitos brincan; golpe de zoom
shot(3.58, 'F', 'punch', L => { strasseS(L, 'day', { huss: 1 }); quake(L, 1); zwergTanz(L.T, 1); orb(L.k, V(-23, 8, 24), null, [30, PI / 2, .1, 46], [24, PI / 2 + .12, .08, 44]);
  hussWave(NH, L.T, 1); }, [[0, 'shake', .7], [.4, 'shake', .6], [.75, 'shake', .7]]);
// 4 «Denn sie haben gerade geheiratet,»: la pareja sale por la puerta: velo, confeti, latas atadas; vecinos aplauden
shot(4.75, 'I', null, L => { strasseS(L); const D = ST.NDOOR; const z = 24; parked(0, L.T);
  pose(er, -19.6, 0, z - 1.5, PI / 2, L, { aRx: 2.6, aRz: .3, aRe: .4, aLx: .9, aLz: -.5, aLe: 1.2 }, 'happy', { mouth: 'open_smile' }); pose(sie, -19.6, 0, z + 1.5, PI / 2, L, { aLx: 2.6, aLz: .3, aLe: .4, aRx: .9, aRz: -.5, aRe: 1.2 }, 'happy', { mouth: 'open_smile' });
  attach(VEIL, sie.head, [0, .6, -.5], [-.3, 0, 0], .8); confetti(V(-19, 0, 24), 4.75, L.T, 60, 12); hearts(V(-19.6, 5, 24), L.T, 8);
  crowdBox(L, -16, -14.5, 16, 32, 2, 7, { mode: 'clap', face: V(-19.6, 4, 24), avoid: [[-15, 21], [-15, 24], [-15, 27]] });
  orb(L.k, V(-19.6, 4.4, 24), null, [21, PI / 2, .14, 44], [18, PI / 2 - .1, .12, 42]); badge('gold', 'FRISCH VERHEIRATET', W / 2, H * .13, (L.lt - .55) * 4, 1, .85); }, [[0, 'confetti_pop', .8], [.2, 'applause', .6], [.5, 'church_bells', .5]]);
// 5 «und sie hussen jede einzelne»: de noche, las ventanas de arriba de la casa rosa laten; HUSS
shot(6.21, 'S', null, L => { strasseS(L, 'night', { huss: .7 + .3 * Math.sin(L.T * 12) }); parked(0, L.T); quake(L, .25);
  cm([6, 5, 16, -23, 9, 24, 44], [6, 5.4, 22, -23, 9.5, 24, 42], L.k); hussWave(V(-23, 9.8, 26), L.T, .7); }, [[0, 'night_crickets', .5], [.3, 'bed_creak', .6]]);
// 6 «Nacht.»: plano alto de la calle de noche: todo apagado, solo la casa rosa encendida y latiendo
shot(7.19, 'R', null, L => { strasseS(L, 'night', { huss: 1 }); cm([10, 50, -12, -23, 6, 24, 44], [8, 44, -4, -23, 7, 24, 42], L.k);
  badge('gold', 'JEDE EINZELNE NACHT', W / 2, H * .14, (L.lt - .1) * 4, 1, .8); hussWave(NH, L.T, .6); }, [[0, 'night_amb', .5], [.2, 'owl', .5]]);
// 7 «Manchmal sogar beim Kaffee»: tarde: la mesa del café en el jardín rosa; la pareja se levanta corriendo hacia casa
shot(8.32, 'W', null, L => { strasseS(L, 'dusk'); show(TABLE, -20.5, 0, 31, PI / 2); const k = clamp(L.lt / .7);
  pose(er, lerp(-20.5, -22.5, k), 0, lerp(27.4, 25, k), lerp(PI / 2, -PI / 2, k), L, { ...walkP(L.T, 0), aRx: 2, aRe: .4 }, 'happy', { mouth: 'grin' });
  pose(sie, lerp(-20.5, -22.6, k), 0, lerp(34.6, 23, k), lerp(PI, -PI / 2, k), L, { ...walkP(L.T, 2) }, 'happy', { mouth: 'grin' });
  cm([-7, 5.5, 28, -21, 3.6, 30, 44], [-8.5, 5.4, 28.6, -21, 3.6, 30, 42], L.k); }, [[0, 'cup', .7], [.3, 'chair_scrape', .6], [.55, 'door_close', .6]]);
// 8 «und Kuchen.»: las tazas y la tarta saltan sobre la mesa (la casa tiembla detrás)
shot(9.08, 'Z', null, L => { strasseS(L, 'dusk', { huss: .5 }); show(TABLE, -20.5, 0, 31, PI / 2); tableShake(L.T, 1); quake(L, .3);
  cm([-14, 6.4, 34, -20.5, 3.6, 31, 40], [-15, 5.6, 32.5, -20.5, 3.5, 31, 38], L.k); badge('gold', 'KAFFEE & KUCHEN', W / 2, H * .15, (L.lt - .1) * 4, 1, .8); }, [[0, 'cup_rattle', .8], [.4, 'porcelain', .6]]);
// 9 «Samstagmorgen?»: amanecer: yo en pijama en mis escalones, con el café de Papa, oigo y me giro hacia la casa rosa
shot(10.25, 'C', 'punch', L => { strasseS(L, 'dawn'); pose(ich, -19.4, 2.4, 1.5, PI / 2 + lerp(0, .9, clamp(L.lt * 3)), L, { aRx: .4, headY: .3 }, 'confused', { mouth: 'o' });
  orb(L.k, V(-19.4, 5.4, 1.5), null, [13, PI / 2 + .4, .1, 44], [11.5, PI / 2 + .5, .08, 42]); badge('gold', 'SAMSTAG · 7:00', W / 2, H * .12, (L.lt - .05) * 4, 1, .85); }, [[0, 'birds_morning', .7], [.1, 'rooster', .5]]);
// 10 «HUSS! HUSS! HUSS!»: la casa rosa al amanecer salta; los pájaros salen volando del tejado
shot(10.94, 'F', null, L => { strasseS(L, 'dawn', { huss: 1 }); quake(L, 1); zwergTanz(L.T, 1); orb(L.k, V(-23, 9, 24), null, [26, PI / 2 - .25, .12, 46], [21, PI / 2 - .3, .1, 44]); hussWave(NH, L.T, 1); }, [[0, 'shake', .7], [.4, 'shake', .7], [.76, 'shake', .7], [.1, 'birds', .5]]);
// 11 «Jedes Mal, wenn sie hussen,»: noche: travelling bajo por la acera entre coches aparcados hacia la casa rosa
shot(12.24, 'W', null, L => { strasseS(L, 'night', { huss: 1 }); parked(0, L.T); cm([2, 3.2, -6, -18, 6, 24, 46], [2, 3.4, 4, -18, 6, 24, 44], L.k); hussWave(NH, L.T, .5); }, [[0, 'night_crickets', .5], [.4, 'bed_creak', .5]]);
// 12 «geht jede Autoalarmanlage»: primer plano de un coche: intermitentes naranjas, bota sobre la suspensión
shot(13.48, 'Z', 'punch', L => { strasseS(L, 'night'); parked(1, L.T); const c = CARS[1]; c.position.y = Math.abs(Math.sin(L.T * 14)) * .12; c.rotation.z = Math.sin(L.T * 13) * .02;
  cm([16, 4, 15, 6.5, 2.4, 6, 44], [14.5, 3.6, 13, 6.5, 2.2, 6, 42], L.k); badge('red', 'ALARM!', W / 2, H * .15, (L.lt - .1) * 4, 1, .9); }, [[0, 'car_horn', .7], [.1, 'alarm', .7]]);
// 13 «in der Straße los.»: plano alto de toda la calle: todos los coches parpadean
shot(14.93, 'S', null, L => { strasseS(L, 'night'); parked(1, L.T); cm([0, 26, -40, 0, 0, 30, 46], [0, 30, -48, 0, 0, 30, 44], L.k); hussWave(NH, L.T, .4); }, [[0, 'alarm_beep', .6], [.3, 'car_horn', .5], [.6, 'dog_bark', .5]]);
// 14 «Papas Handy denkt»: salón de noche: Papa en el sofá; el móvil vibra en su mano
shot(16.01, 'R', null, L => { wohnS(L, { h: .6, fill: 20 }); sit(papa, WZX - 1, 1.6, 3.2, PI, L, { aRx: 1.1, aRe: 1.4, aRz: -.2, aLx: .3, headX: .35 }); cara(papa, L.T, { expr: 'confused', mouth: 'flat' }); FACES.push(papa);
  phoneQuake(L.k); onBody(papa, 12, .2, .16, 44, L.k, 10.5, null, 2.6); front(PHONE, 6, .15, -.45, .42); }, [[0, 'phone_vibrate', .8]]);
// 15 «jede Nacht, es gibt ein Erdbeben.»: la pantalla del móvil: ERDBEBEN WARNUNG; detrás, la cara de susto de Papa
shot(16.81, 'C', 'punch', L => { wohnS(L, { h: .6, fill: 20 }); sit(papa, WZX - 1, 1.6, 3.2, PI, L, { ...GEST.phone_look, headX: .15 }); cara(papa, L.T, { expr: 'shock', mouth: 'o' }); FACES.push(papa);
  phoneQuake(L.k * 4); onFace(papa, 5, -.4, 0, 42, L.k, 4.4); front(PHONE, 4.2, 0, -.55 + Math.sin(L.T * 40) * .03, .55); SHAKE = .4; }, [[0, 'warning', .8], [.6, 'rumble', .6], [1.2, 'phone_vibrate', .7]]);
// 16 «Mama hält mir die Ohren zu»: en el sofá, Mama me tapa los oídos; yo en medio, confundido
shot(18.68, 'I', null, L => { wohnS(L, { tv: 'show' }); sit(ich, WZX, 1.6, 3.2, PI, L, { aLx: .3, aRx: .3, headY: Math.sin(L.T * 2) * .2 }); cara(ich, L.T, { expr: 'confused', mouth: 'o' }); FACES.push(ich);
  sit(mama, WZX + 2.2, 1.6, 3.0, PI - .9, L, { aLx: 2.1, aLz: -.5, aLe: 1.1, aRx: 2.2, aRz: .3, aRe: 1.3, lean: .15 }); cara(mama, L.T, { expr: 'worried', mouth: 'grimace' }); FACES.push(mama);
  sit(papa, WZX - 2.8, 1.6, 3.2, PI, L, {}); cara(papa, L.T, { expr: 'smug', mouth: 'smirk' }); FACES.push(papa);
  cm([WZX + 1.6, 5.8, -9.4, WZX + 1.4, 3.8, 3.2, 48], [WZX + 1.5, 5.6, -8.4, WZX + 1.4, 3.8, 3.2, 46], L.k); }, [[0, 'cushion', .6], [.4, 'cloth_rustle', .5]]);
// 17 «und dreht den Fernseher richtig laut.»: la tele: barras de LAUTSTÄRKE que suben al máximo
shot(20.08, 'Z', null, L => { wohnS(L, { tv: 'vol', vol: lerp(.2, 1, easeOut(clamp(L.lt / 1.1))) }); cm([WZX + .5, 5.2, .6, WZX, 4.8, -9.6, 44], [WZX + .3, 5.2, -1.2, WZX, 4.8, -9.6, 42], L.k);
  badge('red', 'LAUT!', W / 2, H * .16, (L.lt - .9) * 4, 1, .9); }, [[0, 'button_beep', .6], [.2, 'beep_small', .5], [.4, 'beep_small', .5], [.6, 'beep_small', .5], [.9, 'crowd_tv', .6]]);
// 18 «Papa nickt nur und sagt:»: Papa asiente despacio con media sonrisa
shot(21.70, 'S', null, L => { wohnS(L, { tv: 'vol', vol: 1 }); sit(papa, WZX - 2.8, 1.6, 3.2, PI, L, { headX: .15 + Math.sin(L.T * 4) * .18, aLx: .3, aRx: .3 }); cara(papa, L.T, { expr: 'smug', mouth: 'smirk' }); FACES.push(papa);
  sit(ich, WZX, 1.6, 3.2, PI, L, { ...EARS }); cara(ich, L.T, { expr: 'confused', mouth: 'flat' }); onFace(papa, 7, -.3, -.6, 42, L.k, 6); }, [[0, 'nod', .6], [.8, 'hmm', .5]]);
// 19 «Respekt.»: Papa, pulgar arriba; RESPEKT
shot(23.60, 'F', 'punch', L => { wohnS(L, { tv: 'vol', vol: 1 }); sit(papa, WZX - 2.8, 1.6, 3.2, PI, L, { aRx: 1.4, aRz: -.2, aRe: 1.6, headX: -.05 }); cara(papa, L.T, { expr: 'happy', mouth: 'grin', eyes: 'squint' }); FACES.push(papa);
  onFace(papa, 5.2, -.2, 0, 42, L.k, 4.6); top('RESPEKT', (L.lt - .02) * 4, 'gold', .14, 1.1); }, [[0, 'ding_good', .7]]);
// 20 «Mama haut ihm ein Kissen auf den Kopf.»: Mama le da con el cojín; Papa se encoge
shot(24.24, 'C', null, L => { wohnS(L, { tv: 'vol', vol: 1 }); const k = clamp((L.lt - .35) / .25), hit = L.lt > .6;
  sit(mama, WZX - .2, 1.6, 3.2, PI + .9, L, { aRx: lerp(2.9, 1.2, k), aRz: .2, aRe: .2, lean: lerp(-.1, .25, k), aLx: .6 }); cara(mama, L.T, { expr: 'angry', mouth: 'grimace' }); FACES.push(mama);
  sit(papa, WZX - 2.8, 1.6, 3.2, PI, L, hit ? { ...GEST.cower, lean: .3 } : { headX: .1 }); cara(papa, L.T, { expr: hit ? 'shock' : 'smug', mouth: hit ? 'o' : 'smirk', eyes: hit ? 'closed' : undefined }); FACES.push(papa);
  attach(PILLOW, mama.aR.hand, [0, -.9, 0], [0, 0, .3], 1); cm([WZX - .4, 5.6, -7.5, WZX - 1.6, 3.8, 3.2, 44], [WZX - .6, 5.4, -6.4, WZX - 1.6, 3.8, 3.2, 42], L.k); if (hit && L.lt < .9) SHAKE = .5; }, [[.15, 'whoosh_soft', .6], [.55, 'pillow', .9], [.62, 'ouch', .6]]);
// 21 «Oma lächelt und sagt:»: Oma en su sillón junto a la ventana del salón, con las agujas de punto, sonríe
shot(26.09, 'W', null, L => { wohnS(L, { tv: 'vol', vol: 1 }); sit(oma, WZX + 3, 1.6, 3.2, PI - .25, L, { aLx: .5 + Math.sin(L.T * 8) * .05, aRx: .5 - Math.sin(L.T * 8) * .05, aLe: 1.2, aRe: 1.2, aLz: -.3, aRz: -.3, headX: .15 + Math.sin(L.T * 2) * .05 }); sit(papa, WZX - 3, 1.6, 3.2, PI, L, { headX: .2 }); cara(papa, L.T, { expr: 'tired', mouth: 'flat' }); cara(oma, L.T, { expr: 'warm', mouth: 'smile' }); FACES.push(oma);
  onBody(oma, 12, 0, .08, 44, L.k, 10, null, 2.6); }, [[0, 'knit', .7], [.6, 'chuckle', .4]]);
// 22 «Ach, junge Liebe.»: primer plano de Oma; corazones que suben
shot(27.57, 'I', null, L => { wohnS(L, { tv: 'vol', vol: 1 }); sit(oma, WZX + 3, 1.6, 3.2, PI - .25, L, { aLx: .5, aRx: .5, aLe: 1.2, aRe: 1.2, aLz: -.3, aRz: -.3, headZ: Math.sin(L.T * 2) * .12 }); talk(oma, L.T, 27.5, 28.6, 'warm', { eyes: 'happy' }); FACES.push(oma);
  onFace(oma, 5, -.2, 0, 42, L.k, 4.4); hearts(hp(oma).add(V(0, 1, 0)), L.T, 7, .8); top('JUNGE LIEBE', (L.lt - .45) * 4, 'red', .13, .95); }, [[0, 'sparkle', .6], [.5, 'aah', .5]]);
// 23 «Ich verstehe das nicht.»: mi cuarto: me encojo de hombros con cara de no entender; «?»
shot(28.52, 'R', null, L => { kinderS(L, { h: .9, fill: 30, clock: '19:30' }); pose(ich, KZX + 2, 0, 0, -.2, L, { ...GEST.shrug, headZ: Math.sin(L.T * 3) * .15 }, 'confused', { mouth: 'flat' });
  onBody(ich, 13, -.1, .1, 44, L.k, 11.5, null, 2.8); badge3('q', '?', hp(ich).add(V(0, 3, 0)), (L.lt - .1) * 4); }, [[0, 'question', .6], [.5, 'hmm', .5]]);
// 24 «Ich glaube, die trainieren.»: me asomo a la ventana y miro la casa rosa; idea: «TRAINING?»
shot(30.09, 'Z', null, L => { kinderS(L, { h: .9, fill: 30, clock: '19:30' }); pose(ich, KZX + 5, 0, -8, -.25, L, { ...GEST.think }, 'sus', { mouth: 'smirk' });
  cm([KZX + 3.6, 5.2, 1.5, KZX + 5, 3.8, -8, 44], [KZX + 4, 5, .2, KZX + 5, 3.8, -8, 42], L.k); badge('gold', 'TRAINING?', W / 2, H * .17, (L.lt - .4) * 4, 1, 1); }, [[0, 'hmm', .5], [.4, 'ding_idea', .7]]);
