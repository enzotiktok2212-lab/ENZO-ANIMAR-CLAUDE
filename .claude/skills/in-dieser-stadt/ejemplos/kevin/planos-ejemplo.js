// Extracto de pieces/kevin/src/p/a.js (primeros planos: gancho). Código real del canal.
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
