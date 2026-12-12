// ---------- c: el viejo de la raíz, la palabra perdida, la bajada, la caída (108,45 – 149,5 s) ----------
// 91 «Und dann kam ich bei der Eins an»: arriba del todo: la isla, el árbol, la raíz; ich llega trepando
shot(108.45, 'Z', null, L => { amb('rosa'); tramo(L, 1, 8, { expr: n => n === 1 ? 'scared' : 'bored' }); climb(ich, 2, L, .2 + L.k * .5); orbit(V(0, 8, -2), lerp(60, 48, L.k), .5, .08, 46); NB('1', L, .3, 'gold', .27, 1.2); },
  [[0, 'wind', .5], [.3, 'leaves', .4], [.3, 'pling', .5]]);
// 92 «Ein alter Mann»: el viejo de la barba blanca
shot(110.30, 'F', null, L => { amb('rosa'); tramo(L, 1, 6, { expr: n => n === 1 ? 'scared' : 'bored' }); climb(ich, 2, L, .7); onN(1, lerp(8, 7, L.k), .3, .03, 40, .6); },
  [[.1, 'creak', .4]]);
// 93 «zitternd»: tiembla entero
shot(111.00, 'G', null, L => { amb('rosa'); tramo(L, 1, 6, { expr: n => n === 1 ? 'scared' : 'bored', pose: n => n === 1 ? shiver(L.T, 2) : {} }); onN(1, lerp(6, 5.4, L.k), -.25, .03, 38, 1.4); SHAKE = .15; },
  [[0, 'shake', .5]]);
// 94 «festgeklammert an einer Wurzel»: primer plano de su mano agarrada a la raíz nudosa
shot(112.04, 'C', null, L => { amb('rosa'); tramo(L, 1, 6); const p = C.P[1], s = C.S[1]; const hx = p.x + C.U[1] * 1.47 * s, hy = p.y + (3.87 + 2.2) * s;
  cm([hx + 3, hy + 1, p.z + 5.5, hx, hy + .8, p.z, 34], [hx + 2.4, hy + 1.2, p.z + 4.6, hx, hy + 1, p.z, 32], L.k); },
  [[.1, 'rope_creak', .6]]);
// 95 «Warum haben Sie befohlen»: ich, junto a él, le grita con rabia
shot(113.71, 'Z', 'punch', L => { amb('rosa'); tramo(L, 1, 6, { expr: n => n === 1 ? 'scared' : 'bored' }); climb(ich, 2, L, .75, 1, 'shout'); ich.setFace({}); cara(ich, L.T, { expr: 'shout', mouth: lips(L, 113.71, 115.2, 'talk_wide') }); ich.neck.rotation.y = -.6;
  const h = hp(ich); orbit(h.add(V(0, .4, 0)), lerp(6.6, 5.6, L.k), -.7, .02, 38); },
  [[0, 'impact', .4]]);
// 96 «meine Mama fallen zu lassen?»: recuerdo: mamá cayendo en la noche (tinte sepia)
shot(115.01, 'P', null, L => { amb('nacht'); recuerdo(); const p = C.P[1199]; const t = .5 + L.lt * .5; put(mama, p.x + .5, p.y - 6.2 - 7 * t * t, p.z + .2, 0); mama.root.scale.setScalar(.9); mama.root.rotation.z = t * .6; actuar(mama, 0, [[0, { aLx: 2.8, aRx: 2.6, aLz: .3, aRz: .3, headX: -.6 }]], { T: L.T, weight: false }); cara(mama, L.T, { expr: 'relief' });
  const m = hp(mama); cam([m.x + 4, m.y + 6, m.z + 10, m.x, m.y, m.z, 44]); },
  [[0, 'memory_whoosh', .5], [.3, 'wind_strong', .4]]);
// 97 «Er sah mich verwirrt an»: el viejo, confundido
shot(116.27, 'R', null, L => { amb('rosa'); tramo(L, 1, 6, { expr: n => n === 1 ? 'confused' : 'bored', pose: n => n === 1 ? { headZ: .2, headY: -.3 } : {} }); climb(ich, 2, L, .75, 1, 'angry'); onN(1, lerp(6.4, 5.6, L.k), .3, .02, 38, 1.4); },
  [[.1, 'hmm', .5]]);
// 98 «Das habe ich nie gesagt»: niega con la cabeza
shot(117.52, 'I', null, L => { amb('rosa'); tramo(L, 1, 6, { expr: n => n === 1 ? 'worried' : 'bored', mouth: n => n === 1 ? lips(L, 117.52, 118.5, 'frown') : undefined, pose: n => n === 1 ? { headY: Math.sin(L.T * 9) * .3 } : {} }); onN(1, lerp(6, 5.4, L.k), -.3, .02, 38, 1.4); },
  [[.1, 'talk_soft', .4]]);
// 99 «Ich habe gerufen:»: recuerdo de esa noche: el viejo gritando hacia abajo
shot(118.76, 'B', null, L => { amb('nacht'); recuerdo(.8); tramo(L, 1, 8, { expr: n => n === 1 ? 'shout' : 'scared', mouth: n => n === 1 ? yell(L) : undefined, pose: n => n === 1 ? { headX: .45 } : {} }); onN(1, lerp(9, 8, L.k), .4, .25, 40, 1); },
  [[.1, 'shout_far', .6]]);
// 100 «Lasst den Letzten»: las palabras salen de su boca (cartel)
shot(119.36, 'W', null, L => { amb('nacht'); recuerdo(.8); tramo(L, 1, 8, { expr: n => n === 1 ? 'shout' : 'scared', mouth: n => n === 1 ? yell(L) : undefined, pose: n => n === 1 ? { headX: .45 } : {} }); onN(1, lerp(6.5, 5.6, L.k), -.3, .2, 38, 1.4); NB('LASST DEN LETZTEN', L, .1, 'big', .22, .7); },
  [[.1, 'whoosh_soft', .4]]);
// 101 «NICHT fallen!»: la palabra NICHT gigante, roja; zoom lento
shot(120.32, 'Z', 'slow', L => { amb('nacht'); recuerdo(.6); tramo(L, 1, 8, { expr: n => n === 1 ? 'shout' : 'scared', mouth: n => n === 1 ? yell(L) : undefined }); onN(1, lerp(10, 7, L.k), .2, .2, 40, 1); NB('NICHT', L, 0, 'red', .3, 1.8); NB('FALLEN!', L, .4, 'big', .4, .9); },
  []);
// 102 «Ein Wort.»: la palabra NICHT se rompe y cae hacia abajo
shot(121.36, 'G', null, L => { amb('rosa'); tramo(L, 1, 14, { expr: 'bored' }); lejos(nY(7), 60, .3, .05, 44); const y = H * (.3 + easeIn(L.k) * .45);
  FX2D.push(c => { c.save(); c.globalAlpha = 1 - L.k * .7; c.translate(W / 2, y); c.rotate(L.k * .5); c.font = `700 ${150 * U}px ${FONT}`; c.textAlign = 'center'; c.lineWidth = 26; c.strokeStyle = '#4a0008'; c.strokeText('NICHT', 0, 0); c.fillStyle = '#ff3a4a'; c.fillText('NICHT', 0, 0); c.restore(); }); },
  [[0, 'glass_break', .5], [.3, 'whoosh_down', .5]]);
// 103 «Ein einziges Wort ist verloren gegangen»: la palabra cae por la cadena y se pierde en la niebla
shot(122.20, 'S', null, L => { amb('rosa'); const n = Math.round(lerp(20, 1150, easeIn(L.k))); tramo(L, n - 8, n + 8, { expr: 'bored', mouth: m => Math.sin(L.T * 14 + m) > 0 ? 'talk' : 'flat' }); onN(n, 22, .4, .05, 44);
  FX2D.push(c => { c.save(); c.globalAlpha = .9 - L.k * .6; c.translate(W * .62, H * .45); c.rotate(Math.sin(L.T * 3) * .3); c.font = `700 ${80 * U}px ${FONT}`; c.textAlign = 'center'; c.lineWidth = 16; c.strokeStyle = '#4a0008'; c.strokeText('NICHT', 0, 0); c.fillStyle = '#ff3a4a'; c.fillText('NICHT', 0, 0); c.restore(); }); },
  [[0, 'whoosh_down', .5], [1.0, 'wind', .4]]);
// 104 «Und niemand hat es gemerkt»: caras que repiten sin darse cuenta
shot(124.32, 'R', null, L => { amb('rosa'); tramo(L, 600, 612, { expr: 'bored', mouth: m => Math.sin(L.T * 14 + m) > 0 ? 'talk' : 'flat' }); onN(606, lerp(14, 12, L.k), -.3, .04, 40); },
  [[.1, 'whisper', .4]]);
// 105 «weil niemand gefragt hat»: ich, junto al viejo, se queda mirando; zoom lento
shot(125.94, 'B', 'slow', L => { amb('rosa'); tramo(L, 1, 6, { expr: n => n === 1 ? 'cry' : 'bored' }); climb(ich, 2, L, .75, 1, 'sad'); ich.neck.rotation.y = -.5; const h = hp(ich); orbit(h.add(V(0, .4, 0)), lerp(9, 6, L.k), -.6, .02, 38); },
  []);
// 106 «Ich musste es allen sagen»: ich aprieta los puños, decidido
shot(127.39, 'F', null, L => { amb('rosa'); tramo(L, 1, 8, { expr: 'bored' }); climb(ich, 3, L, .4, 1, 'determined'); const h = hp(ich); orbit(h.add(V(0, .3, 0)), lerp(6.4, 5.6, L.k), -.6, .02, 38); },
  [[.1, 'determined_hit', .5]]);
// 107 «Also kletterte ich wieder nach unten»: ich baja por la cadena
shot(129.11, 'S', null, L => { amb('rosa'); const n = Math.round(lerp(40, 70, L.k)); tramo(L, n - 8, n + 8, { expr: 'bored' }); climb(ich, n, L, 1 - L.k, -1); orbit(hp(ich), lerp(16, 14, L.k), -.4, .05, 42); },
  [[0, 'cloth_rustle', .5], [.6, 'grab', .4], [1.2, 'grab', .4]]);
// 108 «um es jedem ins Ohr zu flüstern»: ich susurra al oído de una mujer
shot(130.63, 'W', null, L => { amb('rosa'); tramo(L, 296, 304, { expr: n => n === 300 ? 'confused' : 'bored', pose: n => n === 300 ? { headY: .5 } : {} }); climb(ich, 300, L, .6, -1, 'talk'); cara(ich, L.T, { expr: 'talk', mouth: lips(L, 130.63, 132.3, 'talk') });
  onN(300, lerp(7, 6, L.k), -.5, .03, 38, 1.2); bubble(ich, 'psst…', (L.lt - .3) / .3, 1); },
  [[.2, 'whisper', .6]]);
// 109 «Fragt nach.»: cartel
shot(132.47, 'C', 'punch', L => { amb('rosa'); tramo(L, 296, 304, { expr: n => n === 300 ? 'gasp' : 'bored' }); climb(ich, 300, L, .6, -1, 'determined'); onN(300, 6, .3, .03, 38, 1.2); NB('FRAGT NACH.', L, .02, 'green', .25, 1); },
  [[0, 'pling', .6]]);
// 110 «Immer.»: el hombre de al lado asiente
shot(133.51, 'I', null, L => { amb('rosa'); tramo(L, 296, 304, { expr: n => n === 299 ? 'smile' : 'bored', pose: n => n === 299 ? { headX: .3 * Math.abs(Math.sin(L.T * 8)) } : {} }); onN(299, 6, -.3, .03, 38, 1.2); NB('IMMER.', L, .02, 'green', .25, 1); },
  [[0, 'pling', .5]]);
// 111 «Bei 500»: ich llega junto al hombre de la barba pelirroja (muy cansado)
shot(134.02, 'W', null, L => { amb('lila'); tramo(L, 494, 506, { expr: n => n === 500 ? 'tired' : 'bored' }); climb(ich, 501, L, .5 - L.k * .3, -1); onN(500, lerp(15, 12, L.k), -.45, .03, 42, -1); NB('500', L, .1, 'num', .27, 1.2); },
  [[.1, 'pling', .5], [.3, 'grab', .4]]);
// 112 «griff ich nach der Hand des Mannes»: primer plano: la mano de ich agarra la mano del hombre
shot(135.54, 'C', null, L => { amb('lila'); tramo(L, 494, 506, { expr: n => n === 500 ? 'tired' : 'bored' }); const n = 500, p = C.P[n], s = C.S[n]; const dx = -C.U[n] * 1.47 * s, hy = p.y + (3.87 - 2.15) * s;
  put(ich, p.x + dx + .3, hy - 5.4 * .74 + .2, p.z + .8, 0); ich.root.scale.setScalar(.74); actuar(ich, 0, [[0, { aRx: 3.0, aLx: 2.6, lLx: .2, lRx: -.1, headX: -.4 }]], { T: L.T, weight: false }); cara(ich, L.T, { expr: 'determined' });
  cm([p.x + dx + 3, hy, p.z + 6, p.x + dx, hy - .4, p.z + .5, 34], [p.x + dx + 2.4, hy - .2, p.z + 5.2, p.x + dx, hy - .4, p.z + .5, 32], L.k); },
  [[.1, 'grab', .7]]);
// 113 «der geweint hatte»: el hombre, ojos rojos e hinchados
shot(136.32, 'F', null, L => { amb('lila'); tramo(L, 496, 504, { expr: n => n === 500 ? 'sad' : 'bored' }); tears(mann5, L.T); onN(500, lerp(6, 5.4, L.k), .3, .03, 38, 1.4); },
  [[.1, 'sniff', .5]]);
// 114 «Aber er hatte seit drei Nächten»: «3 NÄCHTE», párpados pesados
shot(137.18, 'R', null, L => { amb('lila'); tramo(L, 496, 504, { expr: n => n === 500 ? 'sleepy' : 'bored' }); onN(500, lerp(6.4, 5.6, L.k), -.3, .03, 38, 1.4); NB('3 NÄCHTE', L, .6, 'tag', .2); },
  [[.1, 'yawn', .5]]);
// 115 «nicht geschlafen»: cabecea
shot(138.62, 'G', null, L => { amb('lila'); tramo(L, 496, 504, { expr: n => n === 500 ? 'sleepy' : 'bored', pose: n => n === 500 ? { headX: .15 + Math.max(0, Math.sin(L.lt * 4)) * .45 } : {} }); onN(500, lerp(7, 6, L.k), .35, .03, 38, 1.4); },
  [[.2, 'breath_sleep', .5]]);
// 116 «Und genau in diesem Moment»: zoom lento a sus ojos que se cierran
shot(139.51, 'Z', 'slow', L => { amb('lila'); tramo(L, 496, 504, { expr: n => n === 500 ? 'sleepy' : 'bored', face: {} }); cara(mann5, L.T, { eyes: L.k > .6 ? 'closed' : 'half', mouth: 'flat', noBlink: true }); onN(500, lerp(6, 3.8, L.k), 0, .03, 36, 1.6); },
  []);
// 117 «schlief er ein.»: se duerme del todo (cabeza caída)
shot(140.94, 'B', null, L => { amb('lila'); tramo(L, 496, 504, { expr: n => n === 500 ? 'sleepy' : 'bored', pose: n => n === 500 ? { headX: .55, headZ: .2 } : {} }); cara(mann5, L.T, { eyes: 'closed', mouth: 'wavy', noBlink: true }); onN(500, lerp(7, 6.4, L.k), .3, .05, 38, 1); },
  [[.2, 'breath_sleep', .6]]);
// 118 «Seine Hand öffnete sich.»: primer plano: los dedos se abren, la mano de ich resbala
shot(141.92, 'C', null, L => { amb('lila'); tramo(L, 496, 504, { pose: n => n === 500 ? (C.U[n] > 0 ? { aLe: L.k * .6 } : { aRe: L.k * .6 }) : {} }); const n = 500, p = C.P[n], s = C.S[n]; const dx = -C.U[n] * 1.47 * s, hy = p.y + (3.87 - 2.15) * s;
  put(ich, p.x + dx + .3, hy - 5.4 * .74 + .2 - easeIn(L.k) * 1.4, p.z + .8, 0); ich.root.scale.setScalar(.74); actuar(ich, 0, [[0, { aRx: 3.0, aLx: 2.6, headX: -.4 }]], { T: L.T, weight: false }); cara(ich, L.T, { expr: 'scared' });
  cm([p.x + dx + 3, hy, p.z + 6, p.x + dx, hy - .4, p.z + .5, 34], [p.x + dx + 2.6, hy - .2, p.z + 5.4, p.x + dx, hy - .8, p.z + .5, 32], L.k); },
  [[.5, 'grab', .4], [.9, 'gasp', .5]]);
// 119 «Ich fiel»: desde arriba, ich se aleja cayendo, con los brazos hacia arriba
shot(143.34, 'S', null, L => { amb('lila'); tramo(L, 496, 512, { expr: 'shock' }); const p = C.P[500]; const t = L.lt; put(ich, p.x + 1.5, p.y - 3 - 9 * t * t, p.z + 2.4, 0); ich.root.scale.setScalar(.74); ich.root.rotation.z = t * .8;
  actuar(ich, 0, [[0, { aLx: 2.9, aRx: 2.7, aLz: .4, aRz: .4, lLx: .4, lRx: -.2, headX: -.6 }]], { T: L.T, weight: false }); cara(ich, L.T, { expr: 'scream', mouth: 'scream' }); cam([p.x + 6, p.y + 2, p.z + 12, p.x + 1.5, p.y - 8, p.z + 3, 50]); },
  [[0, 'whoosh_down', .7], [.2, 'scream_kid', .5]]);
// 120 «an allen vorbei»: la cámara cae con él; la cadena sube a toda velocidad
shot(143.86, 'W', null, L => { amb('lila'); const n = Math.round(lerp(520, 640, L.k)); tramo(L, n - 8, n + 8, { expr: 'shock', pose: { headX: .5 } }); const y = nY(n) - 1; put(ich, 3.5, y, C.P[n].z + 3.2, 0); ich.root.scale.setScalar(.74); ich.root.rotation.z = L.T * .8;
  actuar(ich, 0, [[0, { aLx: 2.9, aRx: 2.7, aLz: .4, aRz: .4, headX: -.4 }]], { T: L.T, weight: false }); cara(ich, L.T, { expr: 'scream', mouth: 'scream' }); orbit(V(2, y + 1, C.P[n].z + 2), 11, .6, .05, 44); BLUR = .05; },
  [[0, 'wind_strong', .7]]);
// 121 «Und zum ersten Mal sah ich ihre Gesichter»: caras de la cadena, de frente, asustadas, que le miran caer
shot(144.82, 'G', null, L => { amb('lila'); tramo(L, 700, 712, { expr: m => m % 2 ? 'shock' : 'gasp', pose: { headX: .4 } }); onN(706, lerp(9, 7, L.k), .2, .03, 40, 1); },
  [[.1, 'crowd_gasp', .6]]);
// 122 «Gesichter»: primeros planos rápidos (otra cara)
shot(145.84, 'C', null, L => { amb('lila'); tramo(L, 840, 850, { expr: m => m % 2 ? 'cry' : 'shock', pose: { headX: .4 } }); onN(845, 5.6, -.25, .03, 36, 1.4); },
  [[.05, 'gasp', .5]]);
// 123 (cara) — una tercera cara, la del hombre del Rolex
shot(146.49, 'R', null, L => { amb('lila'); tramo(L, 636, 644, { expr: m => m === 640 ? 'shock' : 'gasp', pose: { headX: .4 } }); onN(640, 5.4, .3, .03, 36, 1.4); },
  [[.05, 'gasp', .5]]);
// 124 «Dann kam der Nebel»: ich cae hacia el mar de niebla, que lo envuelve
shot(147.11, 'P', null, L => { amb('lila'); const y = NEBY + lerp(60, 4, easeIn(L.k)); put(ich, 0, y, BZ(), 0); ich.root.scale.setScalar(.74); ich.root.rotation.z = L.T * .6; actuar(ich, 0, [[0, { aLx: 2.9, aRx: 2.7, aLz: .4, aRz: .4 }]], { T: L.T, weight: false }); cara(ich, L.T, { eyes: 'closed', mouth: 'flat', noBlink: true });
  cam([10, y + 20, BZ() + 30, 0, y - 6, BZ(), 46]); DARK = easeIn(L.k) * .2; },
  [[0, 'wind', .6]]);
// 125 «Und dann nichts mehr.»: blanco de niebla que se vuelve negro
shot(148.38, 'B', null, L => { amb('lila'); cam([0, NEBY - 2, BZ() + 30, 0, NEBY - 4, BZ(), 46]); TINT = `rgba(240,230,240,${(1 - L.k).toFixed(3)})`; DARK = easeIn(L.k); },
  []);
