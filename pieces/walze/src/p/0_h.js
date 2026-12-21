// ===== ayudas de WALZE =====
// carteles de prohibición del pueblo (redondos, borde rojo) en un poste
const verbot = (t1, t2, icon) => P_((() => { const g = new THREE.Group(); cyl(.25, .25, 9, mat(0x8a8e96, { metalness: .7, roughness: .3 }), 8, g, 0, 4.5, 0);
  const s = textPlane(6, 6, 600, 600, (c, w, h) => { c.fillStyle = '#ffffff'; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 6, 0, 7); c.fill(); c.lineWidth = 46; c.strokeStyle = '#d8101a'; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 30, 0, 7); c.stroke();
    c.save(); c.translate(w / 2, h * .42); c.fillStyle = '#1a1a1a'; if (icon === 'stand') { c.beginPath(); c.arc(0, -90, 34, 0, 7); c.fill(); c.fillRect(-30, -52, 60, 110); c.fillRect(-30, 58, 24, 90); c.fillRect(6, 58, 24, 90); }
    else { c.lineWidth = 34; c.strokeStyle = '#1a1a1a'; c.beginPath(); c.moveTo(110, 0); c.lineTo(-90, 0); c.stroke(); c.beginPath(); c.moveTo(-130, 0); c.lineTo(-50, -60); c.lineTo(-50, 60); c.closePath(); c.fill(); } c.restore();
    c.strokeStyle = '#d8101a'; c.lineWidth = 40; c.beginPath(); c.moveTo(w * .2, h * .2); c.lineTo(w * .8, h * .66); c.stroke();
    c.fillStyle = '#1a1a1a'; c.font = `700 62px ${FONT}`; c.textAlign = 'center'; c.fillText(t1, w / 2, h * .78); c.font = `700 46px ${FONT}`; c.fillText(t2, w / 2, h * .86); });
  s.position.set(0, 9.5, .3); g.add(s); g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g; })());
const SCHILD_STEH = verbot('STEHEN', 'VERBOTEN!', 'stand'), SCHILD_RUECK = verbot('RÜCKWÄRTS', 'VERBOTEN!', 'back');
// el valle: modo de luz, Walze en zW (rodando con el tiempo si v), polvo y piedras en el contacto
function valle(L, o = {}) { use('TAL'); if (STR.g.visible) TAL.deco.visible = false; for (const t of ['map', 'normalMap', 'roughnessMap']) if (TAL.road.material[t]) TAL.road.material[t].offset.y = 0; ({ day, grau, dusk, dawn, night: () => night(o.fill ?? 40) })[o.m ?? 'day'](o.mo ?? {}); const v = o.v ?? 7; const zW = (o.zW ?? -60) + v * L.lt;
  WALZE.set(zW, o.ang); const zF = wSurf(zW, 3); if (o.staub !== false) staub(L, o.sx ?? 0, zF, o.n ?? 30, o.spread ?? 70, o.ss ?? 1); if (o.steine) steine(L, o.sx ?? 0, zF, o.steine, o.spread ?? 50); return zW; }
// corredor que va a +z por el camino; el plano sigue al grupo con la cámara (camF = posición relativa)
const fwd = (L, z0, v = 7) => z0 + v * L.lt;
// cama con ruedas avanzando a +z con alguien dormido y un vecino empujando por detrás
function bettZug(L, b, x, z, ry = 0, o = {}) { const B = BETT[b]; const v = o.v ?? 7, zz = z + v * L.lt; show(B, x, 0, zz, ry + PI); B.wheels.forEach(w => w.rotation.x = -L.T * v / 1.1);
  if (o.lamp) B.lamp.material.emissiveIntensity = 1.6;
  if (o.sleeper) { const c = o.sleeper, s = c.spec.scale || 1; lie(c, x, 3.9, zz + 3.0 - 5.4 * s, ry + PI, L, { aLx: .1, aRx: .1 }); if (o.awake) cara(c, L.T, { expr: o.awake }); else sleepF(c, L.T); }
  if (o.pusher) { const c = o.pusher; put(c, x, Math.abs(Math.sin(L.T * 11 + (o.i ?? 0))) * .2, zz - 7.6, ry); actuar(c, 0, [[0, { ...runK(L.T, o.i ?? 0), aLx: 1.45, aRx: 1.45, aLe: .25, aRe: .25, aLz: -.1, aRz: -.1, lean: .38 }]], { T: L.T }); cara(c, L.T + (o.i ?? 0), { expr: o.pexpr ?? 'tired' }); }
  return zz; }
// casa sobre ruedas tirada por dos caballos, avanzando a +z
function zugHaus(L, i, x, z, v = 7, ry = 0) { const zz = z + v * L.lt, R = RHAUS[i]; show(R, x, 0, zz, ry); R.wheels.forEach(w => w.rotation.x = L.T * v / 2.4); for (const s of [-1, 1]) { const P = PFERD[(i * 2 + (s > 0 ? 1 : 0)) % PFERD.length]; show(P, x + s * 2.4, 0, zz + 15, ry); trab(P, L.T + s * .2 + i); } return zz; }
// jinete sentado en un animal (cabra o caballo): silla a la altura seat
function reiten(c, A, x, z, ry, L, seat, pose = {}) { show(A, x, 0, z, ry); trab(A, L.T, A === ZIEGE ? 1.3 : 1); const y = (A.body.position.y - A.bodyY) || 0; sit(c, x, seat + y, z - .2, ry, L, { lLz: .5, lRz: .5, lLx: 1.1, lRx: 1.1, lLk: 1.2, lRk: 1.2, ...pose }); return c; }
// el Porsche avanzando despacio con los ricos dentro (conduce él, ella con el café)
function porsche(L, x, z, ry = 0, v = 2.8, o = {}) { const zz = z + v * L.lt; show(PORSCHE, x, 0, zz, ry); PORSCHE.wheels.forEach(w => w.rotation.x = L.T * v / 1.05);
  sit(reich, x - 1.05 * Math.cos(ry), 2.6, zz - .6, ry, L, { aLx: 1.2, aRx: 1.2, aLe: .5, aRe: .5, ...(o.p1 || {}) }); cara(reich, L.T, { expr: o.e1 ?? 'smug' });
  sit(reiche, x + 1.05 * Math.cos(ry), 2.6, zz - .6, ry, L, { aRx: 1.5, aRe: 1.7, aRz: -.2, ...(o.p2 || {}) }); cara(reiche, L.T + .5, { expr: o.e2 ?? 'smug' });
  if (o.cup !== false) { inHand(TASSE[1], reiche, 'R', [0, -.2, 0], 1); } return zz; }
// objeto en la mano (R/L) de un personaje (se coloca después de posar al personaje)
const handW = (c, side = 'R') => { c.root.updateMatrixWorld(true); return (side === 'L' ? c.aL : c.aR).hand.getWorldPosition(V(0, 0, 0)).add(V(0, -.35, 0)); };
const inHand = (o, c, side = 'R', d = [0, -.5, 0], s = 1) => { POST.push(() => { const h = handW(c, side); o.visible = true; o.position.copy(h).add(V(...d)); o.scale.setScalar(s); }); return o; };
// barra de velocidad 2D (km/h) arriba
function tacho(v, k, y = H * .17) { badge('num', v + ' KM/H', W / 2, y, k); }
// Walze rodando atrás de unos corredores, vista lateral (para planos de escala)
const WZ = -60;
const smoothstep01 = k => k * k * (3 - 2 * k);
// pétalos que caen revoloteando alrededor de c
function petals(L, c, n = 30) { PETALS.forEach((p, i) => { if (i >= n) return; const r = RNG(i * 11 + 2), per = 2 + r() * 1.5, t = (L.T + r() * per) % per; p.visible = true;
  p.position.set(c.x + (r() - .5) * 18 + Math.sin(L.T * 2 + i) * 1.2, c.y + 6 - t * 4, c.z + (r() - .5) * 18); p.rotation.set(L.T * 3 + i, L.T * 2 + i * .7, 0); }); }
// cámara en órbita alrededor de un centro que se mueve (centro al ~42 % de la altura: todo por encima del subtítulo)
// a = [dist, yaw, pitch, fov] inicio, b = fin; yaw 0 = cámara delante (+z) mirando atrás (hacia la Walze)
function ver(L, c, a, b = a, e = easeInOut) { const A = [a[0] * 1.12, a[1], a[2], a[3]], B = [b[0] * 1.12, b[1], b[2], b[3]]; const d = lerp(A[0], B[0], e(clamp(L.k))); const cc = c.clone(); cc.y -= d * .06; orb(L.k, cc, cc, A, B, e); }
// trozo de hierba que aparece al limpiar el polvo de encima de la Walze
const GRASP = P_((() => { const g = new THREE.Group(); const p = new THREE.Mesh(new THREE.CircleGeometry(2.6, 20), mat(0x4a9a2a, { roughness: 1 })); p.rotation.x = -PI / 2; p.position.y = .08; g.add(p); for (let i = 0; i < 18; i++) { const b = box(.12, .5 + (i % 3) * .2, .12, mat(0x3a8a24), 0, g, Math.cos(i * 2.4) * (i % 5) * .45, .3, Math.sin(i * 2.4) * (i % 5) * .45); } for (let i = 0; i < 5; i++) sphere(.18, mat([0xffd23f, 0xffffff, 0xff6aa0][i % 3]), g, Math.cos(i * 1.3) * 1.6, .35, Math.sin(i * 1.3) * 1.6, 6, 4); return g; })());
// punto de la superficie de la Walze (centro y=R, contacto zW) a la altura h por delante (+z)
const wSurf = (zW, h) => zW + Math.sqrt(Math.max(0, WALZE.R * WALZE.R - (WALZE.R - h) * (WALZE.R - h)));
// el suelo se desliza hacia la Walze (desplaza la textura del camino y la hierba)
function bodenZieht(L, k = 1) { for (const m of [TAL.road.material]) for (const t of ['map', 'normalMap', 'roughnessMap']) if (m[t]) m[t].offset.y = -L.T * .05 * k; }
