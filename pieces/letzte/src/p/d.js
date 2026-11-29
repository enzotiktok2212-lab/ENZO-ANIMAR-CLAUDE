// ---------- d: la Jagdhütte, la radio, día 7, «la última mujer fue encontrada», tres golpes (67,16 – 106,3 s) ----------
const hu = (x, y, z) => [HUX + x * SHU, y * SHU, z * SHU];
const RADIO = () => V(HUX + 2.88, 3.47, -2.34);           // centro de la radio
const CHAIR = [HUX + 1.8, 1.7, .72];                      // asiento (mira a -z, hacia la mesa)
const DOOR = V(HUX + 7.4, 2.7, -2.7);                     // centro de la puerta (cara interior hacia -x)
function gretaStuhl(L, p = {}, expr = 'neutral', ex = {}) { sit(gretaM, CHAIR[0], CHAIR[1], CHAIR[2], PI, L, { aLx: 1.1, aRx: 1.1, aLe: .6, aRe: .6, ...p }); gretaM.props.hood.visible = false; gretaM.props.muetze.visible = true; cara(gretaM, L.T, { expr, ...ex }); return gretaM; }
function radioRings(T, on = 1) { if (!on) return; const c = RADIO(); FX2D.push(cx => { const [x, y, z] = proj(c); if (z >= 1) return; cx.save(); cx.strokeStyle = 'rgba(255,220,140,.8)'; cx.lineWidth = 6; for (let i = 0; i < 3; i++) { const q = (T * 1.2 + i / 3) % 1; cx.globalAlpha = 1 - q; cx.beginPath(); cx.arc(x, y, 60 + q * 260, -PI * .35, PI * .35); cx.stroke(); cx.beginPath(); cx.arc(x, y, 60 + q * 260, PI * .65, PI * 1.35); cx.stroke(); } cx.restore(); }); }
function dialOn(k) { const d = HUE.g.userData.dial; d.material.emissiveIntensity = k; }
function gretaLiegt(L, eyes = 'closed', expr = 'tired') { put(gretaM, HUX + 4.95, 2.15, 4.6, 0); gretaM.root.rotation.x = -PI / 2; actuar(gretaM, 0, [[0, { aLx: .1, aRx: .1, aLz: .1, aRz: .1 }]], { T: L.T, weight: false }); gretaM.blob.visible = false; gretaM.props.hood.visible = false; gretaM.props.muetze.visible = false; cara(gretaM, L.T, { expr, eyes, noBlink: true, mouth: 'flat' }); }

// 55 «Tag drei.»: bosque al anochecer; letrero TAG 3; travelling entre los pinos
shot(67.16, 'B', null, L => { waldS(L, 'dusk'); cm([WX - 40, 8, 120, WX, 6, 0, 46], [WX - 34, 8, 110, WX, 6, 0, 44], L.k); badge('gold', 'TAG 3', W / 2, H * .2, (L.lt - .05) * 4, 1, 1.2); }, [[0, 'owl', .6], [.2, 'wind_night', .5]]);
// 56 «Eine verlassene Jagdhütte,»: la cabaña de troncos de noche, ventana encendida, luna enorme detrás; Greta llega con la capucha puesta
shot(67.81, 'W', 'slow', L => { waldS(L, 'night'); walk(gretaM, L, WX + 2, 22, PI, 2.2, 0, { expr: 'tired' }); hoodOn(gretaM); lp(0, WX - 3.5, 4.2, 8, 40, 0xffb060, 30);
  cm([WX + 10, 6, 46, WX, 7, 0, 46], [WX + 8, 5.6, 38, WX, 7, 0, 44], L.k); }, [[0, 'twig_snap', .7], [.3, 'crickets', .5]]);
// 57 «fünfunddreißig Kilometer vor der Stadt.»: el letrero «STADT 35 km» en el camino; a lo lejos el resplandor de la ciudad
shot(68.91, 'S', null, L => { waldS(L, 'night'); lp(0, WX + 22, 14, 48, 60, 0xd8e4ff, 40); cm([WX + 16, 5, 58, WX + 22, 6, 40, 44], [WX + 18, 5.4, 54, WX + 22, 6, 40, 42], L.k); badge('gold', '35 KM', W / 2, H * .2, (L.lt - .3) * 4, 1, 1); }, [[0, 'wind_night', .6]]);
// 58 «Ein Kamin,»: el fuego de la chimenea crepita (primer plano)
shot(70.83, 'F', null, L => { huetteS(L); const f = V(...hu(-10, 0, -13)); cm([f.x + 1.4, 1.8, f.z + 4.2, f.x, 1.1, f.z, 42], [f.x + 1, 1.7, f.z + 3.6, f.x, 1.1, f.z, 40], L.k); }, [[0, 'fire_crackle', .9]]);
// 59 «ein paar Dosen,»: Greta en la mesa abre una lata con la navaja; latas de colores
shot(71.54, 'C', null, L => { huetteS(L); gretaStuhl(L, { aRx: 1.3, aRe: 1.4, aLx: 1.2, aLe: 1.1, headX: .45 }, 'tired'); const c = V(...hu(1.6, 6.3, -2.4)); cm([c.x - 2.6, 4.6, c.z + 3, c.x, 2.9, c.z, 42], [c.x - 2.2, 4.4, c.z + 2.6, c.x, 2.9, c.z, 40], L.k); }, [[0, 'can_open', .9]]);
// 60 «sonst nur Stille.»: plano general: Greta sola en la mesa, la cabaña en penumbra
shot(72.27, 'W', null, L => { huetteS(L); gretaStuhl(L, { aLx: .8, aRx: .8, headX: .2 }, 'sad', { mouth: 'flat' }); cm([HUX - 5, 4.4, 5.6, HUX + 1.6, 2.6, -1, 46], [HUX - 4.4, 4.2, 5, HUX + 1.6, 2.6, -1, 44], L.k); }, [[0, 'room_tone', .5]]);
// 61 «Zu viel Stille.»: zoom lento a su cara: los ojos van a la puerta y a la ventana
shot(73.36, 'Z', 'slow', L => { huetteS(L); gretaStuhl(L, { headY: Math.sin(L.lt * 3) * .6, headX: .05 }, 'worried', { eyes: Math.sin(L.lt * 3) > 0 ? 'side_l' : 'side_r', noBlink: true }); onFace(gretaM, 4.4, 0, 0, 40, L.k, 3.4); }, [[0, 'clock_tick', .5]]);
// 62 «Und aus dem alten Radio»: la radio antigua sobre la mesa, el dial se ilumina
shot(74.38, 'S', null, L => { huetteS(L); gretaStuhl(L, { headX: .2, headY: -.5 }, 'neutral'); dialOn(1.6); const r = RADIO(); cm([r.x - .6, r.y + .9, r.z + 3.6, r.x, r.y, r.z, 40], [r.x - .4, r.y + .7, r.z + 2.9, r.x, r.y, r.z, 38], L.k); radioRings(L.T); }, [[0, 'radio_static', .8]]);
// 63 «kommt jede Stunde dieselbe Durchsage:»: el reloj de pared avanza deprisa (horas) junto a la radio; «JEDE STUNDE»
shot(75.59, 'R', null, L => { huetteS(L); gretaStuhl(L, { headX: .2, headY: -.5 }, 'tired'); dialOn(1.6); const r = RADIO(); cm([r.x - 4, r.y + 1.6, r.z + 4.6, r.x - 1, r.y, r.z, 44], [r.x - 3.4, r.y + 1.4, r.z + 4, r.x - 1, r.y, r.z, 42], L.k); radioRings(L.T); badge('tag', 'JEDE STUNDE', W / 2, H * .18, (L.lt - .2) * 4, 1, .9);
  const hh = Math.floor(9 + L.k * 8); badge('gold', `${hh}:00`, W / 2, H * .26, (L.lt - .4) * 4, 1, .8); }, [[0, 'radio_static', .6], [.4, 'clock_tick', .6]]);
// 64 «Wir garantieren Ihren Schutz.»: el Zentrum de noche, focos y bandera; vallas, guardias en la escalinata
shot(77.52, 'Z', null, L => { zentrumS(L, 'night'); lp(0, ZX - 30, 20, -10, 120, 0xfff0d0, 90); lp(1, ZX + 30, 20, -10, 120, 0xfff0d0, 90); for (let i = 0; i < 4; i++) pose(WA[i], ZX - 9 + i * 6, 0, -12 - (i % 2) * 2, 0, L, { aLx: .3, aRx: .3 }, 'neutral');
  cm([ZX + 10, 8, 46, ZX, 22, -38, 50], [ZX + 8, 8, 40, ZX, 22, -38, 48], L.k); }, [[0, 'radio_voice', .6]]);
// 65 «Melden Sie sich bei uns.»: las puertas del Zentrum se abren; un guardia hace un gesto de «ven» bajo la luz
shot(79.10, 'S', null, L => { zentrumS(L, 'night'); lp(0, ZX, 12, -26, 140, 0xfff0d0, 60); pose(WA[2], ZX, 6, -30, 0, L, { aRx: 1.2 + Math.sin(L.T * 6) * .4, aRe: 1.2 + Math.sin(L.T * 6) * .5, aRz: -.2 }, 'smile', { mouth: 'smile' });
  pose(WA[3], ZX - 5, 6, -31, .2, L, { aLx: .4 }, 'neutral'); cm([ZX + 2, 7, -12, ZX, 8.6, -30, 44], [ZX + 1.6, 7.4, -14, ZX, 8.6, -30, 42], L.k); }, [[0, 'door_heavy', .7]]);
// 66 «Aber die Stimme des Sprechers zittert.»: en el estudio, el locutor suda y le tiembla el papel; detrás, dos guardias le vigilan
shot(80.31, 'F', 'slow', L => { studioS(L); const j = Math.sin(L.T * 40) * .04; sit(sprecher, STX, 1.6, -2.4, 0, L, { aRx: 1.3, aRe: 1.2 + j * 3, aLx: 1.3, aLe: 1.2 - j * 3, headX: .1 + j }); talk(sprecher, L.T, L.t0, L.t1, 'worried'); sweat(sprecher, L.T, 3);
  for (let i = 0; i < 2; i++) pose(WA[4 + i], STX + (i ? 2.6 : -2.6), 0, -4.4, 0, L, { aLx: .3, aRx: .3 }, 'angry'); onFace(sprecher, 4.6, .3, 0, 42, L.k, 3.8); }, [[0, 'paper_shake', .8], [.2, 'tension_low', .5]]);
// 67 «Also schaltet Greta das Radio aus.»: su mano gira el botón: clic; el dial se apaga
shot(81.89, 'C', null, L => { huetteS(L); const k = clamp((L.lt - .5) / .3); gretaStuhl(L, { aLx: 1.3, aLe: .4, aLz: -.5, headY: -.7, headX: .2 }, 'determined'); dialOn(lerp(1.6, 0, k)); if (k < 1) radioRings(L.T);
  const r = RADIO(); cm([r.x - 1.8, r.y + 1.4, r.z + 2.6, r.x, r.y - .1, r.z, 42], [r.x - 1.5, r.y + 1.2, r.z + 2.2, r.x, r.y - .1, r.z, 40], L.k); }, [[.5, 'switch_click', 1], [.55, 'radio_off', .7]]);
// 68 «Tag sieben.»: la cabaña bajo la luna, otro ángulo; humo de la chimenea; TAG 7
shot(84.10, 'I', null, L => { waldS(L, 'night'); SMOKE.forEach((s, i) => { const q = (L.T * .25 + i / 10) % 1; s.visible = true; s.position.set(WX + 5.6 + q * 3, 15 + q * 10, -2 - q * 2); s.scale.setScalar(1 + q * 2.5); s.material.opacity = .4 * (1 - q); });
  cm([WX - 26, 4, 30, WX, 8, 0, 46], [WX - 22, 4, 26, WX, 8, 0, 44], L.k); badge('gold', 'TAG 7', W / 2, H * .2, (L.lt - .05) * 4, 1, 1.2); }, [[0, 'owl', .6]]);
// 69 «Zum ersten Mal seit einer Woche»: Greta tumbada en el catre, se le cierran los ojos; el fuego se apaga despacio
shot(84.73, 'W', null, L => { huetteS(L, { fire: 90 }); gretaLiegt(L, L.k < .6 ? 'half' : 'closed', 'tired'); const h = hp(gretaM); cm([h.x - 3, h.y + 2.6, h.z + 3, h.x, h.y, h.z + .6, 44], [h.x - 2.6, h.y + 2.3, h.z + 2.6, h.x, h.y, h.z + .6, 42], L.k); }, [[0, 'yawn', .6], [.3, 'fire_crackle', .4]]);
// 70 «schläft sie ruhig ein.»: plano cenital suave; respira tranquila; luz de la luna por la ventana
shot(86.17, 'B', null, L => { huetteS(L, { fire: 40, h: .4 }); gretaLiegt(L, 'closed', 'relief'); const h = hp(gretaM); cm([h.x - .6, h.y + 4.6, h.z + 1.4, h.x, h.y, h.z + .4, 42], [h.x - .5, h.y + 4, h.z + 1.2, h.x, h.y, h.z + .4, 40], L.k);
  badge('tag', 'Z Z Z', W * .62, H * .3 - L.k * 60, (L.lt - .3) * 3, .9, .7); }, [[0, 'breath_sleep', .6]]);
// 71 «Doch am nächsten Morgen»: la cabaña al amanecer, niebla y pájaros
shot(87.49, 'W', null, L => { waldS(L, 'dawn'); cm([WX + 24, 5, 34, WX, 7, 0, 46], [WX + 20, 5.4, 30, WX, 7, 0, 44], L.k); }, [[0, 'birds_morning', .7]]);
// 72 «springt das Radio von selbst an:»: ¡CLAC! el dial se enciende solo; Greta se despierta de golpe en el catre
shot(88.39, 'C', 'punch', L => { huetteS(L, { fire: 0, morning: 1, h: .7 }); dialOn(2.2); radioRings(L.T); gretaLiegt(L, L.lt > .25 ? 'wide' : 'closed', 'shock'); const r = RADIO();
  cm([r.x - 3.4, r.y + 2.2, r.z + 6.4, (r.x + HUX + 4.95) / 2, 2.6, 1, 46], [r.x - 3, r.y + 2, r.z + 5.8, (r.x + HUX + 4.95) / 2, 2.6, 1, 44], L.k); }, [[0, 'radio_on', 1], [.1, 'radio_static', .7]]);
// 73 «Die letzte Frau wurde gefunden»: pantalla gigante en la plaza del Zentrum: EILMELDUNG · LETZTE FRAU GEFUNDEN, con una silueta
shot(90.20, 'F', null, L => { zentrumS(L, 'dawn'); show(BIG, ZX + 30, 18, -6, -.35); bigNews('g1', 'LETZTE FRAU GEFUNDEN', 'ZENTRUM', { sil: true }); hombres(L, 10, ZX + 12, ZX + 46, 8, 20, 31, 'look', V(ZX + 30, 18, -6), { expr: 'shock', mouth: 'o', list: NB });
  cm([ZX + 24, 6, 44, ZX + 30, 16, -6, 46], [ZX + 24.6, 6.4, 40, ZX + 30, 16, -6, 44], L.k); }, [[0, 'news_jingle', .8], [.3, 'crowd_gasp', .5]]);
// 74 «und ins Zentrum gebracht.»: dos guardias escoltan a una figura cubierta con una manta escaleras arriba; coches con sirenas
shot(91.82, 'W', null, L => { zentrumS(L, 'dawn'); for (let i = 0; i < 2; i++) { show(CARS[i], ZX - 20 + i * 40, 0, 4, PI / 2 * (i ? 1 : -1)); CARS[i].userData.set(L.T + i * .3); }
  const k = L.lt * 1.4; for (let i = 0; i < 2; i++) walk(WA[i], { ...L, lt: k }, ZX - 2 + i * 4, -12, PI, 1, i, { expr: 'angry', y: lerp(0, 4, clamp(k / 4)) });
  const v = walk(NB[30], { ...L, lt: k }, ZX, -12.6, PI, 1, 3, { expr: false, y: lerp(0, 4, clamp(k / 4)) }); show(BLANKET, 0, 0, 0); attach(BLANKET, v.root, [0, 2.8, 0], [0, 0, 0], 1); v.head.visible = false;
  cm([ZX + 8, 5, 8, ZX, 5, -16, 46], [ZX + 7, 5, 6, ZX, 5.4, -18, 44], L.k); }, [[0, 'siren', .6], [.3, 'footsteps_group', .6]]);
// 75 «Sie ist in Sicherheit.»: las puertas del Zentrum se cierran con un golpe seco
shot(93.02, 'I', null, L => { zentrumS(L, 'dawn'); const k = easeIn(clamp(L.lt / .7)); show(TOR[0], ZX - lerp(9, 3, k), 7, -37.6, 0); show(TOR[1], ZX + lerp(9, 3, k), 7, -37.6, 0);
  cm([ZX, 7, -16, ZX, 7, -38, 44], [ZX, 7, -18, ZX, 7, -38, 42], L.k); badge('green', 'IN SICHERHEIT', W / 2, H * .18, (L.lt - .1) * 4, 1, .8); }, [[.65, 'door_slam', 1]]);
// 76 «Greta erstarrt,»: de vuelta en la cabaña: Greta, sentada en el catre, se queda helada; zoom lento
shot(94.18, 'Z', 'slow', L => { huetteS(L, { fire: 0, morning: 1, h: .7 }); dialOn(2.2); sit(gretaM, HUX + 4.6, 1.6, 1.8, -PI / 2, L, { aRx: 1.2, aRe: 1.4, aRz: -.2, headX: -.05 }); gretaM.props.hood.visible = false; gretaM.props.muetze.visible = false; cara(gretaM, L.T, { expr: 'shock', eyes: 'wide', mouth: 'o', noBlink: true });
  attach(TASSE, gretaM.aR.hand, [0, -.5, .2], [0, 0, 0], .32); onFace(gretaM, 5.2, .1, 0, 40, L.k, 4); }, [[0, 'heartbeat', .7]]);
// 77 «die Tasse noch in der Hand.»: primer plano de la taza que tiembla; el café se mueve
shot(95.16, 'S', null, L => { huetteS(L, { fire: 0, morning: 1, h: .7 }); dialOn(2.2); const j = Math.sin(L.T * 38) * .05; sit(gretaM, HUX + 4.6, 1.6, 1.8, -PI / 2, L, { aRx: 1.2 + j, aRe: 1.4, aRz: -.2 + j, headX: .1 }); gretaM.props.hood.visible = false; gretaM.props.muetze.visible = false; cara(gretaM, L.T, { expr: 'shock', eyes: 'wide', mouth: 'o' });
  attach(TASSE, gretaM.aR.hand, [0, -.5, .2], [0, 0, 0], .32); POST.unshift(() => { const p = wpos(TASSE); cm([p.x - 2.4, p.y + .9, p.z + .5, p.x, p.y + .2, p.z, 40], [p.x - 2, p.y + .8, p.z + .4, p.x, p.y + .2, p.z, 38], L.k); }); DOF = .5; }, [[0, 'cup_rattle', .9]]);
// 78 «Die letzte Frau?»: Greta frunce el ceño, confundida; «?» gigante
shot(96.36, 'C', null, L => { huetteS(L, { fire: 0, morning: 1, h: .7 }); dialOn(2.2); sit(gretaM, HUX + 4.6, 1.6, 1.8, -PI / 2, L, { aRx: .6, aRe: .4, headZ: .25 }); gretaM.props.hood.visible = false; gretaM.props.muetze.visible = false; cara(gretaM, L.T, { expr: 'confused', mouth: 'wavy' });
  onFace(gretaM, 4.8, .1, .8, 40, L.k, 4.2); badge('q', '?', W * .5, H * .16, (L.lt - .1) * 4); }, [[0, 'question_ding', .7]]);
// 79 «Aber das ist doch sie.»: ella se señala a sí misma; detrás, en el espejo de la ventana, su reflejo
shot(97.49, 'F', null, L => { huetteS(L, { fire: 0, morning: 1, h: .7 }); dialOn(2.2); sit(gretaM, HUX + 4.6, 1.6, 1.8, -PI / 2, L, { aRx: 1.6, aRe: 2.3, aRz: -.6, headX: -.1 }); gretaM.props.hood.visible = false; gretaM.props.muetze.visible = false; cara(gretaM, L.T, { expr: 'shock', mouth: 'o' });
  onBody(gretaM, 8, .25, .1, 44, L.k, 7, null, 2.2); badge('gold', 'ICH?!', W / 2, H * .16, (L.lt - .2) * 4); }, [[0, 'whoosh_soft', .6]]);
// 80 «Wen haben sie dann gefunden?»: de nuevo la pantalla del Zentrum: zoom lento a la silueta con interrogante
shot(98.63, 'Z', 'slow', L => { zentrumS(L, 'dawn'); show(BIG, ZX + 30, 18, -6, -.35); bigNews('g1', 'LETZTE FRAU GEFUNDEN', 'ZENTRUM', { sil: true }); const p = V(ZX + 30, 15, -5.5);
  cm([p.x - 6, p.y - 4, p.z + 26, p.x, p.y, p.z, 46], [p.x - 3, p.y - 2, p.z + 14, p.x, p.y, p.z, 42], L.k); }, [[0, 'mystery_tone', .7]]);
// 81 «Und genau in diesem Moment»: la cabaña en silencio; Greta gira la cabeza hacia la puerta
shot(99.93, 'W', null, L => { huetteS(L, { fire: 0, morning: 1, h: .6 }); dialOn(0); const k = easeInOut(clamp(L.lt / .8)); sit(gretaM, HUX + 4.6, 1.6, 1.8, lerp(-PI / 2, -PI / 2 - .9, k), L, { aRx: .4, headY: lerp(0, -.5, k) }); gretaM.props.hood.visible = false; gretaM.props.muetze.visible = false; cara(gretaM, L.T, { expr: 'worried', mouth: 'flat' });
  cm([HUX - 2, 4, 5, HUX + 6, 2.6, -1, 46], [HUX - 1.4, 3.8, 4.4, HUX + 6, 2.6, -1, 44], L.k); }, [[0, 'tension_low', .7]]);
// 82 «klopft es an der Tür.»: la puerta: ¡TOC! tiembla con el golpe; polvo cae
shot(101.37, 'C', 'punch', L => { huetteS(L, { fire: 0, morning: 1, h: .6 }); const d = HUE.door; const kk = Math.max(0, 1 - ((L.lt % .45) / .12)); d.position.x = 16.6 + kk * .15; dust(V(DOOR.x - .3, 5.2, DOOR.z), L.t0, L.T, 8, .4);
  cm([DOOR.x - 6, 3, DOOR.z + 1.2, DOOR.x, 2.6, DOOR.z, 44], [DOOR.x - 5.2, 2.9, DOOR.z + 1, DOOR.x, 2.6, DOOR.z, 42], L.k); }, [[0, 'knock', 1], [.45, 'knock', 1]]);
// 83 «Drei leise Schläge.»: bajo la puerta, la sombra de dos pies se mueve en la rendija de luz; contador 1·2·3
shot(102.81, 'S', null, L => { huetteS(L, { fire: 0, morning: 1, h: .45 }); const d = HUE.door; const kk = Math.max(0, 1 - (((L.lt + .1) % .4) / .1)); d.position.x = 16.6 + kk * .12; DARK = .25;
  FX2D.push(c => { const p = proj(V(DOOR.x - .2, .05, DOOR.z)); if (p[2] >= 1) return; const g = c.createLinearGradient(p[0] - 260, 0, p[0] + 260, 0); g.addColorStop(0, 'rgba(255,220,160,0)'); g.addColorStop(.2, 'rgba(255,220,160,.8)'); g.addColorStop(.35, 'rgba(0,0,0,.9)'); g.addColorStop(.45, 'rgba(255,220,160,.8)'); g.addColorStop(.55, 'rgba(0,0,0,.9)'); g.addColorStop(.65, 'rgba(255,220,160,.8)'); g.addColorStop(1, 'rgba(255,220,160,0)'); c.fillStyle = g; c.fillRect(p[0] - 260, p[1] - 10, 520, 18); });
  cm([DOOR.x - 4, 1, DOOR.z + .4, DOOR.x, .6, DOOR.z, 46], [DOOR.x - 3.4, .9, DOOR.z + .3, DOOR.x, .6, DOOR.z, 44], L.k); const n = Math.min(3, 1 + Math.floor(L.lt / .4)); badge('gold', ['1', '1 · 2', '1 · 2 · 3'][n - 1], W / 2, H * .2, 1, 1, 1); }, [[0, 'knock_soft', 1], [.4, 'knock_soft', 1], [.8, 'knock_soft', 1]]);
// 84 «Würdest du die Tür öffnen?»: zoom lento al pomo; la mano de Greta se acerca… y la imagen se funde a negro
shot(104.17, 'B', 'slow', L => { huetteS(L, { fire: 0, morning: 1, h: .5 }); const k = easeInOut(clamp(L.lt / 1.4)); put(gretaM, DOOR.x - 2.6, 0, DOOR.z + 1.4, PI / 2 + .3); actuar(gretaM, 0, [[0, { aRx: lerp(.3, 1.5, k), aRe: .2, lean: .05, headX: .1 }]], { T: L.T }); gretaM.props.hood.visible = false; gretaM.props.muetze.visible = false; cara(gretaM, L.T, { expr: 'scared', mouth: 'flat' });
  cm([DOOR.x - 5.6, 3.6, DOOR.z + 4, DOOR.x - .2, 2.6, DOOR.z - .9, 44], [DOOR.x - 3.4, 3, DOOR.z + 2.2, DOOR.x - .2, 2.6, DOOR.z - .9, 40], L.k); DARK = clamp((L.lt - 1.3) / .8) * .95; badge('q', '?', W / 2, H * .18, (L.lt - .4) * 3); }, [[0, 'heartbeat', .8], [.6, 'door_creak', .5]]);
