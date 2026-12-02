// ---------- a: gancho, la cadena, la cuenta, la regla, lo que soltaron, mamá (0 – 54,9 s) ----------
// 1 «In dieser Stadt»: la cadena colgando de la isla en el cielo malva; golpe de zoom hacia el tramo de arriba
shot(0, 'Z', 'hook', L => { amb('rosa'); tramo(L, 1, 14); const k = easeOut(L.k);
  cm([30, 10 - lerp(0, 8, k), lerp(150, 90, k), 0, -14, 0, 46], [24, 6, 80, 0, -20, 0, 42], L.k); },
  [[0, 'wind', .6], [.2, 'creak', .4], [.5, 'gente', .3]]);
// 2 «gibt es keinen Boden»: mirando hacia abajo a lo largo de la cadena: se pierde en el mar de niebla
shot(1.10, 'S', null, L => { amb('rosa'); tramo(L, 1186, 1200); const y = nY(1190);
  cm([10, y + 30, 26, 0, y - 40, 0, 50], [8, y + 24, 22, 0, y - 48, 0, 48], L.k); NB('KEIN BODEN', L, .5, 'red', .2, .8); },
  [[0, 'wind_strong', .6], [.6, 'impact_soft', .5]]);
// 3 «Wir alle hängen an der Hand»: tres personas colgando, balanceándose, las manos agarradas
shot(2.45, 'F', null, L => { amb('rosa'); tramo(L, 700, 712); onN(705, lerp(22, 18, easeOut(L.k)), .35, .05, 40, 2); },
  [[.1, 'rope_creak', .5], [.5, 'tela', .4]]);
// 4 «von jemandem»: primer plano de dos manos que se agarran (la de arriba y la de abajo)
shot(3.43, 'R', null, L => { amb('rosa'); tramo(L, 700, 712); const n = 706, p = C.P[n], s = C.S[n]; const hy = p.y + (3.87 + 2.1) * s;
  cm([p.x + C.U[n] * 1.4 + 3, hy + .6, p.z + 7, p.x + C.U[n] * 1.4, hy, p.z + .6, 34], [p.x + C.U[n] * 1.4 + 2.4, hy + .3, p.z + 6, p.x + C.U[n] * 1.4, hy, p.z + .6, 32], L.k); },
  [[.1, 'grab', .6]]);
// 5 «Wir sind 1.200»: plano medio-lejano de la cadena con el número
shot(4.39, 'W', null, L => { amb('rosa'); tramo(L, 590, 640); lejos(nY(615), lerp(150, 120, L.k), .25, .05, 42); NB('1.200', L, .2, 'gold', .28, 1.3); },
  [[.25, 'pling', .7], [.4, 'gente', .3]]);
// 6 «und ich»: la cámara baja por la cadena hasta el final
shot(5.56, 'S', null, L => { amb('rosa'); tramo(L, 1180, 1200); const y = lerp(nY(1182), nY(1197), easeInOut(L.k)); orbit(V(0, y, .8), 34, .2, .03, 44); },
  [[0, 'whoosh_down', .5]]);
// 7 «bin der Letzte»: ich (el último) de frente, colgando de la mano de mamá; zoom lento
shot(6.33, 'I', 'slow', L => { amb('rosa'); tramo(L, 1192, 1199); ichAt(1200, L, { expr: 'worried', mouth: lips(L, 6.33, 7.6) }); onN(1200, lerp(11, 8, L.k), .1, .04, 40, .6); NB('DER LETZTE', L, .5, 'tag', .2); },
  [[.1, 'tela', .4]]);
// 8 «Unter mir ist nichts»: desde abajo de sus pies: zapatillas colgando sobre el vacío y la niebla
shot(7.70, 'Z', null, L => { amb('rosa'); tramo(L, 1193, 1199); ichAt(1200, L, { expr: 'scared', pose: { lLx: .2 + Math.sin(L.T * 3) * .25, lRx: -.1 - Math.sin(L.T * 3) * .25 } });
  const p = C.P[1200]; cm([p.x + 2.5, p.y - 9, p.z + 6, p.x, p.y + 1.5, p.z, 46], [p.x + 2, p.y - 8, p.z + 5, p.x, p.y + 1, p.z, 44], L.k); },
  [[0, 'wind', .6], [.3, 'drone_low', .4]]);
// 9 «Über mir ist die Hand von Mama»: mirando hacia arriba: la mano de ich en la de mamá, mamá sonríe
shot(9.06, 'C', null, L => { amb('rosa'); tramo(L, 1190, 1199, { expr: n => n === 1199 ? 'warm' : 'neutral', pose: n => n === 1199 ? { headX: .45 } : {} }); ichAt(1200, L, { expr: 'smile', pose: { headX: -.5 } });
  const p = C.P[1200]; cm([p.x + 3, p.y + 1, p.z + 7, p.x, p.y + 9, p.z, 46], [p.x + 2.6, p.y + 1.6, p.z + 6, p.x, p.y + 9.5, p.z, 44], L.k); },
  [[.1, 'grab', .5]]);
// 10 «Mama»: primer plano de mamá mirándole desde arriba, cariñosa
shot(10.30, 'F', null, L => { amb('rosa'); tramo(L, 1192, 1199, { expr: n => n === 1199 ? 'warm' : 'neutral', pose: n => n === 1199 ? { headX: .35 } : {} }); ichAt(1200, L, { expr: 'smile' });
  onN(1199, lerp(7, 6, L.k), -.2, -.12, 38, 1.2); },
  [[.1, 'sigh_happy', .5]]);
// 11 «Von allen anderen»: mirando hacia arriba a lo largo de la cadena: suelas, suelas, suelas
shot(10.82, 'W', null, L => { amb('rosa'); tramo(L, 1180, 1199); ichAt(1200, L, { expr: 'neutral' }); const p = C.P[1199];
  cm([p.x + 1.5, p.y - 2, p.z + 3.5, p.x, p.y + 40, p.z, 50], [p.x + 1.2, p.y - 1, p.z + 3.2, p.x, p.y + 44, p.z, 48], L.k); },
  [[.1, 'shoe_squeak', .4], [.4, 'creak', .3]]);
// 12 «kenne ich nur die Schuhe»: primer plano de zapatos colgando (de distintos colores)
shot(11.96, 'G', null, L => { amb('rosa'); tramo(L, 1180, 1199); const p = C.P[1196]; orbit(V(p.x, p.y + .6, p.z + .2), lerp(9, 7.5, L.k), .45, -.25, 40); },
  [[.1, 'pasos', .4]]);
// 13 «Jeden Morgen»: amanecer detrás de la cadena (contraluz), nubes rosas
shot(12.96, 'P', null, L => { amanecer(); tramo(L, 300, 330); lejos(nY(315), 160, -.15, .1, 44); },
  [[0, 'birds', .5], [.3, 'chime', .4]]);
// 14 «zählen wir uns»: caras que se despiertan y miran hacia arriba
shot(13.53, 'S', null, L => { amanecer(); tramo(L, 300, 312, { expr: 'neutral', pose: { headX: -.4 } }); onN(306, lerp(16, 13, L.k), -.3, .04, 40, 1); },
  [[.1, 'yawn', .4]]);
// 15 «Der Erste ganz oben»: la isla flotante con el árbol; el viejo agarrado a la raíz
shot(14.61, 'Z', null, L => { amanecer(); tramo(L, 1, 8, { expr: n => n === 1 ? 'determined' : 'neutral' }); orbit(V(0, 18, -4), lerp(95, 80, L.k), .4, .12, 46); },
  [[0, 'wind', .5], [.3, 'leaves', .4]]);
// 16 «ruft: Eins!»: el viejo grita «¡Eins!»
shot(15.69, 'C', 'punch', L => { amanecer(); tramo(L, 1, 6, { expr: n => n === 1 ? 'shout' : 'neutral', mouth: n => n === 1 && L.T > 16 ? yell(L) : undefined }); onN(1, lerp(7.5, 6.5, L.k), .2, .02, 38, 1.4); NB('1', L, .33, 'gold', .26, 1.4); },
  [[.33, 'pling', .7], [.35, 'shout_far', .5]]);
// 17 «Der Nächste: Zwei!»
shot(16.89, 'R', 'punch', L => { amanecer(); tramo(L, 1, 6, { expr: n => n === 2 ? 'shout' : 'neutral', mouth: n => n === 2 && L.T > 17.2 ? yell(L) : undefined }); onN(2, lerp(7, 6.2, L.k), -.25, .02, 38, 1.4); NB('2', L, .3, 'gold', .26, 1.4); },
  [[.3, 'pling', .7]]);
// 18 «Drei!»
shot(18.08, 'I', 'punch', L => { amanecer(); tramo(L, 1, 7, { expr: n => n === 3 ? 'shout' : 'neutral', mouth: n => n === 3 ? yell(L) : undefined }); onN(3, lerp(7, 6.2, L.k), .3, .02, 38, 1.4); NB('3', L, .02, 'gold', .26, 1.4); },
  [[0, 'pling', .7]]);
// 19 «Vier!»
shot(18.80, 'W', 'punch', L => { amanecer(); tramo(L, 1, 8, { expr: n => n === 4 ? 'shout' : 'neutral', mouth: n => n === 4 ? yell(L) : undefined }); onN(4, lerp(7, 6.2, L.k), -.3, .02, 38, 1.4); NB('4', L, .02, 'gold', .26, 1.4); },
  [[0, 'pling', .7]]);
// 20 «Fast zwei Stunden»: la cámara baja deprisa por la cadena; reloj que corre; números saltando
shot(19.54, 'S', null, L => { amb('rosa'); const n = Math.round(lerp(150, 950, easeInOut(L.k))); tramo(L, n - 10, n + 10, { expr: m => m === n ? 'shout' : 'neutral', mouth: m => m === n ? yell(L) : undefined });
  onN(n, 30, .3, .05, 44); NB('2 STUNDEN', L, .1, 'tag', .2); NB(String(n), L, .2, 'num', .32, 1); },
  [[0, 'clock_tick', .6], [.4, 'whoosh_down', .5], [1.2, 'pling', .4]]);
// 21 «bis die Zahlen bei mir ankommen»: los números llegan abajo: 1.150 … 1.199 (mamá)
shot(21.22, 'F', null, L => { amb('rosa'); tramo(L, 1186, 1199, { expr: n => n === 1199 && L.lt > .6 ? 'shout' : 'neutral', mouth: n => n === 1199 && L.lt > .6 ? yell(L) : undefined }); ichAt(1200, L, { expr: 'neutral', pose: { headX: -.35 } });
  onN(1197, lerp(22, 18, L.k), .2, .05, 42); NB(L.lt < .6 ? '1.198' : '1.199', L, 0, 'num', .3); },
  [[.05, 'pling', .5], [.6, 'pling', .6]]);
// 22 «Dann rufe ich»: ich coge aire (pecho que se hincha)
shot(22.65, 'R', null, L => { amb('rosa'); tramo(L, 1194, 1199); ichAt(1200, L, { expr: 'determined', mouth: 'o', pose: { headX: -.2, lean: -.1 } }); onN(1200, lerp(6.5, 5.5, L.k), .25, .05, 38, .6); },
  [[.1, 'inhale_deep', .6]]);
// 23 «Tausendzweihundert!»: ich grita; golpe de zoom; número enorme
shot(23.37, 'Z', 'punch', L => { amb('rosa'); tramo(L, 1194, 1199); ichAt(1200, L, { expr: 'shout', mouth: yell(L), pose: { headX: -.3 } }); onN(1200, lerp(6, 4.8, easeOut(L.k)), -.15, .02, 38, .6); NB('1.200!', L, .05, 'gold', .27, 1.4); },
  [[0, 'impact', .6], [.05, 'magic_hit', .5]]);
// 24 «So wissen wir»: caras de la cadena que se relajan y sonríen
shot(24.88, 'W', null, L => { amb('rosa'); tramo(L, 840, 852, { expr: 'relief' }); onN(846, lerp(17, 14, L.k), .35, .04, 40, 1); },
  [[.2, 'sigh_happy', .5]]);
// 25 «dass niemand losgelassen hat»: las manos aprietan fuerte (primer plano)
shot(25.89, 'C', null, L => { amb('rosa'); tramo(L, 840, 852); const n = 846, p = C.P[n], s = C.S[n]; const hy = p.y + (3.87 + 2.1) * s, hx = p.x + C.U[n] * 1.4;
  cm([hx - 3, hy + .2, p.z + 6, hx, hy, p.z + .6, 32], [hx - 2.4, hy, p.z + 5.4, hx, hy, p.z + .6, 30], L.k); NB('0', L, .5, 'green', .25, 1.2); },
  [[.1, 'grab', .6], [.5, 'pling', .4]]);
// 26 «Es gibt nur eine Regel»: zoom lento al viejo en la raíz, con la isla encima
shot(27.13, 'B', 'slow', L => { amb('rosa'); tramo(L, 1, 8, { expr: n => n === 1 ? 'determined' : 'neutral' }); onN(1, lerp(26, 16, L.k), .15, .2, 42, 3); NB('1 REGEL', L, .5, 'red', .24, 1); },
  []);
// 27 «Was oben gesagt wird»: el viejo agacha la cabeza y le dice algo al de abajo
shot(28.68, 'I', null, L => { amb('rosa'); tramo(L, 1, 8, { expr: n => n === 1 ? 'talk' : n === 2 ? 'neutral' : 'neutral', mouth: n => n === 1 ? lips(L, 28.68, 29.8, 'talk') : undefined, pose: n => n === 1 ? WHISPER : n === 2 ? { headX: -.4 } : {} });
  onN(1, 9, .7, -.05, 38, -1.5); bubble(alte, '…', (L.lt - .2) / .3); },
  [[.1, 'whisper', .6]]);
// 28 «wird nach unten weitergesagt»: la cámara baja: cada uno se lo dice al de abajo (bocadillos en cadena)
shot(29.86, 'S', null, L => { amb('rosa'); const n = Math.round(lerp(3, 14, L.k)); tramo(L, 1, 18, { expr: m => m === n ? 'talk' : 'neutral', mouth: m => m === n ? (Math.sin(L.T * 20) > 0 ? 'talk' : 'o') : undefined, pose: m => m === n ? WHISPER : {} });
  onN(n, 18, .4, .02, 42); BAD_.push({ kind: 'bubble', text: '…', w3: CP(n).add(V(0, 3.5, 0)), s: 1, a: 1, on: true }); },
  [[0, 'whisper', .5], [.6, 'whisper', .4]]);
// 29 «Ohne zu fragen»: una mujer se tapa la boca; cartel rojo
shot(31.31, 'G', null, L => { amb('rosa'); tramo(L, 420, 430, { expr: n => n === 425 ? 'worried' : 'neutral', pose: n => n === 425 ? (C.U[n] > 0 ? { aLx: 2.6, aLe: 2.2, aLz: -.3 } : { aRx: 2.6, aRe: 2.2, aRz: -.3 }) : {} });
  onN(425, lerp(7, 6, L.k), .2, .02, 38, 1.4); NB('OHNE ZU FRAGEN', L, .25, 'red', .24, .75); },
  [[.1, 'shh', .6], [.3, 'impact_soft', .4]]);
// 30 «Und wenn die Kette zu schwer wird»: la cadena cruje, manos que resbalan, caras de esfuerzo, sudor
shot(32.39, 'R', null, L => { amb('lila'); tramo(L, 300, 312, { expr: 'angry', mouth: 'grimace' }); sweat(EX[(306 * 7) % 30], L.T); SHAKE = .25; onN(306, lerp(15, 12, L.k), -.3, .03, 40); },
  [[0, 'rope_creak', .7], [.5, 'strain', .5], [1.0, 'creak', .5]]);
// 31 «lässt du etwas los, das du liebst»: una mano suelta un ramo de flores que cae
shot(33.91, 'W', null, L => { amb('lila'); tramo(L, 300, 312); const p = CP(305); fall(FOTOS[13], p.clone().add(V(1.5, -1, 2)), L, .25, 10, [.4, 2.5, .3]);
  onN(305, lerp(12, 14, L.k), .3, -.1, 40, -2); },
  [[.25, 'whoosh_soft', .5], [.5, 'sad_tone', .4]]);
// 32 «Ein Mann ließ sein Akkordeon»: el hombre del acordeón con el acordeón colgando del pecho
shot(35.68, 'F', null, L => { amb('lila'); tramo(L, 306, 318, { expr: n => n === 312 ? 'sad' : 'neutral' }); attach(AKK, akk.spine, [0, 1.0, 1.6], [0, 0, 0], .55);
  onN(312, lerp(9, 8, L.k), .25, .02, 40, .3); },
  [[.1, 'creak', .4], [.4, 'sigh', .4]]);
// 33 «fallen»: el acordeón cae dando vueltas hacia las nubes; la cámara lo sigue
shot(36.92, 'S', null, L => { amb('lila'); tramo(L, 306, 318, { expr: n => n === 312 ? 'cry' : 'neutral' }); const p0 = CP(312).add(V(0, -1, 1.6)); fall(AKK, p0, L, 0, 18, [1.2, 1.8, .4], .6, .55);
  const a = AKK.position; cam([a.x + 6, a.y + 4, a.z + 12, a.x, a.y, a.z, 46]); },
  [[0, 'whoosh_down', .6], [.2, 'creak', .3]]);
// 34 «Ein anderer seine Rolex»: el hombre de traje mira su reloj de oro en la muñeca
shot(37.48, 'I', null, L => { amb('lila'); tramo(L, 634, 646, { expr: n => n === 640 ? 'sad' : 'neutral', pose: n => n === 640 ? { headX: .3 } : {} }); onN(640, lerp(8.5, 7.5, L.k), -.3, .02, 40, .4); },
  [[.1, 'tick', .5]]);
// 35 «die er dreißig Jahre lang»: primer plano del Rolex brillante; «30 JAHRE»
shot(38.87, 'Z', null, L => { amb('lila'); tramo(L, 634, 646); const p = CP(640).add(V(4, 0, 8)); show(UHR, p.x, p.y, p.z, -.3, 1); UHR.rotation.x = .2 + Math.sin(L.T * 2) * .05;
  cam([p.x + .4, p.y + .3, p.z + lerp(5.2, 4.4, L.k), p.x, p.y, p.z, 36]); NB('30 JAHRE', L, .2, 'gold', .25, 1); },
  [[0, 'sparkle', .6], [.3, 'clock_tick', .5]]);
// 36 «getragen hatte»: el reloj se suelta y cae brillando
shot(40.05, 'G', null, L => { amb('lila'); tramo(L, 634, 646, { expr: n => n === 640 ? 'cry' : 'neutral' }); const p0 = CP(640).add(V(1.6, -1.5, 1.4)); fall(UHR, p0, L, .05, 14, [2.2, 3.5, .7], -.3, .55);
  onN(640, 11, .3, -.1, 42, -2.5); },
  [[.05, 'whoosh_down', .5], [.1, 'sparkle', .4]]);
// 37 «Ein Opa ließ die Fotos»: el abuelo con un abanico de fotos en la mano
shot(40.93, 'W', null, L => { amb('lila'); tramo(L, 775, 787, { expr: n => n === 781 ? 'sad' : 'neutral' });
  const h = C.U[781] > 0 ? fotoOpa.aL.hand : fotoOpa.aR.hand; for (let i = 0; i < 4; i++) attach(FOTOS[i], h, [-.6 + i * .4, -1.2, .6], [0, 0, -.4 + i * .25], .9);
  onN(781, lerp(8.5, 7.5, L.k), .25, .02, 40, -.2); },
  [[.1, 'paper', .5]]);
// 38 «seiner Frau»: una foto: la mujer sonriendo, «Anna 1961»
shot(42.11, 'F', null, L => { amb('lila'); tramo(L, 775, 787); const p = CP(781).add(V(5, 0, 9)); show(FOTOS[0], p.x, p.y, p.z, -.1, 2.2); FOTOS[0].rotation.z = .05;
  cam([p.x + .3, p.y + .2, p.z + lerp(6.2, 5.4, L.k), p.x, p.y, p.z, 36]); },
  [[.1, 'music_box', .5]]);
// 39 «los, eins nach dem anderen»: las fotos caen una a una, revoloteando
shot(42.55, 'S', null, L => { amb('lila'); tramo(L, 775, 787, { expr: n => n === 781 ? 'cry' : 'neutral' }); const p = CP(781).add(V(1.8, -1, 1.5));
  for (let i = 0; i < 8; i++) { const f = fall(FOTOS[i], p, L, i * .2, 3.2, [.6, 1.5 + i * .3, 1.0]); f.position.x += Math.sin((L.lt - i * .2) * 4 + i) * 1.2; if (L.lt < i * .2) f.visible = false; }
  onN(781, lerp(12, 14, L.k), -.35, -.12, 44, -3); },
  [[0, 'paper', .5], [.4, 'paper', .4], [.8, 'paper', .4], [1.2, 'paper', .4]]);
// 40 «Mama hatte nichts mehr»: mamá triste, con las manos ocupadas (una arriba, la otra con ich)
shot(44.35, 'R', null, L => { amb('lila'); tramo(L, 1192, 1199, { expr: n => n === 1199 ? 'sad' : 'neutral' }); ichAt(1200, L, { expr: 'neutral' }); onN(1199, lerp(9, 8, L.k), .3, .03, 40, .6); },
  [[.1, 'sigh', .4]]);
// 41 «Nur noch mich»: mamá le mira con cariño; ich le sonríe
shot(45.61, 'C', null, L => { amb('lila'); tramo(L, 1194, 1199, { expr: n => n === 1199 ? 'warm' : 'neutral', pose: n => n === 1199 ? { headX: .4 } : {} }); ichAt(1200, L, { expr: 'smile', pose: { headX: -.45 } });
  orbit(CP(1200).add(V(0, 3, 0)), lerp(14, 12, L.k), -.3, .05, 40); },
  [[.1, 'heartbeat', .4]]);
// 42 «Deshalb schlief sie nie»: de noche, estrellas; mamá con los ojos abiertos, ojeras
shot(46.38, 'B', null, L => { amb('nacht'); tramo(L, 1192, 1199, { expr: n => n === 1199 ? 'tired' : 'sleepy', face: { eyes: 'closed' } }); ichAt(1200, L, { expr: 'relief', face: { eyes: 'closed' } }); mama.setFace({}); cara(mama, L.T, { eyes: 'half', mouth: 'flat', noBlink: true });
  onN(1199, lerp(8, 7, L.k), -.25, .04, 40, 1); },
  [[0, 'night_crickets', .5], [.3, 'wind_night', .4]]);
// 43 «Denn wenn der Obere einschläft»: alguien arriba cabecea y cierra los ojos
shot(47.52, 'I', null, L => { amb('nacht'); tramo(L, 520, 530, { expr: 'sleepy', skip: [525] }); const nod = Math.max(0, Math.sin(L.lt * 3)) * .5;
  hang(EX[3], 525, L, { expr: 'sleepy', pose: { headX: .2 + nod }, face: { eyes: L.lt > .6 ? 'closed' : 'half' } }); onN(525, lerp(8, 7, L.k), .3, .03, 40, 1); },
  [[.2, 'yawn', .5], [.8, 'breath_sleep', .4]]);
// 44 «öffnet sich seine Hand»: primer plano de la mano que se afloja (dedos que se abren); zoom lento
shot(49.10, 'Z', 'slow', L => { amb('nacht'); tramo(L, 520, 530, { pose: n => n === 524 ? (C.U[n] > 0 ? { aLe: .08 + L.k * .5 } : { aRe: .08 + L.k * .5 }) : {} });
  const n = 525, p = C.P[n], s = C.S[n]; const hy = p.y + (3.87 + 2.1) * s, hx = p.x + C.U[n] * 1.4; cm([hx + 2.6, hy + .4, p.z + 5.5, hx, hy, p.z + .6, 32], [hx + 2, hy + .2, p.z + 4.6, hx, hy, p.z + .6, 30], L.k); },
  []);
// 45 «Und damit ich keine Angst hatte»: de noche, ich mira hacia abajo, al vacío, con miedo
shot(50.27, 'W', null, L => { amb('nacht'); tramo(L, 1192, 1199); ichAt(1200, L, { expr: 'scared', pose: { headX: .5 } }); onN(1200, lerp(7, 6, L.k), .35, -.15, 40, 0); },
  [[.1, 'heartbeat', .6]]);
// 46 «drückte sie meine Hand dreimal»: las dos manos (la de mamá encima)
shot(51.83, 'F', null, L => { amb('nacht'); const b = manos(L, [52.4]); cm([b.x + 3, b.y + .6, b.z + 7, b.x, b.y + .3, b.z, 36], [b.x + 2.6, b.y + .4, b.z + 6.2, b.x, b.y + .3, b.z, 34], L.k); NB('3×', L, .5, 'gold', .27, 1.1); },
  [[.55, 'grab', .6]]);
// 47 «Ich.»: apretón 1
shot(53.37, 'C', 'punch', L => { amb('nacht'); const b = manos(L, [53.42]); cam([b.x - 2, b.y + .8, b.z + 5.4, b.x, b.y + .3, b.z, 34]); },
  [[.02, 'heartbeat', .7]]);
// 48 «Bin.»: mamá (cara), apretón 2
shot(53.83, 'C', 'punch', L => { amb('nacht'); tramo(L, 1194, 1199, { expr: n => n === 1199 ? 'warm' : 'sleepy', pose: n => n === 1199 ? { headX: .4 } : {} }); ichAt(1200, L, { expr: 'smile' }); onN(1199, 5.6, -.2, -.05, 36, 1.4); },
  [[.02, 'heartbeat', .7]]);
// 49 «Da.»: ich sonríe con lágrimas; apretón 3
shot(54.22, 'R', 'punch', L => { amb('nacht'); tramo(L, 1194, 1199); ichAt(1200, L, { expr: 'relief', pose: { headX: -.3 } }); tears(ich, L.T); onN(1200, 5, .2, .03, 36, .7); },
  [[.02, 'heartbeat', .7], [.2, 'sigh_happy', .4]]);
