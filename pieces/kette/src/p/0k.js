const BZ = () => C.P[NCH].z;
// ---------- ayudas de esta pieza (kette) ----------
// número/cartel grande en pantalla (centrado, y en fracción de H)
const NB = (txt, L, t0 = 0, kind = 'num', y = .3, sc = 1) => { if (L.lt >= t0) badge(kind, txt, W / 2, H * y, (L.lt - t0) / .35, 1, sc); };
// objeto que cae con gravedad desde p0 (y gira)
function fall(o, p0, L, t0 = 0, g = 22, spin = [1.4, 2.1, .6], vx = 0, s = 1) { const t = Math.max(0, L.lt - t0); o.visible = true; o.scale.setScalar(s); o.position.set(p0.x + vx * t, p0.y - .5 * g * t * t, p0.z); o.rotation.set(spin[0] * t, spin[1] * t, spin[2] * t); return o; }
// boca que habla con las palabras dichas en [a, b)
const lips = (L, a, b, def = 'flat') => kitLips(L.T, spoken(a, b)) || def;
// grito de número (boca abierta grande que vibra)
const yell = L => Math.sin(L.T * 30) > -.3 ? 'talk_wide' : 'o';
// ich trepando junto a la persona n (de lado; k 0→1 sube un cuerpo)
function climb(c, n, L, k = 0, side = 1, expr = 'determined') { const p = C.P[n], s = C.S[n]; put(c, p.x + side * 2.3 * s, p.y + (.4 + k * 3.4) * s, p.z + 1.3, -side * PI / 2 + side * .5);
  c.root.scale.setScalar(.74); actuar(c, 0, [[0, climbP(L.T, 0)]], { T: L.T, weight: false }); cara(c, L.T, { expr }); return c; }
// ich colgado en el puesto n (con su escala)
function ichAt(n, L, o = {}) { const c = hang(ich, n, L, o); if (n === NCH - 1) FARH[1] = Math.max(FARH[1], NCH); c.root.scale.setScalar(.74); c.root.position.y += (C.S[n] - .74) * 2.2; return c; }
// manos gigantes (primer plano de «drückte dreimal»): mamá agarra la de ich; pulso de apretón en los instantes ts
function manos(L, ts = [], o = {}) { const base = V(C.P[1150].x + 16, nY(1150), C.P[1150].z + 10); HANDM.visible = HANDI.visible = true;
  let sq = 0; for (const t of ts) sq = Math.max(sq, Math.exp(-Math.pow((L.T - t) * 6, 2)));
  HANDM.position.copy(base).add(V(0, 1.15 - sq * .25, -.2)); HANDM.rotation.set(PI, 0, .08); HANDM.scale.set(1 + sq * .08, 1 - sq * .12, 1 + sq * .08);
  HANDI.position.copy(base).add(V(.1, -.75, .25)); HANDI.rotation.set(0, PI + .1, -.06); HANDI.scale.setScalar(1);
  if (o.solo) HANDM.visible = false; return base; }
// una persona susurra al de abajo (cabeza inclinada hacia abajo)
const WHISPER = { headX: .5, lean: .12 };
// tinte rojo de la orden nocturna
function rojo(a = 1) { TINT = `rgba(150,10,30,${(.2 * a).toFixed(3)})`; }
function recuerdo(a = 1) { BW = .6 * a; TINT = `rgba(120,80,30,${(.14 * a).toFixed(3)})`; }
// luz roja/cálida en la cara de n
const luzCara = (n, col = 0xff2a3a, k = 30) => { const p = CP(n); lp(0, p.x + 2, p.y + 2.5, p.z + 6, k, col, 16); };
// el sol de la mañana detrás de la cadena (rosa)
function amanecer() { amb('rosa'); SUND.set(.05, .06, -1).normalize(); SKY.material.uniforms.sunDir.value.copy(SUND); }
// pradera: persona de pie (o arrodillada) en (x, z) del suelo
const GY = () => WIESEY;
function standW(c, x, z, ry, L, p = {}, expr = 'neutral', ex = {}) { put(c, x, WIESEY, z, ry); c.blob.visible = true; actuar(c, 0, [[0, { headY: Math.sin(L.T * .9 + c.seed) * .1, ...p }]], { T: L.T }); cara(c, L.T, { expr, ...ex }); return c; }
// tumbado boca arriba en la pradera (ojos cerrados)
function lieW(c, x, z, ry, L, p = {}) { put(c, x, WIESEY + .55 * (c.spec.scale || 1), z, ry); c.root.rotation.x = -PI / 2; c.blob.visible = false; actuar(c, 0, [[0, { aLz: .15, aRz: .15, ...p }]], { T: L.T, weight: false }); cara(c, L.T, { eyes: 'closed', mouth: 'smile', noBlink: true }); return c; }
// círculo de gente de la mano en la pradera
function kreis(L, cx, cz, r, n, o = {}) { const list = EX.filter(c => !c.root.visible).slice(0, n);
  list.forEach((c, i) => { const a = i / list.length * PI * 2 + (o.rot ?? 0); const x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r; const ry = Math.atan2(cx - x, cz - z);
    const sq = o.sq ? Math.max(0, Math.sin((L.T - i * .08) * 9)) : 0; standW(c, x, z, ry, L, { aLx: .25, aRx: .25, aLz: .95 + sq * .08, aRz: .95 + sq * .08, aLe: .1, aRe: .1 }, o.expr || 'smile', { mouth: o.mouth }); }); }
