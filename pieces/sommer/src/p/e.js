// ===== E: la confesión, el salto, la votación, el colegio y el final (272,2 – 364 s) =====
const top = (L, o = {}) => { put(emil, FBX, 15.85, -11 + (o.dz ?? 0), o.ry ?? 0); emil.root.position.y = 16.1; }   // Emil en la punta del trampolín
// 206 «„Es war nicht Leon.» Emil grita desde la punta del trampolín
shot(272.17, 'C', null, L => { fbSet({ c: fbp(0, 0, -12) }); top(L); pose(emil, L, { aLx: .6, aRx: 1.0, aLz: .4, aRz: .3, aRe: .8 }); shiver(emil, L.T, .4); talk(emil, L.T, 272.17, 273.1, 'shout'); face(emil, 6.4, L, { dy: -.6 }); }, [[.1, 'echo_shout', .5]]);
// 207 «Ich war's.» la multitud, de golpe en silencio; Leon levanta la cabeza
shot(273.23, 'Z', 'punch', L => { fbSet({ c: fbp(0, 0, 17) }); put(leon, FBX - 1, 0, 15.6, PI); applyPose(leon, { headX: -.55 }); cara(leon, L.T, { expr: 'shock', mouth: 'o' }); show(KOFFER, FBX + .6, 0, 16, 0, .8);
  for (let i = 0; i < 8; i++) kid(KIDS[i], FBX - 8 + i * 2.4, 18.5 + (i % 2) * 1.6, L, i, 'shock', { face: V(FBX, 20, -12) }); orb(L.k, fbp(-1, 3, 16), null, [11, PI - .3, -.05, 42], [10, PI - .25, -.05, 40]); }, [[0, 'gasp', .9]]);
// 208 «Ich habe ins falsche Glas geworfen.» Emil confiesa, con lágrimas
shot(274.01, 'C', null, L => { fbSet({ c: fbp(0, 0, -12) }); top(L); pose(emil, L, { aLx: .5, aRx: .5, aLz: .4, aRz: .4 }); talk(emil, L.T, 274.01, 275.4, 'sad'); tears(emil, L.T); face(emil, 5.6, L, { dy: -.6, side: .8 }); lbl('FALSCHES GLAS', clamp((L.lt - .5) / .3), 'red', .17); }, [[.2, 'sniff', .6]]);
// 209 «Fünf Jahre lang konnte ich nicht lesen.» Mama entre la multitud se lleva la mano a la boca
shot(275.62, 'S', null, L => { fbSet({ c: fbp(20, 0, 18) }); put(mama, FBX + 20, 0, 17, PI + .2); applyPose(mama, { headX: -.45, aRx: 2.3, aRe: 1.9, aRz: -.2 }); cara(mama, L.T, { expr: 'shock', mouth: 'o' }); for (let i = 0; i < 4; i++) kid(ELT[i + 2], FBX + 15 + i * 3.2, 19.5, L, i, 'stare', { face: V(FBX, 20, -12) });
  orb(L.k, fbp(20, 3.4, 17), null, [10, PI - .3, -.05, 42], [9, PI - .2, -.05, 40]); lbl('5 JAHRE', clamp((L.lt - .4) / .3), 'gold', .17); }, [[.2, 'gasp_f', .8]]);
// 210 «Jetzt kann ich's. Ein bisschen.» Emil, sonrisa pequeña, con los dedos «un poquito»
shot(277.07, 'C', null, L => { fbSet({ c: fbp(0, 0, -12) }); top(L); pose(emil, L, { aRx: 1.5, aRe: 1.2, aRz: -.2, aLz: .4 }); cara(emil, L.T, { expr: 'warm', mouth: L.lt < .7 ? 'talk' : 'smile' }); face(emil, 5.2, L, { dy: -.4 }); lbl('EIN BISSCHEN', clamp((L.lt - .8) / .3), 'tag', .17); }, [[.8, 'pling', .6]]);
// 211 «Vom Sprungturm klettert man nicht runter.» vértigo: mirada abajo desde la punta (el agua muy lejos)
shot(278.55, 'R', 'slow', L => { fbSet({ c: fbp(0, 0, -8) }); top(L); pose(emil, L, { headX: .6, aLz: .6, aRz: .6 }); fear(emil, L.T); cam([FBX + .6, 20, -14], [FBX + .4 * Math.sin(L.T * 3), 0, -3], lerp(56, 40, L.k)); DOF = 0; });
// 212 «So ist das Gesetz.» Leon asiente despacio desde abajo
shot(280.22, 'C', null, L => { fbSet({ c: fbp(0, 0, 17) }); put(leon, FBX - 1, 0, 15.6, PI); applyPose(leon, { headX: -.5 + Math.sin(L.T * 5) * .15 }); cara(leon, L.T, { expr: 'determined', mouth: 'flat' }); show(KOFFER, FBX + .6, 0, 16, 0, .8); face(leon, 5.4, L, { dy: -1.2 }); lbl('GESETZ', clamp((L.lt - .3) / .3), 'red', .17); }, [[.2, 'gavel', .6]]);
// 213 «Also hielt ich mir die Nase zu und sprang.» se tapa la nariz y salta
shot(281.17, 'W', null, L => { fbSet({ c: fbp(0, 0, -8) }); const k = clamp((L.lt - .6) / .9); put(emil, FBX, 16.1 + Math.sin(k * PI) * 1.2 - k * k * 17, -11 + k * 3, 0); pose(emil, L, { aRx: 2.2, aRe: 2.4, aRz: -.3, aLx: k > 0 ? 2.6 : .6, aLz: .4, lLx: k > 0 ? .4 : 0 }); cara(emil, L.T, { expr: 'determined', eyes: 'closed', mouth: 'flat' });
  cam([FBX + 14, 9, 2], [FBX, lerp(16.5, 7, L.k), -9], 46); }, [[.6, 'whoosh_down', .5], [.2, 'breath', .7]]);
// 214 «Es war der kleinste Platscher in der Geschichte des Freibads.» un chapuzón diminuto (tres gotitas)
shot(282.8, 'C', 'punch', L => { fbSet({ c: fbp(0, 0, -8) }); splash(fbp(0, -.4, -8), L, 0, 6, .4); cam([FBX + 2, 2.2, -1], [FBX, -.2, -8], 40); lbl('PLATSCH', clamp((L.lt - .1) / .3), 'cyan', .2, .5, .7); }, [[0, 'water_bloop', 1]]);
// 215 (cont.) los niños miran, desconcertados
shot(284.0, 'S', null, L => { fbSet({ c: fbp(0, 0, 14) }); for (let i = 0; i < 6; i++) { const c = KIDS[i + 6]; put(c, FBX - 6 + i * 2.4, 0, 15.6 + (i % 2), PI); applyPose(c, { headX: .2 }); cara(c, L.T + i, { expr: 'confused', mouth: 'flat' }); } orb(L.k, fbp(0, 2.8, 16), null, [12, PI, .04, 44], [11, PI - .1, .04, 42]); }, [[.2, 'cricket', .6]]);
// 216 «Ich kam hoch wie ein Korken.» Emil sale disparado a la superficie
shot(285.02, 'C', 'punch', L => { fbSet({ c: fbp(0, 0, -8) }); const s = emil.spec.scale, b = easeOut(clamp(L.lt / .4)); put(emil, FBX, -.45 - 2.7 * s - (1 - b) * 3 + Math.sin(L.T * 4) * .15, -8, 0); emil.blob.visible = false; pose(emil, L, { aLz: .5, aRz: .5 }); cara(emil, L.T, { expr: 'shock', mouth: 'o' }); splash(fbp(0, -.3, -8), L, .3, 20, .6); face(emil, 6, L, { dy: -.6 }); }, [[.3, 'cork_pop', 1]]);
// 217 «Kein Rettungsgerät.» el manguito naranja brillando al sol
shot(286.29, 'C', null, L => { fbSet({ c: fbp(0, 0, -8) }); const s = emil.spec.scale; put(emil, FBX, -.45 - 2.7 * s + Math.sin(L.T * 4) * .15, -8, .4); emil.blob.visible = false; pose(emil, L, { aLz: .55, aRz: .55 }); cara(emil, L.T, { expr: 'happy', mouth: 'smile' });
  POST.push(() => { emil.root.updateMatrixWorld(true); const p = emil.props.floats[0].getWorldPosition(V(0, 0, 0)); cam([p.x - 1.2, p.y + 1.4, p.z + 3], [p.x, p.y, p.z], 36); }); lbl('KEIN RETTUNGSGERÄT', clamp((L.lt - .1) / .3), 'red', .2, .5, .85); }, [[.1, 'rubber_squeak', .6]]);
// 218 «Das hat den Schwimmflügeln nur keiner gesagt.» Emil flota feliz, guiño
shot(287.26, 'S', null, L => { fbSet({ c: fbp(0, 0, -8) }); const s = emil.spec.scale; put(emil, FBX, -.45 - 2.7 * s + Math.sin(L.T * 3) * .2, -8, .3); emil.blob.visible = false; pose(emil, L, { aLz: .55, aRz: .55 }); cara(emil, L.T, { expr: 'happy', eyes: L.lt > .8 && L.lt < 1.2 ? 'wink' : 'happy', mouth: 'grin' });
  orb(L.k, fbp(0, .8, -8), null, [11, .2, .16, 42], [9.6, .3, .12, 40]); }, [[.2, 'water_slosh', .6]]);
// 219 «Die Hälfte der Kinder jubelte.» la mitad de los niños aplaude y salta
shot(288.98, 'W', null, L => { fbSet({ c: fbp(0, 0, 17) }); for (let i = 0; i < 12; i++) { const c = KIDS[i]; kid(c, FBX - 13 + i * 2.4, 16.5 + (i % 2) * 2, L, i, i < 6 ? 'cheer' : 'stare', { ry: PI }); }
  orb(L.k, fbp(0, 3, 17), null, [22, PI, .06, 46], [19, PI + .1, .05, 44]); lbl('HURRA!', clamp((L.lt - .1) / .3), 'gold', .17); }, [[.05, 'cheer', 1]]);
// 220 «Dann verstanden sie, was jetzt kommen würde.» las caras se les caen: ¡el colegio! (zoom lento)
shot(290.24, 'Z', 'slow', L => { fbSet({ c: fbp(0, 0, 17) }); for (let i = 0; i < 5; i++) { const c = KIDS[i + 2]; put(c, FBX - 4.8 + i * 2.4, 0, 16.6 + (i % 2) * .8, PI); applyPose(c, { aLx: .1, aRx: .1, headX: .1 }); cara(c, L.T + i, { expr: L.k > .3 ? 'shock' : 'happy', mouth: L.k > .3 ? 'o' : 'smile' }); }
  orb(L.k, fbp(0, 3, 17), null, [12, PI, .04, 44], [7, PI, .02, 40], easeIn); DOF = 0; lbl('SCHULE…', clamp((L.lt - 1.0) / .3), 'red', .2); });
// 221 «Fritzi ist fünf.» Fritzi en bañador, primer plano: 5
shot(292.08, 'C', null, L => { fbSet({ c: fbp(8, 0, 17) }); put(fritzi, FBX + 8, 0, 16.4, PI); pose(fritzi, L, { aLx: .3, aRx: .3, headX: -.2 }); cara(fritzi, L.T, { expr: 'happy', mouth: 'open_smile' }); face(fritzi, 4.4, L, { dy: -.4 }); lbl('FRITZI', clamp((L.lt - .1) / .3), 'gold', .17); lbl('5', clamp((L.lt - .5) / .3), 'num', .25); }, [[.2, 'pop', .6]]);
// 222 «Sie hat noch nie einen Pullover gesehen.» Fritzi mira un jersey de lana (en manos de su padre) sin entender
shot(293.12, 'S', null, L => { fbSet({ c: fbp(8, 0, 17) }); put(fritzi, FBX + 8, 0, 16.4, PI - .6); pose(fritzi, L, { headX: -.3, aRx: .8, aRe: 1.2 }); cara(fritzi, L.T, { expr: 'confused', mouth: 'o' });
  const p = ELT[3]; put(p, FBX + 6, 0, 14, .6); pose(p, L, { aLx: 1.4, aRx: 1.4, aLe: .4, aRe: .4 }); cara(p, L.T, { expr: 'happy', mouth: 'smile' }); POST.push(() => { const h = handW(p, 'L').lerp(handW(p, 'R'), .5); show(PULLI, h.x, h.y + .4, h.z, .6, 1); });
  orb(L.k, fbp(7.2, 3, 15.4), null, [10, PI - 1.3, .1, 42], [9, PI - 1.2, .08, 40]); lbl('PULLOVER?', clamp((L.lt - .4) / .3), 'q', .2); }, [[.3, 'hmm', .7]]);
// 223 «Sie rief: „Mach's nicht, Stubenhocker!“» Fritzi grita con las manos alrededor de la boca
shot(294.69, 'C', null, L => { fbSet({ c: fbp(8, 0, 17) }); put(fritzi, FBX + 8, 0, 16.4, PI); pose(fritzi, L, { aLx: 2.2, aRx: 2.2, aLz: -.5, aRz: -.5, aLe: 1.8, aRe: 1.8, headX: -.3 }); talk(fritzi, L.T, 295.3, 296.4, 'shout');
  face(fritzi, 4.6, L, { dy: -.4 }); lbl('MACH\'S NICHT!', clamp((L.lt - .6) / .25), 'red', .17); }, [[.6, 'scream_girl', .5]]);
// 224 «Meiner Mama fiel die erste Tasse Kaffee runter,» la taza cae a cámara lenta
shot(296.35, 'W', null, L => { fbSet({ c: fbp(20, 0, 17) }); put(mama, FBX + 20, 0, 17, PI + .2); applyPose(mama, { aRx: .9, aRe: .8, aLx: 2.0, aLe: 2.0, headX: -.3 }); cara(mama, L.T, { expr: 'shock', mouth: 'o' });
  const k = clamp(L.lt / 1.5); POST.push(() => { const h = handW(mama); show(TASSE, h.x, lerp(h.y, .3, k * k), h.z + k * .5, 0, .9); TASSE.rotation.z = k * 2.4; }); cam([FBX + 16.4, 3.4, 9.6], [FBX + 20, 2.0, 16.4], 46); }, [[.1, 'whoosh_soft', .4]]);
// 225 «die sie je ausgetrunken hätte.» se rompe en el suelo; Mama sonríe con lágrimas
shot(297.9, 'C', 'punch', L => { fbSet({ c: fbp(20, 0, 17) }); put(mama, FBX + 20, 0, 17, PI + .2); applyPose(mama, { aLx: 2.2, aRx: 2.2, aLe: 2.2, aRe: 2.2, aLz: -.3, aRz: -.3 }); cara(mama, L.T, { expr: 'happy', eyes: 'cry', mouth: 'smile' }); tears(mama, L.T);
  splash(fbp(20, .2, 15.6), L, 0, 14, .3); face(mama, 5.6, L, { dy: -.6 }); }, [[0, 'porcelain_break', 1]]);
// 226 «Und Leon packte sein Handtuch wieder aus.» Leon despliega la toalla al sol
shot(299.84, 'S', null, L => { fbSet({ c: fbp(-1, 0, 16) }); put(leon, FBX - 1, 0, 15.6, PI * .8); pose(leon, L, { aLx: 1.4, aRx: 1.4, aLe: .2, aRe: .2, aLz: .4, aRz: .4 }); grin(leon, L.T); POST.push(() => { const h = handW(leon, 'L').lerp(handW(leon, 'R'), .5); show(TUCH, h.x, h.y - .4, h.z, PI * .8, 1); TUCH.rotation.x = PI / 2; TUCH.scale.set(lerp(.5, 1.2, L.k), 1, 1); });
  orb(L.k, fbp(-1, 3, 15.6), null, [12, PI * .8 + .1, .06, 44], [10.5, PI * .8, .05, 42]); }, [[.2, 'cloth', .9]]);
// 227 «Er schaute mich lange an.» Leon mira hacia el agua, serio
shot(301.47, 'C', null, L => { fbSet({ c: fbp(0, 0, 14) }); put(leon, FBX - .5, 0, 13.6, PI); pose(leon, L, { headX: .2 }); cara(leon, L.T, { expr: 'neutral', mouth: 'flat' }); face(leon, 5.6, L, { dy: -.6 }); }, [[.2, 'water_slosh', .3]]);
// 228 «„Fünf Jahre, Stubenhocker.“» Leon con media sonrisa
shot(302.5, 'C', null, L => { fbSet({ c: fbp(0, 0, 14) }); put(leon, FBX - .5, 0, 13.6, PI); pose(leon, L, { aRx: .6, aRe: 1.2 }); talk(leon, L.T, 302.5, 303.7, 'smug'); face(leon, 5, L, { dy: -.6, side: .6 }); lbl('5 JAHRE', clamp((L.lt - .2) / .3), 'gold', .17); }, [[.2, 'pling', .4]]);
// 229 «„Ich weiß.“» Emil en el agua se ríe
shot(303.88, 'C', null, L => { fbSet({ c: fbp(0, 0, 10) }); const s = emil.spec.scale; put(emil, FBX - .4, -.45 - 2.7 * s + Math.sin(L.T * 3) * .15, 9.4, 0); emil.blob.visible = false; pose(emil, L, { aLz: .55, aRz: .55 }); laughF(emil, L.T); face(emil, 5.2, L, { dy: -.6 }); }, [[.1, 'laugh_m', .6]]);
// 230 «„Gut, dass ich das Buch hatte.“» Leon levanta el libro y guiña
shot(304.48, 'C', null, L => { fbSet({ c: fbp(0, 0, 14) }); put(leon, FBX - .5, 0, 13.6, PI); pose(leon, L, { aRx: 2.0, aRe: .9 }); POST.push(() => { const h = handW(leon); show(BUCH, h.x, h.y + .9, h.z, PI, .8); }); cara(leon, L.T, { expr: 'smug', eyes: L.lt > .5 ? 'wink' : undefined, mouth: 'grin' }); face(leon, 5.4, L, { dy: -.4 }); }, [[.5, 'pling', .6]]);
// 231 «Am ersten September stand ich als Erster in der Schlange.» la cola, Emil delante con su fiambrera: 1. SEPTEMBER
shot(305.62, 'W', null, L => { sgSet(0, 0); put(emil, SGX - .4, 0, -.6, PI); pose(emil, L, { aRx: .4 }); cara(emil, L.T, { expr: 'determined', mouth: 'smile' }); POST.push(() => { const h = handW(emil); show(BROT, h.x, h.y - .5, h.z, 0, .5); }); queue(L, 14, 2.4, 0, { x: -.4, gap: 2.4 });
  orb(L.k, sgp(-.4, 3, 6), null, [26, -1.1, .3, 46], [23, -1.0, .26, 44]); lbl('1. SEPTEMBER', clamp((L.lt - .2) / .3), 'gold', .17); }, [[.1, 'kids_chatter', .6]]);
// 232 (cont.) Emil detrás de la toalla de rayas (cabina): se mete
shot(306.65, 'S', null, L => { sgSet(0, 0); walk(emil, L, SGX + 8, -1, PI / 2 + .3, 2.2, 0, 'determined'); orb(L.k, sgp(10, 3.4, -2), null, [14, .3, .1, 44], [12, .2, .08, 42]); }, [[.1, 'cloth', .7]]);
// 233 «Zwei leere Gläser.» los dos tarros vacíos
shot(307.68, 'C', null, L => { sgSet(0, 0); cam([SGX, 5.2, lerp(9, 8, L.k)], [SGX, 3.8, -4], 46); lbl('0', clamp((L.lt - .2) / .3), 'num', .17, .3); lbl('0', clamp((L.lt - .3) / .3), 'num', .17, .7); }, [[.2, 'glass_rattle', .4]]);
// 234 «Ich las beide. Laut.» Emil lee en voz alta señalando las etiquetas
shot(308.9, 'C', null, L => { sgSet(0, 0); put(emil, SGX, 0, -.6, PI); pose(emil, L, { aRx: 1.5, aRe: .2, aRz: Math.sin(L.T * 3) * .5 }); talk(emil, L.T, 308.9, 310, 'determined');
  POST.push(() => { const h = hp(emil); cam([h.x + 1.4, h.y + .6, h.z - 6.4], [h.x, h.y - .4, h.z], 40); }); }, [[.2, 'whisper', .4]]);
// 235 «Zweimal.» 2×
shot(309.8, 'C', 'punch', L => { sgSet(0, 0); put(emil, SGX, 0, -.6, PI); pose(emil, L, { aRx: 2.4, aRe: .4, aRz: -.2 }); cara(emil, L.T, { expr: 'smug', mouth: 'smile' }); orb(L.k, sgp(0, 3, -.6), null, [7, PI + .6, .1, 42], [6.4, PI + .5, .08, 40]); lbl('2×', clamp(L.lt / .2), 'num', .2); }, [[0, 'pop', .7]]);
// 236 «Dann warf ich meinen Stein ins richtige.» la piedra cae en BEREIT, cámara lenta
shot(310.68, 'C', null, L => { sgSet(0, 0); const q = fallStone(0, sgp(2.6, 7.4, -4), sgp(2.6, 3.0, -4), L, .2, .7); SG.JR.set(L.lt > .9 ? 1 / 120 : 0); cam([SGX + 2.8, 5.3, 2.6], [SGX + 2.6, 4.4, -4], 34); lbl('BEREIT ✓', clamp((L.lt - .9) / .3), 'green', .17); }, [[.9, 'pebble_drop', 1]]);
// 237 «Hundertsechsundneunzig Kinder kamen nach mir.» la cola larguísima: 196
shot(311.88, 'W', null, L => { sgSet(0, .3); queue(L, 30, .6, 0, { gap: 2.2 }); orb(L.k, sgp(0, 3, 22), null, [44, -1.25, .3, 50], [40, -1.15, .26, 48]); lbl('196', clamp((L.lt - .2) / .3), 'num', .17); }, [[.1, 'kids_chatter', .8]]);
// 238 (cont.) uno tras otro echan la piedra en BEREIT
shot(312.9, 'C', null, L => { sgSet(0, .4); voter(KIDS[5], 'R', L, 1, .35); queue(L, 6, 2.4, 6, { x: 2.6 }); orb(L.k, sgp(2.4, 4, -2), null, [10, -1.2, .14, 42], [9, -1.1, .12, 40]); }, [[.35, 'pebble_drop', .9]]);
// 239 «Und jedes einzelne schaute auf das linke Glas.» los niños miran de reojo el tarro de la izquierda
shot(314.1, 'S', null, L => { sgSet(0, .5); for (let i = 0; i < 4; i++) { const c = KIDS[i + 12]; put(c, SGX + 1 + i * 1.6, 0, -.2 - i * .1, PI - .6); applyPose(c, { headY: .7, headX: -.15 }); cara(c, L.T + i, { expr: 'sus', eyes: 'side_l', mouth: 'flat' }); }
  cam([SGX + 2.6, 5.6, -7.0], [SGX + 3.4, 3.4, -.4], 42); }, [[.2, 'tension_str', .5]]);
// 240 «Keiner tat es.» otra piedra a BEREIT
shot(315.76, 'C', null, L => { sgSet(0, .7); voter(KIDS[20], 'R', L, 2, .3); orb(L.k, sgp(2.4, 4, -2), null, [9, -.6, .14, 42], [8, -.5, .12, 40]); }, [[.3, 'pebble_drop', .9]]);
// 241 «Alle wollten, dass es ein unbekanntes Kind gibt.» la estatua con niños dejando flores
shot(316.69, 'W', null, L => { stSet(); for (let i = 0; i < 5; i++) { const a = -.9 + i * .45, c = KIDS[i + 22]; kid(c, STX + Math.sin(a) * 6.4, Math.cos(a) * 6.4, L, i, 'idle', { ry: a + PI, expr: 'warm' }); } orb(L.k, stp(0, 5, 0), null, [22, .3, .1, 46], [19, .2, .08, 44]); }, [[.2, 'birds', .5]]);
// 242 «Aber keiner wollte es sein.» los niños se dan la vuelta y se van
shot(318.78, 'S', null, L => { stSet(); for (let i = 0; i < 5; i++) { const c = KIDS[i + 22]; walk(c, L, STX - 6 + i * 3, 5, (i - 2) * .3, 2.2, i, 'neutral'); } orb(L.k, stp(0, 5, 0), null, [20, .0, .1, 46], [18, .1, .08, 44]); }, [[.1, 'steps', .7]]);
// 243 «Bereit: hundertsiebenundneunzig.» el tarro BEREIT lleno hasta arriba: 197
shot(319.74, 'Z', 'punch', L => { sgSet(0, 1); orb(L.k, sgp(2.6, 4.4, -4), null, [9, -.15, .12, 38], [8, -.1, .1, 38]); lbl('BEREIT', clamp(L.lt / .2), 'green', .17); lbl('197', clamp((L.lt - .4) / .3), 'num', .25); }, [[0, 'cash_reg', .7], [.4, 'ding_reveal', .8]]);
// 244 «Nicht bereit: keiner.» el tarro NICHT BEREIT vacío: 0
shot(321.33, 'C', 'punch', L => { sgSet(0, 1); orb(L.k, sgp(-2.6, 4.4, -4), null, [9, .15, .12, 38], [8, .1, .1, 38]); lbl('NICHT BEREIT', clamp(L.lt / .2), 'red', .17, .5, .85); lbl('0', clamp((L.lt - .3) / .3), 'num', .25); }, [[0, 'boing', .6]]);
// 245 «Auf der Tafel am Tor stand:» la pizarra, un niño escribe con tiza
shot(322.18, 'S', null, L => { sgSet(0, 1); SG.PZ.write('MORGEN', ''); put(KIDS[9], SGX - 9.2, 0, -3.4, PI + .35); pose(KIDS[9], L, { aRx: 2.3, aRe: .3, aRz: Math.sin(L.T * 9) * .2 }); cara(KIDS[9], L.T, { expr: 'happy', mouth: 'smile' }); cam([SGX - 4.6, 5.4, 1.2], [SGX - 9.4, 5.0, -6.2], 42); }, [[.2, 'chalk', 1]]);
// 246 «„Morgen beginnt die Schule.“» la pizarra: MORGEN BEGINNT DIE SCHULE; los niños saltan, confeti
shot(323.63, 'F', 'punch', L => { sgSet(0, 1); SG.PZ.write('MORGEN', 'SCHULE!'); for (let i = 0; i < 8; i++) kid(KIDS[(i * 3) % 34], SGX - 12 + i * 3, 3 + (i % 2) * 2.4, L, i, 'cheer', { ry: 0 }); confetti(sgp(-6, 5, 0), L.t0, L.T, 80);
  orb(L.k, sgp(-6, 4.6, -3), null, [22, .3, .12, 46], [19, .25, .1, 44]); }, [[0, 'cheer', 1], [.2, 'party_horn', .8]]);
// 247 «Dann zog die erste Wolke seit fünf Jahren vor die Sonne.» una sombra cubre el pueblo; todos miran arriba
shot(324.97, 'W', null, L => { stSet(); sun.intensity *= lerp(1, .25, easeInOut(L.k)); hemi.intensity *= lerp(1, .7, L.k); for (let i = 0; i < 8; i++) { const c = KIDS[i + 4]; kid(c, STX - 10 + i * 2.8, 10 + (i % 2) * 2, L, i, 'stare', { face: V(STX, 60, -100) }); applyPose(c, { headX: -.55 }); cara(c, L.T + i, { expr: 'shock', mouth: 'o' }); }
  orb(L.k, stp(0, 4, 10), null, [20, .0, .05, 46], [18, .0, .04, 44]); lbl('WOLKE', clamp((L.lt - .5) / .3), 'tag', .17); }, [[.1, 'wind_rise', .8]]);
// 248 (cont.) la nube cruza delante del sol (cielo)
shot(326.2, 'S', null, L => { stSet(); sun.intensity *= .3; cam([STX, 3, 20], [STX - 20 + L.k * 20, 80, -150], 50); }, [[.2, 'thunder_far', .4]]);
// 249 «Und jeder Baum in der Stadt ließ auf einmal seine Blätter los.» lluvia de hojas sobre la plaza
shot(327.37, 'F', null, L => { stSet(); leafFall(stp(0, 0, 8), L, 0, 160, 28); LEAVES.forEach(l => l.scale.setScalar(lerp(1, .55, clamp(L.lt / 1)))); for (let i = 0; i < 6; i++) kid(KIDS[i + 12], STX - 8 + i * 3.2, 10, L, i, 'cheer', { ry: 0 });
  orb(L.k, stp(0, 5, 8), null, [22, .2, .08, 46], [19, .1, .06, 44]); }, [[.05, 'leaves', 1], [.3, 'wind_trees', .8]]);
// 250 (cont.) hojas cayendo sobre el Schultor y la escuela
shot(328.5, 'C', null, L => { sgSet(0, 1); leafFall(sgp(0, 0, -6), L, -1, 160, 30); LEAVES.forEach(l => l.scale.setScalar(.55)); orb(L.k, sgp(0, 6, -14), null, [30, .1, .1, 48], [27, .0, .08, 46]); }, [[.1, 'leaves', .8]]);
// 251 «Es gibt dreißig Stühle, und alle schauen in dieselbe Richtung.» el aula de verdad, llena de niños sentados
shot(329.6, 'I', null, L => { use('KL'); inside(1.05, 50, 'school'); KL.SEATS.slice(0, 24).forEach(([x, z], i) => { if (i === 7) return; const c = KIDS[i]; sit(c, KLX + x, 2.25, z, PI, L, { aLx: 1.2, aRx: 1.2, aLe: 1.2, aRe: 1.2, headX: Math.sin(L.T + i) * .1 }); cara(c, L.T + i, { expr: 'happy', mouth: 'smile' }); });
  cam([KLX + lerp(-6, 6, L.k), 9, -14.5], [KLX, 2.6, 4], 50); lbl('30', clamp((L.lt - .2) / .3), 'num', .17); }, [[.2, 'classroom', .8]]);
// 252 (cont.) la fila de sillas, todas mirando a la pizarra
shot(330.9, 'S', null, L => { use('KL'); inside(1.05, 50, 'school'); KL.SEATS.slice(0, 24).forEach(([x, z], i) => { if (i === 7) return; const c = KIDS[i]; sit(c, KLX + x, 2.25, z, PI, L, { aLx: 1.2, aRx: 1.2, aLe: 1.2, aRe: 1.2 }); cara(c, L.T + i, { expr: 'happy', mouth: 'smile' }); });
  cam([KLX - 21, 6, lerp(14, 10, L.k)], [KLX + 6, 3, -12], 46); }, [[.2, 'chair_roll', .5]]);
// 253 «Es gibt einen Tisch mit meinem Namen drauf.» Emil sentado ante su tarjeta EMIL
shot(332.22, 'C', null, L => { use('KL'); inside(1.05, 50, 'school'); sit(emil, KLX - 3, 2.25, -2.8 + 2.4, PI, L, { aLx: 1.2, aRx: 1.2, aLe: 1.3, aRe: 1.3 }); emil.props.hat.visible = true; cara(emil, L.T, { expr: 'happy', eyes: 'down', mouth: 'smile' });
  cam([KLX - 3 + 1.6, 9.4, -5.4], [KLX - 3, 3.6, -1.2], 40); }, [[.2, 'ding_soft', .7]]);
// 254 «Und ich kann ihn lesen.» E-M-I-L: sonrisa enorme
shot(333.89, 'C', 'punch', L => { use('KL'); inside(1.05, 50, 'school'); sit(emil, KLX - 3, 2.25, -.4, PI, L, { aLx: 2.6, aRx: 2.6, aLz: .3, aRz: .3, aLe: .3, aRe: .3 }); laughF(emil, L.T); POST.push(() => { const h = hp(emil); cam([h.x + 2.2, h.y + 3.6, h.z - 4.6], [h.x, h.y - .2, h.z], 40); }); lbl('EMIL', clamp(L.lt / .2), 'gold', .17); }, [[0, 'sparkle', .8]]);
// 255 «Leon brachte sein Buch selbst zum Rückgabeschlitz.» Leon en el pasillo mete el libro en el buzón
shot(334.87, 'W', null, L => { use('FL'); inside(1, 50, 'school'); put(leon, FLX - 4, 0, -6.2, PI); const k = clamp(L.lt / 1.6); pose(leon, L, { aRx: lerp(1.2, 1.8, k), aRe: .3, aLx: .3 }); grin(leon, L.T); POST.push(() => { const h = handW(leon); show(BUCH, lerp(h.x, FLX - 4, k), lerp(h.y + .6, 5.7, k), lerp(h.z, -8.6, k * k), 0, .6); BUCH.rotation.x = -PI / 2 * k; });
  orb(L.k, V(FLX - 4, 4.6, -6.5), null, [11, .7, .06, 42], [9.6, .6, .05, 40]); }, [[.2, 'steps', .5]]);
// 256 (cont.) el libro desaparece en la ranura RÜCKGABE: plof
shot(336.1, 'C', 'punch', L => { use('FL'); inside(1, 50, 'school'); const k = clamp(L.lt / .6); show(BUCH, FLX - 4, 5.7, lerp(-7.4, -9.4, k), 0, .6); BUCH.rotation.x = -PI / 2; cam([FLX - 3.4, 6.4, -3.2], [FLX - 4, 5.6, -8.6], 36); }, [[.4, 'book_thud', 1]]);
// 257 «Die Bibliothekarin rechnete die Strafe aus:» la bibliotecaria con una calculadora enorme
shot(337.19, 'S', null, L => { use('FL'); inside(1, 50, 'school'); put(biblio, FLX + 9, 0, -4.6, 0); pose(biblio, L, { aLx: 1.2, aRx: 1.0 + Math.sin(L.T * 14) * .2, aLe: 1.2, aRe: 1.2, headX: .3 }); cara(biblio, L.T, { expr: 'determined', eyes: 'down', mouth: 'flat' });
  orb(L.k, V(FLX + 9, 4.4, -4.6), null, [9, .2, .1, 42], [8, .1, .08, 40]); }, [[.1, 'calculator', .9]]);
// 258 «hundertsiebenundachtzig Euro.» el papel MAHNUNG 187 €
shot(338.93, 'Z', 'punch', L => { use('FL'); inside(1, 50, 'school'); show(GELD, FLX + 9, 4.6, -1.4, 0, 1.6); cam([FLX + 9, 4.8, 2], [FLX + 9, 4.6, -1.4], 36); lbl('187 €', clamp((L.lt - .2) / .3), 'red', .2); }, [[.1, 'cash_reg', 1]]);
// 259 «Dann musste sie sich hinlegen.» la bibliotecaria se desmaya tumbada detrás del mostrador
shot(340.76, 'S', null, L => { use('FL'); inside(1, 50, 'school'); const k = easeIn(clamp(L.lt / .5)); put(biblio, FLX + 9, 0, -5, 0); biblio.root.rotation.order = 'YXZ'; biblio.root.rotation.set(-PI / 2 * k, 0, 0); cara(biblio, L.T, { expr: 'tired', eyes: 'closed', mouth: 'o' }); biblio.blob.visible = false;
  orb(L.k, V(FLX + 9, 1.5, -6.5), null, [11, PI + .4, .75, 44], [10, PI + .3, .7, 42]); }, [[.4, 'thud', .8]]);
// 260 «Herr Kühne hat bezahlt.» Kühne pone billetes sobre el mostrador
shot(341.91, 'C', null, L => { use('FL'); inside(1, 50, 'school'); put(kuehne, FLX + 8, 0, 0, PI); pose(kuehne, L, { aRx: 1.4, aRe: .5, lean: .1 }); grin(kuehne, L.T); show(GELD, FLX + 8.6, 4.3, -1.8, 0, 1); GELD.rotation.x = -PI / 2;
  orb(L.k, V(FLX + 8, 4.4, -.6), null, [12, -.6, .14, 44], [11, -.5, .12, 42]); lbl('BEZAHLT', clamp((L.lt - .3) / .3), 'green', .17); }, [[.2, 'coins', .9]]);
// 261 «Er meinte, das sei das Mindeste.» Kühne, humilde, se quita el gorro
shot(342.94, 'C', null, L => { use('FL'); inside(1, 50, 'school'); put(kuehne, FLX + 8, 0, 0, PI + .5); pose(kuehne, L, { aRx: 2.6, aRe: 1.2, headX: .2 }); cara(kuehne, L.T, { expr: 'warm', eyes: 'happy', mouth: 'smile' }); face(kuehne, 5.4, L, { dy: -.4 }); }, [[.2, 'aww', .5]]);
// 262 «Leon bekam das zweite Buch:» Leon recibe el segundo libro, feliz
shot(344.38, 'W', null, L => { use('FL'); inside(1, 50, 'school'); put(leon, FLX + 6, 0, -1, -.6); pose(leon, L, { aLx: 2.0, aRx: 2.0, aLe: .8, aRe: .8 }); laughF(leon, L.T); POST.push(() => { const h = handW(leon, 'L').lerp(handW(leon, 'R'), .5); show(BUCH2, h.x, h.y + .9, h.z, -.6, .8); });
  orb(L.k, V(FLX + 6, 4, -1), null, [10, -.6, .1, 42], [9, -.5, .08, 40]); }, [[.2, 'sparkle', .8]]);
// 263 «„Noch mehr Tiere im Winter“.» la portada del segundo libro
shot(345.8, 'C', null, L => { use('FL'); inside(1, 50, 'school'); show(BUCH2, FLX + 6, 5, -1, 0, 1.4); cam([FLX + 6.2, 5.3, 3.4], [FLX + 6, 5, -1], 34); lbl('NOCH MEHR TIERE IM WINTER', clamp((L.lt - .2) / .3), 'cyan', .17, .5, .75); }, [[.2, 'ding_soft', .7]]);
// 264 «Und ich trage immer noch meine Schwimmflügel.» Emil en clase con los manguitos
shot(346.98, 'S', null, L => { use('KL'); inside(1.05, 50, 'school'); sit(emil, KLX - 3, 2.25, -.4, PI, L, { aLx: 1.2, aRx: 1.2, aLe: 1.3, aRe: 1.3 }); cara(emil, L.T, { expr: 'smug', mouth: 'smile' }); POST.push(() => { const h = hp(emil); cam([h.x + 4.6, h.y + 3.4, h.z - 3.6], [h.x, h.y - .4, h.z], 40); }); }, [[.2, 'rubber_squeak', .5]]);
// 265 «Da passen super Stifte rein.» lápices metidos en los manguitos
shot(348.44, 'C', 'punch', L => { use('KL'); inside(1.05, 50, 'school'); sit(emil, KLX - 3, 2.25, -.4, PI, L, { aLx: 1.2, aRx: 1.2, aLe: 1.3, aRe: 1.3 }); grin(emil, L.T); POST.push(() => { emil.root.updateMatrixWorld(true); const p = emil.props.floats[1].getWorldPosition(V(0, 0, 0)); STIFTE.forEach((s, i) => { s.visible = true; s.position.copy(p).add(V(-.4 + i * .25, .6, .2 - i * .1)); s.rotation.set(0, 0, -.3 + i * .2); }); cam([p.x + 2.4, p.y + 1, p.z - 2.6], [p.x, p.y + .3, p.z], 36); }); }, [[0, 'pop', .6]]);
// 266 «Geh zurück zum allerersten Bild.» rebobinado: vuelve la primera imagen (con efecto de cinta)
shot(349.57, 'R', null, L => { sgSet(.18, .55); queue(L, 9, 2.6, 2, { x: -3.2 }); voter(KIDS[0], 'R', { ...L, lt: .1 }, 0, .55); orb(0, sgp(1.4, 4.4, -3), null, [26, .05, .2, 46], [26, .05, .2, 46]); grade.uniforms.sepia.value = .25;
  FX2D.push(c => { c.save(); c.fillStyle = 'rgba(255,255,255,.08)'; for (let y = (L.T * 900) % 40; y < H; y += 40) c.fillRect(0, y, W, 3); c.font = `700 90px ${FONT}`; c.fillStyle = '#ffffff'; c.strokeStyle = '#000'; c.lineWidth = 14; c.textAlign = 'left'; c.strokeText('◀◀', 70, 220); c.fillText('◀◀', 70, 220); c.restore(); }); }, [[0, 'rewind', 1]]);
// 267 «Schau auf das linke Glas.» zoom al tarro de la izquierda en esa primera imagen
shot(351.12, 'Z', null, L => { sgSet(.18, .55); orb(L.k, sgp(-2.6, 4.4, -4), null, [16, .05, .12, 40], [7, .02, .08, 36], easeInOut); }, [[.1, 'zoom_in', .7]]);
// 268 «Du konntest es lesen. Ich nicht.» la etiqueta NICHT BEREIT, nítida
shot(352.29, 'C', 'slow', L => { sgSet(.18, .55); cam([SGX - 2.6, 4.5, lerp(3.2, 2.0, L.k)], [SGX - 2.6, 4.45, -4], 32); DOF = 0; });
// 269 «Jetzt ist Dezember.» el Schultor nevado, nieve cayendo
shot(353.67, 'B', null, L => { sgSet(.0, .0); winter(); SG.SN.visible = true; SG.PZ.write('DEZEMBER', ''); orb(L.k, sgp(0, 5, -4), null, [26, .2, .12, 46], [22, .1, .1, 44]); lbl('DEZEMBER', clamp((L.lt - .2) / .3), 'cyan', .17); }, [[.2, 'wind', .7], [.1, 'snow_steps', .3]]);
// 270 «Seit fünf Wochen sind Winterferien.» la pizarra: WINTERFERIEN · WOCHE 5
shot(354.76, 'S', null, L => { sgSet(.0, .0); winter(); SG.SN.visible = true; SG.PZ.write('WINTER', 'WOCHE 5'); cam([SGX - 7.6, 5.6, lerp(1.4, .2, L.k)], [SGX - 9.4, 5.2, -6.2], 38); lbl('5 WOCHEN', clamp((L.lt - .4) / .3), 'gold', .17); }, [[.3, 'chalk', .8]]);
// 271 «Und irgendjemand stimmt immer wieder mit Nicht bereit.» el tarro NICHT BEREIT en la nieve, con una sola piedra; zoom lento
shot(356.22, 'Z', 'slow', L => { sgSet(1 / 120, .9); winter(); SG.SN.visible = true; cam([SGX - 2.6 + .2, lerp(5.0, 4.3, L.k), lerp(6.6, 2.4, easeIn(L.k))], [SGX - 2.6, 3.4, -4], 36); DOF = 0; });
// 272 «Ich bin's nicht.» Emil con bufanda y manguitos niega con la cabeza
shot(358.65, 'C', null, L => { sgSet(1 / 120, .9); winter(); SG.SN.visible = true; put(emil, SGX - 1, 0, 2, .2); pose(emil, L, { headY: Math.sin(L.T * 12) * .4 }); show(SCHAL, 0, 0, 0); attach(SCHAL, emil.neck, [0, .1, 0]); cara(emil, L.T, { expr: 'smug', mouth: 'smile' }); face(emil, 5.4, L, { dy: -.4 }); }, [[.1, 'snow_crunch', .5]]);
// 273 «Ich habe zweimal nachgeschaut.» Emil señala los dos tarros, uno y otro
shot(359.32, 'C', null, L => { sgSet(1 / 120, .9); winter(); SG.SN.visible = true; put(emil, SGX, 0, -.4, PI); attach(SCHAL, emil.neck, [0, .1, 0]); pose(emil, L, { aRx: 1.6, aRe: .1, aRz: L.lt < .6 ? .5 : -.5, headY: L.lt < .6 ? .5 : -.5 }); cara(emil, L.T, { expr: 'sus', mouth: 'flat' });
  cam([SGX + 4.4, 5.0, -2.8], [SGX, 3.4, -.8], 44); lbl('2×', clamp((L.lt - .3) / .3), 'num', .17); }, [[.2, 'tick', .5], [.7, 'tick', .5]]);
// 274 «Leon sagt, er hat noch nie Schnee gesehen.» Leon con la corona nevada, boca abierta, atrapando copos
shot(360.53, 'F', null, L => { sgSet(1 / 120, .9); winter(); SG.SN.visible = true; put(leon, SGX + 3, 0, 4, -.3); pose(leon, L, { headX: -.45, aLx: 1.3, aRx: 1.3, aLz: .4, aRz: .4, aLe: .4, aRe: .4 }); cara(leon, L.T, { expr: 'shock', eyes: 'up', mouth: 'open_smile' }); attach(SCHAL2, leon.neck, [0, .1, 0]);
  face(leon, 5.4, L, { dy: -.2 }); }, [[.2, 'wonder', .8]]);
// 275 «Er schaut ihn sich immer noch an.» los dos en la nieve, de espaldas, mirando caer los copos; la cámara se aleja
shot(362.23, 'B', null, L => { sgSet(1 / 120, .9); winter(); SG.SN.visible = true; put(leon, SGX + 1.5, 0, 6, PI + .2); put(emil, SGX - 1.5, 0, 6, PI - .2); attach(SCHAL, emil.neck, [0, .1, 0]); attach(SCHAL2, leon.neck, [0, .1, 0]);
  pose(leon, L, { headX: -.5 }); pose(emil, L, { headX: -.3 }); orb(L.k, sgp(0, 3, 6), null, [10, .0, .15, 44], [22, .05, .25, 46], easeOut); }, [[.2, 'lullaby', .4]]);
