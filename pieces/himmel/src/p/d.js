// ---------- d: la verdad, la oscuridad, la plaza vacía, el que me señala, la cadena (162,87 – 213,3 s) ----------
// 120 «Erst da habe ich verstanden»: mi cara, horrorizada, iluminada por los ojos; zoom lento
shot(162.87, 'I', 'slow', L => { marktS(L, 'night', { fest: true, lonas: false, fill: 20 }); lila(.5); pose(ich, MKX - 6, 0, 10, PI * .9, L, { ...LOOKUP, headX: -.3 }, 'shock', { eyes: 'terror', mouth: 'grimace' }); onFace(ich, 4, .4, .3, 40, L.k, 2.8); });
// 121 «was ich die ganzen Monate getan hatte»: recuerdo rápido: yo en el Hochsitz señalando, una y otra vez
shot(164.32, 'G', null, L => { marktS(L); bajoLona(.5); recuerdo(.9); const S_ = hW(MK.SITZ); ges(ich, S_.x, S_.y + 7.2, S_.z, .35 + Math.floor(L.lt / .5) * .5, L, 'senalar', L.lt % .5, 'happy', { mouth: 'smile' }, { aRx: 0 }); actuar(ich, L.lt, [[0, UPP]], { T: L.T });
  onBody(ich, 11, 0, .12, 44, L.k, 10); },
  [[0, 'rewind', .6], [.5, 'whoosh_soft', .3]]);
// 122 «Die Langen haben die Augen nicht geschlossen»: recuerdo: un Langen cierra los ojos (de día, en sepia)
shot(166.25, 'C', null, L => { marktS(L, 'day', { lonas: false }); recuerdo(.9); lang(DICK, L, MKX, 70, -30, 0, 1, { lid: lidK(L, .3, .3) }); const f = faceOf(DICK); cm([f.x, f.y - 3, f.z + 22, f.x, f.y, f.z, 38], [f.x, f.y - 3, f.z + 20, f.x, f.y, f.z, 36], L.k); },
  [[.3, 'eyelid', .5]]);
// 123 «weil ich sie kontrollieren konnte»: yo de niño-mago, orgulloso, en sepia; una corona de papel de «control» se rompe
shot(167.89, 'W', null, L => { marktS(L); bajoLona(.5); recuerdo(.9); ges(ich, MKX - 8, 0, 22, PI * .85, L, 'musculo', 0, 'smug', { mouth: 'smile' }); const k = clamp((L.lt - .9) / .3); if (k > 0) { BW = .6 + k * .4; }
  onBody(ich, 11, 0, .1, 42, L.k, 9.6); },
  [[.1, 'whoosh_soft', .3], [.9, 'glass_crack', .6]]);
// 124 «sondern um mir zu antworten»: el Langen abre un ojo y luego asiente cerrándolos (oscuro, morado)
shot(169.50, 'Z', 'slow', L => { marktS(L, 'night', { lonas: false, fill: 10 }); lila(.9); const t = L.lt; lang(LANG, L, MKX, 70, -30, 0, 1, { lid: t < .6 ? 0 : lidK(L, .6, .5), nod: t > .6 ? Math.sin(clamp((t - .6) / .5) * PI) * .3 : 0, look: [0, -.4], smile: 1.4, brow: .5 });
  const f = faceOf(LANG); cm([f.x, f.y - 3, f.z + 22, f.x, f.y, f.z, 38], [f.x, f.y - 2, f.z + 15, f.x, f.y, f.z, 36], L.k); });
// 125 «Denn jedes Mal, wenn ich auf einen gezeigt habe»: sepia: señalo al Langen justo encima de la cola de gente
shot(171.10, 'G', null, L => { hausS(L, 'night', { fill: 18 }); recuerdo(.8); ges(ich, HSX - 3, 0, 18, 0, L, 'senalar', 0, 'happy', { mouth: 'smile' }, { aRx: 0 }); actuar(ich, L.lt, [[0, UPP]], { T: L.T });
  for (let i = 0; i < 8; i++) pose(EX[i], HSX + 2 + i * 3.2, 0, 42, -PI / 2, L, {}, 'happy'); lang(LANG, L, HSX + 10, 44, 30, 0, .9, { lid: lidK(L, .7, .3) });
  cm([HSX - 10, 8, 60, HSX + 4, 18, 26, 52], [HSX - 8, 8, 56, HSX + 4, 20, 26, 50], L.k); },
  [[.7, 'eyelid', .5]]);
// 126 «habe ich ihm verraten»: cenital: la cola de gente y la sombra de una mano enorme sobre ellos
shot(172.62, 'R', null, L => { hausS(L); lila(.4); for (let i = 0; i < 14; i++) pose(EX[i], HSX + i * 3.2, 0, 42, -PI / 2, L, {}, 'happy'); lang(LANG, L, HSX + 20, 30, 42, 0, 1, { reachL: .6, reachR: .6 });
  cm([HSX + 20, 70, 60, HSX + 20, 0, 42, 50], [HSX + 20, 64, 54, HSX + 20, 0, 42, 48], L.k); },
  [[.1, 'low_drone', .6]]);
// 127 «wo Menschen sind»: la gente en la cola, sonriente, sin saber nada; una mano baja detrás de ellos
shot(173.78, 'C', 'slow', L => { hausS(L); lila(.5); for (let i = 0; i < 6; i++) pose(EX[i], HSX + 4 + i * 3.2, 0, 42, -PI / 2 + .3, L, {}, 'happy', { mouth: 'smile' }); lang(LANG, L, HSX + 12, 28, 52, PI, 1, { reachL: .9 });
  cm([HSX + 2, 6, 26, HSX + 12, 6, 44, 46], [HSX + 3, 6, 28, HSX + 12, 7, 44, 44], L.k); });
// 128 «Meine Oma hatte recht»: la Oma en su sillón, triste, se quita las gafas
shot(175.15, 'S', null, L => { omaS(L); DARK = .15; sit(oma, OSX - 6, 3.9, -3, .5, L, { aRx: 1.9, aRe: 2.2, headX: .2 }); cara(oma, L.T, { expr: 'sad', mouth: 'frown' }); onFace(oma, 4, -.2, .4, 40, L.k, 3.4); },
  [[.1, 'sad_sting', .5]]);
// 129 «Im selben Moment gingen die Lichter aus»: las guirnaldas y farolas se apagan una a una
shot(176.44, 'W', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 26 }); lila(.6); const k = clamp(L.lt / 1.2); DARK = k * .45; MK.LAMPS.forEach((l, i) => l.userData.lamp.material.emissiveIntensity = (i / 7 > k ? 3 : .05)); FILL.intensity *= 1 - k * .7;
  crowdBox(L, MKX - 30, MKX + 30, 0, 30, 20, 21, { mode: 'shock' }); cm([MKX, 14, 50, MKX, 8, -20, 52], [MKX, 13, 46, MKX, 8, -20, 50], L.k); },
  [[.1, 'power_down', .8], [.5, 'crowd_gasp', .5]]);
// 130 «und die Musik verstummte»: el altavoz del escenario se apaga; una nota cae
shot(178.14, 'F', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 8 }); lila(.8); DARK = .45; burstAt(scene, 'notes', L.lt * .5, [MKX + 10, 6, -51], { size: 1.2 }); cm([MKX + 14, 5.5, -42, MKX + 10, 4.6, -51, 40], [MKX + 13, 5.5, -43, MKX + 10, 4.6, -51, 38], L.k); },
  [[0, 'record_scratch', .7]]);
// 131 «Jemand schrie»: un hombre grita con las manos en la boca; la gente corre
shot(179.67, 'R', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 10 }); lila(.7); DARK = .35; ges(EX[22], MKX + 4, 0, 14, PI * .8, L, 'gritar', 0, 'shout', { mouth: 'talk_wide' }); for (let i = 0; i < 6; i++) run(EX[i], L, MKX - 20 + i * 8, 26 - i * 2, PI + (i % 2 ? .5 : -.5), 7, i);
  onBody(EX[22], 12, .2, .1, 44, L.k, 10.5); },
  [[0, 'shout_far', .7], [.3, 'crowd_panic', .6]]);
// 132 «man solle die Planen wieder aufhängen»: dos hombres tiran de una lona caída, desesperados
shot(180.77, 'C', null, L => { marktS(L, 'night', { fest: true, fill: 10 }); lila(.7); DARK = .35; MK.LONAS.forEach((l, i) => { l.g.position.y = -21; l.g.rotation.z = i % 2 ? .3 : -.3; });
  const j = Math.sin(L.T * 8); pose(EX[23], MKX - 3, 0, 4, PI, L, { aLx: 2.5 + j * .2, aRx: 2.5 - j * .2, lean: -.2 }, 'scared', { mouth: 'grimace' }); pose(EX[24], MKX + 3, 0, 4.5, PI, L, { aLx: 2.4 - j * .2, aRx: 2.4 + j * .2, lean: -.2 }, 'scared', { mouth: 'grimace' });
  cm([MKX, 6, -8, MKX, 4.5, 4, 46], [MKX, 6, -7, MKX, 4.5, 4, 44], L.k); },
  [[.1, 'rope_pull', .6], [.4, 'tarp_rustle', .5]]);
// 133 «aber dafür war es zu spät»: manos gigantes bajan del cielo de ojos sobre la plaza
shot(181.97, 'Z', 'slow', L => { marktS(L, 'night', { fest: true, lonas: false, fill: 10 }); lila(.9); DARK = .3; AUGEN.set(L.T, 1, .55, V(MKX, 0, 0), 2600); LG.slice(4, 8).forEach((g, i) => lang(g, L, MKX - 45 + i * 30, 46 - easeIn(L.k) * 10, -20 + (i % 2) * 20, 0, 1.1, { reachL: .2, reachR: .2, look: [0, -.8], brow: .6 }));
  cm([MKX, 4, 60, MKX, 40, -20, 56], [MKX, 4, 60, MKX, 36, -20, 52], L.k); });
// 134 «Also habe ich die Augen zugemacht»: aprieto los ojos con fuerza
shot(183.39, 'C', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 14 }); lila(.8); DARK = .25; pose(ich, MKX - 6, 0, 10, PI * .9, L, { headX: .25, ...shiver(L.T, 1) }, 'scared', { eyes: 'closed', mouth: 'grimace', noBlink: true }); onFace(ich, 3.6, 0, .3, 40, L.k, 3.1); },
  [[.1, 'heartbeat', .7]]);
// 135 «Lottes Hand festgehalten»: mi mano agarra la de Lotte con fuerza (temblando)
shot(185.49, 'S', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 14 }); lila(.8); DARK = .25; pose(ich, MKX - 6, 0, 10, PI * .9, L, { aLx: .5, aLz: -.2, ...shiver(L.T, .8) }, 'scared', { eyes: 'closed' }); pose(lotte, MKX - 3.6, 0, 10.4, PI * .9, L, { aRx: .9, aRz: -.3, ...LOOKUP }, 'shock');
  const h = ich.aL.hand.getWorldPosition(V(0, 0, 0)); cm([h.x - 1, h.y + 1, h.z - 3.6, h.x + 1, h.y, h.z, 36], [h.x - 1, h.y + 1, h.z - 3.2, h.x + 1, h.y, h.z, 34], L.k); },
  [[.1, 'cloth', .5]]);
// 136 «und ihr gesagt, sie soll nicht hinschauen»: le susurro al oído, ella sigue mirando arriba
shot(186.88, 'W', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 14 }); lila(.8); DARK = .2; pose(ich, MKX - 5, 0, 10, PI * .9 + .7, L, { headX: .2, lean: .15 }, 'scared', { eyes: 'closed', mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'flat' }); pose(lotte, MKX - 3, 0, 10.4, PI * .9, L, LOOKUP, 'shock', { mouth: 'o' });
  cm([MKX - 2, 3.6, -1, MKX - 4, 4.4, 10.2, 40], [MKX - 2, 3.6, 0, MKX - 4, 4.4, 10.2, 38], L.k); },
  [[.1, 'whisper', .5]]);
// 137 «Als ich die Augen wieder öffnete»: abro los ojos despacio
shot(188.69, 'I', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 22 }); const k = clamp(L.lt / .8); pose(ich, MKX - 6, 0, 10, PI * .9, L, { headX: .1 }, 'neutral', { eyes: k < .5 ? 'closed' : 'half', noBlink: true }); onFace(ich, 3.4, 0, -.2, 40, L.k, 3); },
  [[.2, 'wind_soft', .5]]);
// 138 «war der Marktplatz leer»: grúa alta: la plaza vacía, solo yo en medio
shot(190.34, 'R', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 22 }); pose(ich, MKX - 6, 0, 10, PI * .9, L, { headY: Math.sin(L.T) * .4 }, 'shock', { mouth: 'o' });
  cm([MKX - 6, 14, 30, MKX - 6, 3, 10, 46], [MKX - 6, 40, 46, MKX - 6, 2, 10, 52], L.k); },
  [[0, 'wind_soft', .5], [.3, 'empty_reverb', .4]]);
// 139 «Die Tische waren noch voller Essen»: las mesas con la comida intacta, sillas vacías
shot(191.53, 'C', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 22 }); const t = hW(MK.TISCHE[0]); cm([t.x - 6, 6, t.z + 8, t.x, 3.8, t.z, 42], [t.x - 5, 6, t.z + 7, t.x + 1, 3.8, t.z, 40], L.k); },
  [[.1, 'wind_soft', .4]]);
// 140 «und die Musik lief sogar wieder»: el altavoz vuelve a sonar solo; notas
shot(192.83, 'F', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 22 }); burstAt(scene, 'notes', L.lt % 1.6, [MKX + 10, 6, -51], { size: 1.6 }); cm([MKX + 4, 5, -36, MKX + 8, 5, -51, 44], [MKX + 4.5, 5, -38, MKX + 8, 5, -51, 42], L.k); },
  [[0, 'music_far', .6]]);
// 141 «Nur Lottes Kleid lag neben meinen Schuhen»: el vestido amarillo en el suelo junto a mis zapatos; zoom lento
shot(194.60, 'W', 'slow', L => { marktS(L, 'night', { fest: true, lonas: false, fill: 22 }); pose(ich, MKX - 6, 0, 10, PI * .9, L, { headX: .6 }, 'cry', { eyes: 'cry' }); show(KLEID, MKX - 3.6, 0, 10.6, .4, 1);
  cm([MKX - 2, 3.2, 3, MKX - 4.4, .6, 10.4, 44], [MKX - 2.6, 2.6, 6, MKX - 4.4, .6, 10.4, 40], L.k); });
// 142 «Ich habe in den Himmel geschaut»: miro arriba con lágrimas
shot(196.73, 'C', null, L => { marktS(L, 'night', { fest: true, lonas: false, fill: 18 }); lila(.5); const c = pose(ich, MKX - 6, 0, 10, PI * .9, L, LOOKUP, 'cry', { eyes: 'cry', mouth: 'frown' }); tears(c, L.T); onFace(ich, 3.8, 1.2, .3, 40, L.k, 3.2); },
  [[.1, 'sob', .5]]);
// 143 «Alle Langen hatten die Augen geschlossen»: la fila de Langen en el cielo morado, todos con los ojos cerrados
shot(198.16, 'S', null, L => { marktS(L, 'night', { lonas: false, fill: 10 }); lila(1); LG.slice(0, 7).forEach((g, i) => lang(g, L, MKX - 90 + i * 30, 76 + (i % 2) * 8, -60 - (i % 3) * 10, 0, .9, { lid: 1, sway: .4 }));
  cm([MKX, 40, 70, MKX, 76, -60, 60], [MKX, 41, 67, MKX, 77, -60, 58], L.k); },
  [[.1, 'low_drone', .6]]);
// 144 «Außer einem»: uno, en el centro, abre los ojos de golpe
shot(200.05, 'Z', 'punch', L => { marktS(L, 'night', { lonas: false, fill: 10 }); lila(1); lang(LANG, L, MKX, 72, -40, 0, 1, { lid: 1 - easeOut(clamp(L.lt / .15)), look: [0, -.5], brow: .7 }); lang(DICK, L, MKX - 30, 74, -50, 0, 1, { lid: 1 }); lang(HERB, L, MKX + 30, 74, -50, 0, 1, { lid: 1 });
  const f = faceOf(LANG); cm([f.x, f.y - 3, f.z + 26, f.x, f.y, f.z, 42], [f.x, f.y - 3, f.z + 24, f.x, f.y, f.z, 40], L.k); },
  [[0, 'braam', .8]]);
// 145 «Und der hat auf mich gezeigt»: el Langen levanta el brazo larguísimo y me señala (a cámara)
shot(201.10, 'C', null, L => { marktS(L, 'night', { lonas: false, fill: 10 }); lila(1); const f0 = V(MKX, 72, -40); lang(LANG, L, MKX, 72, -40, 0, 1, { look: [0, -.3], brow: .7, smile: 1.3, point: camera.position.clone().lerp(V(MKX, 20, 60), 1 - easeOut(clamp(L.lt / .6))) });
  cm([MKX + 6, 60, 0, MKX, 64, -40, 46], [MKX + 5, 60, -4, MKX, 64, -40, 44], L.k); POST.push(() => langerAt(LANG, L.T, { look: [0, -.3], brow: .7, smile: 1.3, point: camera.position.clone() })); },
  [[.1, 'creak_long', .6], [.5, 'sting', .7]]);
// 146 «Hinter ihm, zwischen den Wolken»: detrás de él, en el cielo morado, cuelgan cientos de figuras de hilos
shot(202.77, 'W', 'slow', L => { marktS(L, 'night', { lonas: false, fill: 6 }); lila(1); DARK = .1; HAENG.set(L.T, MKX, 0); lang(LANG, L, MKX, 72, -20, 0, 1, { lid: 0, look: [0, -.4] });
  cm([MKX, 50, 70, MKX, 90, -150, 56], [MKX, 52, 64, MKX, 92, -150, 52], L.k); },
  [[0, 'low_drone', .7]]);
// 147 «hingen siebenhundert neue Gestalten»: las figuras colgantes de cerca; «700»
shot(204.55, 'R', null, L => { marktS(L, 'night', { lonas: false, fill: 6 }); lila(1); DARK = .1; HAENG.set(L.T, MKX, 0); pop3('red', '700', V(MKX, 110, -120), L, .3, 1.2);
  cm([MKX + 20, 90, -20, MKX, 100, -160, 50], [MKX + 18, 92, -26, MKX, 100, -160, 48], L.k); },
  [[.3, 'boom', .6], [.1, 'rope_creak', .5]]);
// 148 «Eine davon trug eine kleine Kette»: una figura pequeña, colgada, gira despacio: es Lotte (silueta morada) con su estrella dorada
shot(206.66, 'C', 'slow', L => { marktS(L, 'night', { lonas: false, fill: 4 }); lila(1); DARK = .15; HAENG.set(L.T, MKX, 0); put(lotte, MKX, 80, -60, Math.sin(L.T * .6) * .5 + PI * .1); lotte.blob.visible = false; actuar(lotte, 0, [[0, { aLz: .1, aRz: .1, headX: .3 }]], { T: L.T, weight: false }); cara(lotte, L.T, { eyes: 'closed', mouth: 'flat', noBlink: true });
  lp(0, MKX, 84, -54, 30, 0xffd23f, 6); cm([MKX + 2, 83, -46, MKX, 83.4, -60, 40], [MKX + 1.6, 83.4, -48, MKX, 83.6, -60, 38], L.k); },
  [[.1, 'music_box', .6]]);
// 149 «die ich sofort erkannt habe»: la estrella dorada del collar brilla en la oscuridad
shot(208.58, 'F', 'slow', L => { marktS(L, 'night', { lonas: false, fill: 4 }); lila(1); DARK = .2; put(lotte, MKX, 80, -60, PI * .1); lotte.blob.visible = false; actuar(lotte, 0, [[0, { aLz: .1, aRz: .1, headX: .3 }]], { T: L.T, weight: false }); cara(lotte, L.T, { eyes: 'closed', noBlink: true });
  lp(0, MKX, 82, -56, 40, 0xffd23f, 5); const s = lotte.props.stern.getWorldPosition(V(0, 0, 0)); cm([s.x + .6, s.y + .3, s.z + 4, s.x, s.y, s.z, 36], [s.x + .4, s.y + .2, s.z + 2.6, s.x, s.y, s.z, 32], L.k); },
  [[.1, 'sparkle', .5]]);
// 150 «Ich hatte sie meiner Schwester zum Geburtstag geschenkt»: recuerdo cálido: cumpleaños de Lotte, le pongo el collar; ella sonríe
shot(209.92, 'B', null, L => { lzS(L, { lamp: 40 }); recuerdo(.5); pose(lotte, LZX + 1, 0, 2, -PI / 2 + .3, L, { aLx: .3, aRx: .3 }, 'happy', { eyes: 'happy', mouth: 'open_smile' }); ges(ich, LZX + 4.4, 0, 2.6, -PI / 2 - .3 + PI, L, 'dar', 0, 'happy', { mouth: 'smile' });
  burstAt(scene, 'hearts', L.lt - .3, [LZX + 2.4, 6, 2.4], { size: 1.2 }); cm([LZX + 2.6, 5, 12, LZX + 2.6, 4, 2, 42], [LZX + 2.6, 5, 11, LZX + 2.6, 4, 2, 40], L.k); },
  [[.1, 'music_box', .5], [.3, 'giggle', .4]]);
// 151 «geschenkt»: final: la estrella dorada se balancea sola en la oscuridad (fundido)
shot(211.38, null, 'slow', L => { marktS(L, 'night', { lonas: false, fill: 4 }); lila(1); DARK = .25 + clamp((L.lt - 1) / .9) * .75; put(lotte, MKX, 80, -60, PI * .1 + Math.sin(L.T) * .2); lotte.blob.visible = false; actuar(lotte, 0, [[0, { headX: .3 }]], { T: L.T, weight: false }); cara(lotte, L.T, { eyes: 'closed', noBlink: true });
  lp(0, MKX, 82, -56, 40, 0xffd23f, 5); const s = lotte.props.stern.getWorldPosition(V(0, 0, 0)); cm([s.x, s.y + .2, s.z + 2.4, s.x, s.y, s.z, 34], [s.x, s.y + .1, s.z + 1.8, s.x, s.y, s.z, 30], L.k); },
  [[.1, 'music_box', .5]]);
