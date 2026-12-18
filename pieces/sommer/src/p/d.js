// ===== D: los tarros a la luz de la luna, la verdad, la cocina, la noche sin dormir y la subida (189,3 – 272,2 s) =====
// 144 «Darüber wollte ich lieber nicht nachdenken.» Emil sacude la cabeza y sigue andando
shot(189.28, 'W', null, L => { stSet({ night: true, c: stp(8, 0, 22) }); walk(emil, L, STX + 8, 22, .4, 1.8, 0, 'worried'); pose(emil, L, { ...walkP(L.T, 0), headY: Math.sin(L.T * 14) * .5 }); cara(emil, L.T, { expr: 'worried', eyes: 'closed', mouth: 'grimace' });
  orb(L.k, stp(9, 2.8, 23), null, [11, .3, .08, 42], [10, .4, .06, 40]); }, [[.2, 'shiver', .6]]);
// 145 «Denn vor mir lag das Schultor.» el portón de la escuela de noche, luna detrás
shot(190.78, 'Z', null, L => { sgSet(.3, .9, { night: true }); put(emil, SGX + .4, 0, 9, PI); pose(emil, L, { headX: -.1 }); cara(emil, L.T, { expr: 'worried', mouth: 'flat' }); sky.moon.position.set(-80, 520, -1200);
  orb(L.k, sgp(0, 5, -4), null, [26, .1, .12, 48], [22, .05, .1, 46]); }, [[.2, 'owl', .6]]);
// 146 «Und auf dem Tisch, im Mondlicht, standen die zwei Gläser.» acercamiento lento a la mesa con los tarros brillando a la luz de la luna
shot(192.2, 'I', 'slow', L => { sgSet(.3, .9, { night: true }); sky.moon.position.set(-80, 520, -1200); cam([SGX + .2, lerp(6.4, 5.2, L.k), lerp(18, 7.6, easeIn(L.k))], [SGX, 4.0, -4], 40); DOF = 0; });
// 147 «Ich musste sie nie lesen.» Emil se acerca a la mesa
shot(194.54, 'C', null, L => { sgSet(.3, .9, { night: true }); walk(emil, L, SGX - 1.8, 4.2, PI, 2, 0, 'neutral'); orb(L.k, sgp(-1.2, 3.6, 0), null, [12, .55, .12, 44], [10.5, .45, .1, 42]); }, [[.1, 'steps', .6]]);
// 148 «Ich kannte mein Glas.» la mano de Emil va sola al tarro de la izquierda (de espaldas a la etiqueta)
shot(195.67, 'C', null, L => { sgSet(.3, .9, { night: true }); put(emil, SGX - 2.4, 0, -1.0, PI); actuar(emil, 0, [[0, { aRx: lerp(.4, 2.0, clamp(L.lt / .6)), aRe: .3, headX: -.2 }]], { T: L.T }); cara(emil, L.T, { expr: 'smug', mouth: 'smile' });
  cam([SGX - 2.2, 6.4, -8.2], [SGX - 2.3, 3.8, -2], 40); }, [[.2, 'cloth', .5]]);
// 149 «Ich las zuerst das rechte.» Emil gira la cabeza al tarro de la derecha
shot(196.67, 'R', null, L => { sgSet(.3, .9, { night: true }); put(emil, SGX + .3, 0, -.4, PI + .5); pose(emil, L, { headX: -.2, aRx: .5, aRe: 1.2 }); cara(emil, L.T, { expr: 'confused', eyes: 'side_r', mouth: 'flat' }); orb(L.k, sgp(.8, 3.6, -1.6), null, [9, -.8, .12, 42], [8, -.7, .1, 40]); }, [[.1, 'swipe', .3]]);
// 150 «Be. E. Er. E. I. Te.» la etiqueta BEREIT; las letras aparecen una a una
shot(197.63, 'C', null, L => { sgSet(.3, .9, { night: true }); cam([SGX + 2.6 + .1, 4.5, 1.8], [SGX + 2.6, 4.45, -4], 32); const ts = [197.63, 198.17, 198.25, 198.63, 198.78, 199.0]; const n = ts.filter(t => L.T >= t).length;
  FX2D.push(c => { c.save(); c.font = `700 ${150}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; const s = 'BEREIT'; const w = 120; for (let i = 0; i < n; i++) { const x = W / 2 + (i - 2.5) * w, y = H * .22, a = clamp((L.T - ts[i]) / .08); c.globalAlpha = a; c.lineWidth = 22; c.strokeStyle = '#0e1226'; c.strokeText(s[i], x, y); c.fillStyle = '#8aff9a'; c.fillText(s[i], x, y); } c.restore(); }); }, [[0, 'pop', .5], [.54, 'pop', .5], [1.0, 'pop', .5], [1.37, 'pop', .5]]);
// 151 «Dann das linke.» la cámara salta al tarro de la izquierda (de lado, aún sin leer)
shot(199.4, 'W', null, L => { sgSet(.3, .9, { night: true }); cam([SGX - 7.6, 4.8, -8.4], [SGX - 2.6, 4.2, -4], 38); }, [[.05, 'whoosh_soft', .4]]);
// 152 «Das Glas, das ich nehme, seit ich fünf bin.» recuerdo sepia: Emil pequeño echa su piedra en el tarro de la izquierda
shot(200.23, 'B', null, L => { sgSet(0, 0); grade.uniforms.sepia.value = .65; emil.root.scale.setScalar(.6); put(emil, SGX - 2.3, 0, -1.0, PI); emil.root.scale.setScalar(.6); actuar(emil, 0, [[0, { aRx: lerp(.4, 2.6, clamp(L.lt / .6)), aRe: .2, headX: -.35 }]], { T: L.T }); cara(emil, L.T, { expr: 'happy', mouth: 'open_smile' });
  POST.push(() => fallStone(0, handW(emil), sgp(-2.6, 3.0, -4), L, .7, .4)); orb(L.k, sgp(-2.4, 3, -2), null, [10, -1.0, .2, 42], [9, -.9, .18, 40]); lbl('5', clamp((L.lt - .2) / .3), 'num', .2); }, [[.2, 'film_roll', .6], [.8, 'pebble_drop', .8]]);
// 153 «Weil ich klein war und nur an dieses rankam.» Emil pequeño de puntillas: el otro tarro queda lejos
shot(202.14, 'C', null, L => { sgSet(0, 0); grade.uniforms.sepia.value = .65; emil.root.scale.setScalar(.6); put(emil, SGX - 2.6, .2 + Math.abs(Math.sin(L.T * 6)) * .2, -1.2, PI); emil.root.scale.setScalar(.6); pose(emil, L, { aRx: 2.8, aLx: 2.8, aRz: -.4, aRe: .1, lLx: -.2, lRx: -.2 }); cara(emil, L.T, { expr: 'determined', mouth: 'grimace' });
  cam([SGX - 1.2 + lerp(-.5, .5, L.k), 4.4, -12.4], [SGX - 1.2, 3.0, -2], 42); }, [[.2, 'strain', .7]]);
// 154 «Und weil ich immer der Erste bin,» Emil pequeño el primero de la cola, los tarros vacíos
shot(203.87, 'S', null, L => { sgSet(0, 0); grade.uniforms.sepia.value = .65; emil.root.scale.setScalar(.6); put(emil, SGX - 2.2, 0, -.8, PI); emil.root.scale.setScalar(.6); pose(emil, L, {}); cara(emil, L.T, { expr: 'happy', mouth: 'smile' }); queue(L, 8, 1.8, 3, { x: -2.2 });
  orb(L.k, sgp(-2, 3, 4), null, [22, -1.2, .2, 46], [20, -1.1, .18, 44]); lbl('ERSTER', clamp((L.lt - .2) / .3), 'gold', .17); }, [[.2, 'kids_chatter', .5]]);
// 155 «lagen da nie andere Steine, die ich nachmachen konnte.» los dos tarros vacíos, primer plano
shot(205.6, 'C', null, L => { sgSet(0, 0); grade.uniforms.sepia.value = .65; cam([SGX + lerp(-.6, .6, L.k), 4.6, 4.4], [SGX, 4, -4], 40); lbl('0', clamp((L.lt - .2) / .3), 'num', .2); }, [[.2, 'ding_soft', .6]]);
// 156 «En. I. Ce. Ha. Te.» la etiqueta de la izquierda: NICHT aparece letra a letra; zoom lento
shot(207.28, 'Z', 'slow', L => { sgSet(.3, .9, { night: true }); cam([SGX - 2.6 - .1, 4.5, lerp(3.2, 1.6, easeIn(L.k))], [SGX - 2.6, 4.45, -4], 32); DOF = 0; const ts = [207.28, 207.66, 207.87, 208.21, 208.53]; const n = ts.filter(t => L.T >= t).length;
  FX2D.push(c => { c.save(); c.font = `700 ${150}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; const s = 'NICHT'; const w = 130; for (let i = 0; i < n; i++) { const x = W / 2 + (i - 2) * w, y = H * .22, a = clamp((L.T - ts[i]) / .08); c.globalAlpha = a; c.lineWidth = 22; c.strokeStyle = '#4a0008'; c.strokeText(s[i], x, y); c.fillStyle = '#ff6a6a'; c.fillText(s[i], x, y); } c.restore(); }); });
// 157 «Ich war es.» la cara de Emil: horror
shot(208.85, 'C', 'punch', L => { sgSet(.3, .9, { night: true }); put(emil, SGX - 2.2, 0, -.6, PI + .3); pose(emil, L, { aLx: 1.9, aRx: 1.9, aLz: -.3, aRz: -.3, aLe: 2.0, aRe: 2.0, lean: -.1 }); cara(emil, L.T, { expr: 'terror', mouth: 'scream' });
  POST.push(() => { const h = hp(emil); cam([h.x - 4.2, h.y + .8, h.z - 2.4], [h.x, h.y + .3, h.z], 38); }); }, [[0, 'braam', 1]]);
// 158 «Fünf Jahre lang war ich das unbekannte Kind.» la estatua de noche; Emil pequeño a sus pies
shot(209.55, 'B', null, L => { stSet({ night: true }); put(emil, STX + 1.2, 0, 6.2, PI); pose(emil, L, { headX: -.4 }); cara(emil, L.T, { expr: 'sad', mouth: 'flat' }); orb(L.k, stp(0, 5, 2), null, [22, .3, .12, 46], [19, .2, .1, 44]); lbl('5 JAHRE', clamp((L.lt - .4) / .3), 'gold', .17); }, [[.2, 'sad_tone', .7]]);
// 159 «Sie haben mir eine Statue gebaut.» contrapicado de la estatua contra la luna
shot(211.45, 'S', null, L => { stSet({ night: true }); sky.moon.position.set(200, 700, -1200); cam([STX + 2, 1.2, 8], [STX, 8, 0], 48); }, [[.2, 'stone_scrape', .5]]);
// 160 «Sie hat kein Gesicht,» cara vacía de la estatua
shot(212.77, 'C', null, L => { stSet({ night: true }); cam([STX + .3, 7.9, lerp(4.6, 3.8, L.k)], [STX, 7.8, 0], 34); DOF = 0; }, [[.2, 'wind', .4]]);
// 161 «weil nie jemand auf die Idee kam, mich anzuschauen.» Emil junto a la estatua, misma postura, mira a cámara; zoom lento
shot(213.9, 'Z', 'slow', L => { stSet({ night: true }); put(emil, STX + 3.4, 2.9, .6, 0); pose(emil, L, {}); cara(emil, L.T, { expr: 'sad', mouth: 'flat' }); emil.blob.visible = false;
  cam([STX + 1.6, lerp(6, 6.6, L.k), lerp(16, 9, easeIn(L.k))], [STX + 1.6, 5.6, 0], 42); DOF = 0; });
// 162 «Und am selben Abend wurde es noch schlimmer.» la ventana de la cocina iluminada, siluetas dentro (desde fuera)
shot(215.36, 'I', null, L => { stSet({ night: true, c: stp(-60, 0, 10) }); put(emil, STX - 54, 0, 14, -PI / 2 - .3); pose(emil, L, { headX: -.2 }); cara(emil, L.T, { expr: 'worried', mouth: 'flat' }); orb(L.k, stp(-58, 6, 12), null, [18, 1.4, .1, 46], [16, 1.3, .08, 44]); }, [[.2, 'door_creak', .7]]);
// cocina con padres cansados
function kitchen(L, n = 7) { use('KU'); inside(1.0, 45); const seats = [[-6.6, -2.4, PI / 2], [-6.6, .6, PI / 2], [6.6, -2.4, -PI / 2], [6.6, .6, -PI / 2]];
  for (let i = 0; i < n; i++) { const c = ELT[i]; if (i < 4) { const [x, z, r] = seats[i]; sit(c, KUX + x * .78, 2.8, z, r, L, { aLx: 1.1, aRx: 1.3, aLe: 1.4, aRe: 1.5, headX: .15 }); } else { put(c, KUX - 4 + (i - 4) * 4, 0, 4.5, PI); pose(c, L, { aLx: .5, aRx: 1.2, aRe: 1.4 }); }
    cara(c, L.T + i, { expr: 'tired', mouth: Math.sin(L.T * 2 + i) > .6 ? 'yawn' : 'flat' }); }
  put(mama, KUX, 0, -6.4, 0); show(TASSE, KUX - 1.4, 2.6, -1, 0, 1); show(TASSE2, KUX + 1.6, 2.6, -.4, 0, 1); }
// 163 «Unsere Küche war voller müder Eltern.» plano general de la cocina: padres en bata, bostezando
shot(217.13, 'W', null, L => { kitchen(L); pose(mama, L, { aRx: 1.3, aRe: 1.4 }); cara(mama, L.T, { expr: 'tired', mouth: 'flat' }); orb(L.k, V(KUX, 5, -1), null, [14, .2, .35, 50], [12.5, .1, .32, 48]); }, [[.1, 'yawn_m', .8], [.6, 'clock_tick', .5]]);
// 164 «Meine Mama ist ihre Anführerin.» Mama de pie a la cabeza de la mesa, con su taza
shot(218.94, 'C', null, L => { kitchen(L); pose(mama, L, { aRx: 1.3, aRe: 1.5, aLx: .3 }); POST.push(() => { const h = handW(mama); show(TASSE, h.x, h.y - .1, h.z, 0, .9); }); cara(mama, L.T, { expr: 'determined', mouth: 'flat' });
  orb(L.k, V(KUX, 3.6, -6.4), null, [12, .0, .14, 44], [10, .0, .12, 42]); lbl('ANFÜHRERIN', clamp((L.lt - .3) / .3), 'tag', .17); }, [[.2, 'gavel', .5]]);
// 165 «Sie hat keinen Kaffee mehr ausgetrunken, seit ich fünf bin.» la taza llena y fría; Mama va a beber y alguien la interrumpe
shot(220.34, 'S', null, L => { kitchen(L); const k = clamp(L.lt / .9); pose(mama, L, { aRx: lerp(1.3, 2.2, k < .7 ? k / .7 : 1 - (k - .7) * 3), aRe: 1.7, headX: -.1 }); POST.push(() => { const h = handW(mama); show(TASSE, h.x, h.y - .1, h.z, 0, .9); }); cara(mama, L.T, { expr: k > .7 ? 'sad' : 'tired', mouth: 'o' });
  face(mama, 5.2, L, { dy: -1 }); lbl('KALT', clamp((L.lt - .9) / .3), 'cyan', .17); }, [[.2, 'sip', .6], [.9, 'cup_rattle', .6]]);
// 166 «Sie wussten jetzt, wer es war:» los padres se inclinan sobre la mesa
shot(222.29, 'C', null, L => { kitchen(L); ELT.slice(0, 4).forEach(c => applyPose(c, { lLx: 1.5, rLx: 1.5, lRx: 1.5, lLk: 1.5, lRk: 1.5, lean: .5, aLx: 1.2, aRx: 1.2 })); cara(mama, L.T, { expr: 'sus', mouth: 'flat' }); orb(L.k, V(KUX, 4, -1), null, [10, .5, .45, 44], [9, .4, .42, 42]); }, [[.2, 'murmur', .8]]);
// 167 «der Kaiser-Junge. Logisch.» foto de Leon clavada en el tablón con chinchetas; un padre asiente
shot(223.51, 'Z', 'punch', L => { kitchen(L); cara(mama, L.T, { expr: 'smug', mouth: 'flat' }); show(POSTER, KUX + 2.1, 9, -12.75, 0, 1);
  cam([KUX + 2.1, 9, -5], [KUX + 2.1, 9, -12.7], 38); lbl('DER KAISER-JUNGE', clamp(L.lt / .25), 'red', .2, .5, .9); }, [[0, 'stamp', 1]]);
// 168 «Er trägt ja eine Krone.» la corona brilla
shot(224.97, 'C', null, L => { fbSet({ c: fbp(0, 0, 16) }); put(leon, FBX, 0, 15.6, 0); pose(leon, L, {}); smug(leon, L.T); face(leon, 4.4, L, { dy: 1.4 }); confetti(hp(leon).add(V(0, 1, 0)), L.t0, L.T, 12, .2); }, [[.1, 'sparkle', .9]]);
// 169 «Deshalb sollte Leon am nächsten Morgen zu seiner Tante nach Kaltenbrunn,» Kaltenbrunn bajo la nieve: la tía espera en la puerta
shot(226.19, 'W', null, L => { use('KB'); winter(); put(tante, KBX, 0, -6, 0); pose(tante, L, { aLx: .4, aRx: .4, aLz: .3 }); cara(tante, L.T, { expr: 'happy', mouth: 'smile' }); sh(V(KBX, 0, -6), 30);
  orb(L.k, V(KBX - 4, 6, -4), null, [30, -.3, .12, 46], [26, -.2, .1, 44]); lbl('KALTENBRUNN', clamp((L.lt - .2) / .3), 'cyan', .17); }, [[.2, 'blizzard', .8]]);
// 170 «wo immer Februar ist.» tormenta de nieve, calendario FEBRUAR en la ventana
shot(228.0, 'S', null, L => { use('KB'); winter(); scene.fog.density = .008; SNOWK = 1; sh(V(KBX, 0, -6), 30); cam([KBX + 2, 5, 4], [KBX, 5, -8], 42); lbl('FEBRUAR', clamp((L.lt - .2) / .3), 'cyan', .2); lbl('IMMER', clamp((L.lt - .9) / .3), 'tag', .28); }, [[.1, 'wind_howl', .8]]);
// 171 «„Nur bis zur Abstimmung.» Mama hablando a los padres
shot(229.91, 'C', null, L => { kitchen(L); pose(mama, L, { aRx: 1.3, aRe: 1.4, aLx: 1.1, aLe: .5, aLz: .3 }); POST.push(() => { const h = handW(mama); show(TASSE, h.x, h.y - .1, h.z, 0, .9); }); talk(mama, L.T, 229.91, 231, 'determined'); face(mama, 6, L, { dy: -.6 }); }, [[.1, 'murmur', .4]]);
// 172 «Damit es fair ist“, sagte Mama.» los padres asienten con la cabeza
shot(231.01, 'W', null, L => { kitchen(L); ELT.slice(0, 7).forEach((c, i) => { c.head.rotation.x += Math.sin(L.T * 6 + i) * .15; }); talk(mama, L.T, 231.01, 232.3, 'determined'); orb(L.k, V(KUX, 4, -1), null, [13, .9, .3, 46], [12, .8, .28, 44]); lbl('FAIR', clamp((L.lt - .4) / .3), 'tag', .17); }, [[.2, 'hmm', .6]]);
// 173 «Ich rannte zum Freibad.» Emil corre de noche por la calle
shot(232.51, 'W', null, L => { stSet({ night: true, c: stp(20, 0, 30) }); const p = runP(L.T, 0); put(emil, STX + 10 + L.lt * 9, Math.abs(Math.sin(L.T * 13)) * .35, 32, PI / 2); pose(emil, L, p); cara(emil, L.T, { expr: 'determined', mouth: 'o' });
  orb(L.k, stp(14, 2.8, 32), null, [12, .6, .1, 44], [12, 1.1, .08, 44]); }, [[.05, 'steps_run', 1]]);
// 174 «Leon packte schon.» Leon de noche junto a la piscina, cerrando una maletita
shot(233.54, 'C', null, L => { fbSet({ night: true, c: fbp(20, 0, 16) }); put(leon, FBX + 20, 0, 15, PI * .8); pose(leon, L, { lean: .6, crouch: .3, aLx: 1.2, aRx: 1.2, aLe: .4, aRe: .4, headX: .4 }); cara(leon, L.T, { expr: 'sad', mouth: 'flat' }); show(KOFFER, FBX + 19.4, 0, 12.6, .3, 1);
  orb(L.k, fbp(19.6, 2.4, 14), null, [11, PI * .8 + .4, .2, 42], [9.6, PI * .8 + .3, .18, 40]); }, [[.2, 'zip', .9]]);
// 175 «Er besitzt genau ein Handtuch.» la toalla roja y blanca: 1
shot(234.38, 'C', null, L => { fbSet({ night: true, c: fbp(20, 0, 16) }); show(TUCH, FBX + 20, .05, 13, .4, 1); cam([FBX + 20.6, 4.2, 16.6], [FBX + 20, .3, 13], 40); lbl('1', clamp((L.lt - .2) / .3), 'num', .2); }, [[.2, 'cloth', .7]]);
// 176 «„Sag ihnen, dass du es nicht warst!“» Emil suplica
shot(235.63, 'C', null, L => { fbSet({ night: true, c: fbp(20, 0, 16) }); put(emil, FBX + 17.4, 0, 12.2, .9); pose(emil, L, { aLx: 1.4, aRx: 1.4, aLe: .6, aRe: .6, lean: .15 }); talk(emil, L.T, 235.63, 236.9, 'shout'); face(emil, 5.6, L, { dy: -.6 }); }, [[.1, 'gasp', .6]]);
// 177 «Er faltete das Handtuch.» las manos de Leon doblan la toalla, despacio
shot(237.02, 'S', null, L => { fbSet({ night: true, c: fbp(20, 0, 16) }); put(leon, FBX + 20, 0, 15, PI * .8); pose(leon, L, { aLx: 1.2, aRx: 1.2, aLe: .8, aRe: .8, headX: .45 }); cara(leon, L.T, { expr: 'sad', eyes: 'down', mouth: 'flat' });
  POST.push(() => { const h = handW(leon, 'L').lerp(handW(leon, 'R'), .5); show(TUCH, h.x, h.y, h.z, PI * .8, lerp(1, .5, L.k)); TUCH.rotation.x = PI / 2 - .3; TUCH.scale.set(lerp(1, .5, L.k), 1, 1); });
  POST.push(() => { const h = handW(leon, 'L'); cam([h.x + 3, h.y + 2.4, h.z + 3.6], [h.x, h.y, h.z], 40); }); }, [[.2, 'cloth', .9]]);
// 178 «„Könige diskutieren nicht.“» Leon, tranquilo y triste
shot(238.12, 'C', null, L => { fbSet({ night: true, c: fbp(20, 0, 16) }); put(leon, FBX + 20, 0, 15, PI * .8); pose(leon, L, { headX: .1 }); talk(leon, L.T, 238.12, 239.1, 'sad'); face(leon, 5.4, L, { dy: -.4 }); }, [[.2, 'sad_tone', .5]]);
// 179 «Ich konnte nicht schlafen.» Emil en la cama con los ojos abiertos (noche)
shot(239.29, 'B', null, L => { use('ZI'); inside(.6, 18); lie(emil, ZIX - 8, 3.0, -6.4, PI, L, { aLx: .1, aRx: .1 }); emil.props.hat.visible = false; cara(emil, L.T, { expr: 'worried', eyes: 'wide', mouth: 'flat' });
  POST.push(() => { const h = hp(emil); cam([h.x + 1, h.y + 5.6, h.z + 1.5], [h.x, h.y, h.z], 40); }); }, [[.2, 'clock_tick', .8]]);
// 180 «Ich hätte einfach nichts sagen können.» Emil se gira hacia la ventana, la luna
shot(240.29, 'S', null, L => { use('ZI'); inside(.6, 18); lie(emil, ZIX - 8, 3.0, -6.4, PI, L, { headY: .6 }); emil.props.hat.visible = false; cara(emil, L.T, { expr: 'sad', eyes: 'side_l', mouth: 'flat' }); orb(L.k, V(ZIX - 8, 3.4, -6), null, [12, .9, .5, 44], [11, .8, .45, 42]); }, [[.2, 'blanket', .6]]);
// 181 «Meinen Stein ins richtige Glas werfen,» lo imagina: su piedra cae en BEREIT (tinte frío)
shot(241.59, 'Z', null, L => { sgSet(.2, .9); TINT = 'rgba(60,80,160,.18)'; const q = fallStone(0, sgp(2.6, 7.4, -4), sgp(2.6, 4.2, -4), L, .2, .6); cam([SGX + 2.8, 5.3, 2.4], [SGX + 2.6, 4.6, -4], 34); }, [[.75, 'glass_rattle', .8]]);
// 182 «und niemand hätte es je erfahren.» la estatua sin cara en silencio (tinte frío)
shot(243.2, 'C', null, L => { stSet(); TINT = 'rgba(60,80,160,.18)'; cam([STX - 1, 7.6, lerp(9, 6.5, L.k)], [STX, 7.6, 0], 38); lbl('PSST', clamp((L.lt - .3) / .3), 'tag', .17); }, [[.3, 'whisper', .7]]);
// 183 «Ich hätte meinen Tisch bekommen.» la mesa con su nombre
shot(244.81, 'S', null, L => { use('KL'); inside(1.05, 50, 'school'); TINT = 'rgba(60,80,160,.14)'; cam([KLX - 3 + lerp(-1, 1, L.k), 6, 2], [KLX - 3, 3.9, -2.2], 38); }, [[.2, 'chair_roll', .5]]);
// 184 «Und Leon wäre das Kind gewesen, das man dafür weggeschickt hat.» Leon camina solo con la maleta por la nieve
shot(245.97, 'W', null, L => { use('KB'); winter(); sh(V(KBX, 0, 0), 30); walk(leon, L, KBX + 6, 10, PI + .3, 1.3, 0, 'sad'); pose(leon, L, { ...walkP(L.T, 0), aRx: .2, headX: .3 }); shiver(leon, L.T, .6); POST.push(() => { const h = handW(leon); show(KOFFER, h.x, h.y - 1.8, h.z, PI, .8); });
  orb(L.k, V(KBX + 4.6, 3, 8), null, [15, .4, .1, 44], [13, .3, .08, 42]); }, [[.1, 'snow_steps', .9]]);
// 185 (cont.) de espaldas, alejándose hacia la casa de la tía
shot(247.2, 'S', null, L => { use('KB'); winter(); sh(V(KBX, 0, -6), 30); walk(leon, L, KBX + 1, 2, PI, 1.4, 0, 'sad'); put(tante, KBX, 0, -6.5, 0); pose(tante, L, {}); cara(tante, L.T, { expr: 'sad', mouth: 'flat' }); cam([KBX + 1, 4, 14], [KBX, 3, -4], 44); }, [[.2, 'wind_howl', .6]]);
// 186 «Und sein Buch würde in Kaltenbrunn unter dem Schnee liegen,» el libro tirado en la nieve
shot(248.6, 'C', null, L => { use('KB'); winter(); show(BUCH, KBX + 2, .4, 4, .4, 1); BUCH.rotation.x = -PI / 2 + .1; cam([KBX + 2.6, 4.6, 7.4], [KBX + 2, .4, 4], 40); }, [[.2, 'snow_crunch', .7]]);
// 187 «für immer.» la nieve lo va cubriendo (cámara sube)
shot(250.0, 'B', null, L => { use('KB'); winter(); show(BUCH, KBX + 2, .4 - L.k * .5, 4, .4, 1); BUCH.rotation.x = -PI / 2 + .1; scene.fog.density = .004 + L.k * .01; cam([KBX + 2.6, lerp(4.6, 9, L.k), lerp(7.4, 8, L.k)], [KBX + 2, .4, 4], 40); }, [[.2, 'wind', .7]]);
// 188 «Ich wollte die Schule mehr als alles auf der Welt.» Emil en la ventana de su cuarto, mirando el colegio a lo lejos
shot(251.55, 'I', null, L => { use('ZI'); inside(.7, 26); put(emil, ZIX - 4, 0, -9.6, PI); emil.props.hat.visible = false; pose(emil, L, { aLx: 1.6, aRx: 1.6, aLe: 1.2, aRe: 1.2, headX: -.1 }); cara(emil, L.T, { expr: 'sad', mouth: 'flat' });
  orb(L.k, V(ZIX - 4, 3.4, -9.6), null, [8, PI - .6, .1, 42], [7, PI - .5, .08, 40]); }, [[.2, 'sad_tone', .5]]);
// 189 «Aber nicht so.» Emil se gira decidido
shot(253.69, 'C', 'punch', L => { use('ZI'); inside(.8, 30); put(emil, ZIX - 4, 0, -9.6, .2); emil.props.hat.visible = false; pose(emil, L, { aLx: .4, aRx: .4, aLe: 1.6, aRe: 1.6 }); cara(emil, L.T, { expr: 'determined', mouth: 'flat' }); face(emil, 5.4, L, { dy: -.6 }); }, [[0, 'whoosh_soft', .4]]);
// 190 «Am Morgen war die ganze Stadt im Freibad, um den König zu verabschieden.» multitud en el Freibad; Leon con su maleta
shot(254.64, 'W', null, L => { fbSet(); put(leon, FBX, 0, 16.2, PI); pose(leon, L, { aRx: .2 }); cara(leon, L.T, { expr: 'sad', mouth: 'flat' }); show(KOFFER, FBX + 1.6, 0, 16.6, 0, .8); put(tante, FBX - 2, 0, 17.4, PI); pose(tante, L, {}); cara(tante, L.T, { expr: 'neutral' });
  for (let i = 0; i < 20; i++) kid(i < 10 ? KIDS[i] : ELT[i - 10], FBX - 20 + (i % 10) * 4.4, 20.5 + (i >= 10 ? 3.5 : 0), L, i, i % 4 ? 'wave' : 'idle', { face: V(FBX, 0, 16) });
  orb(L.k, fbp(0, 6, 19), null, [40, .0, .2, 48], [36, .1, .18, 46]); }, [[.1, 'murmur', .8]]);
// 191 (cont.) primer plano: niños tristes saludando a Leon
shot(256.0, 'C', null, L => { fbSet({ c: fbp(-6, 0, 21) }); for (let i = 0; i < 4; i++) kid(KIDS[i + 14], FBX - 9 + i * 2.6, 21, L, i, 'wave', { ry: 0 }); KIDS.slice(14, 18).forEach((c, i) => cara(c, L.T + i, { expr: 'sad', mouth: 'flat' }));
  orb(L.k, fbp(-5, 3, 21), null, [11, .1, .08, 42], [10, .0, .06, 40]); }, [[.2, 'sad_tone', .5]]);
// 192 «Einem Kind mit Schwimmflügeln hört keiner zu.» Emil intenta hablar entre la gente; nadie le mira
shot(257.4, 'S', null, L => { fbSet({ c: fbp(-8, 0, 22) }); put(emil, FBX - 8, 0, 22, 0); pose(emil, L, { aRx: 2.4, aRe: .3, aLx: .4 }); talk(emil, L.T, 257.4, 259.4, 'shout');
  for (let i = 0; i < 6; i++) kid(ELT[i], FBX - 14 + i * 2.6, 24.6 + (i % 2) * 1.5, L, i, 'idle', { ry: PI, expr: 'neutral' }); orb(L.k, fbp(-8, 4, 23), null, [15, PI + .2, .25, 44], [13, PI + .1, .22, 42]); lbl('HALLO?', clamp((L.lt - .3) / .3), 'tag', .17); }, [[.2, 'murmur', .7]]);
// 193 «Also ging ich an den einzigen Ort, auf den alle schauen.» Emil camina hacia el Sprungturm
shot(259.43, 'W', null, L => { fbSet({ c: fbp(0, 0, -16) }); walk(emil, L, FBX + 6, -14, -2.3, 2.2, 0, 'determined'); cam([FBX + 9, 2.4, -6], [FBX, 9, -22], 48); }, [[.1, 'steps', .7]]);
// 194 (cont.) el pie en el primer peldaño, el trampolín altísimo arriba
shot(260.6, 'C', null, L => { fbSet({ c: fbp(0, 0, -20) }); put(emil, FBX, .55, -23.3, 0); pose(emil, L, { aLx: 2.6, aRx: 2.5, lLx: 1.1, lLk: 1.2, headX: -.5 }); cara(emil, L.T, { expr: 'determined', mouth: 'flat' }); cam([FBX + .8, 1.0, -27.6], [FBX, 9, -22], 50); }, [[.2, 'metal_step', .8]]);
// 195 «Siebenundzwanzig Sprossen.» la escalera infinita vista desde arriba
shot(261.65, 'Z', null, L => { fbSet({ c: fbp(0, 0, -20) }); put(emil, FBX, 1.11, -23.3, 0); pose(emil, L, { aLx: 2.6, aRx: 2.5, lRx: 1.1, lRk: 1.2, headX: -.6 }); cara(emil, L.T, { expr: 'worried', mouth: 'flat' }); cam([FBX + .6, 15.4, -25.2], [FBX, 1.6, -23.2], 46); lbl('27', clamp((L.lt - .2) / .3), 'num', .2); }, [[.2, 'tension_str', .7]]);
// 196 «Eins, zwei, drei.» sube: 1, 2, 3
shot(262.97, 'C', null, L => { fbSet({ c: fbp(0, 0, -20) }); const n = Math.min(3, 1 + Math.floor(L.lt / .3)); put(emil, FBX, n * .56, -23.3, 0); pose(emil, L, { aLx: 2.6 - (n % 2) * .3, aRx: 2.3 + (n % 2) * .3, lLx: n % 2 ? 1.1 : 0, lLk: n % 2 ? 1.2 : 0, lRx: n % 2 ? 0 : 1.1, lRk: n % 2 ? 0 : 1.2, headX: -.2 }); fear(emil, L.T);
  cam([FBX + 3.4, 3.6 + n * .5, -30], [FBX, 3.4 + n * .5, -23], 44); lbl(String(n), 1, 'num', .2); }, [[.0, 'metal_step', .8], [.3, 'metal_step', .8], [.6, 'metal_step', .8]]);
// 197 «Persönlicher Rekord.» Emil sonríe un instante: REKORD
shot(263.94, 'C', null, L => { fbSet({ c: fbp(0, 0, -20) }); put(emil, FBX, 1.7, -23.3, .6); pose(emil, L, { aLx: 2.6, aRx: .8, aRe: 1.2, headX: .1 }); grin(emil, L.T); face(emil, 5.6, L, { dy: -.4 }); lbl('REKORD!', clamp((L.lt - .2) / .3), 'gold', .17); }, [[.2, 'party_horn', .5]]);
// 198 «Vier.» peldaño 4
shot(264.93, 'C', null, L => { fbSet({ c: fbp(0, 0, -20) }); put(emil, FBX, 2.24, -23.3, 0); pose(emil, L, { aLx: 2.6, aRx: 2.5, lLx: 1.1, lLk: 1.2 }); fear(emil, L.T); cam([FBX - 3, 5, -30], [FBX, 5.2, -23], 44); lbl('4', 1, 'num', .2); }, [[0, 'metal_step', .8]]);
// 199 «Bei neun kam eine Wespe dazu.» en el peldaño 9, una avispa le zumba en la cara
shot(265.29, 'C', null, L => { fbSet({ c: fbp(0, 0, -20) }); put(emil, FBX, 5.0, -23.3, .5); pose(emil, L, { aLx: 2.6, aRx: 1.6, aRz: -.5, aRe: 1.2 }); fear(emil, L.T); shiver(emil, L.T, 1.2);
  POST.push(() => { const h = hp(emil); show(WESPE, h.x + Math.sin(L.T * 9) * 1.1, h.y + .5 + Math.sin(L.T * 13) * .4, h.z + 1.8, L.T * 3, 1.4); WESPE.wings.forEach((w, i) => w.rotation.x = Math.sin(L.T * 80 + i) * .8); }); face(emil, 6, L, { dy: -.4 }); lbl('9', clamp(L.lt / .2), 'num', .2, .7); }, [[0, 'buzz', 1]]);
// 200 «Siebenundzwanzig.» arriba del todo: 27, se agarra a la barandilla
shot(266.69, 'F', 'punch', L => { fbSet({ c: fbp(0, 0, -19) }); put(emil, FBX, 15.85, -19.5, 0); pose(emil, L, { aLx: .6, aRx: .6, aLz: .7, aRz: .7, lean: -.05 }); cara(emil, L.T, { expr: 'shock', mouth: 'o' }); shiver(emil, L.T, .8);
  orb(L.k, fbp(0, 18.4, -19.5), null, [10, .5, .05, 44], [9, .45, .05, 42]); lbl('27', clamp(L.lt / .2), 'num', .2); }, [[0, 'impact', .6], [.2, 'wind', .6]]);
// 201 «Von oben sieht man alles.» vista desde arriba: la piscina, el pueblo entero
shot(267.73, 'W', null, L => { fbSet(); for (let i = 0; i < 14; i++) kid(i < 8 ? KIDS[i] : ELT[i - 8], FBX - 18 + i * 3, 18 + (i % 2) * 2.5, L, i, 'idle', { face: V(FBX, 16, -12) }); cam([FBX, 19.2, -7.6], [FBX, lerp(2, 6, L.k), 30], 58); }, [[.1, 'wind', .7]]);
// 202 «Die müden Bäume,» los árboles cansados a lo lejos
shot(268.9, 'C', null, L => { fbSet(); cam([FBX - 20, 17, -18], [FBX - 52, 9, -30], 44); }, [[.05, 'wind_trees', .6]]);
// 203 «das Boot,» el barco DANKE en el lago
shot(269.45, 'C', null, L => { seSet({ night: false, c: sep(44, 0, -14) }); cam([SEX + 30, 18, 12], [SEX + 44, 2, -14], 40); }, [[.05, 'water_slosh', .5]]);
// 204 «die Schule.» la escuela con su reloj, desde arriba
shot(270.0, 'C', null, L => { sgSet(0, .6); cam([SGX + 6, 22, 30], [SGX, 12, -30], 44); }, [[.05, 'bell_far', .6]]);
// 205 «Und die ganze Stadt, die zu mir hochschaut.» picado: la multitud entera mirando hacia arriba
shot(270.52, 'Z', null, L => { fbSet(); for (let i = 0; i < 30; i++) { const c = i < 22 ? KIDS[i] : ELT[i - 22]; kid(c, FBX - 22 + (i % 10) * 4.8, 16.5 + Math.floor(i / 10) * 3, L, i, 'stare', { face: V(FBX, 20, -12) }); applyPose(c, { headX: -.5 }); cara(c, L.T + i, { expr: 'shock', mouth: 'o' }); }
  put(mama, FBX + 22, 0, 17, PI); applyPose(mama, { headX: -.5 }); cara(mama, L.T, { expr: 'worried', mouth: 'o' }); put(leon, FBX - 1, 0, 15.6, PI); applyPose(leon, { headX: -.5 }); cara(leon, L.T, { expr: 'shock', mouth: 'o' }); show(KOFFER, FBX + .6, 0, 16, 0, .8);
  cam([FBX + .4, 19.0, -7.4], [FBX, 1, 18], 50); }, [[.1, 'murmur', .7]]);
