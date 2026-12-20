// ===== B: Jonte, Theo, el sueño de Silvester, el ritual (66 – 126 s) =====
const SBALL = P_(sphere(.55, SNOW, scene, 0, 0, 0, 12, 10));
const sepia = (k = .55) => { grade.uniforms.sepia.value = k; grade.uniforms.vig.value = .55; TINT = 'rgba(255,190,110,.2)'; };
// calendario de pared en el cuarto de Theo: DEZEMBER, el 31 con un interrogante
const WKAL = textPlane(4.4, 5, 220, 250, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#d8202a'; c.fillRect(0, 0, w, 46); txt(c, 'DEZEMBER', w / 2, 25, 30, '#ffffff'); for (let i = 0; i < 31; i++) { const x = 16 + (i % 7) * 29, y = 66 + Math.floor(i / 7) * 34; c.font = '700 16px sans-serif'; c.textAlign = 'center'; c.fillStyle = i === 30 ? '#d8202a' : '#4a4a4a'; c.fillText(String(i + 1), x + 12, y + 12); if (i === 30) { c.strokeStyle = '#d8202a'; c.lineWidth = 3; c.beginPath(); c.arc(x + 12, y + 7, 14, 0, 7); c.stroke(); } } txt(c, '?', w - 30, h - 34, 40, '#d8202a'); }); WKAL.position.set(1, 7, -11.7); ZI.g.add(WKAL);
const dream = () => { TINT = 'rgba(140,90,255,.10)'; grade.uniforms.vig.value = .5; };
// Jonte en la cima del Rodelberg junto a la Schanze
const TOP = () => V(RBX, RB.hgt(-58) + 3.6, -64);
// 57 «Und dann ist da Jonte Graf.» Jonte en lo alto de la Schanze, corona brillando, bufanda al viento; zoom
shot(66.16, 'Z', null, L => { rbSet(); const p = TOP(); put(jonte, p.x, p.y, p.z, 0); actuar(jonte, 0, [[0, { ...GEST.cross, headX: -.1 }]], { T: L.T }); cara(jonte, L.T, { expr: 'smug', mouth: 'smile' }); breath(jonte, L);
  onBody(jonte, 26, .2, .15, 44, L.k, 16); }, [[.05, 'wind_howl', .8], [.4, 'crown_shine', .6]]);
// 58 «Er ist zwölf.» primer plano: Jonte levanta la barbilla; 12
shot(67.43, 'C', null, L => { rbSet(); const p = TOP(); put(jonte, p.x, p.y, p.z, .2); actuar(jonte, 0, [[0, { ...GEST.cross, headX: -.2 }]], { T: L.T }); cara(jonte, L.T, { expr: 'smug' }); onFace(jonte, 6, 0, 0, 40, L.k); badge('gold', '12', W * .78, H * .3, clamp(L.lt / .25)); }, [[.1, 'ding_reveal', .6]]);
// 59 «Er ist der König vom Rodelberg.» niños al pie de la colina le hacen reverencias; él arriba con los brazos en jarras
shot(68.17, 'W', null, L => { rbSet(); const p = TOP(); put(jonte, p.x, p.y, p.z, 0); actuar(jonte, 0, [[0, { aLx: .4, aLz: .9, aLe: 1.8, aRx: .4, aRz: .9, aRe: 1.8 }]], { T: L.T }); cara(jonte, L.T, { expr: 'smug' });
  for (let i = 0; i < 8; i++) { const c = KIDS[i]; put(c, RBX - 12 + i * 3.4, RB.hgt(10), 10 + (i % 2) * 3, PI); actuar(c, 0, [[0, { lean: .5 + Math.sin(L.T * 3 + i) * .15, headX: .3, aLx: .2, aRx: .2 }]], { T: L.T }); cara(c, L.T + i, { expr: 'happy' }); }
  cm([RBX + 30, 16, 22, RBX, 24, -36, 52], [RBX + 28, 17, 18, RBX, 26, -40, 50], L.k); badge('gold', 'KÖNIG', W / 2, H * .18, clamp((L.lt - .3) / .3)); }, [[.2, 'crowd_ooh', .6], [.6, 'fanfare', .5]]);
// 60 «Er schafft einen Dreifachsalto mit dem» Jonte sale de la Schanze en trineo y gira en el aire
function salto(L, t0, ph0 = 0) { const t = L.lt - t0 + ph0, z0 = -50, v = 14; const z = z0 + v * t, y = RB.hgt(-52) + 4 + 9 * t - 6 * t * t; const ang = clamp(t / 1.5) * PI * 2 * 3;
  put(jonte, RBX, y, z, 0); jonte.root.rotation.order = 'YXZ'; jonte.root.rotation.x = -ang; actuar(jonte, 0, [[0, { ...sitPose(), aLx: 1.2, aRx: 1.2, aLe: .5, aRe: .5, lean: .3 }]], { T: L.T, weight: false }); cara(jonte, L.T, { expr: 'joy', mouth: 'open_smile' }); jonte.blob.visible = false;
  POST.push(() => { jonte.root.updateMatrixWorld(true); const q = jonte.root.localToWorld(V(0, .3, 0)); SLED.visible = true; SLED.position.copy(q); SLED.rotation.set(-ang, 0, 0, 'YXZ'); }); return V(RBX, y, z); }
shot(69.53, 'S', null, L => { rbSet(); const p = salto(L, 0, .1); cm([RBX + 26, p.y + 2, -30, RBX, p.y + 1, p.z, 48], [RBX + 22, p.y + 4, -22, RBX, p.y + 1, p.z, 46], L.k); }, [[.05, 'sled_slide', .9], [.4, 'whoosh_up', .8]]);
// 61 «Schlitten über die Schanze,» en lo más alto del salto: la gente abajo grita
shot(71.1, 'R', null, L => { rbSet(); const p = salto(L, 0, .7); crowdAt(L, RBX, 30, 12, 6, 16, 4, { mode: 'cheer', face: p }); cm([RBX - 14, p.y - 6, p.z + 30, RBX, p.y, p.z, 52], [RBX - 12, p.y - 4, p.z + 26, RBX, p.y, p.z, 50], L.k); }, [[.1, 'crowd_cheer', .8], [.5, 'whoosh', .7]]);
// 62 «und trotz minus zehn Grad» termómetro de un poste a −10 °C, cristales de hielo
shot(72.5, 'F', null, L => { rbSet({ c: V(RBX + 16, 0, 44) }); cm([RBX + 10, 6, 56, RBX + 16, 5, 44, 42], [RBX + 11, 6, 54, RBX + 16, 5, 44, 40], L.k); badge('cyan', '−10 °C', W / 2, H * .3, clamp(L.lt / .25)); }, [[.05, 'wind_howl', .8], [.3, 'ice_crack', .6]]);
// 63 «hat ihn niemand je mit Mütze gesehen.» Jonte aterriza, pelo al viento, sin gorro; a su lado niños con gorros de lana
shot(74.12, 'Z', null, L => { rbSet(); put(jonte, RBX, RB.hgt(30), 30, .3); actuar(jonte, 0, [[0, { aLx: 2.4, aLz: .4, aRx: .4 }]], { T: L.T }); cara(jonte, L.T, { expr: 'joy' }); breath(jonte, L);
  [KIDS[0], KIDS[2], KIDS[5]].forEach((c, i) => { put(c, RBX - 4 + i * 4 + (i > 0 ? 4 : 0), RB.hgt(34), 34, -.2 + i * .2); actuar(c, 0, [[0, { aLx: 1.4, aRx: 1.4, aLe: 1.6, aRe: 1.6, aLz: -.4, aRz: -.4 }]], { T: L.T }); cara(c, L.T + i, { expr: 'worried' }); shiver(L.T); });
  onBody(jonte, 16, .2, .12, 42, L.k, 13); badge('red', 'KEINE MÜTZE', W / 2, H * .18, clamp((L.lt - .3) / .3)); }, [[.05, 'land_snow', .9], [.4, 'teeth_chatter', .6]]);
// 64 «Und er ist das einzige Kind» todos los niños con gorros, y en medio uno con corona
shot(75.16, 'W', null, L => { stSet({ day: true, c: V(0, 0, 30) }); crowdAt(L, 0, 30, 14, 5, 12, 2, { mode: 'idle', full: true, avoid: [[0, 30]] }); put(jonte, 0, 0, 30, 0); cara(jonte, L.T, { expr: 'smug' }); actuar(jonte, 0, [[0, GEST.cross]], { T: L.T });
  cm([0, 22, 50, 0, 2, 30, 46], [0, 20, 46, 0, 2, 30, 44], L.k); }, [[.2, 'crowd_murmur', .6]]);
// 65 «mit einer Krone.» la corona de cerca, destello
shot(75.99, 'C', null, L => { stSet({ day: true, c: V(0, 0, 30) }); put(jonte, 0, 0, 30, 0); cara(jonte, L.T, { expr: 'smug' }); const h = hp(jonte); cm([h.x, h.y + 2.4, h.z + 4, h.x, h.y + 1.7, h.z, 38], [h.x, h.y + 2.2, h.z + 3.4, h.x, h.y + 1.7, h.z, 36], L.k); grade.uniforms.flash.value = Math.max(0, .5 - L.lt) * .6; }, [[.05, 'sparkle', .9]]);
// 66 «Aus echtem Gold.» Jonte se quita la corona y la hace brillar al sol, GOLD
shot(76.64, 'F', null, L => { stSet({ day: true, c: V(0, 0, 30) }); jonte.props.crown.visible = false; put(jonte, 0, 0, 30, 0); actuar(jonte, 0, [[0, { aRx: 2.2, aRe: .4 }]], { T: L.T }); cara(jonte, L.T, { expr: 'smug' }); inHand(KRONE, jonte, 'R', [0, .5, .3], 1.3); KRONE.rotation.y = L.T * 2;
  onBody(jonte, 11, 0, .1, 40, L.k, 9, null, 4.4); badge('gold', 'ECHTES GOLD', W / 2, H * .2, clamp((L.lt - .1) / .3)); }, [[.05, 'coin_ring', .9]]);
// 67 «Die lag im allerersten Geschenk vom» recuerdo (sepia): Jonte pequeño abre un regalo en un salón con árbol
shot(77.66, 'B', null, L => { kuSet(); sepia(); jonte.root.scale.setScalar(.66); put(jonte, KUX, 0, 2, 0); jonte.root.scale.setScalar(.62); jonte.props.crown.visible = false; actuar(jonte, 0, [[0, { aLx: 1.2, aRx: 1.2, aLe: .9, aRe: .9, lean: .2 }]], { T: L.T }); cara(jonte, L.T, { expr: 'shock', mouth: 'o' });
  const g = show(GESCH[0], KUX, 0, 4.2, 0, 1.2); g.LID.rotation.x = -clamp(L.lt / .5) * 1.8; show(KRONE, KUX, 1.6 + clamp(L.lt / .6) * .6, 4.2, L.T, 1.1); cm([KUX + 3, 4, 12, KUX, 2.4, 3, 42], [KUX + 2.6, 4, 11, KUX, 2.4, 3, 40], L.k); }, [[.1, 'paper_tear', .9], [.5, 'magic_chime', .7]]);
// 68 «allerersten Heiligabend.» el pequeño Jonte se pone la corona: le queda grande
shot(79.02, 'C', null, L => { kuSet(); sepia(); put(jonte, KUX, 0, 2, 0); jonte.root.scale.setScalar(.62); const k = clamp(L.lt / .5); jonte.props.crown.position.y = 1.4 + (1 - k) * 1.2; jonte.props.crown.scale.setScalar(1.25); actuar(jonte, 0, [[0, { aLx: 2.6, aRx: 2.6, aLe: 1.2, aRe: 1.2 }]], { T: L.T }); grin(jonte, L.T);
  POST.push(() => { jonte.props.crown.position.y = 1.4; jonte.props.crown.scale.setScalar(1); }); onFace(jonte, 6, 0, 0, 40, L.k); }, [[.3, 'magic_chime', .6], [.6, 'kid_giggle', .6]]);
// 69 «Und dann bin da ich.» la cocina: Theo con su casco rosa al lado del horno; se gira a cámara
shot(80.38, 'W', null, L => { kuSet(); put(theo, KUX + 3, 0, -6, lerp(1.2, .1, easeOut(clamp(L.lt / .5)))); actuar(theo, 0, [[0, { aLx: .3, aRx: .3 }]], { T: L.T }); cara(theo, L.T, { expr: 'smile' }); onBody(theo, 12, 0, .1, 42, L.k, 10); }, [[.1, 'footstep_wood', .6]]);
// 70 «Ich bin schlecht im Winter.» Theo resbala en el hielo delante de su casa y cae sentado
shot(81.37, 'F', null, L => { stSet({ day: true, c: V(-20, 0, 50) }); const k = clamp(L.lt / .6); put(theo, -20 + k * 1.5, 0, 50, PI / 2); if (k < .5) actuar(theo, 0, [[0, { ...GEST.recoil, lLx: -.8, lRx: .6 }]], { T: L.T }); else { theo.root.position.y = -.9; actuar(theo, 0, [[0, { ...sitPose(), aLx: .6, aRx: .6, aLz: .8, aRz: .8 }]], { T: L.T }); }
  cara(theo, L.T, { expr: 'shock', mouth: 'o' }); dust(V(-19, 0, 50), L.t0 + .35, L.T, 8, .8); onBody(theo, 13, -.6, .12, 42, L.k, 11); }, [[.2, 'slip', .9], [.4, 'thud', .9]]);
// 71 «Ich bin Theo, neun Jahre alt.» Theo saluda tímido: THEO, 9
shot(82.64, 'C', null, L => { kuSet(); put(theo, KUX, 0, -2, 0); actuar(theo, 0, [[0, 'wave']], { T: L.T }); cara(theo, L.T, { expr: 'smile', mouth: 'smile' }); onBody(theo, 10, 0, .1, 40, L.k, 8.6, null, 3.8); badge('tag', 'THEO, 9', W / 2, H * .2, clamp((L.lt - .2) / .3)); }, [[.2, 'ding', .5]]);
// 72 «Ich friere sogar neben dem Ofen.» Theo tiritando abrazado a sí mismo junto al horno encendido
shot(84.23, 'Z', null, L => { kuSet(); put(theo, KUX - 9.5, 0, -9, .35); actuar(theo, 0, [[0, GEST.hug_self]], { T: L.T, extra: shiver(L.T, 2) }); cara(theo, L.T, { expr: 'worried', mouth: 'grimace' }); onBody(theo, 11, .3, .12, 42, L.k, 9); }, [[.1, 'teeth_chatter', .9], [.5, 'fire_crackle', .6]]);
// 73 «Ich habe Angst vor Eiszapfen, vor» Theo bajo el alero del puesto: carámbanos afilados encima
shot(85.82, 'S', null, L => { stSet({ day: true, c: V(32, 0, 20) }); put(theo, 27.5, 0, 24, .9); actuar(theo, 0, [[0, GEST.cower]], { T: L.T }); cara(theo, L.T, { expr: 'shock', mouth: 'o' });
  ICIC.forEach((c, i) => show(c, 26.6 + i * 1.3, 7.2, 23 + i * .3, 0, 1.2)); cm([30, 5, 37, 27, 5, 23.6, 46], [29.6, 5, 36, 27, 5, 23.6, 44], L.k); }, [[.2, 'ice_creak', .8]]);
// 74 «Schneebällen» una bola de nieve se estrella en el casco de Theo
shot(87.2, 'C', 'punch', L => { stSet({ day: true, c: V(0, 0, 40) }); put(theo, 0, 0, 40, .4); const k = clamp(L.lt / .25); actuar(theo, 0, [[0, {}], [.22, GEST.recoil]], { T: L.T }); cara(theo, L.T, { expr: k < 1 ? 'neutral' : 'shock', mouth: 'o' });
  if (k < 1) show(SBALL, lerp(10, .2, k), lerp(5, 5.6, k), lerp(44, 40, k)); else dust(hp(theo).add(V(0, 1, 0)), L.t0 + .25, L.T, 10, .5); onFace(theo, 7, 0, .8, 40, L.k); }, [[.22, 'snowball_hit', 1]]);
// 75 «und vor dem Rodelberg.» Theo, pequeñito al pie de la colina enorme, traga saliva
shot(87.88, 'R', null, L => { rbSet(); put(theo, RBX, RB.hgt(40), 40, PI); actuar(theo, 0, [[0, { headX: -.5, aLx: .2, aRx: .2 }]], { T: L.T }); cara(theo, L.T, { expr: 'worried' }); cm([RBX + 2.5, 4.5, 50, RBX, 14, 0, 54], [RBX + 2, 4.5, 48.5, RBX, 18, -10, 52], L.k); }, [[.3, 'gulp', .8]]);
// 76 «Deshalb trage ich meinen Fahrradhelm auch» Theo abrocha la correa del casco delante del espejo
shot(88.64, 'W', null, L => { ziSet(); put(theo, ZIX + 8, 0, 2, -.4); actuar(theo, 0, [[0, { aLx: 2.3, aLe: 2.2, aRx: 2.3, aRe: 2.2, aLz: -.1, aRz: -.1, headX: -.2 }]], { T: L.T }); cara(theo, L.T, { expr: 'determined' }); onFace(theo, 6, 0, .3, 40, L.k); }, [[.3, 'buckle_click', 1]]);
// 77 «im Haus.» Theo cenando con el casco puesto; mamá lo mira
shot(90.12, 'C', null, L => { kuSet(); sit(theo, KUX - 1.5, 3, 3, PI, L, { aRx: 1.2, aRe: 1.4 }); cara(theo, L.T, { expr: 'happy', mouth: Math.sin(L.T * 9) > 0 ? 'o' : 'flat' }); put(mama, KUX + 4, 0, -3, -.6); cara(mama, L.T, { expr: 'tired' }); actuar(mama, 0, [[0, { aRx: 1.2, aRe: 1.4 }]], { T: L.T }); inHand(TASSE, mama, 'R', [0, -.2, .2], 1);
  cm([KUX - 1, 7, -6, KUX - 1, 4.4, 3, 42], [KUX - 1, 7, -5, KUX - 1, 4.4, 3, 40], L.k); }, [[.1, 'cutlery', .8]]);
// 78 «Denn ein Eiszapfen kann jederzeit vom» un carámbano se suelta del alero (cámara desde abajo)
shot(90.52, 'S', null, L => { stSet({ day: true, c: V(32, 0, 20) }); const k = clamp((L.lt - .7) / .4); ICIC.forEach((c, i) => show(c, 26.6 + i * 1.3, i === 1 ? lerp(7.2, 1.4, easeIn(k)) : 7.2, 23 + i * .3, 0, 1.2)); cm([24, 1.4, 30, 27.9, 6, 23.3, 46], [24.4, 1.4, 29.4, 27.9, 6, 23.3, 44], L.k); }, [[.6, 'ice_crack', 1]]);
// 79 «Dach fallen.» se estrella a un paso de Theo, que da un salto
shot(92.18, 'F', 'punch', L => { stSet({ day: true, c: V(32, 0, 20) }); put(theo, 26, 0, 24.6, .7); saltar(theo, L.lt, 0, { h: 1.6, dur: .4 }); cara(theo, L.T, { expr: 'shock', mouth: 'o' }); dust(V(27.9, .3, 23.3), L.t0, L.T, 12, .7); cm([22, 4, 36, 26.5, 3, 24, 44], [22.4, 4, 35, 26.5, 3, 24, 42], L.k); }, [[0, 'ice_shatter', 1], [.1, 'gasp', .8]]);
// 80 «Die Kinder nennen mich „Ofenhocker“.» niños en la calle señalan a Theo, que mira desde la ventana; bocadillo OFENHOCKER
shot(92.78, 'W', null, L => { stSet({ day: true, c: V(0, 0, 50) }); crowdAt(L, 0, 46, 6, 3, 8, 7, { mode: i => i % 2 ? 'point' : 'cheer', face: V(0, 4, 58), from: 6 }); put(theo, 0, 0, 56, PI); cara(theo, L.T, { expr: 'sad' }); actuar(theo, 0, [[0, GEST.slump]], { T: L.T });
  cm([6, 8, 30, 0, 4, 52, 46], [5, 8, 32, 0, 4, 52, 44], L.k); bubble(KIDS[6], 'OFENHOCKER!', clamp((L.lt - .2) / .3)); }, [[.1, 'kids_laugh', .9], [.5, 'kids_tease', .6]]);
// 81 «Ich war fünf, als Weihnachten anfing.» recuerdo: Theo pequeño (5) cuelga su primera bola en la rama más baja
shot(94.53, 'B', null, L => { stSet({ night: true }); sepia(); BAUM.set('old'); put(theo, -2.4, 0, 13.4, PI); theo.root.scale.setScalar(.56); actuar(theo, 0, [[0, { aRx: 2.2, aRe: .3 }]], { T: L.T }); cara(theo, L.T, { expr: 'happy' });
  const b = LOWP(); cm([b.x + 5, 4, b.z + 9, b.x, 3, b.z + 1, 42], [b.x + 4.4, 4, b.z + 8, b.x, 3, b.z + 1, 40], L.k); badge('tag', '5 JAHRE', W / 2, H * .2, clamp((L.lt - .2) / .3)); }, [[.2, 'music_box', .8]]);
// 82 «Deshalb kann ich mich an kein» Theo mira un calendario de pared: la hoja de DEZEMBER pegada, 31 tachado
shot(96.16, 'Z', null, L => { ziSet(); put(theo, ZIX + 2, 0, -4, PI); actuar(theo, 0, [[0, { headX: -.1, aRx: 1.1, aRe: .2 }]], { T: L.T }); cara(theo, L.T, { expr: 'confused' }); cm([ZIX + 7, 7, 6, ZIX + 1.5, 6, -10, 44], [ZIX + 6, 7, 4, ZIX + 1.5, 6, -10, 42], L.k); badge('red', '31.12. ?', W / 2, H * .22, clamp((L.lt - .2) / .3)); }, [[.2, 'paper_flip', .7]]);
// 83 «einziges Silvester erinnern.» Theo se rasca el casco, interrogación
shot(97.12, 'C', null, L => { ziSet(); put(theo, ZIX + 2, 0, -4, .2); actuar(theo, 0, [[0, GEST.think]], { T: L.T }); cara(theo, L.T, { expr: 'confused' }); onFace(theo, 6, 0, 0, 40, L.k); badge('q', '?', W * .74, H * .24, clamp((L.lt - .2) / .3)); }, [[.3, 'hmm', .8]]);
// 84 «Angeblich gibt es da Raketen, die» sueño: cohetes despegando de la plaza dejando estelas
shot(98.46, 'R', null, L => { stSet({ night: true }); dream(); BAUM.set('green'); for (let i = 0; i < 4; i++) trail(L, V(-30 + i * 20, 2, -20 - i * 6), V(-30 + i * 20 + 4, 70, -30 - i * 6), .1 + i * .18, .9 + i * .18); cm([0, 6, 50, 0, 30, -20, 54], [0, 6, 46, 0, 36, -20, 52], L.k); }, [[.1, 'firework_launch', 1], [.4, 'firework_launch', .8]]);
// 85 «den ganzen Himmel bunt machen.» el cielo entero lleno de fuegos de colores
shot(99.88, 'Z', null, L => { stSet({ night: true }); dream(); fw(L, [[0, -40, 90, -60, 1.2, 0], [.1, 30, 100, -70, 1.3, 1], [.3, 0, 120, -80, 1.4, 2], [.45, -20, 80, -40, 1, 3], [.6, 40, 85, -50, 1.1, 4]]); cm([0, 10, 40, 0, 70, -60, 58], [0, 10, 36, 0, 74, -60, 56], L.k); }, [[0, 'firework_boom', 1], [.3, 'firework_crackle', .9]]);
// 86 «Um Mitternacht umarmen sich alle.» bajo los fuegos, la gente se abraza (parejas y niños)
shot(101.25, 'W', null, L => { stSet({ night: true, c: V(0, 0, 30) }); dream(); fw(L, [[0, -10, 80, -40, 1, 4], [.5, 20, 90, -50, 1, 0]]); for (let i = 0; i < 5; i++) { const a = KIDS[i * 2], b = ELT[i]; const x = -12 + i * 6, z = 30 + (i % 2) * 4; put(a, x - .7, 0, z, PI / 2); put(b, x + .9, 0, z, -PI / 2);
  for (const c of [a, b]) { actuar(c, 0, [[0, { aLx: 1.5, aRx: 1.5, aLz: -.6, aRz: -.6, aLe: .8, aRe: .8, lean: .15 }]], { T: L.T }); cara(c, L.T + i, { expr: 'joy' }); } } cm([0, 8, 54, 0, 4, 30, 46], [0, 8, 50, 0, 4, 30, 44], L.k); }, [[.1, 'crowd_cheer', .8], [.5, 'firework_boom', .6]]);
// 87 «Und dann fängt ein neues Jahr an.» el reloj del Rathaus da las doce con fuegos detrás
shot(102.73, 'I', null, L => { stSet({ night: true }); dream(); ST.RH.setClock(0, 0, 1); fw(L, [[.1, 15, 110, -100, 1, 2], [.4, -15, 115, -100, 1, 1]]); cm([20, 30, -30, 0, 50, -76, 46], [18, 32, -34, 0, 50, -76, 42], L.k); badge('gold', 'NEUES JAHR', W / 2, H * .62, clamp((L.lt - .3) / .3)); }, [[.05, 'clock_bell', 1], [.5, 'firework_boom', .7]]);
// 88 «Wie ein Geburtstag für die ganze» gente con gorros de fiesta y matasuegras, confeti
shot(104.04, 'C', null, L => { stSet({ night: true, c: V(0, 0, 30) }); dream(); crowdAt(L, 0, 30, 12, 4, 12, 3, { mode: 'cheer', full: true }); confetti(V(0, 6, 30), L.t0, L.T, 90, 1.2); cm([0, 10, 50, 0, 4, 30, 46], [0, 9, 46, 0, 4, 30, 44], L.k); }, [[.05, 'party_horn', 1], [.3, 'kids_cheer', .8]]);
// 89 «Stadt.» plano general del pueblo nevado bajo los fuegos
shot(105.3, 'W', null, L => { stSet({ night: true }); dream(); fw(L, [[0, -40, 120, -40, 1.4, 0], [.15, 40, 110, -30, 1.3, 3]]); cm([50, 80, 100, 0, 20, 0, 56], [46, 78, 94, 0, 20, 0, 54], L.k); }, [[0, 'firework_boom', .9]]);
// 90 «Jeden Heiligabend ziehe ich meine beste» Theo se sube la cremallera de la chaqueta, orgulloso
shot(105.77, 'F', null, L => { ziSet(); put(theo, ZIX + 6, 0, 0, -.3); const k = clamp(L.lt / .7); actuar(theo, 0, [[0, { aRx: lerp(.8, 1.8, k), aRe: 1.6, aRz: -.2, aLx: .6, aLe: 1.2, headX: .2 }]], { T: L.T }); cara(theo, L.T, { expr: 'happy' }); onBody(theo, 10, 0, .1, 42, L.k, 8.6, null, 3.6); }, [[.2, 'zipper', 1]]);
// 91 «Jacke an und stehe als Erster» amanece: Theo el primero ante las dos cajas, la plaza vacía
shot(107.43, 'W', null, L => { stSet({ c: V(9, 0, 15) }); put(theo, 8, 0, 21, PI); actuar(theo, 0, [[0, { aLx: .2, aRx: .2 }]], { T: L.T }); cara(theo, L.T, { expr: 'happy' }); breath(theo, L); cm([18, 6, 34, 8, 4, 20, 46], [16, 6, 32, 8, 4, 20, 44], L.k); badge('gold', '1.', W * .7, H * .3, clamp((L.lt - .2) / .3)); }, [[.1, 'footsteps_snow', .7], [.5, 'church_bell', .5]]);
// 92 «in der Schlange.» detrás de Theo crece una fila larguísima de niños
shot(108.91, 'R', null, L => { stSet({ c: V(9, 0, 30) }); put(theo, 8, 0, 21, PI); cara(theo, L.T, { expr: 'happy' }); for (let i = 0; i < 14; i++) { const c = KIDS[i]; put(c, 8 + Math.sin(i * 1.7) * .8, 0, 24.5 + i * 3.2, PI + Math.sin(i) * .2); actuar(c, 0, [[0, { headY: Math.sin(L.T + i) * .3 }]], { T: L.T }); cara(c, L.T + i, { expr: 'neutral' }); }
  cm([16, 10, 12, 8, 3, 36, 48], [18, 12, 10, 8, 3, 40, 46], L.k); }, [[.2, 'kids_chatter', .7]]);
// 93 «Ich nehme meine Kugel aus der» la mano de Theo entra en la caja de la IZQUIERDA (las bolas son rojas)
shot(109.48, 'C', null, L => { stSet({ c: V(9, 0, 15) }); put(theo, 5.6, 0, 18.4, PI); actuar(theo, 0, [[0, GEST.reach]], { T: L.T }); cara(theo, L.T, { expr: 'happy' }); cm([1.5, 6, 21, 5.4, 3.4, 15, 40], [2, 5.6, 20, 5.4, 3.4, 15, 38], L.k); }, [[.3, 'glass_clink', .8]]);
// 94 «Kiste ganz links und hänge sie» Theo saca una bola ROJA y sonríe convencido
shot(110.41, 'Z', null, L => { stSet({ c: V(9, 0, 15) }); put(theo, 5.6, 0, 18.4, PI - .5); actuar(theo, 0, [[0, { aRx: 1.8, aRe: .6 }]], { T: L.T }); cara(theo, L.T, { expr: 'happy', mouth: 'smile' }); inHand(KUG[1], theo, 'R', [.3, -.4, .3], .8);
  onFace(theo, 7.5, .2, -1.6, 40, L.k); }, [[.1, 'sparkle', .6]]);
// 95 «an den untersten Ast.» cuelga la bola roja en la rama más baja del gran árbol
shot(111.72, 'S', null, L => { stSet({ c: V(0, 0, 10) }); BAUM.set('none'); const p = LOWP(); put(theo, p.x + .4, 0, p.z + 2.4, PI); const up = clamp(L.lt / .4); actuar(theo, 0, [[0, { aRx: lerp(.6, 1.7, up), aRe: .2, headX: .2 }]], { T: L.T }); cara(theo, L.T, { expr: 'happy' });
  BAUM.LOW.g.visible = L.lt > .45; BAUM.LOW.m.material.color.setHex(RED); BAUM.LOW.m.visible = true; BAUM.LOW.w.visible = false; if (L.lt <= .45) inHand(KUG[1], theo, 'R', [0, -.1, 0], 1); cm([p.x - 7, 5, p.z + 7, p.x, 3.6, p.z + .8, 42], [p.x - 6.4, 5, p.z + 6.4, p.x, 3.6, p.z + .8, 40], L.k); }, [[.4, 'bell_tiny', .8]]);
// 96 «Grün.» Theo levanta el pulgar, orgulloso (la bola, detrás, es roja)
shot(112.73, 'F', null, L => { stSet({ c: V(0, 0, 10) }); BAUM.set('none'); BAUM.LOW.g.visible = true; BAUM.LOW.m.material.color.setHex(RED); const p = LOWP(); put(theo, p.x + 2.6, 0, p.z + 3.4, .4); actuar(theo, 0, [[0, { aRx: 1.6, aRe: 1.9, aRz: -.2 }]], { T: L.T }); grin(theo, L.T);
  cm([p.x + 4, 4.4, p.z + 10, p.x + 1.4, 3.6, p.z + 1, 40], [p.x + 3.8, 4.4, p.z + 9.4, p.x + 1.4, 3.6, p.z + 1, 38], L.k); badge('green', 'GRÜN ✓', W / 2, H * .18, clamp(L.lt / .2)); }, [[0, 'ding_good', .8]]);
// 97 «Bereit.» Theo hace el saludo militar, satisfecho
shot(113.14, 'C', null, L => { stSet({ c: V(0, 0, 10) }); const p = LOWP(); put(theo, p.x + 2.6, 0, p.z + 3.4, .2); actuar(theo, 0, [[0, { aRx: 2.6, aRz: -.6, aRe: 2.2 }]], { T: L.T }); cara(theo, L.T, { expr: 'determined', mouth: 'smile' }); onFace(theo, 6, 0, 0, 40, L.k); }, [[.05, 'salute', .7]]);
// 98 «Und jedes Jahr ruft der Bürgermeister» de noche: el alcalde en una tarima con un megáfono, la plaza llena
shot(113.81, 'W', null, L => { stSet({ night: true }); BAUM.set('old'); put(mayor, 0, 0, 16, 0); actuar(mayor, 0, [[0, { aRx: 1.9, aRe: 1.8, aLx: .6 }]], { T: L.T }); talk(mayor, L.T, L.t0, L.t1); treeCrowd(L, 16, 2, { r0: 22, r1: 34, mode: 'idle', expr: 'worried' });
  onBody(mayor, 16, 0, .2, 44, L.k, 13); }, [[.1, 'megaphone_on', .8], [.4, 'crowd_murmur', .6]]);
// 99 «um Mitternacht denselben Satz:» el reloj a las doce (campanadas)
shot(115.6, 'I', null, L => { stSet({ night: true }); ST.RH.setClock(0, 0, 1); cm([10, 40, -40, 0, 46, -76, 40], [10, 41, -42, 0, 46, -76, 36], L.k); }, [[.05, 'clock_bell', 1]]);
// 100 «„Eine Kugel ist rot.“» el alcalde levanta la bola roja; la gente se lamenta
shot(116.94, 'Z', 'punch', L => { stSet({ night: true }); put(mayor, 0, 0, 16, 0); actuar(mayor, 0, [[0, { aRx: 2.7, aRe: .2, aRz: .2 }]], { T: L.T }); cara(mayor, L.T, { expr: 'sad', mouth: kitLips(L.T, spoken(L.t0, L.t1)) || 'flat' }); inHand(KUG[1], mayor, 'R', [0, .3, 0], 1.3);
  treeCrowd(L, 12, 4, { r0: 20, r1: 30, mode: 'idle', expr: 'sad' }); onBody(mayor, 12, 0, .15, 42, L.k, 10, null, 4.6); badge('red', 'ROT', W / 2, H * .2, clamp(L.lt / .2)); }, [[0, 'impact', .7], [.2, 'crowd_groan', .9]]);
// 101 «Dann gehe ich nach Hause und» Theo camina solo por la calle nevada, de noche, cabizbajo
shot(118.03, 'S', null, L => { stSet({ night: true, c: V(0, 0, 40) }); walk(theo, L, 22, 48, -PI / 2, 1.6, 0, 'sad'); breath(theo, L); onBody(theo, 14, .5, .12, 42, L.k, 12); }, [[.1, 'footsteps_snow', .8]]);
// 102 «packe Socken aus.» Theo abre un regalo: calcetines. Suspiro.
shot(118.94, 'C', null, L => { ziSet({ night: true }); sit(theo, ZIX - 8, 3.4, -4, .4, L, { aLx: 1.3, aRx: 1.3, aLe: 1, aRe: 1 }); cara(theo, L.T, { expr: 'tired' }); inHand(SOCK[0], theo, 'R', [.4, -.2, .4], .7); onFace(theo, 7.5, .3, -1.8, 40, L.k); }, [[.1, 'paper_tear', .7], [.5, 'sigh', .9]]);
// 103 «Dieses Jahr war Heiligabend, also die» el calendario de Adviento: solo quedan 7 puertas
shot(119.72, 'Z', null, L => { kuSet(); cm([KUX - 13, 9.5, 0, KUX - 16.5, 9.5, -3, 40], [KUX - 13.6, 9.5, -1, KUX - 16.5, 9.5, -3, 36], L.k); }, [[.2, 'paper_flip', .8]]);
// 104 «Abstimmung, in sieben Tagen.» 7 TAGE en rojo
shot(121.38, 'F', 'punch', L => { kuSet(); cm([KUX - 14, 9.5, -2, KUX - 16.5, 9.5, -3, 36], [KUX - 14.2, 9.5, -2.2, KUX - 16.5, 9.5, -3, 34], L.k); badge('red', '7 TAGE', W / 2, H * .4, clamp(L.lt / .2)); }, [[0, 'clock_tick', 1]]);
// 105 «Und diesmal wollte ich das Kind» Theo en su escritorio dibuja un plan: muñeco con interrogación
shot(122.77, 'W', null, L => { ziSet(); sit(theo, ZIX - 8, 3.4, -2, .3, L, { aRx: 1.2, aRe: 1.5, aLx: 1, aLe: 1.5, headX: .4 }); cara(theo, L.T, { expr: 'determined' }); show(ZETTEL0, ZIX - 7.4, 3.8, -.4, 0, .7).rotation.x = -1.2; onBody(theo, 11, 0, .25, 42, L.k, 9, null, 1.6); }, [[.1, 'pencil', .9]]);
// 106 «finden.» primer plano: Theo levanta la vista, decidido
shot(124.0, 'C', null, L => { ziSet(); put(theo, ZIX + 6, 0, -4, .1); actuar(theo, 0, [[0, GEST.fists]], { T: L.T }); cara(theo, L.T, { expr: 'determined' }); onFace(theo, 5.4, 0, 0, 40, L.k); }, [[.05, 'whoosh_soft', .6]]);
// 107 «Denn wenn ich es umstimme, kommt» Theo sueña: fuegos reflejados en su cara, mirando por la ventana
shot(124.39, 'R', null, L => { ziSet({ night: true }); dream(); put(theo, ZIX, 0, 6, PI); actuar(theo, 0, [[0, { headX: -.3 }]], { T: L.T }); cara(theo, L.T, { expr: 'happy' }); FILL.intensity = 30 + Math.sin(L.T * 9) * 18; FILL.color.setHSL((L.T * .3) % 1, .9, .6); onFace(theo, 6, 0, 0, 40, L.k); }, [[.2, 'firework_far', .8]]);
// 108 «endlich Silvester.» el pueblo con fuegos, el SILVESTER que Theo nunca ha visto
shot(125.6, 'Z', null, L => { stSet({ night: true }); dream(); fw(L, [[0, -20, 90, -40, 1.3, 0], [.2, 20, 100, -50, 1.4, 2], [.4, 0, 110, -60, 1.2, 1]]); cm([0, 12, 50, 0, 50, -30, 56], [0, 12, 46, 0, 56, -30, 54], L.k); badge('gold', 'SILVESTER', W / 2, H * .62, clamp((L.lt - .2) / .3)); }, [[0, 'firework_boom', 1], [.4, 'kids_cheer', .6]]);
