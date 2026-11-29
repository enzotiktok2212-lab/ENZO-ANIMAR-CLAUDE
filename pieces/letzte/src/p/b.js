// ---------- b: regla 2 (pelo, chaqueta, espejo) y regla 3 (la ciudad es una trampa) (25,57 – 47,76 s) ----------
const MZ = -11 * SBA;   // plano del espejo
// Greta delante del lavabo (larga = greta, corta = gretaM), mirando al espejo
function antesEspejo(ch, L, p = {}, expr = 'neutral', ex = {}) { return pose(ch, BX + .2, 0, -3.5, PI, L, p, expr, ex); }
// el reflejo: gretaR al otro lado del espejo, simétrico (mira a +z)
function reflejo(L, p = {}, expr = 'neutral', ex = {}, hood = false) { pose(gretaR, BX + .2, 0, 2 * MZ + 3.5, 0, L, p, expr, ex); gretaR.props.hood.visible = hood; gretaR.props.muetze.visible = !hood; }
// mechones que caen al lavabo (k 0..1)
function haarFall(L, k, n = 14) { const c = V(BX, 0, -5.1); HAIR.forEach((h, i) => { if (i >= n) return; const r = RNG(i * 7 + 2), d = clamp(k * 1.3 - r() * .3); h.visible = true; const x = c.x + (r() - .5) * 1.4, z = c.z + (r() - .5) * .8; h.position.set(x + Math.sin(d * 5 + i) * .15, lerp(4.4 + r() * .6, 2.85, easeIn(d)), z); h.scale.setScalar(.5); h.rotation.set(d * 1.4 + r(), r() * 3, lerp(.2, 1.5, d) * (i % 2 ? 1 : -1)); }); }

// 22 «Regel Nummer zwei:»: REGEL 2; Greta (melena larga) frente al espejo del baño, de espaldas a cámara; en el espejo vemos su cara
shot(25.57, 'I', 'slow', L => { badS(L); antesEspejo(greta, L, { headX: .05, aLx: .5, aLe: .8 }, 'sad', { mouth: 'flat' });
  cm([BX + 1.3, 4.6, -9.4, BX + .2, 3.7, -3.5, 42], [BX + 1.1, 4.5, -8.6, BX + .2, 3.7, -3.5, 40], L.k); badge('gold', 'REGEL 2', W / 2, H * .13, (L.lt - .05) * 4, 1, 1.2); }, [[0, 'stamp', .8], [.2, 'tap_drip', .5]]);
// 23 «Werde unsichtbar.»: Greta coge las tijeras del estante, decidida (plano medio de frente desde el «espejo»)
shot(26.49, 'S', null, L => { badS(L); const k = clamp(L.lt / .8); antesEspejo(greta, L, { aRx: lerp(.3, 2.1, k), aRe: lerp(.2, 1.8, k), aRz: -.2, headX: .05 }, 'determined', { mouth: 'flat' }); attach(SCHERE, greta.aR.hand, [0, -.5, .2], [0, 0, 0], .45);
  cm([BX - 1.1, 4.4, -9.2, BX + .2, 3.4, -3.5, 42], [BX - .9, 4.3, -8.6, BX + .2, 3.4, -3.5, 40], L.k); }, [[0, 'scissors_pick', .7]]);
// 24 «Die Schere schnappt zu,»: primer plano: las tijeras se cierran sobre la melena: ¡CHAS!
shot(27.57, 'C', 'punch', L => { badS(L); const k = clamp(L.lt / .25); antesEspejo(greta, L, { aRx: 2.6, aRe: 2.2, aRz: .5, headY: -.2, headZ: .15 }, 'determined', { mouth: 'grimace', eyes: 'squint' }); const h = hp(greta); show(SCHERE, h.x - .95, h.y - .35, h.z - .2, 0, .7); SCHERE.rotation.set(0, PI / 2, PI / 2);
  SCHERE.children.forEach(b => { if (b.userData.blade) b.rotation.z = b.userData.blade * lerp(.35, .02, k); }); cm([h.x - 3.4, h.y + .4, h.z - 1.4, h.x - .6, h.y - .3, h.z, 42], [h.x - 3, h.y + .35, h.z - 1.2, h.x - .6, h.y - .3, h.z, 40], L.k); }, [[0, 'scissors_snip', 1], [.25, 'scissors_snip', .8]]);
// 25 «und ihre langen Haare fallen ins Waschbecken.»: plano picado sobre el lavabo: los mechones rubios caen y se amontonan
shot(28.66, 'F', null, L => { badS(L); pose(gretaM, BX - 1.3, 0, -3.4, PI + .4, L, { aRx: 2.2, aRe: 2.1, aRz: .3, headX: .3 }, 'sad', { mouth: 'flat' }); gretaM.props.muetze.visible = false; attach(SCHERE, gretaM.aR.hand, [0, -.5, .2], [0, 0, 0], .45); haarFall(L, L.k * 1.2);
  cm([BX + 2.4, 5.4, -3.6, BX, 2.8, -5.2, 44], [BX + 2.1, 5.1, -3.9, BX, 2.8, -5.2, 42], L.k); }, [[0, 'hair_fall', .7], [.6, 'hair_fall', .5]]);
// 26 «Dann die Jacke ihres Bruders,»: en su cuarto, Greta (pelo corto) se pone la parka verde enorme; foto del hermano en la pared
shot(30.83, 'W', null, L => { zimmerS(L, 'dawn'); const k = clamp(L.lt / 1); pose(gretaM, ...zi(0, 0, 6), -.3, L, { aLx: lerp(2.4, .3, k), aLz: lerp(.8, .2, k), aLe: lerp(1.4, .3, k), aRx: lerp(.2, .6, k), aRz: .3, headY: -.3 }, 'neutral'); gretaM.props.muetze.visible = false;
  onBody(gretaM, 7.4, -.25, .12, 46, L.k, 6.4, null, 2.4); badge('tag', 'BRUDER', W / 2, H * .12, (L.lt - .3) * 4, 1, .8); }, [[0, 'cloth_rustle', .8], [.5, 'zip', .7]]);
// 27 «zwei Nummern zu groß.»: las mangas le cuelgan por encima de las manos; levanta los brazos y se le escurren; «XXL»
shot(32.09, 'Z', 'punch', L => { zimmerS(L, 'dawn'); const w = Math.sin(L.lt * 6) * .2; pose(gretaM, ...zi(0, 0, 6), -.3, L, { aLx: 1.2 + w, aRx: 1.2 - w, aLz: .5, aRz: .5, aLe: .3, aRe: .3, headX: .2 }, 'confused', { mouth: 'wavy' }); gretaM.props.muetze.visible = false; gretaM.props.cuffsL.visible = gretaM.props.cuffsR.visible = true;
  onBody(gretaM, 7.6, -.2, .14, 46, L.k, 6.6, null, 2.4); badge('gold', 'XXL', W / 2, H * .12, (L.lt - .1) * 4); badge('tag', '2 NUMMERN ZU GROSS', W / 2, H * .66, (L.lt - .3) * 4, 1, .7); }, [[0, 'boing', .6], [.3, 'cloth_rustle', .6]]);
// 28 «Kapuze tief ins Gesicht,»: se sube la capucha; la cara queda en sombra
shot(33.31, 'S', null, L => { zimmerS(L, 'dawn'); const k = clamp(L.lt / .6); pose(gretaM, ...zi(0, 0, 6), -.3, L, { aLx: lerp(2.6, .4, k), aRx: lerp(2.6, .4, k), aLz: .3, aRz: .3, aLe: lerp(2, .3, k), aRe: lerp(2, .3, k), headX: .25 }, 'determined', { mouth: 'flat' });
  gretaM.props.hood.visible = k > .35; gretaM.props.muetze.visible = false; gretaM.props.cuffsL.visible = gretaM.props.cuffsR.visible = true; onFace(gretaM, 4.6, .3, 0, 40, L.k, 3.9); }, [[0, 'cloth_whoosh', .8]]);
// 29 «die Stimme tiefer,»: se toca la garganta y carraspea; onda de voz en la pared baja de tono
shot(34.76, 'R', null, L => { zimmerS(L, 'dawn'); pose(gretaM, ...zi(0, 0, 6), -.3, L, { aRx: 2.1, aRe: 2.3, aRz: -.4, headX: -.15 }, 'determined', { mouth: Math.sin(L.T * 12) > 0 ? 'o' : 'talk' }); gretaM.props.hood.visible = true; gretaM.props.muetze.visible = false;
  onFace(gretaM, 4.8, .2, .6, 40, L.k, 4.2); FX2D.push(c => { c.save(); c.strokeStyle = '#ffd23f'; c.lineWidth = 7; c.beginPath(); for (let x = 0; x <= W * .7; x += 6) { const y = H * .1 + Math.sin(x * lerp(.06, .02, L.k) + L.T * 10) * 40 * (1 - Math.abs(x / (W * .7) - .5) * 1.6); x ? c.lineTo(W * .15 + x, y) : c.moveTo(W * .15 + x, y); } c.stroke(); c.restore(); });
  badge('tag', 'TIEFER', W / 2, H * .66, (L.lt - .2) * 4, 1, .8); }, [[0, 'throat_clear', .8]]);
// 30 «die Schritte schwerer.»: plano bajo de sus botas pisando fuerte por el pasillo del cuarto
shot(35.72, 'C', null, L => { zimmerS(L, 'dawn'); walk(gretaM, L, ZIX - 4.5, 3, PI / 2, 2, 0, { expr: 'determined', pose: { lean: .12, lLk: .5, lRk: .5 } }); gretaM.props.hood.visible = true; gretaM.props.muetze.visible = false;
  const p = gretaM.root.position; cm([p.x + 3.2, 1.2, p.z + 2.6, p.x, 1.6, p.z, 48], [p.x + 3.4, 1.3, p.z + 2.4, p.x + .4, 1.7, p.z, 48], L.k); }, [[.1, 'boot_stomp', 1], [.5, 'boot_stomp', .9], [.9, 'boot_stomp', .8]]);
// 31 «Und plötzlich starrt ihr aus dem Spiegel»: de nuevo en el baño; zoom lento sobre el espejo (ella de espaldas, el reflejo aún desenfocado)
shot(36.82, 'B', 'slow', L => { badS(L); antesEspejo(gretaM, L, { headX: .05 }, 'neutral'); gretaM.props.hood.visible = true; gretaM.props.muetze.visible = false; reflejo(L, { headX: .05 }, 'shock', { mouth: 'o' }, true);
  cm([BX + 3.4, 4.6, 3.6, BX + .2, 4, -8.5, 44], [BX + 2.4, 4.3, 1.2, BX + .2, 4, -8.5, 40], L.k); }, [[0, 'tension_low', .7]]);
// 32 «ein schmaler junger Mann entgegen.»: el reflejo de frente: un chico delgado con capucha. Ella se baja la capucha despacio, sorprendida
shot(38.38, 'F', 'punch', L => { badS(L); antesEspejo(gretaM, L, {}, 'shock'); gretaM.props.hood.visible = true; gretaM.props.muetze.visible = false; reflejo(L, { aRx: .3, headX: -.05 }, 'shock', { mouth: 'o' }, true);
  const h = hp(gretaR); cm([h.x + .1, h.y + .5, MZ + 1.6, h.x, h.y + .2, h.z, 40], [h.x + .1, h.y + .4, MZ + .8, h.x, h.y + .2, h.z, 38], L.k); badge('tag', 'JUNGER MANN?', W / 2, H * .14, (L.lt - .4) * 4, 1, .8); }, [[0, 'mirror_ding', .8]]);
// 33 «Regel Nummer drei:»: REGEL 3; la calle de día gris (tormenta): Greta disfrazada camina con la cabeza baja entre hombres
shot(40.05, 'I', 'slow', L => { strasse(L, 'storm'); walk(gretaM, L, -6, 17.4, PI / 2, 2.2, 0, { y: SW, expr: 'worried', pose: { headX: .3 } }); gretaM.props.hood.visible = true; gretaM.props.muetze.visible = false;
  hombres(L, 6, -30, 30, 13, 15, 21, 'walk', null, { y: SW, ry: i => (i % 2 ? PI / 2 : -PI / 2), avoid: [[-6, 17.4], [-2, 17.4], [2, 17.4], [6, 17.4]] });
  onBody(gretaM, 11, -.35, .12, 46, L.k, 9.5, null, 2.6); badge('gold', 'REGEL 3', W / 2, H * .13, (L.lt - .05) * 4, 1, 1.2); }, [[0, 'stamp', .8], [.2, 'city_day', .5]]);
// 34 «Die Stadt ist eine Falle.»: plano aéreo: la calle cortada por vallas, coches de policía con sirenas y patrullas
shot(41.03, 'Z', null, L => { strasse(L, 'storm'); for (let i = 0; i < 3; i++) { show(CARS[i], -70 + i * 9, 0, -2 + i * 3, .6 - i * .4); CARS[i].userData.set(L.T + i * .3); }
  for (let i = 0; i < 4; i++) pose(WA[i], -62 + i * 4, 0, 6 - i, PI / 2 + .3, L, { aRx: .3 }, 'angry'); cm([-30, 58, 30, -64, 0, 0, 46], [-36, 52, 26, -64, 0, 0, 44], L.k); badge('red', 'FALLE', W / 2, H * .16, (L.lt - .2) * 4); }, [[0, 'siren', .7], [.4, 'radio_chatter', .5]]);
// 35 «Denn an jeder Ecke stehen Patrouillen.»: esquina con dos policías vigilando, linterna; coche detrás
shot(42.35, 'W', null, L => { strasse(L, 'storm'); show(CARS[0], 34, 0, 8, -.4); CARS[0].userData.set(L.T); pose(WA[0], 28, SW, 14.5, PI + .4, L, { aRx: .8, aRe: 1.2, headY: Math.sin(L.T * 1.5) * .5 }, 'angry'); pose(WA[1], 32, SW, 15.5, PI - .3, L, { aLx: .4, aRx: .4, headY: -Math.sin(L.T * 1.3) * .5 }, 'sus');
  cm([22, 6.5, -4, 30, 4.5, 15, 44], [24, 6.5, -2, 30, 4.5, 15, 42], L.k); }, [[0, 'radio_chatter', .7]]);
// 36 (Patrouillen): un policía para a un hombre y le enfoca la cara con la linterna
shot(43.09, 'S', null, L => { strasse(L, 'storm'); pose(WA[2], -19.2, SW, 15, -PI / 2 + .3, L, { aRx: 1.5, aRe: .1 }, 'angry', { mouth: 'talk' }); attach(TORCH[0], WA[2].aR.hand, [0, -.8, .4], [-.1, 0, 0], .5); pose(NB[2], -15.6, SW, 15.4, PI / 2 + .2, L, 'shock', 'shock', { mouth: 'o' });
  cm([-17.4, 4.6, 3, -17.4, 3.4, 15, 46], [-17.4, 4.6, 4.5, -17.4, 3.4, 15, 44], L.k); }, [[0, 'flashlight_click', .8]]);
// 37 «Und an jeder Laterne klebt ein Flugblatt:»: travelling por la fila de farolas, cada una con su cartel GESUCHT
shot(44.10, 'R', null, L => { strasse(L, 'storm'); const x = lerp(-60, -40, L.k); cm([x, 7, -4, x - 20, 5.6, -13.4, 44], [x + 2, 7, -4, x - 18, 5.6, -13.4, 44], L.k); badge('tag', 'FLUGBLATT', W / 2, H * .15, (L.lt - .3) * 4, 1, .8); }, [[0, 'paper_flap', .7], [.5, 'wind_soft', .5]]);
// 38 (Flugblatt): un hombre pega un cartel nuevo en la farola de un manotazo
shot(45.42, 'C', 'punch', L => { strasse(L, 'storm'); const k = clamp(L.lt / .3); pose(NB[9], 12, SW, -11.6, PI, L, { aRx: lerp(2.2, 1.6, k), aRe: .3, lean: .1 }, 'determined'); show(FLYER, 12, 5.6, -13.2, 0, .75); FLYER.rotation.z = lerp(.2, -.05, k);
  cm([16, 5.6, -3, 12, 4.4, -12.6, 44], [15.4, 5.6, -4, 12, 4.4, -12.6, 42], L.k); }, [[0, 'slap_paper', 1]]);
// 39 «Belohnung für jeden Hinweis.»: primerísimo plano del cartel: BELOHNUNG; zoom lento
shot(46.08, 'F', 'slow', L => { strasse(L, 'storm'); show(FLYER, 12, 5.6, -13.2, 0, .75); cm([12.3, 5.8, -8, 12, 5.6, -13.2, 40], [12.1, 5.7, -9.6, 12, 5.6, -13.2, 38], L.k); badge('gold', 'BELOHNUNG', W / 2, H * .66, (L.lt - .3) * 4, 1, .9); }, [[0, 'coin_drop', .6]]);
