// ---------- A: gancho y la regla (0 – 34 s) ----------
// 1 «In dieser Stadt»: GANCHO. La Hauptstraße de noche: el Wächter avanza hacia cámara por el centro; la gente se queda quieta a los lados;
// a un hombre se le cae una manzana ROJA y la garra la atrapa al vuelo → la regla se entiende en 1 s. Golpe de zoom + zoom lento.
shot(0, 'Z', 'hook', L => { stadtS(L); const z0 = 236; wach(L, 0, z0, 0, { sp: 3.2, aR: [1.2 * clamp((L.lt - .35) / .3), .25, .6, .4 + .5 * clamp((L.lt - .6) / .2)], headX: .35, headY: -.1 });
  gentio(L, -10, -6, 250, 268, 4, 3, { ry: () => PI / 2 + .3 }); gentio(L, 6, 10, 250, 268, 4, 5, { ry: () => -PI / 2 - .3, from: 4 });
  const a = clamp((L.lt - .1) / .5); const ap = V(2.4, lerp(5.2, 1.5, a * a) + (L.lt > .75 ? 9 : 0), 248); const AP = APFEL; AP.visible = true; AP.position.copy(L.lt > .75 ? wHand(1) : ap); AP.scale.setScalar(1.3);
  pose(kraemer, 5.2, 0, 251, -PI / 2 - .5, L, { aRx: .6 - a * .4, aRe: .4, headX: .2 + a * .2 }, 'shock', { mouth: 'o' });
  const p = WA.root.position; cm([0, 13, p.z + 44, 0, 8, p.z, 54], [0, 10, p.z + 30, 0, 8.5, p.z + 2, 48], L.k); sh(V(0, 0, p.z + 10), 40); },
  [[0, 'whoosh_up', .6], [.1, 'wind', .4], [.2, 'steps', .5], [.8, 'hand_glass', .5]]);
// 2 «kann das Monster»: contrapicado del Wächter: la cabeza gira despacio, los ojos rojos se encienden más
shot(0.98, 'C', null, L => { stadtS(L); wach(L, 0, 250, PI * .02, { headY: lerp(.5, -.15, easeInOut(L.k)), headX: .25, aL: [.15, .3, .5], aR: [.2, .25, .6], eyes: 1 + L.k * .5 });
  const h = wHead(); cm([h.x - 2, h.y - 8, h.z + 14, h.x, h.y - 1, h.z, 46], [h.x - 1, h.y - 7, h.z + 11, h.x, h.y - .6, h.z, 42], L.k); sh(V(0, 0, 250), 30); }, [[.05, 'growl', .4], [.4, 'creepy_ting', .5]]);
// 3 «nur eine einzige Farbe»: primerísimo plano de los ojos rojos (todo lo demás oscuro); destello rojo
shot(1.98, 'F', null, L => { stadtS(L); wach(L, 0, 250, 0, { headY: Math.sin(L.T * 2) * .08, headX: .1, eyes: 1.4 }); const h = wHead(); cm([h.x + .6, h.y - .4, h.z + 10, h.x, h.y - .2, h.z, 34], [h.x + .4, h.y - .3, h.z + 8, h.x, h.y - .2, h.z, 32], L.k); DARK = .1; sh(h, 14); }, [[.1, 'hum_low', .5]]);
// 4 «sehen:»: la calle vista desde arriba del Wächter: todo gris-azul, la gente quieta
shot(3.13, 'W', null, L => { stadtS(L); wach(L, 0, 230, 0, { headX: .5 }); gentio(L, -10, 10, 246, 280, 9, 8, { expr: 'shock' }); BW = .55; const h = wHead(); cm([h.x + 2, h.y + 7, h.z - 16, 0, 0, 262, 56], [h.x + 2, h.y + 6, h.z - 13, 0, 0, 264, 52], L.k); }, [[0, 'whoosh_down', .5]]);
// 5 «Rot.»: golpe: la manzana roja en la garra, que se cierra; ROT
shot(3.65, 'I', 'punch', L => { stadtS(L); wach(L, 0, 250, 0, { aR: [1.5, .3, 1.1, .2 + .9 * easeOut(clamp(L.lt / .35)), 0], headX: .45, eyes: 1.5 }); const hd = wHand(1); const AP = APFEL; AP.visible = true; AP.position.copy(hd).add(V(0, .3, .4)); AP.scale.setScalar(1.0);
  cm([hd.x + 4, hd.y + 1.5, hd.z + 11, hd.x, hd.y - .5, hd.z, 40], [hd.x + 3.4, hd.y + 1.2, hd.z + 9.4, hd.x, hd.y - .5, hd.z, 38], L.k); pop2('red', 'ROT', W / 2, H * .2, L, .05, 1.2); sh(hd, 14); }, [[0, 'impact', .7], [.05, 'magic_hit', .5]]);
// 6 «Deshalb gibt es bei uns keine roten Autos,»: coches azules, blancos y plateados pasan por la Hauptstraße de día
shot(4.31, 'S', null, L => { stadtS(L, { t: 'dawn' }); const z = 140 + L.lt * 14; GW.CARS[0].position.set(-6, 0, z); GW.CARS[1].position.set(6, 0, 214 - L.lt * 16);
  walk(EX[0], L, -14, 150, 0, 2.2, 0, { expr: 'happy' }); walk(EX[1], L, 14, 175, PI, 2.2, 1); cm([-1, 4.5, z + 22, -4, 2.4, z, 46], [1, 4.2, z + 20, -4, 2.4, z + 3, 44], L.k); pop2('big', 'KEINE ROTEN AUTOS', W / 2, H * .17, L, .15, .62); },
  [[0, 'car_pass', .6], [.6, 'car', .4]]);
// 7 «keine roten Ampeln»: el semáforo: amarillo → verde; arriba, la luz tapada con una X
shot(6.51, 'R', null, L => { stadtS(L, { t: 'dawn' }); const A = GW.AMP[0]; const on = L.lt > .45; A.userData.lights[1].material.emissiveIntensity = on ? .1 : 2.2; A.userData.lights[2].material.emissiveIntensity = on ? 2.6 : .1;
  cm([7, 9.5, 131, 12, 10.4, 120.5, 40], [7.8, 10, 129, 12, 10.6, 120.6, 36], L.k); pop2('big', 'KEINE ROTEN AMPELN', W / 2, H * .17, L, .1, .6); }, [[.45, 'click_metal', .6], [.05, 'tick', .4]]);
// 8 «und keine roten Dächer.»: dron sobre los tejados de pizarra gris-azul; humo de chimeneas
shot(7.69, 'F', null, L => { stadtS(L, { t: 'dawn' }); cm([-60, 70, 180, 0, 18, 250, 54], [-40, 58, 205, 0, 16, 265, 50], L.k); pop2('big', 'KEINE ROTEN DÄCHER', W / 2, H * .17, L, .1, .6); }, [[0, 'wind', .5], [.2, 'birds', .4]]);
// 9 «Sogar Coca-Cola liefert hier»: llega el camión plateado de Coca-Cola y el repartidor baja una caja
shot(8.96, 'W', null, L => { stadtS(L, { t: 'dawn' }); const T_ = GW.TRUCK; const k = easeOut(clamp(L.k * 1.4)); T_.position.set(7.2, 0, lerp(150, 118, k));
  const d = walk(EX[2], L, 13, 122, PI * .9, .8, 0, { pose: { aLx: 1.2, aRx: 1.2, aLe: 1.4, aRe: 1.4 }, expr: 'happy', mouth: 'smile' }); attach(KISTE, d.root, [0, 4.3, 1.6], [0, 0, 0], .85);
  cm([-6, 5, 92, 8, 4, 122, 48], [-4.5, 4.4, 96, 9, 4, 121, 44], L.k); }, [[0, 'car', .6], [.6, 'steam', .4], [.9, 'cup_rattle', .4]]);
// 10 «nur silberne Dosen.»: la lata plateada gira en primer plano, destello metálico
shot(10.41, 'Z', null, L => { stadtS(L, { t: 'dawn' }); const D = DOSEN[0]; show(D, 14, 3.6, 112, L.T * 2.2, 2.4); lp(0, 18, 8, 118, 50, 0xfff4e8, 26); cm([15, 5.6, 125, 14, 4.6, 112, 34], [15, 5.4, 123, 14, 4.6, 112, 32], L.k); pop2('big', 'SILBER', W / 2, H * .2, L, .45, .8); }, [[.15, 'sparkle', .6], [.5, 'can_open', .5]]);
// 11 «Und trotzdem kaufen wir sie kistenweise,»: cola de vecinos sacando cajas del camión, apilándolas en carretillas
shot(11.81, 'S', null, L => { stadtS(L, { t: 'dawn' }); GW.TRUCK.position.set(7.2, 0, 118);
  for (let i = 0; i < 4; i++) { const c = walk(EX[3 + i], L, 13.5, 124 + i * 5, PI * .02, -.6, i, { pose: { aLx: 1.2, aRx: 1.2, aLe: 1.4, aRe: 1.4 }, expr: 'happy', mouth: i % 2 ? 'smile' : 'open_smile' }); if (i < 1) attach(KISTE, c.root, [0, 4.3, 1.6], [0, 0, 0], .85); }
  cm([2, 7, 152, 13, 3, 126, 46], [3, 6.4, 147, 13, 3, 127, 44], L.k); pop2('gold', 'KISTENWEISE', W / 2, H * .17, L, .5, .7); }, [[0, 'cup_rattle', .5], [.5, 'steps', .4], [1, 'cup_rattle', .4]]);
// 12 «weil sie einfach am besten schmeckt.»: Herr Krämer abre una lata, bebe y suspira de gusto
shot(13.75, 'P', null, L => { stadtS(L, { t: 'dawn' }); const c = pose(kraemer, 14, 0, 140, -PI / 2 - .4, L, [[0, { aRx: 1.0, aRe: 1.6, aLx: .2 }], [.3, { aRx: 2.0, aRe: 2.0, headX: -.35, aLx: .3, aLz: .4 }]], 'happy', { eyes: L.lt > .5 ? 'happy' : undefined, mouth: L.lt > .9 ? 'open_smile' : 'o' });
  attach(DOSEN[1], c.aR.hand, [0, -.6, .2], [0, 0, 0], .9); onFace(c, 8.5, .6, 1.4, 40, L.k, 7.5); if (L.lt > .9) pop3('green', 'AAAH!', hp(c).add(V(0, 2.4, 0)), L, .9, .6); }, [[.1, 'can_open', .6], [.4, 'gulp', .6], [.9, 'sigh', .5]]);
// 13 «Denn jede Nacht um Mitternacht»: la torre del Rathaus: las agujas llegan a las 12 y suenan las campanas
shot(15.23, 'B', 'slow', L => { stadtS(L); GW.RH.drawClock(11 + clamp(L.k * 1.6), clamp(L.k * 1.6) >= 1 ? 0 : 59 * clamp(L.k * 1.6)); const c = GW.RH.clockPos; cm([c.x + 4, c.y - 10, c.z + 34, c.x, c.y - 1, c.z, 40], [c.x + 2, c.y - 6, c.z + 20, c.x, c.y - .5, c.z, 36], L.k); pop2('big', '00:00', W / 2, H * .17, L, .9, .8); }, [[.1, 'clock_tick', .5], [.9, 'bells', .7]]);
// 14 «läuft das Monster durch unsere Straße,»: el Wächter camina hacia cámara por la Hauptstraße; la cámara retrocede a ras de suelo
shot(16.71, 'W', null, L => { stadtS(L); const p = wach(L, 0, 300, 0, { sp: 3.4 }).root.position; cm([4, 2.2, p.z + 26, 0, 9, p.z, 50], [4.5, 2, p.z + 22, 0, 9.5, p.z, 48], L.k, x => x); sh(V(0, 0, p.z + 8), 40); }, [[.1, 'steps', .6], [.8, 'cloth', .4]]);
// 15 «und für seine Augen»: por encima del hombro del Wächter: la calle con la gente
shot(18.67, 'R', null, L => { stadtS(L); wach(L, 0, 304, 0, { sp: 2, headY: Math.sin(L.T * 1.5) * .3 }); gentio(L, -10, 10, 320, 346, 8, 11, { expr: 'shock' }); const h = wHead(); cm([h.x - 4, h.y + 2, h.z - 6, 0, 3, h.z + 20, 50], [h.x - 3, h.y + 1.6, h.z - 4.5, 0, 3, h.z + 22, 48], L.k); }, [[0, 'whoosh', .4], [.4, 'heartbeat', .4]]);
// 16 «ist sie komplett leer.»: el Wächter pasa ENTRE la gente sin mirarla; cenital; LEER
shot(19.75, 'F', null, L => { stadtS(L); const p = wach(L, 0, 322, 0, { sp: 2.6 }).root.position; gentio(L, -9, -4, 322, 344, 4, 13, { ry: () => PI / 2, expr: 'shock' }); gentio(L, 4, 9, 322, 344, 4, 17, { ry: () => -PI / 2, from: 4, expr: 'shock' });
  cm([0, 38, p.z + 12, 0, 0, p.z + 8, 50], [0, 34, p.z + 10, 0, 0, p.z + 9, 48], L.k); pop2('big', 'LEER', W / 2, H * .17, L, .4, .8); sh(V(0, 0, p.z + 8), 30); }, [[.1, 'steps', .5], [.5, 'pop', .4]]);
// 17 «Nur ein Mensch fällt ihm auf:»: el Wächter se para en seco y gira la cabeza hacia una casa (mi casa)
shot(20.93, 'C', null, L => { stadtS(L); wach(L, -2, MYZ + 6, PI, { headY: lerp(0, -1.2, easeOut(clamp(L.k * 2))), headX: .2, eyes: 1 + L.k * .6 }); const h = wHead(); cm([h.x + 12, h.y - 6, h.z - 10, h.x, h.y - 2, h.z, 46], [h.x + 9, h.y - 5, h.z - 8, h.x, h.y - 1.5, h.z, 42], L.k); }, [[.05, 'freeze', .5], [.3, 'creepy_ting', .5]]);
// 18 «ich.»: golpe: YO en mi ventana, el pelo rojo encendido, cara de susto
shot(22.66, 'I', 'punch', L => { stadtS(L); GW.MYW.userData.curt.forEach((q, i) => q.position.x = (i ? 1 : -1) * 3.4); const c = pose(ich, -19.8, 0, MYZ + 3.3, PI / 2, L, { aLx: .6, aLe: 1.6, aRx: .6, aRe: 1.6, headX: -.05 }, 'shock', { mouth: 'o' }); hair(.5); lp(0, -16, 8, MYZ + 2.4, 30, 0xffc880, 16);
  cm([-3, 6.6, MYZ + 5.6, -19.8, 6, MYZ + 3.3, 28], [-5, 6.6, MYZ + 5.2, -19.8, 6, MYZ + 3.3, 25], L.k); pop2('red', 'ICH', W / 2, H * .17, L, .1, 1); }, [[0, 'impact', .7], [.1, 'gasp', .6]]);
// 19 «Weil ich mit knallroten Haaren»: primer plano de mi pelo: me lo revuelvo, brilla como fuego
shot(23.11, 'Z', null, L => { zimmerS(L); const c = pose(ich, ZX, 0, -2, 0, L, [[0, { aRx: 2.7, aRe: 1.5, aRz: .1, headX: .15 }], [.5, { aRx: 2.9, aRe: 1.2, aRz: -.1, headX: -.1 }]], 'sad', { mouth: 'flat' }); hair(.35 + .2 * Math.sin(L.T * 6));
  const h = hp(c); cm([h.x + 1.5, h.y + 3.2, h.z + 5.4, h.x, h.y + 1.2, h.z, 40], [h.x + 1, h.y + 2.6, h.z + 4.4, h.x, h.y + 1.1, h.z, 38], L.k); pop2('red', 'KNALLROT', W / 2, H * .16, L, .3, .8); }, [[.1, 'cloth', .5], [.6, 'brush', .4]]);
// 20 «geboren wurde,»: recuerdo: yo bebé en la cuna con un mechón rojo, mamá sonríe
shot(24.55, 'F', null, L => { zimmerS(L, { h: .9, fill: 30 }); recuerdo(1); const b = put(ich, ZX - 3, 1.2, 2, 0); b.root.scale.setScalar(.36); b.blob.visible = false; actuar(b, L.lt, [[0, { lLx: 1.5, lRx: 1.5, lLk: 1.4, lRk: 1.4, aLx: 1 + Math.sin(L.T * 5) * .3, aRx: 1 - Math.sin(L.T * 5) * .3, aLe: 1, aRe: 1 }]], { T: L.T, weight: false }); cara(b, L.T, { expr: 'happy', mouth: 'open_smile' }); hair(.3);
  const crib = KISTE; KISTE.visible = false; const m = pose(EX[7], ZX + 1.5, 0, -1.5, -PI / 4, L, { aLx: 1.2, aLe: 1.2, aRx: 1.2, aRe: 1.2, lean: .2, headX: .3 }, 'warm', { mouth: 'smile' });
  cm([ZX - 3, 5.4, 8.6, ZX - 3, 2.6, 2, 40], [ZX - 3, 5, 7.2, ZX - 3, 2.6, 2, 38], L.k); pop2('tag', 'TAG 1', W / 2, H * .16, L, .2); }, [[.1, 'baby_gasp', .5], [.4, 'lullaby', .4]]);
// 21 «und keine Farbe der Welt hält darauf.»: me echo tinte de tres botes: el color resbala y el rojo vuelve
shot(25.45, 'S', null, L => { salonS(L); const c = pose(ich, FX + 7, 0, 3, 0, L, [[0, { aRx: 2.4, aRe: 1.2, aLx: .4 }], [.6, { aRx: .4, aLx: 2.4, aLe: 1.2 }]], 'confused', { mouth: 'frown' }); const k = clamp(L.k * 1.5); ich.paintHair(0x1a1a1a, 1 - k); attach(BRUSH, c.aR.hand, [0, -.6, .3], [-1, 0, 0], 1);
  DRIP.visible = true; const h = hp(c); DRIP.userData.D.forEach((d, i) => { const t = (L.T * 1.2 + i * .13) % 1; d.position.set(h.x + Math.sin(i * 2.3) * .7, h.y + 1.6 - t * 2.6, h.z + .62 + Math.cos(i) * .05); d.scale.set(.5, .8, .5); });
  cm([h.x + 2, h.y + 1.2, h.z + 7, h.x, h.y + .6, h.z, 40], [h.x + 1.4, h.y + 1, h.z + 5.6, h.x, h.y + .6, h.z, 38], L.k); ['SCHWARZ', 'BLOND', 'BRAUN'].forEach((t, i) => pop2('tag', t + ' ✗', W * (.2 + i * .3), H * .14, L, .1 + i * .35, .7)); }, [[.1, 'drip', .5], [.5, 'drip', .5], [.9, 'sad_tone', .4]]);
// 22 «Bis letzte Woche dachte ich,»: yo en la cama tapado hasta los ojos; en la ventana, la silueta del Wächter
shot(27.17, 'G', null, L => { zimmerS(L, { h: .25, fill: 8 }); const c = put(ich, ZX - 9.5, 3.2, -4.2, 0); c.root.rotation.x = -PI / 2 + .25; c.blob.visible = false; actuar(c, 0, [[0, { aLx: 2.6, aRx: 2.6, aLe: 2, aRe: 2 }]], { T: L.T, weight: false }); cara(c, L.T, { expr: 'shock', mouth: 'frown' }); shiver && shiver(c, L.T, .03);
  wach(L, ZX + 2, -22, 0, { s: .62, headX: .1, eyes: 1.2, y: -4 }); cm([ZX - 2, 9, 8, ZX - 7, 4, -6, 50], [ZX - 3, 8.4, 6, ZX - 7, 4, -6, 48], L.k); }, [[0, 'glitch', .4], [.3, 'heartbeat', .6]]);
// 23 «es will mich holen.»: la garra del Wächter rasca el cristal (desde fuera, la ventana de mi cuarto)
shot(28.85, 'C', null, L => { stadtS(L); wach(L, -9, MYZ + 2.4, -PI / 2, { aR: [1.2 + Math.sin(L.T * 4) * .1, .1, .5, .9], headX: .5, lean: .3 }); const w = V(-17.5, 6, MYZ + 2.4); lp(0, -19, 7, MYZ + 2.4, 20, 0xffc880, 14);
  cm([5, 7, MYZ + 22, -14, 7, MYZ + 2.4, 44], [4, 7, MYZ + 19, -14, 7, MYZ + 2.4, 42], L.k); }, [[.1, 'glass_rattle', .6], [.5, 'metal_creak', .4]]);
// 24 «Heute weiß ich,»: hoy: yo tranquilo, sonrisa leve, de día en la plaza (zoom lento)
shot(29.80, 'F', 'slow', L => { stadtS(L, { t: 'dawn' }); const c = pose(ich, 0, 0, 24, 0, L, { headY: .1, aLz: .1, aRz: .1 }, 'warm', { mouth: 'smirk' }); onFace(c, 6, .4, 0, 40, L.k, 4.2); }, [[.2, 'piano_note', .5]]);
// 25 «warum es jede Nacht»: noche: el Wächter baja por la calle hacia mi casa
shot(31.02, 'W', null, L => { stadtS(L); const p = wach(L, 2, MYZ - 30, 0, { sp: 3 }).root.position; cm([-12, 4, p.z + 30, 0, 8, p.z, 48], [-11, 4, p.z + 26, 0, 8, p.z + 2, 46], L.k); }, [[.1, 'steps', .5]]);
// 26 «ausgerechnet vor meinem Fenster stehen bleibt.»: el Wächter se agacha delante de mi ventana iluminada y mira dentro
shot(32.34, 'R', null, L => { stadtS(L); wach(L, -8.5, MYZ + 2.4, -PI / 2, { lean: lerp(.1, .45, easeInOut(L.k)), headX: lerp(.1, .55, L.k), aL: [.3, .3, .4], aR: [.3, .2, .4] }); lp(0, -19, 7, MYZ + 2.4, 26, 0xffc880, 16);
  cm([10, 5, MYZ + 22, -12, 8, MYZ + 2, 50], [8, 5, MYZ + 18, -12, 8, MYZ + 2, 46], L.k); pop3('tag', 'MEIN FENSTER', V(-17.5, 11, MYZ + 2.4), L, .3, .7); }, [[.1, 'freeze', .4], [.6, 'breath', .5]]);
