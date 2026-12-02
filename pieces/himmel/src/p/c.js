// ---------- c: la Oma, la fiesta, la cuenta atrás, eran ojos (110,49 – 162,87 s) ----------
// OS (OSX): sillón AC en (-6, 0, -3) girado .5; sofá en (8, 0, -9); lámpara (-14, -11).
// 81 «Die ganze Stadt wollte kommen»: la Gasse llena; la gente lleva carteles de la fiesta y celebra
shot(110.49, 'W', null, L => { gasseS(L); bajoLona(); for (let i = 0; i < 10; i++) { const m = i % 3 === 0 ? 'cheer' : 'walk'; const x = ((i * 5) % 9 - 4) * 2.2, z = 60 + i * 5; if (m === 'walk') walk(EX[i], L, x, z, i % 2 ? PI : 0, 2, i, { expr: 'happy', mouth: 'open_smile' }); else crowdGuy(EX[i], x, z, L, i, { mode: 'cheer' }); }
  cm([0, 9, 30, 0, 6, 80, 52], [0, 9, 34, 0, 6.4, 84, 50], L.k); },
  [[0, 'crowd_cheer', .5]]);
// 82 «Nur meine Oma nicht»: la Oma en su sillón niega con la cabeza, brazos cruzados
shot(112.05, 'S', null, L => { omaS(L); sit(oma, OSX - 6, 3.9, -3, .5, L, { aLx: 1.2, aRx: 1.2, aLz: -.5, aRz: -.5, aLe: 1.7, aRe: 1.7 }); ponGesto(oma, 'negar', L.lt - .1, sitPose({ aLx: 1.2, aRx: 1.2, aLz: -.5, aRz: -.5, aLe: 1.7, aRe: 1.7 })); oma.root.position.y = sitY(oma, 3.9); cara(oma, L.T, { expr: 'sus', mouth: 'flat' });
  onFace(oma, 5, -.2, .4, 42, L.k, 4.2); },
  [[.1, 'clock_tick', .4]]);
// 83 «Stattdessen hat sie mich etwas Seltsames gefragt»: yo entro en el salón; ella me mira por encima de las gafas
shot(113.21, 'C', null, L => { omaS(L); sit(oma, OSX - 6, 3.9, -3, .5, L, { aLx: .4, aRx: .4 }); cara(oma, L.T, { expr: 'sus', mouth: 'flat' }); walk(ich, L, OSX + 6, 6, -PI / 2 - .4, 1.8, 0, { expr: 'happy', mouth: 'smile' });
  cm([OSX + 2, 7, 18, OSX - 2, 4.5, 0, 46], [OSX + 1, 6.6, 16, OSX - 2, 4.5, 0, 44], L.k); },
  [[0, 'footsteps_wood', .5]]);
// 84 «Seltsames gefragt»: primer plano de la Oma inclinándose hacia delante
shot(114.35, 'I', null, L => { omaS(L); sit(oma, OSX - 6, 3.9, -3, .5, L, { lean: .2 + easeOut(clamp(L.lt / .6)) * .15, aLx: .4, aRx: .4 }); talk(oma, L.T, L.t0, L.t1, 'sus');
  onFace(oma, 3.6, 0, -.4, 40, L.k, 3.1); },
  [[.1, 'chair_creak', .4]]);
// 85 «Woher weißt du»: la Oma habla, seria, con un dedo levantado
shot(115.83, 'W', null, L => { omaS(L); sit(oma, OSX - 6, 3.9, -3, .5, L, { lean: .3, aRx: 1.8, aRe: 1.2, aRz: .1 }); talk(oma, L.T, L.t0, L.t1, 'sus');
  onFace(oma, 4.4, -.4, .8, 40, L.k, 3.8); },
  [[0, 'talk_soft', .3]]);
// 86 «dass sie die Augen aus Angst vor dir schließen?»: plano sobre su hombro hacia mí; luego sus ojos tras las gafas
shot(117.29, 'R', null, L => { omaS(L); sit(oma, OSX - 6, 3.9, -3, .5, L, { lean: .3 }); talk(oma, L.T, L.t0, L.t1, 'sus'); pose(ich, OSX + 1, 0, 3.4, -PI / 2 - .5, L, {}, 'confused');
  const h = hp(oma); cm([h.x - 2.6, h.y + 1.2, h.z - 2.6, OSX + 1, 5.6, 3.4, 42], [h.x - 2.4, h.y + 1, h.z - 2.2, OSX + 1, 5.6, 3.4, 40], L.k); },
  [[.1, 'clock_tick', .4]]);
// 87 «Angst vor dir schließen?»: ella frunce el ceño (zoom suave a la cara)
shot(118.49, 'F', null, L => { omaS(L); sit(oma, OSX - 6, 3.9, -3, .5, L, { lean: .32 }); talk(oma, L.T, L.t0, L.t1, 'sus', { brows: .4 }); onFace(oma, 3.4, -.2, 0, 38, L.k, 3.0); });
// 88 «Weil sie es jedes Mal tun»: yo respondo seguro, sonrisa chula, mano en la cadera
shot(119.59, 'C', null, L => { omaS(L); ges(ich, OSX + 1, 0, 3.4, -PI / 2 - .5, L, 'encoger', 0, 'smug', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'smile' }); onBody(ich, 11, .1, .1, 42, L.k, 9.6); },
  [[.1, 'talk_soft', .3]]);
// 89 «wenn ich zeige»: hago el gesto de señalar hacia arriba
shot(120.67, 'S', null, L => { omaS(L); ges(ich, OSX + 1, 0, 3.4, -PI / 2 - .5, L, 'senalar', 0, 'smug', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'smile' }, { aRx: 0 }); actuar(ich, L.lt, [[0, { ...UPP, headX: -.2 }]], { T: L.T }); onBody(ich, 10, -.3, .15, 44, L.k, 9); },
  [[.05, 'whoosh_soft', .4]]);
// 90 «Und was machen sie danach?»: la Oma, muy cerca, los ojos entornados; zoom lento
shot(121.90, 'Z', 'slow', L => { omaS(L); DARK = .1; sit(oma, OSX - 6, 3.9, -3, .5, L, { lean: .35 }); talk(oma, L.T, L.t0, L.t1, 'sus', { brows: .5 }); onFace(oma, 3.4, -.1, .2, 38, L.k, 2.5); });
// 91 «Darauf hatte ich keine Antwort»: yo con la boca abierta, sin palabras
shot(123.64, 'F', null, L => { omaS(L); pose(ich, OSX + 1, 0, 3.4, -PI / 2 - .5, L, { aLx: .3, aRx: .3, headX: .1 }, 'shock', { mouth: 'o' }); onFace(ich, 4, 0, .3, 40, L.k, 3.4); },
  [[.05, 'gasp', .4]]);
// 92 «denn ich hatte nie lange genug hingeschaut»: bajo la mirada, preocupado; el reloj de pared hace tic-tac
shot(125.40, 'W', null, L => { omaS(L); pose(ich, OSX + 1, 0, 3.4, -PI / 2 - .5, L, { headX: .45, aRx: .9, aRe: 1.6, aRz: .2 }, 'worried', { eyes: 'down' }); sit(oma, OSX - 6, 3.9, -3, .5, L, { lean: .2 }); cara(oma, L.T, { expr: 'sad' });
  cm([OSX + 8, 9, 14, OSX - 2, 4, 0, 50], [OSX + 7, 8.6, 12.5, OSX - 2, 4, 0, 48], L.k); },
  [[.1, 'clock_tick', .5]]);
// 93 «Am Abend des Fests»: la plaza de noche sin lonas: guirnaldas, escenario, globos; muchísima gente
shot(127.29, 'S', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 26 }); crowdBox(L, MKX - 50, MKX + 50, -30, 40, 36, 3, { mode: i => ['look', 'cheer', 'talk', 'clap'][i % 4], face: V(MKX, 0, -52) });
  cm([MKX + 40, 30, 70, MKX, 0, -10, 54], [MKX + 36, 28, 64, MKX, 0, -12, 52], L.k); },
  [[0, 'crowd_party', .6], [.3, 'music_party', .4]]);
// 94 «standen fast siebenhundert Leute»: la multitud desde arriba; «700»
shot(128.77, 'Z', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 26 }); crowdBox(L, MKX - 40, MKX + 40, -30, 40, 38, 5, { mode: i => ['cheer', 'look', 'clap'][i % 3], face: V(MKX, 0, -52) });
  pop3('gold', '700', V(MKX, 30, 0), L, .3, 1.3); cm([MKX, 70, 50, MKX, 0, 0, 50], [MKX, 64, 44, MKX, 0, 0, 48], L.k); },
  [[.3, 'pop', .6], [0, 'crowd_party', .5]]);
// 95 «Lotte trug ihr Lieblingskleid»: Lotte da vueltas con su vestido amarillo; destellos
shot(130.79, 'C', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 30 }); pose(lotte, MKX - 4, Math.abs(Math.sin(L.T * 6)) * .3, 20, L.lt * 7, L, { aLx: .4, aRx: .4, aLz: 1.1, aRz: 1.1 }, 'happy', { eyes: 'happy', mouth: 'open_smile' }); pop(lotte, L.lt);
  burstAt(scene, 'sparkle', L.lt % .8, [MKX - 4, 3, 20], { size: .9, color: '#ffe27a', seed: 5 + Math.floor(L.lt / .8) }); onBody(lotte, 13, 0, .1, 40, L.k, 11, null, 3.2); lotte.root.rotation.y = L.lt * 7; },
  [[.1, 'twirl', .5], [.3, 'sparkle', .4]]);
// 96 «weil sie ein Foto unter den Sternen wollte»: Lotte enseña la cámara de fotos rosa, emocionada
shot(132.55, 'W', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 30 }); ges(lotte, MKX - 4, 0, 20, PI * .9, L, 'levantar', 0, 'happy', { eyes: 'happy', mouth: 'open_smile' }); attach(KAMERA, lotte.aR.hand, [0, -.6, .3], [0, 0, 0], .9);
  onBody(lotte, 10, 0, .1, 40, L.k, 9, null, 3.4); },
  [[.2, 'camera_click', .6]]);
// 97 «Dann begann der Bürgermeister den Countdown»: el alcalde en el escenario con el micro
shot(134.45, 'S', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 30 }); ges(bm, MKX, 2.4, -50, 0, L, 'saludar', 0, 'happy', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'open_smile' }); lp(0, MKX, 14, -40, 90, 0xffe8c0, 40);
  cm([MKX + 6, 6, -30, MKX, 7.5, -50, 44], [MKX + 5, 6.4, -33, MKX, 7.8, -50, 42], L.k); },
  [[.1, 'mic_feedback', .4], [.3, 'crowd_cheer', .4]]);
// 98 «Zehn»: ¡10! sobre la multitud
shot(136.33, 'Z', 'punch', L => { marktS(L, 'night', { fest: true, lonas: false, fill: 30 }); crowdBox(L, MKX - 24, MKX + 24, 0, 24, 18, 7, { mode: 'cheer', face: V(MKX, 0, -52) }); badge('big', '10', W / 2, H * .3, L.lt / .25, 1, 1.6);
  cm([MKX, 8, -40, MKX, 4, 14, 50], [MKX, 8, -38, MKX, 4, 14, 48], L.k); },
  [[0, 'boom', .6], [.05, 'crowd_cheer', .5]]);
// 99 «Neun»: el alcalde grita con el micro
shot(137.23, 'C', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 30 }); ges(bm, MKX, 2.4, -50, 0, L, 'gritar', 0, 'shout', { mouth: 'talk_wide' }); lp(0, MKX, 14, -40, 90, 0xffe8c0, 40); badge('big', '9', W / 2, H * .25, L.lt / .25, 1, 1.4);
  onFace(bm, 6, -.5, .6, 42, L.k, 5); },
  [[0, 'boom', .5]]);
// 100 «Acht»: yo miro al cielo, decidido
shot(138.00, 'R', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 30 }); pose(ich, MKX - 6, 0, 10, PI * .9, L, LOOKUP, 'determined'); badge('big', '8', W / 2, H * .22, L.lt / .25, 1, 1.4);
  onFace(ich, 4, 1, .4, 40, L.k, 3.4); },
  [[0, 'boom', .5]]);
// 101 «Ich habe nach oben gezeigt»: señalo al cielo; Lotte a mi lado con la cámara
shot(138.71, 'W', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 30 }); ges(ich, MKX - 6, 0, 10, PI * .9, L, 'senalar', 0, 'determined', {}, { aRx: 0 }); actuar(ich, L.lt, [[0, UPP]], { T: L.T }); pose(lotte, MKX - 2.4, 0, 10.6, PI * .9, L, { headX: -.3 }, 'happy', { mouth: 'o' });
  crowdBox(L, MKX - 30, MKX + 30, 18, 40, 16, 9, { mode: 'look' }); cm([MKX - 3, 3, -4, MKX - 4, 8, 12, 48], [MKX - 3, 3.4, -2, MKX - 4, 8.4, 12, 46], L.k); },
  [[.1, 'whoosh_soft', .4]]);
// 102 «und einer nach dem anderen hat die Augen geschlossen»: una fila de Langen en el cielo nocturno cierran los ojos uno tras otro
shot(140.21, 'C', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 30 }); LG.slice(0, 7).forEach((g, i) => lang(g, L, MKX - 90 + i * 30, 76 + (i % 2) * 8, -60 - (i % 3) * 10, 0, .9, { lid: lidK(L, .1 + i * .22, .22) }));
  cm([MKX, 40, 70, MKX, 76, -60, 60], [MKX, 42, 66, MKX, 77, -60, 58], L.k); },
  [[.1, 'eyelid', .4], [.55, 'eyelid', .4], [1, 'eyelid', .4], [1.4, 'eyelid', .4]]);
// 103 «Fünf»
shot(142.28, 'Z', 'punch', L => { marktS(L, 'night', { fest: true, lonas: false, fill: 30 }); ges(bm, MKX, 2.4, -50, 0, L, 'celebrar', 0, 'happy', { mouth: 'talk_wide' }); lp(0, MKX, 14, -40, 90, 0xffe8c0, 40); badge('big', '5', W / 2, H * .25, L.lt / .25, 1, 1.4);
  onBody(bm, 14, .2, .1, 44, L.k, 12, null, 3.8); },
  [[0, 'boom', .5]]);
// 104 «Vier»: la gente salta y aplaude
shot(143.17, 'S', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 30 }); crowdBox(L, MKX - 16, MKX + 16, 4, 22, 14, 11, { mode: i => i % 2 ? 'cheer' : 'clap', face: V(MKX, 0, -52) }); badge('big', '4', W / 2, H * .22, L.lt / .25, 1, 1.4);
  cm([MKX + 2, 7, -10, MKX, 4.5, 14, 48], [MKX + 2, 7, -8, MKX, 4.5, 14, 46], L.k); },
  [[0, 'boom', .5], [.1, 'crowd_cheer', .5]]);
// 105 «Drei»: Lotte levanta la cámara hacia el cielo
shot(143.94, 'R', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 30 }); pose(lotte, MKX - 2.4, 0, 10.6, PI * .9, L, { ...LOOKUP, aRx: 2.6, aRe: .4, aLx: 2.4, aLe: .6 }, 'happy', { mouth: 'open_smile', eyes: 'happy' }); attach(KAMERA, lotte.aR.hand, [0, -.6, .3], [0, 0, 0], .9);
  badge('big', '3', W / 2, H * .22, L.lt / .25, 1, 1.4); onFace(lotte, 4.4, 1, -.3, 42, L.k, 3.8); },
  [[0, 'boom', .5]]);
// 106 «Doch plötzlich kam ein seltsames Geräusch»: giro la cabeza de golpe, asustado
shot(144.64, 'W', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 30 }); const k = easeOut(clamp(L.lt / .3)); pose(ich, MKX - 6, 0, 10, PI * .9, L, { headY: lerp(0, 1, k), headX: -.1, aLx: .4, aRx: .4 }, k > .5 ? 'worried' : 'determined', { mouth: k > .5 ? 'o' : 'flat' });
  onFace(ich, 4.4, 0, -.6, 40, L.k, 3.8); },
  [[.05, 'rumble', .8]]);
// 107 «von hinter den Bergen»: las montañas en la oscuridad; detrás, un resplandor morado y un temblor
shot(146.06, 'C', 'slow', L => { marktS(L, 'night', { lonas: false, fill: 10 }); lila(.6); lp(0, MKX, 60, -700, 4000, 0x8a4ad8, 1200); SHAKE = .4;
  cm([MKX, 30, 40, MKX, 60, -700, 40], [MKX, 30, 40, MKX, 62, -700, 34], L.k); });
// 108 «Zwei»
shot(147.42, 'Z', 'punch', L => { marktS(L, 'night', { fest: true, lonas: false, fill: 30 }); ges(bm, MKX, 2.4, -50, 0, L, 'reir', 0, 'happy', { mouth: 'laugh' }); lp(0, MKX, 14, -40, 90, 0xffe8c0, 40); badge('big', '2', W / 2, H * .25, L.lt / .25, 1, 1.4);
  onFace(bm, 5.4, -.4, -.6, 42, L.k, 4.6); },
  [[0, 'boom', .5]]);
// 109 «Eins»: el alcalde, enorme sonrisa, levanta el puño
shot(148.32, 'Z', 'punch', L => { marktS(L, 'night', { fest: true, lonas: false, fill: 30 }); ges(bm, MKX, 2.4, -50, 0, L, 'celebrar', 0, 'happy', { mouth: 'laugh', eyes: 'happy' }); lp(0, MKX, 14, -40, 90, 0xffe8c0, 40); badge('big', '1', W / 2, H * .25, L.lt / .25, 1, 1.6);
  onFace(bm, 4.4, -.6, 0, 40, L.k, 3.6); },
  [[0, 'boom', .7]]);
// 110 «Die Planen fielen»: las últimas lonas de la plaza caen y se arrugan en el suelo
shot(149.15, 'S', null, L => { marktS(L, 'night', { fest: true, fill: 30 }); const k = easeIn(clamp(L.lt / .9)); MK.LONAS.forEach((l, i) => { const ph = clamp(k * 1.3 - (i % 5) * .06); l.g.position.y = -ph * 21; l.g.rotation.z = ph * (i % 2 ? .3 : -.3); l.g.rotation.x = ph * ((i % 3) - 1) * .2; });
  crowdBox(L, MKX - 30, MKX + 30, 0, 30, 18, 13, { mode: 'shock' }); cm([MKX + 40, 26, 60, MKX, 10, 0, 54], [MKX + 38, 24, 56, MKX, 8, 0, 52], L.k); },
  [[0, 'tarp_fall', .8], [.6, 'thud', .5]]);
// 111 «alle hoben den Kopf»: la multitud, todos con la cabeza hacia arriba (desde arriba)
shot(150.25, 'R', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 30 }); crowdBox(L, MKX - 22, MKX + 22, -8, 24, 26, 15, { mode: 'look', expr: 'shock', mouth: 'o' });
  POST.push(() => { for (const c of EX) if (c.root.visible) actuar(c, 0, [[0, LOOKUP]], { T: L.T }); }); cm([MKX, 34, 22, MKX, 0, 8, 48], [MKX, 32, 20, MKX, 0, 8, 46], L.k); },
  [[.1, 'crowd_gasp', .6]]);
// 112 «und für ein paar Sekunden war die ganze Stadt still»: silencio: plano general lento de la plaza bajo el cielo estrellado
shot(151.46, 'W', 'slow', L => { marktS(L, 'night', { fest: true, lonas: false, fill: 24 }); crowdBox(L, MKX - 40, MKX + 40, -20, 40, 36, 17, { mode: 'look', expr: 'neutral', mouth: 'o' });
  POST.push(() => { for (const c of EX) if (c.root.visible) actuar(c, 0, [[0, LOOKUP]], { T: L.T }); }); AUGEN.set(L.T, 0, 0, V(MKX, 0, 0), 900);
  cm([MKX - 30, 8, 70, MKX, 30, -40, 52], [MKX - 26, 9, 64, MKX, 34, -40, 50], L.k); });
// 113 «Lotte hat meine Hand gedrückt»: primer plano de las manos: la pequeña aprieta la mía
shot(154.05, 'C', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 30 }); pose(ich, MKX - 6, 0, 10, PI * .9, L, { aLx: .5, aLz: -.2, ...LOOKUP }, 'neutral'); pose(lotte, MKX - 3.6, 0, 10.4, PI * .9, L, { aRx: .9, aRz: -.3, ...LOOKUP }, 'happy');
  const h = ich.aL.hand.getWorldPosition(V(0, 0, 0)); cm([h.x + 1, h.y + 1.2, h.z - 4, h.x + 1, h.y, h.z, 36], [h.x + 1, h.y + 1, h.z - 3.6, h.x + 1, h.y, h.z, 34], L.k); },
  [[.1, 'cloth', .4]]);
// 114 «Schau mal, wie viele Sterne»: Lotte, feliz, mirando arriba; el cielo lleno de estrellas
shot(155.34, 'S', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 30 }); pose(lotte, MKX - 3.6, 0, 10.4, PI * .9, L, { ...LOOKUP, aRx: 1.8, aRe: .3 }, 'happy', { mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'open_smile', eyes: 'happy' });
  AUGEN.set(L.T, 0, 0, V(MKX, 0, 0), 1600); onFace(lotte, 4.6, -1.2, -.4, 42, L.k, 4); },
  [[.1, 'magic_chime', .5]]);
// 115 «wie viele Sterne»: el cielo: miles de puntitos blancos
shot(156.44, 'F', null, L => { marktS(L, 'night', { lonas: false, fill: 10 }); AUGEN.set(L.T, 0, 0, V(MKX, 0, 0), 2600); cm([MKX, 6, 20, MKX, 200, -200, 60], [MKX, 6, 20, MKX, 210, -200, 56], L.k); });
// 116 «Aber das waren keine Sterne»: los puntos se juntan en parejas…
shot(157.72, 'Z', 'slow', L => { marktS(L, 'night', { lonas: false, fill: 10 }); AUGEN.set(L.T, easeIn(clamp(L.lt / 1.4)) * .35, 0, V(MKX, 0, 0), 2600); cm([MKX, 6, 20, MKX, 200, -200, 56], [MKX, 6, 20, MKX, 205, -200, 44], L.k); });
// 117 «Das waren Augen»: …y se abren: ojos con pupilas, mirando hacia abajo
shot(159.32, 'Z', 'punch', L => { marktS(L, 'night', { lonas: false, fill: 10 }); lila(.4); AUGEN.set(L.T, lerp(.35, 1, easeOut(clamp(L.lt / .4))), 0, V(MKX, 0, 0), 2600); cm([MKX, 6, 20, MKX, 200, -200, 44], [MKX, 6, 20, MKX, 200, -200, 40], L.k); },
  [[.05, 'eyes_open', .8], [.1, 'braam', .6]]);
// 118 «Tausende»: los ojos sobre el pueblo; desde lejos, la plaza iluminada bajo un cielo lleno de ojos
shot(160.63, 'C', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 30 }); lila(.5); AUGEN.set(L.T, 1, .1, V(MKX, 0, 0), 2600); crowdBox(L, MKX - 30, MKX + 30, -10, 30, 24, 19, { mode: 'shock' });
  cm([MKX + 70, 30, 120, MKX, 40, -40, 56], [MKX + 66, 30, 114, MKX, 42, -40, 54], L.k); },
  [[.1, 'crowd_gasp', .5]]);
// 119 «und sie kamen langsam näher»: el cielo de ojos baja despacio
shot(161.37, 'W', 'slow', L => { marktS(L, 'night', { fest: true, lonas: false, fill: 30 }); lila(.6); AUGEN.set(L.T, 1, easeIn(L.k) * .6 + .1, V(MKX, 0, 0), 2600); cm([MKX, 4, 30, MKX, 60, -60, 58], [MKX, 4, 30, MKX, 54, -60, 54], L.k); });
