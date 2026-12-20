// ===== B: el slime, la notificación, el secreto, las cacerías (53,5 – 100,5 s) =====
// 47 «Aber sogar der schwächste Schleim» un slime sale saltando de los helechos, muy mono
shot(53.47, 'Z', null, L => { waSet(); const sl = SLIME[0]; const hop = Math.max(0, Math.sin(L.lt * 7)) * 1.6; show(sl.g, WAX + lerp(5, 2, L.k), 0, 4, -.3, 1); sl.set(L.T, { hop, squash: hop > .1 ? -.1 : .14 });
  cm([WAX + 5, 3, 16, WAX + 3, 1.8, 4, 40], [WAX + 4.6, 2.8, 14.5, WAX + 2.6, 1.8, 4, 38], L.k); }, [[.2, 'slime_hop', .8], [.6, 'slime_hop', .7]]);
// 48 «im Wald war» yo frente al slime con la espada; barra SLIME llena
shot(54.7, 'W', null, L => { waSet(); put(held, WAX - 2.2, 0, 0, .9); actuar(held, 0, [[0, guardP()]], { T: L.T }); holdSw(HSW, held, 'R', 1.4); cara(held, L.T, { expr: 'determined' });
  const sl = SLIME[0]; show(sl.g, WAX + 3, 0, 1, -1.2, 1); sl.set(L.T); cm([WAX + .4, 4.5, 15, WAX + .4, 2.8, .5, 42], [WAX + .4, 4.5, 14, WAX + .4, 2.8, .5, 40], L.k); hpbar('SLIME', 1, '#3aff6a', L.lt / .2); }, [[.1, 'slime_squish', .5]]);
// 49 «fast unbesiegbar.» el slime me embiste y caigo de culo
shot(55.6, 'C', 'punch', L => { waSet(); const k = clamp(L.lt / .3); put(held, WAX - 2.2 - easeOut(clamp((L.lt - .2) / .3)) * 2.5, 0, 0, .9); actuar(held, 0, [[0, L.lt < .2 ? guardP() : { crouch: .9, lLx: 1.4, lRx: 1.4, lLk: .3, lRk: .3, lean: -.4, aLx: .6, aRx: .9, aLz: .6, aRz: .6, headX: -.2 }]], { T: L.T }); holdSw(HSW, held, 'R', 1.4); cara(held, L.T, { expr: 'shock', mouth: 'o' });
  const sl = SLIME[0]; show(sl.g, WAX + 3 - Math.sin(k * PI) * 3, 0, 1, -1.2, 1); sl.set(L.T, { hop: Math.sin(k * PI) * 1.2, squash: -.1 }); badge3('q', '!', hp(held).add(V(0, 2.4, 0)), (L.lt - .25) / .2);
  cm([WAX, 4.2, 14, WAX, 2.5, .5, 42], [WAX - .3, 4, 13, WAX, 2.5, .5, 42], L.k); }, [[.15, 'boing', .9], [.35, 'thud', .7]]);
// 50 «Jeder Schlag» tajo contra el slime: la hoja se hunde en la gelatina
shot(56.45, 'W', null, L => { waSet(); put(held, WAX - 2.2, 0, 0, .9); const k = clamp(L.lt / 1); actuar(held, 0, [[0, swingP(k)]], { T: L.T }); holdSw(HSW, held, 'R', 1.5); cara(held, L.T, { expr: 'angry', mouth: 'grimace' });
  const sl = SLIME[0]; show(sl.g, WAX + 2.4, 0, 1, -1.2, 1); sl.set(L.T, { squash: k > .38 ? .35 * Math.exp(-(L.lt - .4) * 4) * Math.cos((L.lt - .4) * 22) : 0 });
  cm([WAX + 3, 4.5, 13, WAX + .2, 3, .5, 40], [WAX + 2.6, 4.5, 12.2, WAX + .2, 3, .5, 38], L.k); }, [[.3, 'whoosh', .6], [.42, 'slime_squish', 1]]);
// 51 «prallte einfach an ihm ab.» primer plano: la espada rebota, el slime sonríe; la barra casi ni baja
shot(57.5, 'S', null, L => { waSet(); put(held, WAX - 2.2, 0, 0, .9); const k = clamp(.45 + L.lt * .5); actuar(held, 0, [[0, { ...swingP(.5), aRx: lerp(.4, 2.2, easeOut(clamp(L.lt / .3))), lean: -.2 }]], { T: L.T }); holdSw(HSW, held, 'R', 1.5); cara(held, L.T, { expr: 'shock', mouth: 'grimace' });
  const sl = SLIME[0]; show(sl.g, WAX + 2.4, 0, 1, -1.2, 1); sl.set(L.T, { squash: .25 * Math.exp(-L.lt * 4) * Math.cos(L.lt * 22) }); cm([WAX + 6, 3, 6, WAX + 2.4, 1.8, 1, 38], [WAX + 5.6, 3, 5.6, WAX + 2.4, 1.8, 1, 36], L.k); hpbar('SLIME', .99, '#3aff6a', 1); badge3('big', 'BOING!', V(WAX + 2.4, 4.2, 1), L.lt / .2, .8); }, [[.05, 'boing', 1]]);
// 52 «Ich brauchte fast eine Stunde,» lapso de tiempo: el sol baja, golpe tras golpe; reloj de arena
shot(58.59, 'F', null, L => { waSet(); const g = L.k; if (g > .5) golden(); put(held, WAX - 2.2, 0, 0, .9); actuar(held, 0, [[0, swingP((L.lt * 4) % 1)]], { T: L.T }); holdSw(HSW, held, 'R', 1.5); cara(held, L.T, { expr: 'tired', mouth: 'grimace' }); sweat(held, L.T);
  const sl = SLIME[0]; show(sl.g, WAX + 2.4, 0, 1, -1.2, 1); sl.set(L.T * 3); sh(V(WAX, 0, 0), 40); sun.position.add(V(lerp(-60, 60, g), lerp(0, -70, g), 0));
  cm([WAX - 1, 5, 14, WAX, 2.8, .5, 42], [WAX + 1, 5, 14, WAX, 2.8, .5, 42], L.k); badge('tag', '⏳ 1 STUNDE', W / 2, H * .2, L.lt / .25); hpbar('SLIME', lerp(.95, .08, g), '#3aff6a', 1); }, [[.1, 'clock_tick', .6], [.5, 'whoosh', .4], [.9, 'whoosh', .4]]);
// 53 «nur um einen einzigen zu besiegen.» último golpe: el slime estalla en gotas; yo agotado al atardecer
shot(59.94, 'Z', 'punch', L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .9); actuar(held, 0, [[0, L.lt < .4 ? swingP(.4 + L.lt) : { crouch: .25, lean: .35, aRx: .4, aLx: .3, aLe: .4, headX: .2 }]], { T: L.T }); holdSw(HSW, held, 'R', 1.5); cara(held, L.T, { expr: 'tired', mouth: 'o' }); sweat(held, L.T);
  const sl = SLIME[0]; if (L.lt < .08) { show(sl.g, WAX + 2.4, 0, 1, -1.2, 1); sl.set(L.T); } goo(L, V(WAX + 2.4, 1, 1), .06, 16); hpbar('SLIME', 0, '#3aff6a', 1 - (L.lt - .6) / .3);
  cm([WAX + 2, 5, 13, WAX + .4, 2.6, .5, 42], [WAX + 2.2, 5.2, 12.4, WAX + .4, 2.6, .5, 42], L.k); }, [[.05, 'slime_pop', 1], [.4, 'pant', .6]]);
// 54 «Doch genau in diesem Moment» zoom lento a mí, quieto; la espada titila
shot(61.26, 'C', 'slow', L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .3); actuar(held, 0, [[0, { aRx: .5, aRe: .3, headX: .1 }]], { T: L.T }); holdSw(HSW, held, 'R', .6); cara(held, L.T, { expr: 'confused' });
  if (L.lt > .9) sparks(L, swMid(HSW), .9, { n: 14, col: 0x8affff, v: 1.2, g: 0, up: 1, s: .2, dur: .8 }); onBody(held, 12, .2, .12, 42, L.k, 8, .1); });
// 55 «passierte etwas,» destellos cian suben de la hoja oxidada
shot(62.2, 'W', null, L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .3); actuar(held, 0, [[0, { aRx: .5, aRe: .3, headX: .25 }]], { T: L.T }); holdSw(HSW, held, 'R', .6); cara(held, L.T, { expr: 'shock', mouth: 'o' });
  const m = swMid(HSW); aura(L, m, 0x8affff, 50, 1); SL.color.setHex(0x8affff); SL.intensity = 40; SL.position.copy(m); cm([m.x + 3, m.y + .5, m.z + 4, m.x, m.y, m.z, 40], [m.x + 2.6, m.y + .5, m.z + 3.6, m.x, m.y, m.z, 38], L.k); }, [[.1, 'shimmer', .8]]);
// 56 «das mein ganzes Leben verändern sollte.» contrapicado: rayos de sol entre los árboles, hojas cayendo
shot(62.93, 'S', 'slow', L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .3); actuar(held, 0, [[0, { aRx: .5, aRe: .3, headX: -.1 }]], { T: L.T }); holdSw(HSW, held, 'R', .6); cara(held, L.T, { expr: 'determined' }); aura(L, swMid(HSW), 0x8affff, 30, 1);
  onBody(held, 10, -.3, -.35, 46, L.k, 7, -.2, 4); });
// 57 «Vor mir erschien eine seltsame Nachricht.» un panel SYSTEM aparece flotando delante de mí
shot(64.93, 'F', null, L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .3); actuar(held, 0, [[0, GEST.recoil]], { T: L.T }); holdSw(HSW, held, 'R', .6); cara(held, L.T, { expr: 'shock', mouth: 'o' });
  onBody(held, 11, .15, .1, 42, L.k, 10); panel('SYSTEM', 'NEUE NACHRICHT', 'c', (L.lt - .1) / .25, { vs: 70 }); }, [[.1, 'notification', 1]]);
// 58 «Monster besiegt.»
shot(66.75, 'Z', null, L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .3); actuar(held, 0, [[0, { aRx: .5, aRe: .3, headX: -.15 }]], { T: L.T }); holdSw(HSW, held, 'R', .6); cara(held, L.T, { expr: 'shock', mouth: 'open_smile' });
  onFace(held, 6, -.6, .5, 40, L.k, 5.4); panel('MONSTER BESIEGT', null, 'g', L.lt / .2); }, [[.02, 'ding_good', .9]]);
// 59 «Schadensmultiplikator dauerhaft» el panel se amplía: DAUERHAFTER SCHADEN
shot(67.91, 'S', null, L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .3); actuar(held, 0, [[0, { aRx: .5, aRe: .3, headX: -.15 }]], { T: L.T }); holdSw(HSW, held, 'R', .6); cara(held, L.T, { expr: 'shock', mouth: 'o' });
  onBody(held, 13, -.3, .14, 42, L.k, 12); panel('MONSTER BESIEGT', 'DAUERHAFTER SCHADEN', 'g', 1, { vs: 56 }); }, [[.05, 'click_set', .6]]);
// 60 «um zehn Prozent erhöht.» +10 % y una explosión de chispas verdes en la espada
shot(69.0, 'Z', 'punch', L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .3); actuar(held, 0, [[0, { aRx: 1.3, aRe: .4, headX: -.1 }]], { T: L.T }); holdSw(HSW, held, 'R', 1.3); cara(held, L.T, { expr: 'happy', mouth: 'open_smile' });
  const m = swMid(HSW); sparks(L, m, 0, { n: 70, col: 0x3aff8a, v: 6, g: 1, s: .3 }); onBody(held, 10, .3, .08, 42, L.k, 9); panel('MONSTER BESIEGT', '+10 %', 'g', 1); }, [[0, 'level_up', 1]]);
// 61 «Ich schaute sofort auf mein Schwert.» levanto la espada delante de la cara
shot(70.11, 'W', null, L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .3); const k = easeOut(clamp(L.lt / .4)); actuar(held, 0, [[0, { aRx: lerp(.5, 1.7, k), aRz: -.25 * k, aRe: lerp(.3, 1.5, k), headX: .05 }]], { T: L.T }); holdSw(HSW, held, 'R', lerp(.6, 2.2, k)); cara(held, L.T, { expr: 'confused' });
  onBody(held, 9, .4, .08, 40, L.k, 8, .3, 3.9); }, [[.1, 'sword_draw', .5]]);
// 62 «Der Multiplikator war von null Komma drei» la hoja oxidada de cerca, etiqueta ×0,3
shot(71.54, 'S', null, L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .3); actuar(held, 0, [[0, { aRx: 1.7, aRz: -.25, aRe: 1.5 }]], { T: L.T }); holdSw(HSW, held, 'R', 2.2); cara(held, L.T, { expr: 'confused' });
  const m = swMid(HSW); cm([m.x + 4, m.y + .6, m.z + 3, m.x, m.y, m.z, 40], [m.x + 3.5, m.y + .5, m.z + 2.6, m.x, m.y, m.z, 38], L.k); mult('×0,3', swTip(HSW), L.lt / .2, '#ff6a6a'); }, [[.1, 'tick', .5]]);
// 63 «auf null Komma drei drei gestiegen.» la etiqueta cambia a ×0,33 en verde, mi sonrisa
shot(73.2, 'C', null, L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .3); actuar(held, 0, [[0, { aRx: 1.7, aRz: -.25, aRe: 1.5 }]], { T: L.T }); holdSw(HSW, held, 'R', 2.2); cara(held, L.T, { expr: 'happy', mouth: 'open_smile' });
  const up = L.lt > .45; onFace(held, 6.4, .2, -1.2, 40, L.k, 5.8); mult(up ? '×0,33' : '×0,3', swTip(HSW), 1, up ? '#3aff8a' : '#ff6a6a'); if (up) sparks(L, swTip(HSW), .45, { n: 30, col: 0x3aff8a, v: 3, g: 1, s: .25 }); }, [[.45, 'ding_good', 1]]);
// 64 «Genau da entdeckte ich» primer plano: ojos abiertos de par en par
shot(74.88, 'Z', null, L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .3); actuar(held, 0, [[0, { aRx: 1.7, aRz: -.25, aRe: 1.5 }]], { T: L.T }); holdSw(HSW, held, 'R', 2.2); cara(held, L.T, { expr: 'shock', eyes: 'wide', mouth: 'o' });
  onFace(held, 4.2, 0, 0, 38, L.k, 3.6); }, [[.05, 'whoosh_in', .7]]);
// 65 «die geheime Fähigkeit meiner Waffe.» la espada emana un aura morada; panel GEHEIME FÄHIGKEIT
shot(75.9, 'F', null, L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .3); actuar(held, 0, [[0, { aRx: 1.3, aRe: .4, headX: -.05 }]], { T: L.T }); holdSw(HSW, held, 'R', 1.3); cara(held, L.T, { expr: 'determined' });
  const m = swMid(HSW); aura(L, m, 0xd84aff, 60, 1.4); SL.color.setHex(0xd84aff); SL.intensity = 20; SL.position.copy(m); onBody(held, 11, -.25, .1, 42, L.k, 10); panel('GEHEIME FÄHIGKEIT', 'KEIN LIMIT', 'p', (L.lt - .1) / .25, { vs: 74 }); }, [[.1, 'magic_hum', .8]]);
// 66 «Jedes Monster, das ich besiegte,» corto un slime de un tajo: estalla
shot(77.08, 'W', null, L => { waSet(); put(held, WAX - 2, 0, 6, 1.0); const k = clamp(L.lt / .9); actuar(held, 0, [[0, swingP(k)]], { T: L.T }); holdSw(HSW, held, 'R', 1.5); cara(held, L.T, { expr: 'angry', mouth: 'grimace' });
  const sl = SLIME[1]; if (k < .42) { show(sl.g, WAX + 2.4, 0, 7, -1.2, 1); sl.set(L.T); } goo(L, V(WAX + 2.4, 1, 7), .4, 14); cm([WAX + 1, 4.5, 19, WAX + .3, 2.8, 6.5, 42], [WAX + .6, 4.5, 18, WAX + .3, 2.8, 6.5, 40], L.k); }, [[.35, 'whoosh', .7], [.4, 'slime_pop', 1]]);
// 67 «machte sie für immer stärker.» la etiqueta sube: ×0,36 → ×0,40; la hoja brilla un instante
shot(78.82, 'Z', null, L => { waSet(); put(held, WAX - 2, 0, 6, .3); actuar(held, 0, [[0, raiseP()]], { T: L.T }); holdSw(HSW, held, 'R', .1); cara(held, L.T, { expr: 'happy', mouth: 'open_smile' });
  const v = lerp(.36, .48, clamp(L.lt / .8)); mult('×' + v.toFixed(2).replace('.', ','), swTip(HSW), 1, '#3aff8a'); sparks(L, swTip(HSW), 0, { n: 40, col: 0x3aff8a, v: 4, g: .5, s: .25, dur: 1 }); onBody(held, 13, .2, .02, 44, L.k, 12, .1, 4.4); }, [[.05, 'level_up', .8]]);
// 68 «Und anders als alle anderen Waffen» las armas de la ciudad tienen un tope: MAX
shot(80.14, 'S', null, L => { stSet({ c: V(40, 0, 30) }); const sws = [SW[0], SW[1], SW[2]]; sws.forEach((w, i) => { show(w, 37 + i * 2.4, 4.6, 28, 0, 1.2).rotation.set(0, -.5, (i - 1) * .08); mult(['MAX ×50', 'MAX ×100', 'MAX ×200'][i], V(39.4, 3.2 + i * 1.5, 28), (L.lt - i * .15) / .2, '#ff6a6a'); });
  cm([39.4, 6, 44, 39.4, 6.2, 28, 44], [39.4, 6.2, 42, 39.4, 6.2, 28, 42], L.k); }, [[.1, 'tick', .5], [.3, 'tick', .5], [.45, 'tick', .5]]);
// 69 «hatte meine kein Limit.» panel WAFFENLIMIT → KEINS en rojo vibrante
shot(81.3, 'F', 'punch', L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .3); actuar(held, 0, [[0, { aRx: 1.3, aRe: .4 }]], { T: L.T }); holdSw(HSW, held, 'R', 1.3); cara(held, L.T, { expr: 'grin', mouth: 'grin', eyes: 'happy' });
  onBody(held, 10, .2, .1, 42, L.k, 9); panel('WAFFENLIMIT', L.lt > .3 ? 'KEINS' : '…', 'r', 1, { vc: '#ff3a4a' }); }, [[.3, 'impact', .7], [.32, 'dark_hit', .5]]);
// 70 «Aber das durfte niemand erfahren.» me llevo el dedo a los labios: ¡chist!
shot(82.4, 'C', null, L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2.2, 0, 0, .1); actuar(held, 0, [[0, { aLx: 2.0, aLz: -.4, aLe: 2.4, aRx: .3, headY: Math.sin(L.T * 3) * .3 }]], { T: L.T }); holdSw(HSW, held, 'R', .4); cara(held, L.T, { expr: 'sus', mouth: 'o' });
  onFace(held, 6, .2, .6, 40, L.k, 5.4); badge('tag', 'PSST!', W * .5, H * .22, L.lt / .25); }, [[.1, 'shh', .8]]);
// 71 «Also schlich ich mich jede Nacht heimlich» de noche por la calle, agachado, junto a las ventanas encendidas
shot(83.67, 'W', null, L => { stSet({ night: true, c: V(-60, 0, 20) }); const p = caminar(held, L.lt, { x: -62, z: 30, ry: PI, speed: 2.6, T: L.T, extra: GEST.sneak }); holdSw(HSW, held, 'R', .5); cara(held, L.T, { expr: 'sus' });
  cm([-58, 5, 14, -62, 3.4, 26, 44], [-58.4, 5, 13.5, -62, 3.4, 25, 42], L.k); }, [[.1, 'sneak_steps', .7], [.5, 'owl', .5]]);
// 72 «aus dem Haus und jagte Monster.» corro por el bosque de noche con la espada; luciérnagas
shot(85.0, 'S', null, L => { waSet({ night: true }); caminar(held, L.lt, { x: WAX - 4, z: 20, ry: PI - .2, run: true, T: L.T }); holdSw(HSW, held, 'R', 1.1); cara(held, L.T, { expr: 'determined' }); const h = held.root.position;
  cm([h.x - 5, 4.5, h.z - 12, h.x, 3.2, h.z, 46], [h.x - 5, 4.5, h.z - 11, h.x, 3.2, h.z, 46], L.k); }, [[.05, 'run_steps', .7], [.4, 'night_forest', .5]]);
// 73 «Normale Monster» de noche, un slime: tajo, estalla
shot(86.62, 'W', null, L => { waSet({ night: true }); put(held, WAX - 2, 0, 0, .9); const k = clamp(L.lt / .7); actuar(held, 0, [[0, swingP(k)]], { T: L.T }); holdSw(HSW, held, 'R', 1.5); cara(held, L.T, { expr: 'angry', mouth: 'grimace' });
  const sl = SLIME[2]; if (k < .42) { show(sl.g, WAX + 2.4, 0, 1, -1.2, 1); sl.set(L.T); } goo(L, V(WAX + 2.4, 1, 1), .3, 12); cm([WAX + 1, 4.5, 13, WAX + .2, 2.8, .5, 42], [WAX + .8, 4.5, 12.4, WAX + .2, 2.8, .5, 41], L.k); }, [[.25, 'whoosh', .6], [.3, 'slime_pop', .9]]);
// 74 «brachten mir zehn Prozent,» panel NORMALES MONSTER +10 %
shot(87.4, 'Z', null, L => { waSet({ night: true }); put(held, WAX - 2, 0, 0, .5); actuar(held, 0, [[0, { aRx: 1.3, aRe: .4 }]], { T: L.T }); holdSw(HSW, held, 'R', 1.3); cara(held, L.T, { expr: 'happy' }); sparks(L, swMid(HSW), 0, { n: 40, col: 0x3aff8a, v: 4, g: 1, s: .25 });
  onBody(held, 11, .3, .1, 42, L.k, 10); panel('NORMALES MONSTER', '+10 %', 'g', L.lt / .2); }, [[.05, 'ding_good', .8]]);
// 75 «seltene, wie die Steinwölfe,» un lobo de piedra salta de entre los árboles, ojos azules
shot(88.22, 'C', null, L => { waSet({ night: true }); const w = WOLF[0]; const k = clamp(L.lt / 1.3); show(w.g, WAX + lerp(14, 4, k), Math.sin(k * PI) * 3, lerp(-8, 2, k), -2.2 + k * .4, 1); w.run(L.T, 1); w.snarl(L.T);
  cm([WAX - 6, 4, 14, WAX + 6, 4, -2, 46], [WAX - 5, 4, 13, WAX + 4, 4, 0, 44], L.k); }, [[.05, 'growl', 1], [.6, 'rocks_step', .6]]);
// 76 «dreißig Prozent,» lo parto con la espada: se desmorona; panel SELTENES MONSTER +30 %
shot(89.8, 'Z', 'punch', L => { waSet({ night: true }); put(held, WAX - 2, 0, 0, .9); actuar(held, 0, [[0, swingP(clamp(.38 + L.lt))]], { T: L.T }); holdSw(HSW, held, 'R', 1.5); cara(held, L.T, { expr: 'angry', mouth: 'grimace' });
  const w = WOLF[0]; show(w.g, WAX + 3.4, 0, 1, -1.4, 1); w.die(easeOut(clamp(L.lt / .5))); rocks(L, V(WAX + 3.4, 3, 1), 0, 10, .8); cm([WAX + .5, 5, 16, WAX + 1, 3, .5, 44], [WAX + .3, 5.2, 15, WAX + 1, 3, .5, 44], L.k); panel('SELTENES MONSTER', '+30 %', 'c', (L.lt - .1) / .2); }, [[0, 'rocks_crash', .9], [.1, 'ding_good', .7]]);
// 77 «und starke, wie die Felsgolems,» un gólem enorme se levanta: contrapicado, el suelo tiembla
shot(90.79, 'S', 'slow', L => { waSet({ night: true }); const g = GOLEM[0]; show(g.g, WAX + 4, -lerp(6, 0, easeOut(clamp(L.lt / 1.2))), -12, -.3, 1.1); g.walk(L.T * .5); dust(V(WAX + 4, 0, -12), 0, L.lt, 12, 2); SHAKE = .5;
  put(held, WAX - 1, 0, 2, PI - .3); actuar(held, 0, [[0, GEST.recoil]], { T: L.T }); holdSw(HSW, held, 'R', 1.4); cara(held, L.T, { expr: 'shock', mouth: 'o' });
  cm([WAX - 4, 2, 14, WAX + 3, 10, -10, 52], [WAX - 4, 2, 12, WAX + 3, 11, -10, 50], L.k); }, [[.05, 'rumble', 1], [.4, 'golem_roar', .8]]);
// 78 «sogar siebzig Prozent.» panel STARKES MONSTER +70 % sobre el núcleo de lava
shot(92.39, 'Z', null, L => { waSet({ night: true }); const g = GOLEM[0]; show(g.g, WAX + 4, 0, -12, -.3, 1.1); g.walk(L.T * .5); cm([WAX, 6, 6, WAX + 4, 9, -12, 46], [WAX, 6.5, 5, WAX + 4, 9.5, -12, 44], L.k); panel('STARKES MONSTER', '+70 %', 'p', L.lt / .2); }, [[.05, 'ding_good', .8]]);
// 79 «Beim ersten Golem» el puño del gólem cae, me tiro a un lado
shot(93.46, 'W', null, L => { waSet({ night: true }); const g = GOLEM[0]; show(g.g, WAX + 4, 0, -6, -.5, 1.1); g.smash(clamp(L.lt / .8)); put(held, WAX - 1 - easeOut(clamp((L.lt - .3) / .3)) * 3, 0, 2, PI * .8); actuar(held, 0, [[0, L.lt < .3 ? guardP() : GEST.cower]], { T: L.T }); holdSw(HSW, held, 'R', 1.4); cara(held, L.T, { expr: 'shock', mouth: 'grimace' });
  if (L.lt > .5) { dust(V(WAX + 1, 0, 0), .5, L.lt, 12, 1.6); rocks(L, V(WAX + 1, .5, 0), .5, 8, .8); SHAKE = 1; } cm([WAX - 20, 7, 16, WAX + 1, 7, -3, 50], [WAX - 20.5, 7, 16.5, WAX + 1, 7, -3, 50], L.k); }, [[.4, 'whoosh_big', .7], [.55, 'impact', 1], [.6, 'rocks_fall', .7]]);
// 80 «wäre ich fast gestorben.» salgo despedido contra un árbol; destello rojo
shot(94.3, 'C', 'punch', L => { waSet({ night: true }); const k = easeOut(clamp(L.lt / .35)); put(held, WAX - 4 - k * 5, Math.sin(k * PI) * 2, 2, PI * .6); held.root.rotation.z = k * .6; actuar(held, 0, [[0, { ...GEST.recoil, aLz: 1.4, aRz: 1.4 }]], { T: L.T }); cara(held, L.T, { expr: 'shock', mouth: 'grimace', eyes: 'squint' });
  TINT = L.lt < .25 ? 'rgba(160,0,0,.28)' : null; dust(V(WAX - 9, 2, 2), .3, L.lt, 8, 1); const hh = held.root.position; cm([hh.x + 2, 5, hh.z + 15, hh.x, 3.5, hh.z, 46], [hh.x + 1.5, 5, hh.z + 14.5, hh.x, 3.5, hh.z, 46], L.k); }, [[.05, 'hit_heavy', 1], [.3, 'thud', .8], [.35, 'groan', .6]]);
// 81 «Aber mit jedem Sieg» me levanto, me limpio la cara; decidido
shot(95.24, 'S', null, L => { waSet({ night: true }); put(held, WAX - 2, 0, 2, .4); const k = easeOut(clamp(L.lt / .6)); actuar(held, 0, [[0, { crouch: lerp(.7, 0, k), lean: lerp(.5, 0, k), aLx: lerp(.6, 2.2, k), aLe: 2.2 * k, aLz: -.3, aRx: 1.0 }]], { T: L.T }); holdSw(HSW, held, 'R', 1.4); cara(held, L.T, { expr: 'determined', mouth: 'grimace' });
  onBody(held, 9, .2, .05, 40, L.k, 8, .1, 3.6); }, [[.1, 'cloth', .6], [.5, 'breath_in', .6]]);
// 82 «wurde mein Schlag härter.» un gran tajo: el gólem se desmorona en rocas
shot(96.2, 'Z', 'punch', L => { waSet({ night: true }); const g = GOLEM[0]; show(g.g, WAX + 4, 0, -6, -.5, 1.1); g.crumble(easeIn(clamp((L.lt - .2) / .8))); put(held, WAX - 1.5, 0, 1, PI * .85 + .5); actuar(held, 0, [[0, swingP(clamp(.3 + L.lt * .8))]], { T: L.T }); holdSw(HSW, held, 'R', 1.5); cara(held, L.T, { expr: 'angry', mouth: 'grimace' });
  sparks(L, V(WAX + 3, 7, -4), .1, { n: 60, col: 0xffa020, v: 9, s: .4 }); rocks(L, V(WAX + 4, 6, -6), .2, 14, 1.4); dust(V(WAX + 4, 0, -6), .4, L.lt, 14, 2); cm([WAX - 20, 8, 15, WAX + 1, 7, -3, 52], [WAX - 20.5, 8.5, 15.5, WAX + 1, 7, -3, 54], L.k); }, [[.1, 'whoosh_big', 1], [.25, 'rocks_crash', 1]]);
// 83 «Nach Dutzenden Siegen» montaje: un lobo y slimes caen uno tras otro; contador de victorias
shot(97.29, 'R', null, L => { waSet({ night: true }); put(held, WAX - 2, 0, 0, .9); actuar(held, 0, [[0, swingP((L.lt * 2.2) % 1)]], { T: L.T }); holdSw(HSW, held, 'R', 1.5); cara(held, L.T, { expr: 'angry', mouth: 'grimace' });
  const n = Math.floor(L.lt * 2.2); const sl = SLIME[n % 3]; if ((L.lt * 2.2) % 1 < .42) { show(sl.g, WAX + 2.4, 0, 1, -1.2, 1); sl.set(L.T); } else goo(L, V(WAX + 2.4, 1, 1), n / 2.2 + .42 / 2.2, 10);
  cm([WAX + 1, 4.5, 13, WAX + .2, 2.8, .5, 42], [WAX + .6, 4.5, 12.6, WAX + .2, 2.8, .5, 42], L.k); badge('tag', 'SIEGE: ' + (20 + Math.floor(L.k * 26)), W / 2, H * .2, L.lt / .2); }, [[.2, 'slime_pop', .7], [.65, 'slime_pop', .7], [1.1, 'slime_pop', .7]]);
// 84 «erreichte mein Multiplikator» panel WEAPON STATUS contando hacia ×10; amanece
shot(98.65, 'Z', null, L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2, 0, 0, .3); actuar(held, 0, [[0, { aRx: 1.3, aRe: .4 }]], { T: L.T }); holdSw(HSW, held, 'R', 1.3); cara(held, L.T, { expr: 'determined' });
  onBody(held, 15, -.2, .1, 42, L.k, 14); panel('WAFFENSTATUS', '×' + countUp(1.2, 9.9, L.lt / .8, easeIn), 'o', L.lt / .2); }, [[.05, 'counter', .7]]);
// 85 «endlich das Zehnfache.» alzo la espada al amanecer: ×10 en dorado, rayos de sol
shot(99.6, 'F', null, L => { waSet(); golden(); FILL.intensity = 20; put(held, WAX - 2, 0, 0, .3); actuar(held, 0, [[0, raiseP()]], { T: L.T }); holdSw(HSW, held, 'R', .1); grin(held, L.T); HSW.userData.morph(.12);
  sparks(L, swTip(HSW), 0, { n: 60, col: 0xffd23f, v: 5, g: 1, s: .3 }); onBody(held, 14, .1, -.05, 46, L.k, 13, .05, 4.6); panel('WAFFENSTATUS', '×10', 'y', 1, { vc: '#ffe23a' }); }, [[.02, 'level_up', 1], [.1, 'choir', .5]]);
