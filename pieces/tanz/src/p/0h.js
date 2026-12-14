// ---------- ayudas de esta pieza ----------
const SW = .3;   // altura de la acera (Stadt)
function pose(ch, x, y, z, ry, L, p = {}, expr = 'neutral', ex = {}) { put(ch, x, y, z, ry); actuar(ch, L.lt, typeof p === 'string' ? [[0, p]] : Array.isArray(p) ? p : [[0, { headY: Math.sin(L.T * .9 + ch.seed) * .1, ...p }]], { T: L.T }); cara(ch, L.T, { expr, ...ex }); return ch; }
function walk(ch, L, x, z, ry, sp = 2.4, i = 0, o = {}) { const d = sp * L.lt; put(ch, x + Math.sin(ry) * d, (o.y ?? 0) + Math.abs(Math.sin(L.T * 9 + i)) * .1, z + Math.cos(ry) * d, ry); actuar(ch, 0, [[0, { ...walkP(L.T, i), ...(o.pose || {}) }]], { T: L.T }); cara(ch, L.T + i, { expr: o.expr || 'neutral', mouth: o.mouth }); return ch; }
// bailar: name ∈ savage | zahnarzt | dackel | rightfoot | gigante ; t0 = cuándo empezó ese baile (para que el paso siga el compás de la canción)
function dz(ch, name, L, t0 = 0, o = {}) { tanzen(ch, name, L.T - t0 + (o.off ?? 0), o); cara(ch, L.T, { expr: o.expr || 'happy', mouth: o.mouth || 'open_smile', eyes: o.eyes }); return ch; }
function dput(ch, x, y, z, ry, name, L, t0 = 0, o = {}) { put(ch, x, y, z, ry); return dz(ch, name, L, t0, o); }
// la multitud baila: cada uno con su baile y su desfase (nadie igual al de al lado)
const DN = ['savage', 'zahnarzt', 'dackel', 'rightfoot'];
function crowdDance(L, list, pts, o = {}) { list.forEach((c, i) => { if (i >= pts.length) return; const [x, z, ry] = pts[i]; dput(c, x, o.y ?? 0, z, ry ?? 0, o.name || DN[(i * 3 + 1) % 4], L, 0, { off: i * .61, tempo: .9 + (i % 3) * .07, expr: o.expr, mouth: o.mouth }); }); }
// rejilla de puntos (x0..x1, z0..z1) mirando a la cámara
function grid(x0, x1, z0, z1, nx, nz, ry = 0, jit = .6, seed = 3) { const r = RNG(seed), P = []; for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) P.push([lerp(x0, x1, nx > 1 ? i / (nx - 1) : .5) + (r() - .5) * jit * 2 + (j % 2) * .8, lerp(z0, z1, nz > 1 ? j / (nz - 1) : .5) + (r() - .5) * jit, ry + (r() - .5) * .3]); return P; }
// ES (el gigante): pos, escala (1 = 13 de alto), giro; name/tt = baile y su tiempo; face = { jaw, tongue, pupil, look, blink }
function giant(x, y, z, s, ry, name, tt, face = {}, o = {}) { const M = ES; M.root.visible = true; M.root.position.set(x, y, z); M.root.rotation.set(0, ry, 0); M.root.scale.setScalar(s);
  if (name) tanzen(M, name, tt, o); else { M.pose({ hipY: M.hipY, ...(o.pose || {}) }); M.jiggle(tt ?? 0, {}); } M.face({ jaw: .15, ...face }); return M; }
// centro de ES en el mundo (para centrar la cámara)
const gc = () => { ES.root.updateMatrixWorld(true); return new THREE.Box3().setFromObject(ES.root).getCenter(V(0, 0, 0)); };
const eyeW = () => { ES.root.updateMatrixWorld(true); return ES.eye.getWorldPosition(V(0, 0, 0)); };
// coloca a ES para que su ojo quede exactamente en `target`
function eyeAt(target, s, ry = 0, face = {}, pose = {}) { giant(0, 0, 0, s, ry, null, 0, face, { pose }); const e = eyeW(); ES.root.position.add(target.clone().sub(e)); return ES; }
// el suelo tiembla: casas que saltan un poco y polvo
function quake(L, c, amp = 1) { SHAKE = Math.max(SHAKE, .6 * amp); dust(c, L.T - (L.lt % .5), L.T, 12, 3 * amp); }
// notas musicales que salen de alguien
function notes(c, T, n = 5, s = 1) { for (let i = 0; i < n; i++) { const k = (T * .7 + i / n) % 1, nt = NOTES[i]; nt.visible = true; nt.position.set(c.x + Math.sin(i * 2.3 + T) * 2.5 * s, c.y + k * 6 * s, c.z + Math.cos(i * 1.7) * 1.5 * s); nt.scale.setScalar(s * (k < .15 ? k / .15 : k > .8 ? (1 - k) / .2 : 1)); nt.lookAt(camera.position); } }
// sillón del dentista
const DCHAIR = P_(new THREE.Group()); { const w = mat(0x3ab8c8, { roughness: .4 }), m = mat(0xe8e8ec, { metalness: .6, roughness: .3 }); cyl(1.2, 1.6, 2.4, m, 16, DCHAIR, 0, 1.2, 0); box(3.4, .9, 6, w, .4, DCHAIR, 0, 3, .6); const bk = box(3.4, 5, .9, w, .4, DCHAIR, 0, 5.2, -2.6); bk.rotation.x = -.55; box(2, 1, 1, w, .4, DCHAIR, 0, 7.4, -3.8); box(3, .6, 3, w, .3, DCHAIR, 0, 2.3, 4.6); }
// gorra de Opa (para que Leo se la ponga)
const OCAP = P_(new THREE.Group()); { const cm_ = mat(0x8a7a62, { roughness: .95 }); const c = new THREE.Mesh(new THREE.SphereGeometry(.76, 20, 8, 0, 6.283, 0, 1.3), cm_); c.scale.set(1, .52, 1.06); c.position.y = 0; OCAP.add(c); const b = box(1.15, .1, .6, cm_, .04, OCAP, 0, .1, .66); b.rotation.x = .25; }
