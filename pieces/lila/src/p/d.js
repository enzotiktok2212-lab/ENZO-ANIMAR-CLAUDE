// ---------- D: Jonas, el pozo, la Bestie y la verdad (108 – 155 s) ----------
const BS = 2.6;   // escala de la Bestie en la plaza
// pedaleo: Jonas encima de la bici (bici en x, z, rumbo ry)
function radfahren(L, x, z, ry, sp = 14, o = {}) { const d = sp * L.lt; const X = x + Math.sin(ry) * d, Z = z + Math.cos(ry) * d; show(BIKE, X, 0, Z, ry, 1.15); BIKE.rotation.z = o.lean ?? Math.sin(L.T * 2) * .05; BIKE.userData.W.forEach(w => w.rotation.x = -L.T * sp * .7); BIKE.userData.ped.rotation.x = -L.T * 9;
  const c = put(jonas, X - Math.sin(ry) * .6, 1.2, Z - Math.cos(ry) * .6, ry); c.blob.visible = false; const p = Math.sin(L.T * 9); actuar(c, 0, [[0, { lean: .55, aLx: 1.5, aRx: 1.5, aLe: .3, aRe: .3, lLx: 1.2 + p * .5, lRx: 1.2 - p * .5, lLk: 1.3 - p * .4, lRk: 1.3 + p * .4, hipY: 1.9, headX: -.4 }]], { T: L.T, weight: false }); cara(c, L.T, { expr: o.expr || 'determined', mouth: o.mouth || 'grin' }); return c; }
// 87 «Zum Glück kam»: la Hauptstraße roja de noche: una luz de bici aparece al fondo y se acerca rapidísimo
shot(108.35, 'F', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.4); radfahren(L, 3, 200, PI, 16); lp(0, 3, 4, 200 - 16 * L.lt + 4, 30, 0xfff0c0, 20); cm([0, 4, 150, 3, 3, 190, 46], [0, 4, 152, 3, 3, 186, 44], L.k); }, [[0, 'wheels', .6], [.4, 'whoosh', .4]]);
// 88 «mein bester Freund Jonas»: travelling lateral junto a Jonas pedaleando de pie, con su gorro mostaza; JONAS
shot(109.22, 'W', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.4); const c = radfahren(L, 3, 180, PI, 14); const p = c.root.position; cm([p.x + 12, 5.5, p.z - 3, p.x, 3.6, p.z, 44], [p.x + 11, 5.3, p.z - 4, p.x, 3.6, p.z - 1, 42], L.k, x => x); pop3('tag', 'JONAS', hp(c).add(V(0, 2.6, 0)), L, .2, .8); }, [[0, 'wheels', .6], [.5, 'bell_far', .4]]);
// 89 «auf seinem Cube-Fahrrad,»: primer plano del cuadro verde lima de la bici con CUBE; las ruedas giran, chispas del pavimento
shot(110.33, 'Z', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.4); const c = radfahren(L, 3, 160, PI, 3); const b = BIKE.position; cm([b.x + 7, 2.6, b.z + 1.5, b.x, 2.6, b.z, 40], [b.x + 6.4, 2.5, b.z + 1.2, b.x, 2.6, b.z, 38], L.k); pop2('green', 'CUBE', W / 2, H * .16, L, .2, .9); }, [[0, 'zip', .5], [.3, 'wheels', .6]]);
// 90 «dem schnellsten der ganzen Stadt.»: la bici pasa como un rayo junto a cámara; derrapa; estelas
shot(111.60, 'C', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.4); const c = radfahren(L, 3, 130, PI, 30, { lean: -.25 }); cm([-2, 2, 92, 3, 3, 112, 50], [-2, 2, 94, 3, 3, 106, 48], L.k); pop2('green', 'DAS SCHNELLSTE', W / 2, H * .16, L, .2, .7); FX2D.push(c_ => { c_.strokeStyle = 'rgba(255,255,255,.35)'; c_.lineWidth = 6; for (let i = 0; i < 8; i++) { const y = H * (.3 + i * .05); c_.beginPath(); c_.moveTo(W * .1, y); c_.lineTo(W * .45, y); c_.stroke(); } }); }, [[0, 'whoosh', .7], [.4, 'wheels', .5]]);
// 91 «Er schlug die Scheibe ein,»: desde dentro del despacho: la ventana con barrotes revienta en mil cristales; Jonas asoma con un adoquín
shot(113.32, 'G', 'punch', L => { amtS(L, { lamp: 14 }); grietas(AX + 10, 6, 40, 1, 2); const k = clamp(L.lt / .6); SHARDS.forEach((s, i) => { const r = RNG(i * 3 + 1); s.visible = true; s.position.set(AX - 6 + (r() - .5) * 5 + (r() - .5) * k * 4, 10 + (r() - .5) * 5 - k * k * 6, -13 + k * (3 + r() * 6)); s.rotation.set(k * 6 * r(), k * 5, k * 3); });
  const c = pose(jonas, AX - 6, 7.2, -16, 0, L, { aRx: 2.2, aRe: .6 }, 'determined', { mouth: 'grin' }); const ich_ = pose(ich, AX - 3, 0, -6, -PI * .85, L, { aLx: 1.2, aRx: 1.2, aLe: 1.6, aRe: 1.6 }, 'shock', { mouth: 'o' }); hair(.25);
  cm([AX + 2, 8, 6, AX - 6, 9, -13, 46], [AX + 1.4, 8, 4.6, AX - 6, 9, -13, 44], L.k); }, [[0, 'glass_break', .8], [.1, 'impact', .6]]);
// 92 «und wir rasten zum Brunnen.»: los dos corremos por la plaza roja hacia el pozo que brilla
shot(114.46, 'W', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); brunnenGlow(1, L); run(ich, L, -6, -50, PI * .9, 9, 0, { expr: 'determined', mouth: 'flat' }); run(jonas, L, -10, -52, PI * .9, 9, 2, { expr: 'shock' }); hair(.3); const p = ich.root.position;
  cm([p.x + 6, 3.4, p.z + 18, p.x - 2, 3, p.z - 2, 48], [p.x + 5, 3.2, p.z + 15, p.x - 2, 3, p.z - 4, 46], L.k); }, [[0, 'run_cobble', .7], [.5, 'run_cobble', .6]]);
// 93 «Ich leuchtete»: asomado al borde del pozo: enciendo la linterna del móvil
shot(116.03, 'I', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.4); brunnenGlow(.4, L); const c = pose(ich, 0, 0, 5.6, PI, L, { lean: .5, ...HANDP, aRx: 1.1, aLx: .8, aLe: .4, headX: .5 }, 'worried', { mouth: 'flat' }); handy(c, L.lt > .3 ? 1 : 0); pose(jonas, 3.2, 0, 6, PI + .6, L, { lean: .35, headX: .4, aLx: .6, aRx: .6 }, 'worried');
  cm([3, 5, -9, 0, 4.5, 5.6, 44], [2.6, 4.8, -8, 0, 4.5, 5.6, 42], L.k); }, [[.3, 'switch', .7]]);
// 94 «mit meinem Samsung hinunter.»: primer plano del móvil Samsung con la linterna como un foco; SAMSUNG
shot(116.97, 'Z', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.4); const c = pose(ich, 0, 0, 5.6, PI, L, { lean: .5, ...HANDP, aRx: 1.1, headX: .5 }, 'worried'); handy(c, 1); const p = wpos(HANDY); BEAM.visible = true; BEAM.position.copy(p).add(V(0, -5, -.3)); BEAM.scale.set(.5, 10, .5);
  cm([p.x + 2, p.y + 1.5, p.z - 4, p.x, p.y, p.z, 40], [p.x + 1.8, p.y + 1.3, p.z - 3.4, p.x, p.y, p.z, 38], L.k); pop2('cyan', 'SAMSUNG', W / 2, H * .16, L, .15, .85); }, [[.1, 'sparkle', .5]]);
// 95 «Die Taschenlampe ist so stark,»: el haz de luz blanca baja por el pozo como un láser; las piedras brillan
shot(118.03, 'F', null, L => { schachtS(L); lp(0, SX, -10 - L.k * 40, 0, 220, 0xfff4e0, 70); cm([SX + 1, 3, 0, SX, -40, 0, 56], [SX + .8, 0, 0, SX, -60, 0, 54], L.k); pop2('big', 'SO STARK', W / 2, H * .16, L, .3, .8); }, [[0, 'whoosh_down', .5], [.3, 'hum', .4]]);
// 96 «dass man bis auf den Grund sieht.»: el foco llega al agua del fondo: quieta, negra… (zoom lento)
shot(119.65, 'R', 'slow', L => { schachtS(L); lp(0, SX, -96, 0, 220, 0xfff4e0, 40); cm([SX + .5, -70, .5, SX, -110, 0, 46], [SX + .3, -84, .3, SX, -110, 0, 44], L.k); pop2('tag', 'BIS AUF DEN GRUND', W / 2, H * .16, L, .3, .7); }, [[.1, 'water_bloop', .5], [.5, 'drip', .4]]);
// 97 «Und dort unten öffneten sich»: en el fondo, dos rendijas rojas se abren poco a poco
shot(121.31, 'B', null, L => { schachtS(L); lp(0, SX, -96, 0, 120, 0xfff4e0, 40); const k = easeInOut(clamp(L.k * 1.2)); SC.eyes.forEach(e => e.scale.set(1.3, .5, .03 + k * .6)); SC.EL.intensity = 60 * k; cm([SX + .4, -88, .4, SX, -110, 0, 44], [SX + .3, -92, .3, SX, -110, 0, 42], L.k); }, [[.1, 'creepy_ting', .6], [.6, 'growl', .5]]);
// 98 «zwei riesige rote Augen.»: golpe: los dos ojos ENORMES abiertos, pupilas de rendija; la luz roja sube por el pozo
shot(122.77, 'C', 'slow', L => { schachtS(L); SC.eyes.forEach(e => e.scale.set(1.4, .5, .7)); SC.EL.intensity = 90; SC.EYES.scale.setScalar(1 + L.k * .3); cm([SX + .3, -97, .3, SX, -110, 0, 40], [SX + .2, -101, .2, SX, -110, 0, 36], L.k); pop2('red', 'ZWEI ROTE AUGEN', W / 2, H * .16, L, .2, .8); }, [[0, 'braam_short', .7], [.3, 'heartbeat', .6]]);
// 99 «Sofort fing der Boden»: arriba: Jonas y yo saltamos hacia atrás; el pozo escupe luz roja
shot(124.87, 'S', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 3); brunnenGlow(1.4, L); beben(L, 0, 8, 1); run(ich, L, 0, 7, 0, 4, 0, { expr: 'shock', mouth: 'shout' }); run(jonas, L, 3, 8, .2, 4, 2); cm([0, 4, 30, 0, 3, 8, 46], [0, 4, 27, 0, 3, 8, 44], L.k); }, [[0, 'rubble', .6], [.2, 'machine_shake', .5]]);
// 100 «an zu beben.»: plano general: toda la plaza tiembla, las farolas se balancean, cae polvo de las fachadas
shot(125.71, 'G', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 3); brunnenGlow(1.4, L); beben(L, 0, 0, 1.4, 14); SHAKE = 1; dust(V(0, 0, 0), L.t0, L.T, 18, 2); cm([30, 20, 60, 0, 6, 0, 52], [28, 18, 56, 0, 6, 0, 50], L.k); }, [[0, 'collapse', .6], [.4, 'rubble', .6]]);
// 101 «Eine gewaltige rote»: del pozo salen dos cuernos retorcidos gigantes, rompiendo el tejadillo
shot(126.82, 'Z', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 3); brunnenGlow(1.5, L); beben(L, 0, 0, 1, 12); bestie(L, 0, lerp(-110, -80, easeOut(L.k)), 0, 0, { s: BS, headX: -.3 }); cm([0, 6, 70, 0, 18, 0, 50], [0, 6, 64, 0, 22, 0, 50], L.k); }, [[0, 'crash_wood', .7], [.3, 'growl', .7]]);
// 102 «Bestie»: contrapicado: la cabeza de la Bestie emerge, ojos amarillos-rojos, boca abierta (zoom lento)
shot(128.16, 'C', 'slow', L => { stadtS(L); grietas(0, 0, 1e5, 1, 3); bestie(L, 0, -62 + L.k * 6, 0, 0, { s: BS, jaw: .5, headX: -.2 }); beben(L, 0, 0, .8, 10); cm([0, 4, 62, 0, 30, 0, 54], [0, 4, 58, 0, 34, 0, 52], L.k); pop2('red', 'BESTIE', W / 2, H * .16, L, .3, 1); }, [[0, 'wave_roar', .8]]);
// 103 «schob ihre Krallen aus dem Brunnen,»: una garra gigante se agarra al borde de la plaza y hunde los adoquines
shot(128.64, 'W', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 3); const k = easeOut(clamp(L.k * 1.4)); bestie(L, 0, -60, 0, 0, { s: BS, aR: [lerp(1.2, 2.2, k), .8, lerp(1.4, .4, k), .6 + k * .6], aL: [1.6, .7, .8, .9], jaw: .4 }); beben(L, 20, 10, 1, 10);
  cm([-6, 8, 66, 22, 8, 8, 52], [-5, 8, 62, 22, 8, 8, 50], L.k); }, [[.3, 'rubble', .7], [.5, 'impact', .6]]);
// 104 «größer als der Kirchturm.»: plano general: la Bestie más alta que el Kirchturm; nosotros diminutos
shot(130.37, 'F', 'slow', L => { stadtS(L); grietas(0, 0, 1e5, 1, 3); bestie(L, 0, -40 + L.k * 4, 0, 0, { s: BS * 1.15, aR: [2.4, .9, .5, .8], aL: [2.2, .9, .6, .8], jaw: .45, headX: -.1 }); run(ich, L, -4, 150, 0, 5, 0); run(jonas, L, 0, 152, 0, 5, 1);
  cm([0, 10, 232, 10, 55, -20, 52], [0, 10, 224, 10, 57, -20, 50], L.k); pop3('tag', 'KIRCHTURM', V(58, 100, -92), L, .4, .7); }, [[0, 'braam', .6], [.2, 'wave_roar', .6]]);
// 105 «Da wurde mir klar:»: mi cara iluminada en rojo desde abajo, los ojos se abren poco a poco (zoom lento)
shot(132.02, 'B', 'slow', L => { stadtS(L); grietas(0, 0, 1e5, 1, 3); const c = pose(ich, -4, 0, 30, PI + .2, L, { headX: -.35, aLx: .3, aRx: .3 }, 'shock', { mouth: 'o' }); hair(.3); lp(0, -4, 1, 26, 40, 0xff3010, 14); onFace(c, 5, -.2, .3, 40, L.k, 3.6); }, [[.1, 'heartbeat', .6]]);
// 106 «Das waren nie Risse.»: primer plano de una grieta que late en el adoquín
shot(133.33, 'I', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2 + 1.2 * Math.max(0, Math.sin(L.T * 4))); cm([10, 2.6, 40, 8, 0, 34, 40], [10, 2.2, 39, 8, 0, 34, 38], L.k); pop2('big', 'KEINE RISSE', W / 2, H * .16, L, .2, .8); }, [[0, 'hum_low', .5]]);
// 107 «Das waren ihre Wurzeln.»: corte: bajo la plaza (rayos X): las raíces de la Bestie salen en todas direcciones
shot(134.71, 'G', null, L => { stadtS(L); grietas(0, 0, 1e5, .6, 1.4); bestie(L, 0, -40, 0, 0, { s: BS * 1.1, roots: true, jaw: .3 }); GW.plaza.visible = false; GW.street.visible = false; POST.push(() => { GW.plaza.visible = true; GW.street.visible = true; });
  cm([0, 40, 150, 0, -20, 0, 56], [0, 36, 140, 0, -20, 0, 54], L.k); pop2('red', 'WURZELN', W / 2, H * .16, L, .2, 1); }, [[0, 'glitch', .6], [.3, 'crawl', .5]]);
// 108 «Sie hatte sie durch die ganze Stadt»: vista aérea: las venas rojas convergen todas hacia el pozo
shot(136.03, 'W', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 3.2); bestie(L, 0, -50, 0, 0, { s: BS, aR: [2.2, .9, .5, .8], aL: [2.2, .9, .6, .8] }); cm([0, 260, 220, 0, 0, 80, 54], [0, 240, 200, 0, 0, 60, 52], L.k); }, [[0, 'wind', .5], [.3, 'hum_low', .4]]);
// 109 «gezogen,»: las raíces tiran: los adoquines se levantan en líneas hacia el pozo
shot(137.08, 'S', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 3); beben(L, 0, 40, 1, 14); bestie(L, 0, -50, 0, 0, { s: BS, aR: [2.2, .9, .5, .8], aL: [2.2, .9, .6, .8] }); cm([0, 4, 110, 0, 4, 40, 46], [0, 4, 104, 0, 4, 40, 44], L.k); }, [[0, 'rubble', .6], [.4, 'metal_creak', .5]]);
// 110 «um sich daran nach oben zu ziehen.»: la Bestie tira con los dos brazos y sube un poco más, con esfuerzo
shot(138.36, 'C', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 3); bestie(L, 0, lerp(-48, -40, easeOut(L.k)), 0, 0, { s: BS, aR: [lerp(2.6, 1.6, L.k), 1, .3, 1], aL: [lerp(2.6, 1.6, L.k), 1, .3, 1], jaw: .6, headX: .2 }); beben(L, 0, 0, 1, 12);
  cm([0, 10, 190, 0, 45, 0, 54], [0, 10, 182, 0, 47, 0, 52], L.k); }, [[0, 'wave_roar', .6], [.5, 'rubble', .5]]);
// 111 «Und plötzlich ergab alles»: yo bajo el resplandor rojo: miro hacia el Wächter lejano; los ojos se mueven, pensando
shot(139.99, 'F', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 3); const c = pose(ich, -4, 0, 30, -.3, L, { headY: Math.sin(L.T * 3) * .3, aRx: 1.1, aRe: 1.8, aRz: -.4 }, 'confused', { mouth: 'flat' }); hair(.3); onFace(c, 4.6, .3, -.6, 40, L.k, 4); }, [[.2, 'tick', .5]]);
// 112 «einen Sinn.»: golpe: mis ojos se iluminan; entiendo
shot(140.97, 'Z', 'punch', L => { stadtS(L); grietas(0, 0, 1e5, 1, 3); const c = pose(ich, -4, 0, 30, -.3, L, { headX: -.1, aRx: .3 }, 'shock', { eyes: 'wide', mouth: 'o' }); hair(.4); onFace(c, 3.4, .2, 0, 38, L.k, 3); pop2('gold', 'SINN!', W / 2, H * .16, L, .1, .9); }, [[0, 'magic_hit', .6]]);
// 113 «Unser Monster sieht nur Rot,»: el Wächter en el Stadtrand, sus ojos rojos enfocan
shot(142.21, 'W', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); wach(L, 0, 470, PI, { headY: Math.sin(L.T * 2) * .1, eyes: 1.3 }); const h = wHead(); cm([h.x + 4, h.y - 3, h.z - 12, h.x, h.y - 1, h.z, 42], [h.x + 3, h.y - 2.6, h.z - 10, h.x, h.y - 1, h.z, 40], L.k); }, [[.1, 'creepy_ting', .5]]);
// 114 «weil Rot die Farbe von dem ist,»: los ojos rojos del Wächter y los de la Bestie, cara a cara (montaje: plano partido)
shot(143.99, 'I', null, L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); bestie(L, 0, -40, 0, PI * .02, { s: BS, jaw: .3 }); wach(L, 0, 120, PI, { s: 1.5, eyes: 1.4, headX: -.2 }); cm([16, 14, 150, 0, 40, 0, 52], [14, 14, 146, 0, 42, 0, 50], L.k); }, [[0, 'braam_short', .5]]);
// 115 «was es jagt.»: el Wächter levanta la garra hacia la Bestie, como un cazador
shot(145.72, 'C', 'slow', L => { stadtS(L); grietas(0, 0, 1e5, 1, 2.6); bestie(L, 0, -40, 0, 0, { s: BS, jaw: .4 }); wach(L, 0, 110, PI, { s: 1.5, aR: [1.6, .2, .2, .9], lean: .2, eyes: 1.5 }); const h = wHead(); cm([h.x + 6, h.y - 2, h.z + 14, h.x, h.y + 4, h.z - 40, 50], [h.x + 5, h.y - 2, h.z + 12, h.x, h.y + 6, h.z - 40, 48], L.k); pop2('red', 'ES JAGT', W / 2, H * .16, L, .2, .9); }, [[.1, 'growl', .5]]);
// 116 «Es war nie hinter uns her.»: recuerdo cálido: el Wächter pasa junto a una familia en la calle; ni los mira
shot(146.55, 'R', null, L => { stadtS(L); recuerdo(.7); wach(L, 0, 200, 0, { sp: 2.4 }); pose(EX[25], -6, 0, 216, PI / 2, L, { aLx: .4, aRx: .6 }, 'worried'); pose(EX[26], -6, 0, 219, PI / 2, L, { aRx: .8 }, 'worried'); const k = pose(EX[27], -4.6, 0, 217.4, PI / 2, L, {}, 'worried'); k.root.scale.setScalar(.6);
  cm([14, 6, 236, -3, 5, 214, 48], [13, 6, 233, -3, 5, 214, 46], L.k); }, [[0, 'steps', .5], [.4, 'lullaby', .3]]);
// 117 «Jede Nacht kontrollierte es,»: recuerdo: el Wächter, de noche, se inclina sobre el pozo y mira dentro
shot(148.09, 'F', null, L => { stadtS(L); recuerdo(.7); wach(L, 0, 10, PI, { lean: .55, headX: .7, aL: [.6, .4, .6], aR: [.6, .4, .6] }); cm([16, 10, 26, 0, 6, 0, 46], [14, 9.6, 22, 0, 6, 0, 44], L.k); }, [[.2, 'breath', .5]]);
// 118 «ob die Bestie noch schläft.»: abajo, en el fondo, la Bestie duerme: ojos cerrados, respira (zzz)
shot(149.71, 'S', null, L => { schachtS(L); recuerdo(.5); SC.eyes.forEach(e => e.scale.set(1.3, .5, .03)); SC.EL.intensity = 8; lp(0, SX, -100, 0, 40, 0x8090c0, 30); cm([SX + .4, -94, .4, SX, -110, 0, 44], [SX + .3, -96, .3, SX, -110, 0, 42], L.k); if (L.lt > .2) badge('tag', 'Z z z', W / 2, H * .3, (L.lt - .2) / .3); }, [[.1, 'snore', .5]]);
// 119 «Und vor meinem Fenster blieb es stehen,»: recuerdo: el Wächter se agacha ante mi ventana; dentro, yo con la olla en la cabeza
shot(151.12, 'W', null, L => { stadtS(L); recuerdo(.5); wach(L, -8.5, MYZ + 2.4, -PI / 2, { lean: .4, headX: .55 }); lp(0, -19, 7, MYZ + 2.4, 26, 0xffc880, 16); const c = pose(ich, -20.2, 0, MYZ + 3.4, PI / 2, L, { aLx: .9, aRx: .9, aLe: 1.6, aRe: 1.6 }, 'shock'); topfAuf(c);
  cm([6, 7, MYZ + 24, -15, 7, MYZ + 3, 46], [5, 7, MYZ + 21, -15, 7, MYZ + 3, 44], L.k); }, [[.1, 'freeze', .4]]);
// 120 «um sicherzugehen,»: desde dentro de mi cuarto, por el cristal: los ojos rojos se acercan; yo de espaldas con la olla (zoom lento)
shot(152.96, 'B', 'slow', L => { stadtS(L); recuerdo(.4); wach(L, -9.4, MYZ + 2.4, -PI / 2, { y: -5.5, lean: .3, headX: .25, eyes: 1.4 }); GW.MYW.userData.curt.forEach((q, i) => q.position.x = (i ? 1 : -1) * 3.4); const c = pose(ich, -21, 0, MYZ + 3.8, PI / 2, L, { aLx: .9, aRx: .9, aLe: 1.6, aRe: 1.6, headX: Math.sin(L.T * 30) * .02 }, 'shock'); topfAuf(c);
  cm([-24.5, 5.6, MYZ + 4.2, -10, 7, MYZ + 2.6, 50], [-23.6, 5.8, MYZ + 3.8, -10, 7.2, MYZ + 2.6, 46], L.k); }, [[.2, 'heartbeat', .5]]);
// 121 «dass ich nicht die Bestie bin.»: el Wächter asiente despacio, se incorpora y se va; ICH ≠ BESTIE
shot(153.94, 'F', null, L => { stadtS(L); recuerdo(.4); wach(L, -8.5, MYZ + 2.4, -PI / 2 + L.k * .6, { lean: lerp(.4, 0, L.k), headX: .3 + Math.sin(L.T * 4) * .12 }); cm([4, 6, MYZ - 8, -12, 9, MYZ + 2, 48], [3, 6, MYZ - 6, -12, 9, MYZ + 2, 46], L.k); pop2('big', 'ICH ≠ BESTIE', W / 2, H * .16, L, .2, .75); }, [[.2, 'piano_note', .5]]);
