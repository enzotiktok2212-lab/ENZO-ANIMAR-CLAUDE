// Extracto de pieces/adrian/src/p/a.js (primeros planos: gancho). Código real del canal.
// ---------- a: gancho, la clase, «Niemand», mi hermano (0 – 35,41 s) ----------
const HOUSE = V(14.5, 0, 91.3);          // delante de la puerta de la casa familiar (mira a +x)
const DOGP = V(16.3, 0, 115.1);          // delante de la caseta (mira a ry = -.5)
const wag = (T) => { DOG.rotation.y += Math.sin(T * 14) * .08; DOG.position.y = Math.abs(Math.sin(T * 7)) * .15; };
const seatOf = i => V(KX - 11 + (i % 3) * 11, 0, -2 + Math.floor(i / 3) * 8 + 2.6);
const meSeat = (L, pose = {}, face = {}) => { const s = seatOf(1); put(me, s.x, sitY(me), s.z, PI); actuar(me, 0, [[0, seatPose({ aLx: .9, aRx: .9, aLe: 1.4, aRe: 1.4, aLz: -.2, aRz: -.2, ...pose })]], { T: L.T }); cara(me, L.T, face); return me; };

// 1 «In dieser Stadt heißt jeder» (zoom lento): el cartel ADRIANSFELDE – Einwohner: 3000 Adrians, la ciudad detrás
shot(0, 'C', 'slow', L => { town(L); const c = V(12, 6.1, 240);
  orb(L.k, c, null, [29, .25, .04, 42], [25, .25, .03, 42]); sh(c, 26);
  [[KIDS[10], -4.2], [KIDS[11], 4.2]].forEach(([p, dx], i) => { const r = .25, x = c.x + Math.cos(r) * dx + Math.sin(r) * 3, z = c.z - Math.sin(r) * dx + Math.cos(r) * 3; put(p, x, 0, z, r); actuar(p, 0, [[0, { aRx: 2.7, aRz: .4 + Math.sin(L.T * 9 + i) * .35, aRe: .5 }]], { T: L.T }); cara(p, L.T + i, { expr: 'happy', mouth: 'open_smile' }); }); },
  [[0, 'birds', .5], [.4, 'ding_soft', .4]]);
// 2 «Adrian.»: la plaza llena; todos saludan con su placa «HALLO, ich heiße ADRIAN»
shot(1.48, 'W', 'punch', L => { town(L); const c = V(-6, 0, 12); put(EX[4], c.x, 0, c.z, 0); actuar(EX[4], 0, [[0, { aRx: 2.7, aRz: .4 + Math.sin(L.T * 9) * .35, aRe: .5, aLx: 2.7, aLz: .4 + Math.cos(L.T * 9) * .35, aLe: .5 }]], { T: L.T }); grin(EX[4], L.T);
  crowdAt(L, c.x, c.z - 4, 14, 5, 13, 3, { mode: 'wave', from: 6, gap: 1.0 });
  orb(L.k, V(c.x, 3.6, c.z), null, [17, .1, .22, 44], [14, .05, .14, 44]); sh(c, 22); }, [[0, 'cheer', .45], [.2, 'crowd_run', .3]]);
// 3 «Meine Mama heißt Adrian.»: Mama en la puerta de casa, saluda y señala su placa
shot(2.26, 'S', null, L => { town(L); put(mama, HOUSE.x, 0, HOUSE.z, PI / 2); const pt = L.lt > .5;
  actuar(mama, L.lt, [[0, GEST.wave], [.55, { aRx: 1.2, aRz: -.6, aRe: 1.9, aLx: .3, headX: .15 }, { dur: .25 }]], { T: L.T }); cara(mama, L.T, { expr: 'happy', mouth: pt ? 'smile' : 'open_smile' });
  onBody(mama, 13, -.15, .12, 42, L.k, 11, .1); sh(HOUSE, 18); }, [[0, 'door_open', .4], [.4, 'pop', .4]]);
// 4 «Mein Papa heißt Adrian.»: Papa riega las flores de la fuente y saluda con la regadera
shot(3.52, 'F', null, L => { town(L); const p = V(-18, 0, -12); put(papa, p.x, 0, p.z, .2); actuar(papa, 0, [[0, { aRx: 2.6, aRz: .3 + Math.sin(L.T * 8) * .3, aRe: .4, aLx: 1.0, aLz: -.3, aLe: .6 }]], { T: L.T }); grin(papa, L.T);
  crowdAt(L, p.x, p.z - 6, 5, 6, 12, 9, { mode: 'idle', from: 2, list: EX });
  orb(L.k, V(p.x, 3.4, p.z), null, [14, .5, .1, 42], [12, .2, .1, 42]); sh(p, 20); }, [[0, 'water_bloop', .4], [.3, 'birds', .4]]);
// 5 «Meine Lehrerin ist Frau»: la profesora señala la pizarra: «Frau Adrian»
shot(4.67, 'S', null, L => { school(L); put(lehr, KX + 3.4, 0, -12, -.25); actuar(lehr, 0, [[0, { aLx: 2.4, aLz: -.5, aLe: .1, aRx: .4, aRz: -.3, aRe: 1.3, headY: .4, headX: -.1 }]], { T: L.T }); cara(lehr, L.T, { expr: 'smile', mouth: 'open_smile' });
  cm([KX + 1.4, 6.6, 4], [KX + 1.2, 6.6, 2.5], L.k); camera.lookAt(KX + 1.2, 7.0, -15); camera.fov = 48; sh(V(KX, 0, -10), 20); }, [[0, 'chalk', .5], [.4, 'classroom', .3]]);
// 6 «Adrian.»: primer plano de la profesora con su placa
shot(5.71, 'C', 'punch', L => { school(L); put(lehr, KX + 3, 0, -9, 0); actuar(lehr, 0, [[0, { aLx: 1.2, aLz: -.5, aLe: 1.7, aRx: .3, headZ: .1 }]], { T: L.T }); grin(lehr, L.T);
  onBody(lehr, 7.6, .1, .04, 40, L.k, 6.8); sh(V(KX, 0, -9), 14); }, [[0, 'pop', .5]]);
// 7 «Sogar unser Hund heißt Adrian.»: el perro mueve la cola delante de su caseta «ADRIAN»; mi hermano lo acaricia
shot(6.35, 'Z', null, L => { town(L); show(DOG, DOGP.x, 0, DOGP.z, -.5, .9); wag(L.T); const b = put(bru, DOGP.x - 3.4, 0, DOGP.z - .2, -.5 + .9); actuar(b, 0, [[0, { aRx: 1.4, aRz: -.4 + Math.sin(L.T * 6) * .2, aRe: .3, crouch: .25, lean: .2 }]], { T: L.T }); laughF(b, L.T);
  orb(L.k, V(DOGP.x - .6, 2.4, DOGP.z - 1.5), null, [15, -.5, .1, 42], [12.5, -.35, .08, 42]); sh(DOGP, 16); }, [[0, 'bark', .6], [.6, 'bark', .45]]);
// 8 «Wenn meine Lehrerin schaut,»: la profesora con la lista, mira por encima de las gafas
shot(8.09, 'F', null, L => { school(L); classKids(L, { expr: 'smile' }); put(lehr, KX, 0, -9.5, 0); actuar(lehr, 0, [[0, { aLx: .9, aRx: .9, aLz: -.25, aRz: -.25, aLe: 1.1, aRe: 1.1, headX: -.12 + Math.sin(L.T * 2) * .05, headY: Math.sin(L.T * 1.5) * .25 }]], { T: L.T }); cara(lehr, L.T, { expr: 'sus', eyes: 'squint', mouth: 'flat' });
  cm([KX + 1.6, 5.9, -4.4], [KX + 1.2, 5.7, -4.9], L.k); camera.lookAt(KX, 4.1, -9.5); camera.fov = 40; sh(V(KX, 0, -9), 16); }, [[0, 'pages', .5], [.5, 'hmm', .4]]);
// 9 «wer in der Schule ist,»: la clase entera desde arriba: todos los niños con su placa ADRIAN
shot(9.07, 'S', null, L => { school(L); classKids(L, { expr: 'happy' }); meSeat(L, {}, { expr: 'neutral' }); put(lehr, KX - 6, 0, -10.5, .5); actuar(lehr, 0, [[0, GEST.hold]], { T: L.T }); cara(lehr, L.T, { expr: 'neutral' });
  cm([KX + 8, 13, -13.5], [KX + 5, 12.5, -13], L.k); camera.lookAt(KX - 1, 2.6, 5); camera.fov = 50; sh(V(KX, 0, 4), 22); }, [[0, 'classroom', .5], [.3, 'chair_roll', .35]]);
// 10 «braucht sie nur einen Namen.»: la lista: Adrian, Adrian, Adrian… (se va llenando)
shot(9.99, 'Z', null, L => { school(L); put(lehr, KX - 8, 0, -12.6, 0); actuar(lehr, 0, [[0, { aLx: 2.2, aLz: -.2, aLe: .5, aRx: 2.0, aRz: -.4, aRe: 1.0, headX: -.1 }]], { T: L.T }); cara(lehr, L.T, { expr: 'smile', eyes: 'up' });
  show(ATT, KX - 8, 5.6, -11.2, 0, .3); ATT.rotation.x = .08; ATT.userData.set(1 + Math.floor(clamp(L.k * 1.3) * 7), false);
  const pw = wpos(lehr.aR.hand); show(PEN, pw.x, pw.y + .2, pw.z + .35, 0, .7); PEN.rotation.z = .6;
  cm([KX - 8.1, 6.0, -4.4], [KX - 8.05, 5.9, -5.2], L.k); camera.lookAt(KX - 8, 5.4, -11.2); camera.fov = 40; sh(V(KX - 8, 0, -11), 12); }, [[0, 'pencil', .55], [.5, 'pencil', .45]]);
// 11 «Adrian? Und»: la profesora llama
