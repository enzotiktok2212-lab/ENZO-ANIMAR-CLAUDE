// ---------- a: gancho, la familia Patrick, la escuela, Huss, el grito en la plaza, 4000 (0 – 25,77 s) ----------
// helpers de esta pieza
function walk(ch, L, x, z, ry, sp = 2.4, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 9 + i)) * .1, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...walkP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); if (o.expr !== false) cara(ch, L.T + i, { expr: o.expr || 'neutral', mouth: o.mouth }); return ch; }
function run(ch, L, x, z, ry, sp = 9, i = 0, o = {}) { const d = sp * (L.lt + (o.t0 ?? 0)); put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 13 + i)) * .35, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...runP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); cara(ch, L.T + i, { expr: o.expr || 'shock', mouth: o.mouth || 'o' }); return ch; }
function pose(ch, x, y, z, ry, L, p = {}, expr = 'neutral', ex = {}) { put(ch, x, y, z, ry); actuar(ch, 0, [[0, typeof p === 'string' ? p : { headY: Math.sin(L.T * .9 + ch.seed) * .12, ...p }]], { T: L.T }); cara(ch, L.T, { expr, ...ex }); return ch; }
const SW = .2;                          // altura de la acera
const HZ = HUSS_Z;                      // casa de Huss (oeste, x = -36)
const CHEERP = (L, i = 0) => { const j = Math.abs(Math.sin(L.T * 7 + i)); return { aLx: 2.8, aRx: 2.8, aLz: .45 + j * .2, aRz: .45 + j * .2, aLe: .3, aRe: .3, crouch: .05 + j * .08 }; };
const SHOUT = { aLx: 1.9, aRx: 1.9, aLz: -.55, aRz: -.55, aLe: 2.2, aRe: 2.2, lean: -.12, headX: -.25 };   // manos en bocina
const paper = (p, x, y, z, rz = 0) => { p.visible = true; p.position.set(x, y, z); p.rotation.set(-PI / 2, 0, rz); p.scale.setScalar(1); return p; };
// en el aula: los niños sentados (fila j, pupitre i) mirando a la pizarra
const deskP = (i, j) => [KLX - 21 + i * 14, -8 + j * 12], DY = 5.45 * .72 + .03;
function sitDesk(c, i, j, L, p = {}, expr = 'neutral', ex = {}) { const [x, z] = deskP(i, j); sit(c, x, 2.5, z + 3.4, PI, L, { aLx: 1.2, aRx: 1.2, aLe: 1.1, aRe: 1.1, ...p }); cara(c, L.T, { expr, ...ex }); return c; }

// 1 «In dieser Stadt heißen alle»: GANCHO. La calle principal de Patricksdorf llena de vecinos, todos con la pegatina «HALLO, ICH BIN PATRICK»; saludan
shot(0, 'C', 'hook', L => { dorf(L); crowdBox(L, -6.5, 6.5, 84, 116, 18, 3, { mode: i => i % 3 ? 'wave' : 'look', jit: .25 }); crowdBox(L, -10.6, -8, 84, 124, 5, 4, { y: SW, mode: 'wave' }); crowdBox(L, 8, 10.6, 84, 124, 5, 5, { y: SW, mode: 'look' });
  cm([0, 16, 146, 0, 4, 100, 46], [0, 10, 134, 0, 4.4, 100, 44], L.k); SHC = V(0, 0, 106); }, [[0, 'birds', .5], [.1, 'city_amb', .5]]);
// 2 «Patrick!»: golpe de zoom a la pegatina de un vecino; al grito todos levantan los brazos
shot(1.22, 'Z', 'punch', L => { dorf(L); const c = NB[2], go = L.T > 1.66; put(c, 1, 0, 50, 0); actuar(c, 0, [[0, go ? CHEERP(L) : { aLx: .2, aRx: .2, headY: .1 }]], { T: L.T }); if (go) laughF(c, L.T); else cara(c, L.T, { expr: 'happy', mouth: 'smile' });
  crowdBox(L, -9, 9, 26, 42, 12, 6, { mode: go ? 'cheer' : 'look', face: V(1, 0, 70) }); const k = clamp((L.T - 1.66) / .4);
  cm([2.4, 5.6 * .96, 57, 1.2, 4.7, 50, 32], [3.4, 6.2, 61, 1, 5, 50, 40], easeOut(k)); }, [[.44, 'cheer', .8]]);
// 3 «Siehst du?»: Huss en el camino de su jardín, entre girasoles, mira a cámara y se encoge de hombros
shot(2.36, 'W', null, L => { dorf(L); pose(huss, -15, 0, HZ, PI / 2 - .15, L, 'shrug'); talk(huss, L.T, 2.36, 2.87, 'smile');
  onBody(huss, 13, .25, .08, 42, L.k, 11, .1); }, [[.05, 'cloth', .5]]);
// 4 «Meine Mama heißt Patrick!»: Mama riega los girasoles con su pegatina; al «Patrick!» se gira y saluda feliz
shot(2.87, 'S', null, L => { dorf(L); const go = L.T > 3.7; pose(mama, -13.4, 0, HZ, go ? PI / 2 : PI / 2 + .9, L, go ? 'wave' : { aRx: 1.1, aRe: .6, headX: .2 }, 'happy', { mouth: go ? 'open_smile' : 'smile' });
  pose(huss, -19, 0, HZ + .2, PI / 2, L, { headY: -.2 }, 'neutral');
  onBody(mama, 11, -.25, .14, 42, L.k, 9, -.05); }, [[.1, 'pour', .5], [.88, 'pop', .5]]);
// 5 «Mein Papa heißt Patrick!»: Papa en la acera junto al coche, pulgar arriba; al grito levanta los brazos
shot(4.46, 'R', 'punch', L => { dorf(L); const go = L.T > 5.25; pose(papa, -9.2, SW, HZ - 22, PI / 2 + .3, L, go ? CHEERP(L) : { aRx: 1.4, aRz: .2, aRe: 1.6, headY: .1 }, 'happy', { mouth: go ? 'laugh' : 'smile' });
  onBody(papa, 12.5, -.25, .04, 44, L.k, 10.5, .2); }, [[.82, 'cheer', .4], [.1, 'car_pass', .4]]);
// 6 «Sogar unser Ziegenbock heißt»: el macho cabrío de la familia en el camino del jardín, masticando un girasol
shot(6.04, 'I', null, L => { dorf(L); show(GOAT, -19, 0, HZ, PI / 2 + .25); GOAT.userData.set(L.T, { chew: 1, look: .15 });
  show(SUN1, -14.6, 5.2, HZ + .4, PI / 2, .5); SUN1.rotation.z = -1.25;
  orb(L.k, V(-17, 4.6, HZ), null, [18, PI / 2 + .35, .3, 44], [15, PI / 2 + .15, .24, 44]); }, [[.1, 'chew', .8], [.6, 'leaves', .5]]);
// 7 «Patrick!»: primer plano de la chapa del collar «PATRICK»; el macho cabrío bala
shot(7.2, 'C', 'punch', L => { dorf(L); show(GOAT, -19, 0, HZ, PI / 2 + .25); GOAT.userData.set(L.T, { mouth: L.T > 7.36 ? .45 : 0, look: -.15 }); GOAT.updateMatrixWorld(true); const p = wpos(GOAT.userData.chapa);
  const a = PI / 2 + .25 - .5, d = V(Math.sin(a), 0, Math.cos(a)); cam([p.x + d.x * 5.5, p.y - .9, p.z + d.z * 5.5], [p.x, p.y, p.z], lerp(36, 32, L.k)); }, [[.18, 'baa', .9]]);
// 8 «In der Schule»: la Patrick-Grundschule en la plaza; los niños (todos «Patrick») entran
shot(8.06, 'W', null, L => { dorf(L); crowdBox(L, -54, -38, -120, -100, 10, 5, { list: KIDS, mode: 'walk', ry: -PI / 2, jit: .1, speed: 3 });
  cm([-24, 7, -88, -62, 12, -110, 50], [-28, 9, -92, -62, 12, -110, 48], L.k); }, [[0, 'kids_laugh', .4], [.2, 'bell_far', .6]]);
// 9 «steht auf jeder Klassenarbeit derselbe Name»: travelling sobre los pupitres: en cada examen «Name: Patrick»
shot(9.0, 'S', null, L => { schule(L, true); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const x = KLX - 21 + i * 6.4, z = -8 + j * 12; paper(TESTS[i * 3 + j], x + (j - 1) * .6, DY, z - .3, (i + j) % 2 ? .12 : -.1); }
  cm([KLX - 16, DY + 12, -3.6, KLX - 16, DY, -8.4, 44], [KLX - 6.8, DY + 11, -3.8, KLX - 6.8, DY, -8.4, 44], L.k, x => x); }, [[.1, 'paper', .6], [.7, 'pencil', .5]]);
// 10 «Deshalb bekommen alle dieselbe Note:»: la profesora corrige la pila y pone el mismo sello a cada examen
shot(10.5, 'F', null, L => { schule(L); const st = Math.floor(L.lt / .42), ph = (L.lt % .42) / .42; pose(lehrerin, KLX + 16, 0, -23.2, 0, L, { aRx: 1.2 + Math.max(0, Math.sin(ph * PI)) * .9, aRe: 1.2, aLx: 1.1, aLe: 1.2, headX: .45 }, 'smile');
  for (let k = 0; k < 6; k++) paper(TESTS[k], KLX + 13.4 + (k % 2) * .1, 4.85 + k * .04, -19.6 + (k % 3) * .1, k * .1); for (let k = 0; k < Math.min(5, st + 1); k++) paper(TESTS[6 + k], KLX + 17.6, 4.85 + k * .04, -19.6, -.1 + k * .06);
  cm([KLX + 22, 10, -6, KLX + 16, 5.6, -20, 42], [KLX + 20, 9.4, -8, KLX + 16, 5.6, -20, 40], L.k); }, [[.1, 'stamp', .7], [.52, 'stamp', .7], [.94, 'stamp', .7], [1.36, 'stamp', .7]]);
// 11 «eine Eins.»: toda la clase levanta su examen con un 1 verde y celebra
shot(12.2, 'Z', 'punch', L => { schule(L); [[-7, -4.7, 2.45], [7, -4.7, 2.45], [-7, 7.3, 2.45], [7, 7.3, 2.45], [-1.5, -3, 0], [1.8, 2.6, 0], [-3, 13, 0], [3, 12, 0]].forEach(([x0, z, y], n) => { const i = n % 4, j = n >> 2, c = KIDS[n], x = KLX + x0; put(c, x, y, z, PI + (x0 ? -x0 * .03 : 0)); actuar(c, 0, [[0, { aRx: 2.9, aRz: .3, aRe: .3, aLx: 2.6, aLz: .4, crouch: Math.abs(Math.sin(L.T * 7 + i + j)) * .08 }]], { T: L.T }); laughF(c, L.T + i + j); attach(TESTS[n], c.aR.hand, [0, -.9, .3], [PI / 2 - .2, 0, PI], .8); });
  orb(L.k, V(KLX, 4.6, 3), null, [22, PI + .12, .16, 50], [19, PI - .06, .18, 48]); badge('green', '1', W / 2, H * .25, (L.lt - .3) * 3, 1, 1.5); }, [[.3, 'kids_cheer', .6], [.33, 'ding_reveal', .6]]);
// 12 «Alle, außer mir.»: Huss solo en su pupitre, cabizbajo; zoom lento
shot(13.16, 'B', 'slow', L => { schule(L); sitDesk(huss, 3, 1, L, { headX: .35, aLx: .9, aRx: .9, aLe: 1.6, aRe: 1.6 }, 'sad', { mouth: 'frown' }); for (let i = 0; i < 3; i++) sitDesk(KIDS[8 + i], i, 1, L, { aRx: 2.7, aRz: .2, aRe: .3, headY: .3 }, 'happy', { mouth: 'open_smile' });
  onBody(huss, 14, .3, .42, 40, L.k, 9.5, .2, 2.6); }, [[.05, 'sigh', .6]]);
// 13 «Ich habe die einzige Sechs»: el examen de Huss: «Name: Huss», un 6 rojo
shot(14.21, 'C', 'punch', L => { schule(L); const [x, z] = deskP(3, 1); paper(T6, x, DY, z, -.08); cm([x + .3, DY + 5.9, z + 2.2, x, DY, z - .1, 34], [x + .2, DY + 4.7, z + 1.7, x, DY, z - .1, 34], L.k); badge('red', '6', W * .7, H * .3, (L.lt - .15) * 3, 1, 1.3); }, [[.1, 'paper', .6], [.15, 'sad_tone', .6]]);
// 14 «der ganzen Stadt.»: la clase entera se gira y se ríe de Huss
shot(15.2, 'G', null, L => { schule(L); sitDesk(huss, 3, 1, L, { headX: .3, aLx: 1.3, aRx: 1.3, aLe: 2.1, aRe: 2.1 }, 'sad', { mouth: 'grimace' });
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { if (j === 1 && i > 2) continue; const c = KIDS[i + j * 4]; const [x, z] = deskP(i, j); put(c, x + 3.6, 0, z + 2, faceTo(V(x + 3.6, 0, z + 2), V(KLX + 21, 0, 7.4))); actuar(c, 0, [[0, { aRx: 1.6, aRe: .1, lean: -.05 + Math.sin(L.T * 14 + i) * .04 }]], { T: L.T }); laughF(c, L.T + i * .7 + j); }
  cm([KLX + 27, 7.6, 16, KLX + 9, 2.6, -4, 50], [KLX + 28, 7.4, 14.5, KLX + 10, 2.6, -4, 48], L.k); }, [[0, 'kids_laugh', .8]]);
// 15 «Denn ich heiße Huss.»: Huss delante de su casa azul, junto al buzón «HUSS»; golpe de zoom en «Huss»
shot(16.11, 'P', null, L => { dorf(L); pose(huss, -13.4, 0, HZ + 3.4, PI / 2 - .2, L, { aLx: .1, aRx: .1, headY: .1 }, 'sad', { mouth: L.T > 16.6 ? 'frown' : 'flat' }); talk(huss, L.T, 16.11, 17.06, 'sad');
  const k = clamp((L.T - 16.62) / .2); cm([-1, 6, HZ + 9, -12.6, 3.8, HZ + 2.8, 46], [-5, 5.6, HZ + 6.5, -12.6, 3.6, HZ + 2.8, 34], easeOut(k)); }, [[.53, 'impact', .6]]);
// 16 «Mama sagt, ich sehe einfach nicht aus»: Mama mira a Huss de arriba abajo con la mano en la barbilla
shot(17.06, 'W', null, L => { dorf(L); pose(mama, -19.5, 0, HZ, PI / 2, L, { aRx: 1.6, aRe: 2.2, aLx: .9, aLz: -.3, aLe: 1.6, headX: .15 + Math.sin(L.T * 3) * .2, headY: -.2 }, 'confused', { mouth: 'wavy' }); talk(mama, L.T, 17.06, 18.3, 'confused');
  pose(huss, -14.6, 0, HZ + .3, -PI / 2 - .2, L, { aLx: .1, aRx: .1, headX: -.25 }, 'worried', { mouth: 'flat' }); cm([-4, 6.4, HZ - 5, -18, 4.6, HZ, 44], [-5, 6, HZ - 3.5, -18, 4.6, HZ, 42], L.k); }, [[.2, 'whoosh_soft', .4]]);
// 17 «wie ein Patrick.»: en fila con tres Patricks con pegatina; Huss, sin pegatina, se encoge de hombros
shot(18.3, 'S', null, L => { dorf(L); for (let i = 0; i < 4; i++) { const z = HZ - 6 + i * 4.2; if (i === 2) { pose(huss, -3, 0, z, PI / 2 + .05, L, 'shrug', 'worried', { mouth: 'grimace' }); continue; } pose(NB[10 + i], -3, 0, z, PI / 2 + .05, L, { aLx: .1, aRx: .1, headY: Math.sin(L.T + i) * .2 }, 'happy', { mouth: 'smile' }); }
  cm([9, 5, HZ - 12, -3, 4, HZ - 3, 44], [9, 5, HZ + 2, -3, 4, HZ + 5, 44], L.k); }, [[.1, 'cloth', .5], [.7, 'boing_metal', .4]]);
// 18 «Jedes Mal, wenn jemand ruft»: en la plaza, un vecino con gorra verde coge aire y se pone las manos en la boca
shot(19.42, 'R', null, L => { dorf(L); const k = clamp(L.lt / .9); pose(rufer, 6, 0, -86, PI - .3, L, { aLx: lerp(.2, 1.9, k), aRx: lerp(.2, 1.9, k), aLz: -.55 * k, aRz: -.55 * k, aLe: 2.2 * k, aRe: 2.2 * k, lean: -.15 * k, headX: -.25 * k }, 'determined', { mouth: k < 1 ? 'o' : 'grin' });
  crowdBox(L, -30, 30, -150, -100, 22, 7, { mode: i => i % 3 ? 'talk' : 'walk', ry: i => i * 1.3, jit: 0 });
  onBody(rufer, 12, .5, .06, 44, L.k, 10, .2); }, [[.1, 'breath', .7], [.4, 'city_amb', .4]]);
// 19 «Patrick!»: el grito, primer plano de la cara con la boca enorme
shot(20.9, 'C', 'punch', L => { dorf(L); pose(rufer, 6, 0, -86, PI - .3, L, SHOUT, 'shout', { mouth: 'scream' }); onFace(rufer, 3.4, .3, .6, 38, L.k, 2.9); }, [[.07, 'whoosh', .5]]);
// 20 «dreht sich die ganze Stadt um.»: plano aéreo: toda la plaza se gira a la vez hacia el que grita
shot(21.81, 'W', null, L => { dorf(L); pose(rufer, 6, 0, -86, PI - .3, L, SHOUT, 'shout', { mouth: 'open_smile' }); const tr = i => clamp((L.lt - .1 - (i % 5) * .05) / .45);
  crowdBox(L, -36, 36, -160, -100, 36, 7, { mode: 'look', face: V(6, 0, -86), jit: .2, turn: tr, expr: 'happy', mouth: 'o' });
  cm([40, 52, -40, 4, 0, -122, 46], [30, 48, -48, 4, 0, -122, 48], L.k); }, [[.1, 'crowd_turn', .8], [.15, 'cloth', .6]]);
// 21 «Du kennst bestimmt auch einen Patrick!»: Huss en la acera señala a cámara; detrás, toda la calle levanta la mano al grito
shot(23.11, 'I', null, L => { dorf(L); const go = L.T > 24.25; pose(huss, -9, SW, 60, PI - .25, L, go ? { aRx: 1.6, aRe: .1, headY: -.6 } : { aRx: 1.6, aRz: .05, aRe: .1, lean: -.08 }, go ? 'happy' : 'smug', { mouth: go ? 'open_smile' : 'smirk' }); if (!go) talk(huss, L.T, 23.11, 24.28, 'smug');
  crowdBox(L, -7, 7, 26, 52, 18, 9, { mode: go ? 'cheer' : 'walk', ry: go ? undefined : i => (i % 2 ? 0 : PI), jit: .2 }); crowdBox(L, 8, 10.6, 24, 56, 5, 11, { y: SW, mode: go ? 'cheer' : 'look' });
  onBody(huss, 9, -.1, .08, 46, L.k, 8, .15); }, [[.05, 'pop', .5], [1.18, 'cheer', .7]]);
// 22 «Wir haben viertausend.»: vuelo sobre el pueblo entero: tejados, jardines amarillos, la plaza; «4.000»
shot(24.95, 'Z', null, L => { dorf(L); crowdBox(L, -6, 6, -10, 160, 26, 13, { mode: 'walk', ry: i => i % 2 ? 0 : PI, jit: 0 }); crowdBox(L, -40, 40, -160, -70, 16, 14, { mode: 'walk', ry: i => i, jit: 0, from: 0 });
  cm([90, 120, 260, 0, 0, 60, 52], [70, 110, 240, 0, 0, 40, 52], L.k); badge('big', '4.000', W / 2, H * .3, (L.lt - .1) * 3, 1, 1.2); }, [[.1, 'ding_reveal', .7], [0, 'wind', .4]]);
