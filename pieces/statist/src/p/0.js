// ---------- ayudas de los planos ----------
const L_t = (x, t0, n = 1) => wt(x, n, t0) - t0; const TONP = { x: 30.6, y: 0, z: -12.6, w: 2.4, h: 3.7 };
const per = (c, L, x, z, ry, K = 'ruhe', m = 'ruhig', o = {}) => { spielt(c, L, K, { bahn: o.bahn ?? steh(x, z, ry, o.y ?? 0), dazu: o.dazu, leben: o.leben }); mimik(c, L.T, L.lt, m, { blick: o.blick, rede: o.rede, ruhig: o.ruhig, blinz: o.blinz }); if (o.w !== 0) w(c, { s: .6, ...(o.w ?? {}) }, o.t ?? null); return c; };
const geht = (c, L, B, m = 'ruhig', o = {}) => per(c, L, 0, 0, 0, o.K ?? 'ruhe', m, { ...o, bahn: B });
const drop = (L, t, d = .3) => clamp((L.lt - t) / d); // aparición de una palabra
const pose = (t, d) => ({ dur: d, ...t });
const beb = (L, t0, k = 1, d = .5) => { const t = L.lt - t0; return t < 0 || t > d ? 0 : Math.exp(-t * 7) * Math.sin(t * 46) * k; };
const vogel = (L, n, f) => { for (let i = 0; i < n; i++) f(i, (...a) => MOE.userData.setz(L.T, ...a)); };
const vf = (a, b, k) => V(lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k));
// multitud: [[personaje, x, z, ry, pose, cara, {o}], …]
const leute = (L, A) => A.map(([c, x, z, ry, K, m, o]) => per(c, L, x, z, ry, K, m, { w: { s: .5 }, ...(o ?? {}) }));
const fern = (L, dx = 0) => vogel(L, 5, (i, s) => s(-30 + i * 14 + L.T * 2 + dx, 17 + (i * 5 % 7), -30 - i * 6, 1.6, { s: 1.1 }));
const goldW = (az, o = {}) => licht('gold', az, { fill: 8, ...o });
const miene_ = n => miene(n); const projV = v => proj(v);
const tropfenLos = (x, y, z, s, col) => { if (TRN >= 1400) return; _o.position.set(x, y, z); _o.rotation.set(0, 0, 0); _o.scale.setScalar(s); _o.updateMatrix(); TROPF.setMatrixAt(TRN, _o.matrix); TROPF.setColorAt(TRN++, _c.setHex(col)); };
const MASS = ding((() => { const g = G(null), y = lack(0xffd22e, .4), k = lack(0x181818, .5); for (let i = 0; i < 12; i++) B(g, .36, .06, .5, i % 2 ? k : y, -1.98 + i * .36, 0, 0); for (const s of [-1, 1]) B(g, .12, .08, 1.3, k, s * 2.2, 0, 0); backen(g); return g; })());
const ROT = { col: 0xff2418, glut: .55 };
const huelle_ = T => huelle(T);
// nube de tormenta en miniatura con rayo y lluvia
const GEWI = ding((() => { const g = G(null), m = lack(0x5a6678, .8), d = lack(0x46505f, .8); for (const [x, y, z, r, q] of [[0, 0, 0, 1.0, 0], [-1.0, -.12, .1, .72, 1], [1.05, -.1, 0, .78, 1], [.4, .5, -.1, .74, 0], [-.45, .42, .05, .66, 0], [1.7, -.25, .1, .48, 0], [-1.65, -.25, 0, .46, 0]]) kugel(g, r, q ? d : m, x, y, z, 1, .82, .8, 22); backen(g); const b = G(g); b.userData.dyn = true; const s = new THREE.Shape(); [[.1, 0], [-.34, -.8], [-.04, -.8], [-.3, -1.6], [.42, -.6], [.1, -.6], [.36, 0]].forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); const mb = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: .14, bevelSize: .03, bevelThickness: .03 }), new THREE.MeshStandardMaterial({ color: 0xffd83a, emissive: 0xffc020, emissiveIntensity: .9, roughness: .4 })); mb.position.set(0, -.7, .1); b.add(mb); const T_ = []; for (let i = 0; i < 14; i++) { const q = kugel(b, .07, lack(0x8fd0ff, .1), 0, 0, 0, .7, 1.8, .7, 8); T_.push(q); } g.userData.leb = T => { mb.visible = Math.sin(T * 17) > -.3; T_.forEach((q, i) => { const u = (T * 1.9 + i * .37) % 1; q.position.set(-1.5 + (i * .618 % 1) * 3, -.7 - u * 1.7, (i % 3 - 1) * .3); }); }; return g; })());
// marcas de rueda
const SPUR = [0, 1].map(() => ding((() => { const g = G(null), k = lack(0x3a332c, .9); for (let i = 0; i < 16; i++) B(g, .62, .03, .3, k, 0, 0, -4 + i * .56); backen(g); return g; })()));
// rayo en el cielo
const BOLZ = (() => { const m = new THREE.MeshBasicMaterial({ color: 0xeaf4ff, toneMapped: false, fog: false }); const P = [[0, 0], [-3, -9], [1.5, -14], [-2.5, -25], [2, -31], [-1, -46]].map(q => V(q[0], q[1], 0)); const g = new THREE.Group(); const roh = (a, r) => { for (let i = 0; i < a.length - 1; i++) { const d = V(0, 0, 0).subVectors(a[i + 1], a[i]), c = new THREE.Mesh(new THREE.CylinderGeometry(r * (1 - i / a.length * .5), r * (1 - (i + 1) / a.length * .5), d.length() * 1.04, 6), m); c.position.copy(a[i]).addScaledVector(d, .5); c.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); c.userData.noAO = true; g.add(c); } }; roh(P, .42); roh([P[2], V(7, -22, 0), V(6, -29, 0), V(11, -36, 0)], .24); roh([P[3], V(-8, -31, 0), V(-7, -38, 0)], .2); return ding(g); })();
const blitzBolzen = (L, p) => show(BOLZ, p.x, p.y, p.z, 0);
const lauf = (c, o = {}) => schritt(c * 3.9, { run: 1, ...o });
