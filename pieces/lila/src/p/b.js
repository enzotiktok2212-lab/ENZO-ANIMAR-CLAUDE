// ---------- B: el armario, Herr Krämer y el pozo prohibido (34 – 59 s) ----------
// 27 «Damals habe ich mich jede Nacht»: recuerdo azul: abro el Kleiderschrank y me meto dentro
shot(34.08, 'S', null, L => { zimmerS(L, { h: .3, fill: 10 }); const o = easeOut(clamp(L.k * 2)); MZ.DL.rotation.y = -o * 1.6; MZ.DR.rotation.y = o * 1.6;
  const c = walk(ich, L, ZX + 2, 3.5, PI / 2 + .3, 2.4, 0, { expr: 'worried', mouth: 'frown' }); hoodOn(true);
  cm([ZX - 6, 8, 12, ZX + 7, 5, -1, 48], [ZX - 4.5, 7.4, 10, ZX + 7.5, 5, -1, 46], L.k); }, [[0, 'wood_creak', .6], [.5, 'steps', .4]]);
// 28 «im Kleiderschrank versteckt,»: dentro del armario: las puertas se cierran y sólo entra una raya de luz
shot(35.42, 'B', null, L => { zimmerS(L, { h: .2, fill: 6 }); const o = 1 - easeInOut(clamp(L.k * 1.6)); MZ.DL.rotation.y = -o * 1.3; MZ.DR.rotation.y = o * 1.3;
  const c = pose(ich, ZX + 11.4 - 1.9, .6, -1, -PI / 2, L, { aLx: .5, aLe: 1.8, aRx: .5, aRe: 1.8, crouch: .4, headX: .1 }, 'worried', { mouth: 'frown' });
  lp(0, ZX + 9, 6, -1, 10 + o * 20, 0xffc870, 10); cm([ZX + 4, 6, -1, ZX + 9.5, 4.6, -1, 46], [ZX + 5, 5.8, -1, ZX + 9.5, 4.4, -1, 42], L.k); }, [[.4, 'door_open', .5], [.9, 'lid_click', .5]]);
// 29 «mit einem Kochtopf über dem Kopf.»: golpe cómico: dentro del armario, yo con la olla en la cabeza, temblando, los ojos asoman
shot(36.83, 'C', 'punch', L => { zimmerS(L, { h: .15, fill: 4 }); const c = pose(ich, ZX + 9.5, .6, -1, -PI / 2, L, { aLx: .9, aLe: 1.6, aRx: .9, aRe: 1.6, crouch: .4, headX: -.05 + Math.sin(L.T * 30) * .02 }, 'shock', { mouth: 'frown' }); topfAuf(c, .1);
  lp(0, ZX + 7, 5, -1, 16, 0xffc870, 8); onFace(c, 3.2, .1, .3, 40, L.k, 2.8); pop2('tag', 'KOCHTOPF', W / 2, H * .17, L, .2); }, [[0, 'boing_metal', .6], [.3, 'shiver', .5]]);
// 30 «Denn ich wusste,»: recuerdo: Herr Krämer pasea por la calle de noche, silbando, con su gorra roja
shot(38.41, 'W', null, L => { stadtS(L); recuerdo(.5); const c = walk(kraemer, L, 4, 190, 0, 2.2, 0, { expr: 'happy', mouth: 'o' }); kappeAuf(c); const p = c.root.position;
  cm([p.x - 6, 5, p.z + 14, p.x, 3.6, p.z, 46], [p.x - 5, 4.8, p.z + 12, p.x, 3.6, p.z + 1, 44], L.k); pop3('tag', 'HERR KRÄMER', hp(c).add(V(0, 2.6, 0)), L, .2, .7); }, [[0, 'whistle', .5], [.3, 'steps', .4]]);
// 31 «was mit Herrn Krämer passiert war.»: ¡clang! una farola parpadea encima de él; él no se da cuenta
shot(39.05, 'F', null, L => { stadtS(L); recuerdo(.5); const c = walk(kraemer, L, 4, 192, -.2, 2.2, 0, { expr: 'happy', mouth: 'smile' }); kappeAuf(c); onBody(c, 9, .5, .2, 40, L.k, 7.5); }, [[.2, 'hum', .4]]);
// 32 «Er hatte vergessen,»: primer plano de la gorra roja de Ferrari brillando en la noche gris
shot(40.54, 'Z', null, L => { stadtS(L); recuerdo(.4); const c = pose(kraemer, 4, 0, 196, .3, L, { headX: -.1, headY: Math.sin(L.T * 2) * .2 }, 'happy', { mouth: 'smile' }); kappeAuf(c); const h = hp(c).add(V(0, 1.2, 0));
  cm([h.x + 1.2, h.y + .9, h.z + 4.2, h.x, h.y - .1, h.z, 38], [h.x + .9, h.y + .7, h.z + 3.4, h.x, h.y - .2, h.z, 36], L.k); }, [[0, 'whoosh_soft', .4]]);
// 33 «seine rote Ferrari-Kappe abzunehmen.»: la gorra: escudo amarillo; FERRARI-KAPPE
shot(41.42, 'I', null, L => { stadtS(L); const c = pose(kraemer, 4, 0, 196, -.2, L, { headX: .1 }, 'happy', { mouth: 'smile' }); kappeAuf(c); const h = hp(c).add(V(0, 1.6, .3)); cm([h.x - 1.4, h.y + .2, h.z + 3.2, h.x, h.y - .3, h.z, 34], [h.x - 1, h.y + .1, h.z + 2.8, h.x, h.y - .3, h.z, 32], L.k); pop2('red', 'FERRARI-KAPPE', W / 2, H * .16, L, .15, .72); }, [[.1, 'pop', .5]]);
// 34 «Die hatte er sich für 89 Euro»: recuerdo soleado: Krämer en una tienda de Maranello, paga en el mostrador; 89 € + caja + billetes
shot(43.16, 'F', null, L => { stadtS(L, { t: 'day' }); BW = 0; TINT = 'rgba(255,200,120,.06)'; const c = pose(kraemer, -40, 0, 30, PI / 2, L, [[0, { aRx: 1.3, aRe: .4 }], [.5, { aRx: .4, aLx: 1.6, aLe: .6 }]], 'happy', { mouth: 'open_smile' }); kappeAuf(c);
  const s = pose(EX[8], -33, 0, 30, -PI / 2, L, { aLx: 1.2, aLe: .8 }, 'happy', { mouth: 'smile' }); show(KISTE, -36.5, 3, 30, 0, .01);
  cm([-36.5, 6.4, 44, -36.5, 4.6, 30, 46], [-36.5, 6, 41, -36.5, 4.6, 30, 44], L.k); pop2('gold', '89 €', W / 2, H * .2, L, .55, 1.1); geld(L, .6); pop2('tag', 'MARANELLO', W / 2, H * .12, L, .05, .7); }, [[.55, 'cash_reg', .8], [.6, 'money_rain', .5]]);
// 35 «direkt in Maranello gekauft.»: Krämer se hace un selfie con la gorra delante de un deportivo ROJO italiano (en Italia sí hay rojo)
shot(44.90, 'R', null, L => { stadtS(L, { t: 'day' }); show(ROTAUTO, -6, 0, 140, -.6);
  const c = pose(kraemer, 0, 0, 150, -PI * .1, L, { aRx: 2.3, aRe: .8, aRz: .3, aLx: 2.6, aLz: .5, aLe: .4 + Math.sin(L.T * 9) * .3, headY: .2 }, 'happy', { mouth: 'open_smile' }); kappeAuf(c); attach(PHONE, c.aR.hand, [0, -.5, .3], [-.3, 0, 0], .6);
  cm([3, 6, 166, -2, 4, 146, 46], [2.4, 5.6, 163, -2, 4, 146, 44], L.k); }, [[.2, 'click_metal', .5], [.6, 'flash', .5]]);
// 36 «Das Monster riss sie ihm vom Kopf,»: noche: la garra larguísima baja por detrás y le arranca la gorra; la gorra vuela a la mano
shot(46.66, 'G', null, L => { stadtS(L); const k = easeInOut(clamp(L.k * 1.2)); wach(L, 4, 186, 0, { aR: [lerp(.6, 1.9, k), .1, lerp(1.2, .3, k), lerp(.2, 1, clamp((L.k - .5) * 3))], lean: .3, headX: .5 });
  const c = pose(kraemer, 4, 0, 196, 0, L, { headX: -.2 * k, aLx: .3, aRx: .3, crouch: k * .2 }, 'shock', { mouth: 'o' }); if (L.k < .55) kappeAuf(c); else { const hd = wHand(1); show(KAPPE, hd.x, hd.y - .4, hd.z, L.T * 4, 1.02); }
  cm([-6, 5, 214, 4, 9, 194, 50], [-5, 5, 211, 4, 9.6, 194, 48], L.k); }, [[.3, 'rip', .7], [.5, 'whoosh', .5]]);
// 37 «zerdrückte sie in seiner Faust»: primer plano del puño que se cierra: chispas rojas, la gorra aplastada
shot(48.51, 'C', 'punch', L => { stadtS(L); const k = easeIn(clamp(L.lt / .45)); wach(L, 4, 186, 0, { aR: [1.6, .1, 1.3, .2 + k * 1.1], lean: .3, headX: .4 }); const hd = wHand(1); show(KAPPE, hd.x, hd.y - .3, hd.z + .2, 0, 1 - k * .55); KAPPE.scale.y = 1 - k * .8;
  cm([hd.x + 3, hd.y + 1, hd.z + 5, hd.x, hd.y - .4, hd.z, 36], [hd.x + 2.4, hd.y + .8, hd.z + 4.2, hd.x, hd.y - .4, hd.z, 34], L.k); if (L.lt > .4) rings(hd, L.T, 3, .5, 0xff4020); }, [[0, 'impact', .7], [.35, 'crash_wood', .6]]);
// 38 «und ging weiter.»: el Wächter sigue andando, alto, tranquilo; deja caer la gorra aplastada
shot(49.89, 'W', null, L => { stadtS(L); const p = wach(L, 2, 190, 0, { sp: 3 }).root.position; show(KAPPE, 3, .2, 196, .4, 1); KAPPE.scale.y = .25; pose(kraemer, 6.5, 0, 197, -.4, L, { aLx: .4, aRx: .4, aLe: .9, aRe: .9 }, 'shock', { mouth: 'o' });
  cm([-10, 3, p.z + 26, 2, 7, p.z, 48], [-9, 3, p.z + 23, 2, 7, p.z + 2, 46], L.k); }, [[.1, 'steps', .5], [.5, 'thud', .3]]);
// 39 «Herrn Krämer selbst»: Krämer congelado, sudando, mira al frente; el Wächter pasa a su lado
shot(50.78, 'S', null, L => { stadtS(L); const c = pose(kraemer, 6.5, 0, 197, -.3, L, { aLx: .5, aRx: .5, aLe: 1.1, aRe: 1.1, headX: Math.sin(L.T * 30) * .02 }, 'shock', { mouth: 'grimace' }); sweat(c, L.T); wach(L, 1, 200 + L.lt * 3, 0, { sp: 0, v: 1 });
  onFace(c, 5, .3, -.5, 40, L.k, 4.2); }, [[0, 'heartbeat', .5], [.6, 'gulp', .5]]);
// 40 «hat es nicht einmal angesehen.»: desde arriba: el Wächter se aleja sin girar la cabeza; Krámer se desploma sentado
shot(51.87, 'F', null, L => { stadtS(L); const c = pose(kraemer, 6.5, 0, 197, -.3, L, [[0, { aLx: .5, aRx: .5 }], [.3, { crouch: .9, lean: .3, aLx: .8, aRx: .8, headX: .3 }]], 'tired', { mouth: 'o' }); const p = wach(L, 1, 205, 0, { sp: 3 }).root.position;
  cm([-14, 22, 180, 3, 2, 202, 50], [-12, 20, 182, 3, 2, 204, 48], L.k); pop2('big', 'NICHT EINMAL ANGESEHEN', W / 2, H * .16, L, .3, .55); }, [[.3, 'sigh', .5]]);
// 41 «Woher es kommt, weiß keiner.»: el Wächter se pierde en la niebla al fondo de la calle; «?»
shot(53.21, 'R', 'slow', L => { stadtS(L, { fog: .004 }); const p = wach(L, 0, 380, 0, { sp: 3 }).root.position; cm([0, 6, 330, 0, 8, 420, 46], [0, 6, 338, 0, 8, 420, 44], L.k); if (L.lt > .3) badge('q', '?', W / 2, H * .3, (L.lt - .3) / .3); }, [[.2, 'wind', .5]]);
// 42 «Wir wissen nur eins:»: Jonas y yo de día, asomados tras una esquina, miramos hacia la plaza
shot(54.61, 'S', null, L => { stadtS(L, { t: 'dawn' }); const j = pose(jonas, -6, 0, 78, -PI * .9, L, { lean: .2, headX: .1, aLx: .5, aLe: 1 }, 'worried'); const c = pose(ich, -2.5, 0, 77, -PI * .92, L, { lean: .15, aRx: 1.4, aRe: .2 }, 'serious');
  cm([-4, 6, 66, -4, 3.8, 79, 44], [-4, 5.6, 67.5, -4, 3.8, 79, 42], L.k); }, [[.1, 'whisper', .5]]);
// 43 «Den alten Brunnen»: grúa sobre la plaza hasta el viejo pozo con su tejadillo
shot(56.02, 'Z', null, L => { stadtS(L, { t: 'dawn' }); gentio(L, -30, 30, -30, 40, 10, 21, { mode: 'walk' }); cm([20, 40, 60, 0, 3, 0, 50], [14, 22, 34, 0, 4, 0, 46], L.k); pop3('tag', 'DER ALTE BRUNNEN', V(0, 14, 0), L, .3, .8); }, [[0, 'whoosh_down', .5], [.2, 'birds', .4]]);
// 44 «auf dem Marktplatz»: el Marktplatz entero: Rathaus, Kirchturm, el pozo en el centro con su cadena
shot(56.92, 'W', null, L => { stadtS(L, { t: 'dawn' }); gentio(L, -40, 40, -40, 30, 12, 23, { mode: 'walk' }); cm([-30, 14, 74, 0, 10, -40, 50], [-24, 14, 70, 0, 10, -40, 48], L.k); pop2('big', 'MARKTPLATZ', W / 2, H * .16, L, .15, .7); }, [[0, 'city_amb', .4]]);
// 45 «darf niemand anfassen.»: un niño alarga la mano hacia la cadena… su madre tira de él; cartel BETRETEN VERBOTEN
shot(57.54, 'C', null, L => { stadtS(L, { t: 'dawn' }); const k = easeInOut(clamp(L.k * 1.6)); const kid = pose(EX[9], 0, 0, 11.2 + k * 1.6, PI, L, { aRx: lerp(1.6, .4, k), aRe: .2 }, 'shock', { mouth: 'o' }); kid.root.scale.setScalar(.6);
  const m = pose(EX[10], 3.8, 0, 13.6, PI + .5, L, { aLx: 1.4, aLz: -.3, aLe: .4, lean: -.1 }, 'angry', { mouth: 'shout' }); cm([5, 4, 25, 0, 3, 9.6, 44], [4.2, 3.8, 23, 0, 3, 9.6, 42], L.k); pop2('red', 'NIEMALS ANFASSEN!', W / 2, H * .16, L, .3, .6); }, [[.2, 'chain_rattle', .6], [.5, 'shout_m', .4]]);
