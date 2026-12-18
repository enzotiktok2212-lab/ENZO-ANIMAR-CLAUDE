// ===== G: el agua vuelve, el final (374.4 – 436.6 s) =====
// 263 «Sauberes Wasser donnerte durch die Rohre.» el agua azul corre por las tuberías del Sauerstoffwerk (burbujas a toda velocidad)
shot(374.39, 'W', null, L => { o2w(L.T); SA.run(clamp(L.k * .6)); SA.lights(lerp(.6, 1, L.k)); VENTIL.wh.rotation.z = -6; bubbles(sap(24, 7, -18), L.T, 100, { r: 4, h: 8, v: 2 }); cm([SAX + 10, 12, 12, SAX + 20, 9, -16, 50], [SAX + 12, 12, 10, SAX + 20, 9, -16, 48], L.k); }, [[.05, 'water_rush', 1]]);
// 264 «Es erreichte die Sauerstoffmaschinen, und sie liefen wieder an.» los tanques O₂ se llenan de burbujas, luces verdes
shot(376.04, 'Z', null, L => { o2w(L.T); SA.run(clamp(.3 + L.k)); const c = put(CREW[1], SAX - 6, 0, 4, PI - .4); actuar(c, 0, [[0, GEST.cheer]], { T: L.T }); laughF(c, L.T); cm([SAX - 2, 8, 30, SAX - 6, 9, -4, 46], [SAX - 1, 8.5, 26, SAX - 6, 9.5, -4, 44], L.k); }, [[.05, 'power_up', 1], [.4, 'bubbles', .8]]);
// 265 «Der Luftzähler hörte auf zu fallen.» el contador se congela en 3
shot(378.42, 'S', null, L => { ctrl({ T: L.T }); airPanels(3, '#ffd23f'); CR.BIG.draw('n3', (c, w, h) => bigNum(c, w, h, 3, 'MINUTEN NOTLUFT', '#ffd23f')); cm([CRX, 12, 0, CRX, 13, -25, 46], [CRX, 12.4, -4, CRX, 13, -25, 44], L.k); }, [[.1, 'counter_stop', .9]]);
// 266 «Und dann fing er an zu steigen.» los números suben y se ponen verdes
shot(380.02, 'Z', 'punch', L => { ctrl({ T: L.T, mood: 'happy' }); const n = Math.round(lerp(3, 60, easeIn(L.k))); airPanels(n, '#3aff8a'); CR.BIG.draw('u' + n, (c, w, h) => bigNum(c, w, h, n, 'MINUTEN · STEIGT ↑', '#3aff8a')); cm([CRX, 12, -2, CRX, 13, -25, 46], [CRX, 12.4, -8, CRX, 13, -25, 44], L.k); }, [[.05, 'counter_up', 1]]);
// 267 «Die Straßenlaternen gingen wieder an, Viertel für Viertel.» las farolas se encienden una tras otra a lo largo del túnel
shot(381.39, 'W', null, L => { stadt({ c: V(0, 0, 56) }); setLamps(false); const n = Math.floor(L.k * 18); LAMPS.forEach((b, i) => b.material.emissiveIntensity = i < n ? 2.4 : 0); renderer.toneMappingExposure = lerp(.7, 1, L.k); cm([-130, 12, 40, 0, 9, 56, 48], [-126, 13, 44, 0, 9, 56, 46], L.k); }, [[.1, 'switch_click', .7], [.4, 'switch_click', .7], [.7, 'power_up', .8]]);
// 268 «Über Funk kam Papas Stimme aus der Algenfarm:» papá habla por la radio entre los tanques de algas
shot(383.75, 'S', null, L => { stadt({ c: V(-120, 0, 24), s: 40 }); put(papa, -121, 0, 24.5, PI / 2); actuar(papa, 0, [[0, { aRx: 2.3, aRz: -.5, aRe: 2.4 }]], { T: L.T }); attach(FUNK, papa.aR.hand, [0, -.5, .3], [0, 0, 0], 1); cara(papa, L.T, { expr: 'happy' }); cm([-111, 6, 24.5, -121, 4.8, 24.5, 40], [-112, 6, 24.5, -121, 4.8, 24.5, 38], L.k); }, [[.05, 'radio_click', .9]]);
// 269 «„Die Luft ist normal.» papá sonríe, lágrimas de alivio
shot(385.70, 'C', null, L => { stadt({ c: V(-120, 0, 24), s: 40 }); put(papa, -121, 0, 24.5, PI / 2); actuar(papa, 0, [[0, { aRx: 2.3, aRz: -.5, aRe: 2.4 }]], { T: L.T }); attach(FUNK, papa.aR.hand, [0, -.5, .3], [0, 0, 0], 1); say(papa, L, 385.7, 386.4, 'happy'); tears(papa, L.T); onFace(papa, 4.6, 0, .4, 40, L.k, 4.2); }, [[.05, 'radio_voice', .7]]);
// 270 «Allen geht es gut.“» en la sala de control todos se abrazan y aplauden
shot(386.42, 'W', null, L => { ctrl({ T: L.T, techs: false }); TECH.forEach((c, i) => crowdGuy(c, CRX + [-23, -9, 9, 23][i % 4], [-4.4, 4.6][i >> 2] + 1, L, i, { mode: i % 2 ? 'clap' : 'cheer', ry: PI })); airPanels(90, '#3aff8a'); cm([CRX, 10, 22, CRX, 7, -4, 50], [CRX, 9.6, 18, CRX, 7, -4, 48], L.k); }, [[.05, 'applause', 1]]);
// 271 «Lotte umarmte mich so fest, dass ich keine Luft mehr bekam.» Lotte se cuelga del cuello de Jonas; él pone cara de ahogo, riendo
shot(387.63, 'C', null, L => { ctrl({ T: L.T, techs: false }); put(jonas, CRX, 0, 8, 0); actuar(jonas, 0, [[0, { aLx: 1.2, aRx: 1.2, aLz: -.3, aRz: -.3, aLe: 1.0, aRe: 1.0, lean: .05 }]], { T: L.T }); cara(jonas, L.T, { eyes: 'closed', mouth: 'grimace_wide' });
  put(lotte, CRX, 1.6, 9.2, PI); actuar(lotte, 0, [[0, { aLx: 2.0, aRx: 2.0, aLz: -.6, aRz: -.6, aLe: 1.6, aRe: 1.6, lLx: -.6, lRx: -.4, lLk: .9, lRk: .9 }]], { T: L.T }); cara(lotte, L.T, { expr: 'love', eyes: 'closed' }); lotte.blob.visible = false;
  onFace(jonas, 4.4, .2, 1.2, 40, L.k, 4); }, [[.05, 'hug', .9], [.4, 'squeak_breath', .7]]);
// 272 «Und ausnahmsweise war mir das egal.» Jonas sonríe y la abraza también
shot(389.92, 'S', null, L => { ctrl({ T: L.T, techs: false }); put(jonas, CRX, 0, 8, 0); actuar(jonas, 0, [[0, { aLx: 1.4, aRx: 1.4, aLz: -.5, aRz: -.5, aLe: 1.5, aRe: 1.5 }]], { T: L.T }); cara(jonas, L.T, { expr: 'love' });
  put(lotte, CRX, 1.6, 9.2, PI); actuar(lotte, 0, [[0, { aLx: 2.0, aRx: 2.0, aLz: -.6, aRz: -.6, aLe: 1.6, aRe: 1.6, lLx: -.6, lRx: -.4, lLk: .9, lRk: .9 }]], { T: L.T }); cara(lotte, L.T, { expr: 'love', eyes: 'closed' }); lotte.blob.visible = false;
  cm([CRX + 1, 6, 18, CRX, 5, 8.6, 42], [CRX + 1, 5.8, 16.4, CRX, 5, 8.6, 40], L.k); }, [[.1, 'warm_pad', .8]]);
// 273 «Am Abend fuhren die U-Boot-Taxis wieder.» al atardecer, los taxis vuelven a cruzar la ciudad con sus luces
shot(391.66, 'W', null, L => { stadt({ c: V(0, 0, 40) }); renderer.toneMappingExposure = .85; TAXIS.forEach((t, i) => show(t, lerp(-40, 40, L.k) - i * 14, 18 + i * 4, 30 - i * 10, PI / 2)); fishBy(L, V(0, 30, 20), 90, { r: 20 }); cm([0, 22, 100, 0, 22, 10, 50], [4, 22, 96, 4, 22, 10, 48], L.k); }, [[.05, 'sub_zip', .8], [.4, 'evening_pad', .6]]);
// 274 «Familien liefen durch die Glastunnel nach Hause.» familias con niños de la mano caminando por el túnel
shot(393.65, 'S', null, L => { tun({ c: V(0, 0, 70) }); tunWalk(L, 8, 0, { gap: 4.5, expr: 'happy' }); for (let i = 0; i < 3; i++) { const c = KIDS[i + 6]; put(c, -6 + i * 6 + L.lt * 2.2, TY + Math.abs(Math.sin(L.T * 9 + i)) * .1, 68.6, PI / 2); actuar(c, 0, [[0, walkP(L.T, i + 3)]], { T: L.T }); cara(c, L.T + i, { expr: 'happy' }); }
  cm([16, 6, 72, -2, 4, 69, 46], [17, 6, 72, 0, 4, 69, 44], L.k); }, [[.05, 'footsteps_crowd', .7], [.4, 'kids_laugh', .5]]);
// 275 «Auf dem Fußballplatz rollte wieder ein Ball.» el balón rueda de nuevo, un niño lo persigue
shot(395.58, 'Z', null, L => { stadt({ c: V(120, 0, 10), s: 40 }); show(BALL, 120 + lerp(-8, 6, L.k), .7, 12); BALL.rotation.z = -L.T * 6; const c = put(KIDS[4], 120 + lerp(-12, 2, L.k), Math.abs(Math.sin(L.T * 13)) * .3, 14, PI / 2); actuar(c, 0, [[0, runP(L.T, 1)]], { T: L.T }); cara(c, L.T, { expr: 'joy' });
  cm([120, 4, 30, 120 + lerp(-4, 4, L.k), 2, 12, 42], [120, 4, 28, 120 + lerp(-3, 5, L.k), 2, 12, 40], L.k); }, [[.05, 'kick', .9], [.3, 'kids_cheer', .6]]);
// 276 «Hinter dem Kamm lief die Station Kaltstrom wieder,» la estación iluminada, con la compuerta abierta y luces nuevas
shot(397.39, 'W', null, L => { cyn({ clear: 1, c: cyp(95, 0, -290) }); CY.door.rotation.y = -1.35; CY.door.position.z = 4; CY.PILE.visible = false; SPOT.intensity = 2500; SPOT.position.set(CYX + 95, 60, -250); SPOT.target.position.set(CYX + 95, 10, -290); cm([CYX + 160, 40, -220, CYX + 100, 14, -290, 50], [CYX + 156, 38, -226, CYX + 100, 14, -290, 48], L.k); }, [[.1, 'machine_hum', .8]]);
// 277 «mit einer neuen Crew, die sie Tag und Nacht bewacht.» dos de la tripulación hacen guardia junto a la escotilla con linternas
shot(399.45, 'S', null, L => { cyn({ clear: 1, c: cyp(125, 0, -284) }); for (let i = 0; i < 2; i++) { const c = put(CREW[i + 2], CYX + 126 + i * 3, 0, -280 + i * 4, PI / 2 + .9); actuar(c, 0, [[0, { aRx: 1.4, aRe: .3, headY: Math.sin(L.T + i) * .5 }]], { T: L.T }); cara(c, L.T + i, { expr: 'determined' }); }
  cm([CYX + 140, 8, -268, CYX + 124, 5, -282, 44], [CYX + 139, 8, -270, CYX + 124, 5, -282, 42], L.k); }, [[.1, 'radio_click', .5]]);
// 278 «Die schwarze Flut ist nicht einfach verschwunden.» al fondo del cañón, la cascada negra sigue cayendo
shot(401.70, 'B', null, L => { cyn({ clear: 1, c: cyp(0, 0, -150) }); flow(L.T); cm([CYX + 4, 20, -30, CYX, 40, -166, 56], [CYX + 4, 21, -36, CYX, 41, -166, 54], L.k); }, [[.1, 'deep_rumble', .7]]);
// 279 «Die Oberfläche ist immer noch voller Asche,» arriba: la costa gris, la ceniza sigue cayendo
shot(403.94, 'W', null, L => { surf(L.T, { c: sfp(0, 0, -400) }); cm([SFX - 20, 30, -200, SFX + 10, 40, -460, 50], [SFX - 14, 30, -210, SFX + 10, 40, -460, 48], L.k); }, [[.1, 'wind_howl', .8]]);
// 280 «und die Monster kreisen immer noch über den Wellen und warten auf alles, was schwimmt.» los monstruos dan vueltas, una sombra enorme pasa sobre la cámara
shot(405.95, 'S', null, L => { surf(L.T); MON.forEach((m, i) => { const a = L.T * .35 + i * 2.1; show(m, SFX + Math.cos(a) * 60, 50 + i * 10, -120 + Math.sin(a) * 40, -a, 1.1); m.flap(L.T + i); }); cm([SFX, 4, 30, SFX, 60, -120, 54], [SFX, 4, 26, SFX, 64, -120, 52], L.k); }, [[.1, 'monster_screech_far', .8], [.5, 'waves', .6]]);
// 281 «Wir müssen immer noch unter Wasser leben.» de nuevo abajo: Korallenheim entera, luminosa
shot(409.50, 'R', null, L => { stadt({ c: V(0, 0, -20), s: 140 }); show(ROCHEN, lerp(-30, 10, L.k), 50, 10, PI / 2); ROCHEN.swim(L.T); fishBy(L, V(10, 30, 40), 160, { r: 30 }); tunWalk(L, 8, 2, { gap: 10, expr: 'happy' }); cm([30, 70, 150, 0, 20, -50, 52], [28, 56, 140, 0, 20, -50, 50], L.k); }, [[.1, 'calm_pad', .8]]);
// 282 «Aber wir sind noch da.» Jonas, Lotte y papá saludan desde el túnel
shot(410.81, 'Z', null, L => { tun({ c: V(0, 0, 70) }); for (const [c, x, e] of [[papa, -3, 'happy'], [jonas, 0, 'joy'], [lotte, 2.6, 'joy']]) { put(c, x, TY, 70, 0); actuar(c, L.lt, [[0, 'wave']], { T: L.T + x }); cara(c, L.T + x, { expr: e }); } fishBy(L, V(0, 10, 58), 80, { r: 12 });
  cm([0, 5.4, 82, 0, 4.4, 70, 42], [0, 5.2, 80, 0, 4.4, 70, 40], L.k); }, [[.1, 'warm_pad', .9]]);
// ---- la noche en la ventana ----
// 283 «In der Nacht saßen Lotte und ich an unserem Küchenfenster,» de noche, los dos de rodillas en el banco, mirando fuera (desde dentro)
shot(411.54, 'C', null, L => { kueche({ night: 1 }); kneel(jonas, HX + 1.4, BY, BZ + .5, PI - .1, L, { aLx: .4, aRx: .4 }); cara(jonas, L.T, { expr: 'smile' }); kneel(lotte, HX - 1.4, BY, BZ + .5, PI + .1, L, { aLx: .4, aRx: .4 }); cara(lotte, L.T, { expr: 'smile' });
  cm([HX, 6.6, HZ + 1, HX, 6.6, HZ - 20, 46], [HX, 6.6, HZ - .2, HX, 6.6, HZ - 20, 44], L.k); }, [[.1, 'night_pad', .8]]);
// 284 «und ein Schwarm Leuchtquallen schwebte direkt am Glas vorbei.» desde fuera: las medusas brillantes pasan junto a la ventana; sus caras iluminadas
shot(414.11, 'W', null, L => { kueche({ night: 1 }); kneel(jonas, HX + 1.4, BY, BZ + .5, PI - .1, L, { aLx: .4, aRx: .4 }); cara(jonas, L.T, { expr: 'gasp' }); kneel(lotte, HX - 1.4, BY, BZ + .5, PI + .1, L, { aLx: 1.6, aRx: .4, aLe: .4 }); cara(lotte, L.T, { expr: 'joy' });
  for (let i = 0; i < 10; i++) { const q = show(QUAL[i], HX - 9 + i * 2 + L.lt * 2, 6 + (i * 7) % 8 + Math.sin(L.T + i) * .5, HZ - 16 - (i % 3) * 2); q.pulse(L.T, i); } cm([HX + 2, 7.6, HZ - 34, HX, 7.4, HZ - 9, 40], [HX + 1.6, 7.6, HZ - 30, HX, 7.4, HZ - 9, 38], L.k); }, [[.1, 'magic_chime', .9]]);
// 285 «„Schau“, flüsterte Lotte.» Lotte toca el cristal con un dedo; una medusa se acerca
shot(416.49, 'S', null, L => { kueche({ night: 1 }); kneel(lotte, HX - .6, BY, BZ + .4, PI, L, { aRx: 2.0, aRe: .2, aRz: .1 }); say(lotte, L, 416.49, 417.0, 'happy'); const q = show(QUAL[0], HX - .8, 7.6 + Math.sin(L.T) * .3, HZ - 14 + L.k * 1.2, 0, 1.4); q.pulse(L.T, 0);
  cm([HX + .4, 6.6, HZ - 24, HX - .6, 6.4, HZ - 9, 32], [HX + .3, 6.6, HZ - 21, HX - .6, 6.4, HZ - 9, 30], L.k); }, [[.1, 'whisper', .7], [.4, 'glass_tap', .6]]);
// 286 «„Sie sagen Danke.“» las medusas se iluminan a la vez, como saludando
shot(417.92, 'Z', null, L => { kueche({ night: 1 }); for (let i = 0; i < 10; i++) { const q = show(QUAL[i], HX - 9 + (i % 5) * 4.5, 5 + Math.floor(i / 5) * 6 + Math.sin(L.T * 2 + i) * .5, HZ - 18 - (i % 2) * 3, 0, 1 + Math.max(0, Math.sin(L.T * 6)) * .15); q.pulse(L.T * 2, i); }
  kneel(lotte, HX - 1.4, BY, BZ + .5, PI, L, {}); kneel(jonas, HX + 1.4, BY, BZ + .5, PI, L, {}); cm([HX, 6.8, HZ + 1.6, HX, 7.6, HZ - 18, 46], [HX, 6.8, HZ + .4, HX, 7.6, HZ - 18, 44], L.k); badge('heart', '', W / 2, H * .14, clamp((L.lt - .1) / .3)); }, [[.1, 'magic_chime', 1]]);
// 287 «„Ich dachte immer, nur Maschinen haben die Antworten“, sagte ich.» Jonas, pensativo, hablando bajito
shot(418.66, 'C', null, L => { kueche({ night: 1 }); kneel(jonas, HX + .8, BY, BZ + .5, PI - .25, L, { aLx: .5, aRx: .5 }); say(jonas, L, 418.66, 420.6, 'neutral'); cm([HX + .8, 6.6, HZ - 22, HX + .8, 6.2, HZ - 9, 30], [HX + .7, 6.6, HZ - 19, HX + .8, 6.2, HZ - 9, 28], L.k); }, [[.1, 'night_pad', .6]]);
// 288 «„Die Maschinen haben ja geholfen“, sagte Lotte.» Lotte se encoge de hombros, sonriendo
shot(421.16, 'S', null, L => { kueche({ night: 1 }); kneel(lotte, HX - .8, BY, BZ + .5, PI + .25, L, GEST.shrug); say(lotte, L, 421.16, 422.5, 'smile'); cm([HX - .8, 6.2, HZ - 21, HX - .8, 5.6, HZ - 9, 30], [HX - .7, 6.2, HZ - 18.6, HX - .8, 5.6, HZ - 9, 28], L.k); }, [[.1, 'giggle', .5]]);
// 289 «„Du hast einfach beides gebraucht.“» Lotte le da un golpecito en el pecho a Jonas
shot(423.20, 'C', null, L => { kueche({ night: 1 }); kneel(jonas, HX + 1.2, BY, BZ + .5, PI - .1, L, {}); cara(jonas, L.T, { expr: 'smile' }); kneel(lotte, HX - 1.2, BY, BZ + .5, PI - .4, L, { aRx: 1.2 + Math.max(0, Math.sin(L.lt * 8)) * .2, aRz: -.4, aRe: .2 }); say(lotte, L, 423.2, 424.0, 'happy');
  cm([HX, 6.6, HZ - 22, HX, 6, HZ - 9, 34], [HX, 6.6, HZ - 20, HX, 6, HZ - 9, 32], L.k); }, [[.3, 'tap_chest', .5]]);
// 290 «Sie hatte recht.» Jonas pasa el brazo por los hombros de Lotte; ella apoya la cabeza
shot(424.43, 'B', null, L => { kueche({ night: 1 }); kneel(jonas, HX + 1, BY, BZ + .5, PI, L, { aRx: .6, aRz: -.9, aRe: 1.4 }); cara(jonas, L.T, { expr: 'love' }); kneel(lotte, HX - 1.2, BY, BZ + .5, PI, L, { headZ: -.25 }); cara(lotte, L.T, { expr: 'relief' });
  cm([HX, 6.4, HZ + 2, HX, 6, HZ - 6, 42], [HX, 6.4, HZ + 1, HX, 6, HZ - 6, 40], L.k); }, [[.1, 'warm_pad', .8]]);
// 291 «Ich dachte immer, das Meer ist nur eine Wand zwischen uns und der Oberfläche.» la ventana: el agua oscura como una pared
shot(425.19, 'S', null, L => { kueche({ night: 1 }); cm([HX, 8, HZ - 4, HX, 8, HZ - 30, 50], [HX, 8, HZ - 6, HX, 8, HZ - 30, 46], L.k); }, [[.1, 'deep_hum', .6]]);
// 292 «Aber da draußen lebt eine ganze Welt.» la cámara atraviesa el cristal: arrecife vivo, tortugas, peces, raya, medusas
shot(428.04, 'Z', null, L => { stadt({ c: V(0, 0, 100) }); renderer.toneMappingExposure = .9; show(ROCHEN, -10 + L.lt * 6, 16, 104, PI / 2); ROCHEN.swim(L.T); for (let i = 0; i < 2; i++) { show(SCHILD[i], 8 - i * 6, 10 + i * 3, 110 - i * 6, -PI / 2); SCHILD[i].swim(L.T); } for (let i = 0; i < 6; i++) { const q = show(QUAL[i], -12 + i * 5, 20 + (i % 3) * 3, 96); q.pulse(L.T, i); }
  fishBy(L, V(0, 12, 110), 180, { r: 18 }); cm([0, 8.6, 136, 0, 12, 90, 50], [0, 10, 126, 0, 13, 90, 52], L.k); }, [[.05, 'whoosh_soft', .5], [.2, 'life_pad', .9]]);
// 293 «Wir haben nicht überlebt, weil einer alles wusste.» la sala de control vacía; la silla de Brandt, el mapa con la grieta
shot(429.53, 'W', null, L => { ctrl({ techs: false }); CR.lights(.5); CR.BIG.draw('k1x', (c, w, h) => karte(c, w, h, { screen: 1, crack: 1, pipe: 1 })); cm([CRX - 6, 9, 22, CRX, 11, -25, 50], [CRX - 4, 9, 18, CRX, 11, -25, 48], L.k); }, [[.1, 'soft_pad', .7]]);
// 294 «Wir haben überlebt, weil wir endlich einander zugehört haben.» los cinco juntos: papá, Brandt, Mira, Jonas y Lotte sonríen
shot(431.68, 'S', null, L => { ctrl({ techs: false }); for (const [c, x, e] of [[papa, -4.4, 'happy'], [brandt, -2.2, 'smile'], [mira, 0, 'happy'], [jonas, 2.2, 'smile'], [lotte, 4, 'joy']]) { put(c, CRX + x, 0, 8 - Math.abs(x) * .2, -x * .05); actuar(c, 0, [[0, { aLx: .2, aRx: .2, headY: Math.sin(L.T * .8 + x) * .2 }]], { T: L.T + x }); cara(c, L.T + x, { expr: e }); }
  cm([CRX, 6, 21, CRX, 4.6, 7.6, 44], [CRX, 5.8, 19, CRX, 4.6, 7.6, 42], L.k); }, [[.1, 'warm_pad', .9]]);
// 295 «Und hier unten ist das wichtiger als alles andere.» la cámara se aleja de la ventana de la cocina iluminada hacia la ciudad bajo el mar
shot(434.30, 'B', null, L => { kueche({ night: 1 }); kneel(jonas, HX + 1.2, BY, BZ + .5, PI, L, { aRx: .6, aRz: -.9, aRe: 1.4 }); cara(jonas, L.T, { expr: 'love' }); kneel(lotte, HX - 1.2, BY, BZ + .5, PI, L, { headZ: -.25 }); cara(lotte, L.T, { expr: 'relief' });
  for (let i = 0; i < 6; i++) { const q = show(QUAL[i], HX - 8 + i * 3.4, 6 + (i % 2) * 5, HZ - 20 - (i % 3) * 3); q.pulse(L.T, i); } cm([HX + 1, 8, HZ - 30, HX, 7.6, HZ - 9, 38], [HX + 10, 26, HZ - 90, HX, 10, HZ - 9, 50], L.k); }, [[.1, 'final_chord', 1]]);
